import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import JSZip from 'jszip';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { createApiApp, requireAdmin } from './src/server/create-app.ts';
import { SqliteStorageDriver } from './src/server/storage-sqlite.ts';

const ROOT_FILES_ALLOWLIST = [
  'package.json',
  'package-lock.json',
  'index.html',
  'tsconfig.json',
  'vite.config.ts',
  'netlify.toml',
  'metadata.json',
  'server.ts',
  'Dockerfile',
  '.env.example',
  '.gitignore',
];

const DIRS_ALLOWLIST = ['src', 'public', 'netlify'];

interface AllowlistedFile {
  relPath: string;
  absPath: string;
  size: number;
}

function collectDirectoryFiles(rootDir: string, relDir: string, out: AllowlistedFile[]) {
  const absDir = path.resolve(rootDir, relDir);
  if (!absDir.startsWith(rootDir + path.sep) || !fs.existsSync(absDir)) return;

  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) continue;
    const childRel = path.posix.join(relDir.replace(/\\/g, '/'), entry.name);
    const childAbs = path.resolve(rootDir, childRel);
    if (!childAbs.startsWith(rootDir + path.sep)) continue;

    if (entry.isDirectory()) {
      collectDirectoryFiles(rootDir, childRel, out);
    } else if (entry.isFile()) {
      const stat = fs.statSync(childAbs);
      out.push({ relPath: childRel, absPath: childAbs, size: stat.size });
    }
  }
}

function collectAllowlistedFiles(rootDir: string): AllowlistedFile[] {
  const files: AllowlistedFile[] = [];
  for (const fileName of ROOT_FILES_ALLOWLIST) {
    const absPath = path.resolve(rootDir, fileName);
    if (absPath.startsWith(rootDir + path.sep) && fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
      files.push({ relPath: fileName, absPath, size: fs.statSync(absPath).size });
    }
  }
  for (const dirName of DIRS_ALLOWLIST) {
    collectDirectoryFiles(rootDir, dirName, files);
  }
  files.sort((a, b) => a.relPath.localeCompare(b.relPath));
  return files;
}

function partitionFiles(files: AllowlistedFile[], maxChunkBytes = 18 * 1024 * 1024): AllowlistedFile[][] {
  const chunks: AllowlistedFile[][] = [];
  let current: AllowlistedFile[] = [];
  let currentBytes = 0;

  for (const f of files) {
    if (current.length > 0 && currentBytes + f.size > maxChunkBytes) {
      chunks.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(f);
    currentBytes += f.size;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

async function startServer() {
  const storage = new SqliteStorageDriver();
  await storage.init();

  const app = createApiApp(storage);
  const PORT = Number(process.env.PORT) || 3000;
  const rootDir = path.resolve(process.cwd());

  // Authenticated Admin ZIP export (strictly allowlisted, chunked under 18 MB per HTTP response for Cloud Run proxy compatibility)
  app.get('/api/admin/export-project-zip', requireAdmin, async (req, res) => {
    try {
      const allFiles = collectAllowlistedFiles(rootDir);
      const partParam = req.query.part;

      if (partParam !== undefined) {
        const chunks = partitionFiles(allFiles);
        const partNum = Number(partParam);
        if (!Number.isInteger(partNum) || partNum < 1 || partNum > chunks.length) {
          res.status(400).json({ error: 'Numéro de partie d’archive invalide.' });
          return;
        }

        const zip = new JSZip();
        for (const f of chunks[partNum - 1]) {
          zip.file(f.relPath, fs.readFileSync(f.absPath));
        }
        const buffer = await zip.generateAsync({
          type: 'nodebuffer',
          compression: 'STORE',
        });

        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('X-Total-Parts', String(chunks.length));
        res.setHeader('X-Part-Index', String(partNum));
        res.setHeader('Access-Control-Expose-Headers', 'X-Total-Parts, X-Part-Index');
        res.setHeader('Cache-Control', 'no-store');
        res.send(buffer);
        return;
      }

      const zip = new JSZip();
      for (const f of allFiles) {
        zip.file(f.relPath, fs.readFileSync(f.absPath));
      }

      const buffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="crete-royal-netlify.zip"');
      res.setHeader('Cache-Control', 'no-store');
      res.send(buffer);
    } catch {
      res.status(500).json({ error: 'Impossible de générer l’archive ZIP.' });
    }
  });

  const publicDir = path.resolve(process.cwd(), 'public');
  if (fs.existsSync(publicDir)) {
    app.use('/assets', express.static(path.join(publicDir, 'assets')));
  }

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CRÊTE ROYAL server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
