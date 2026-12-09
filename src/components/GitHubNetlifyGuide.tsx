import { Check, FolderOpen, GitBranch, Globe, Plus, Upload } from 'lucide-react';

export default function GitHubNetlifyGuide() {
  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-5">
      <div>
        <h3 className="font-display font-bold text-base text-stone-900">
          Guide visuel : Mettre le site sur GitHub puis sur Netlify
        </h3>
        <p className="text-xs text-stone-500 mt-1">
          Suivez ces 4 écrans dans l’ordre après avoir téléchargé et décompressé{' '}
          <span className="font-mono text-stone-700">crete-royal-netlify.zip</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ÉTAPE 1: CRÉER LE DÉPÔT GITHUB */}
        <div className="border border-stone-200 rounded-xl overflow-hidden bg-[#FAF9F6] flex flex-col">
          <div className="px-4 py-2.5 bg-stone-900 text-white text-xs font-bold flex items-center justify-between">
            <span>1. Créer un dépôt sur github.com</span>
            <span className="text-[11px] font-normal text-stone-300">Écran GitHub</span>
          </div>

          <div className="p-4 flex-1 space-y-3 text-xs">
            {/* Simulated GitHub topbar & form */}
            <div className="bg-white border border-stone-200 rounded-lg p-3 space-y-2.5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="font-semibold text-stone-800">github.com/new</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-100 text-stone-700 font-semibold">
                  <Plus className="w-3 h-3" /> New repository
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-stone-600">Repository name *</p>
                <div className="px-2.5 py-1.5 rounded border border-stone-300 bg-stone-50 font-mono text-stone-900">
                  crete-royal-boutique
                </div>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <span className="inline-flex items-center gap-1.5 text-stone-500">
                  <span className="w-3 h-3 rounded-full border border-stone-300 inline-block" />
                  Public
                </span>
                <span className="inline-flex items-center gap-1.5 font-bold text-stone-900">
                  <span className="w-3 h-3 rounded-full border-4 border-[#15803D] inline-block" />
                  Private (recommandé)
                </span>
              </div>

              <div className="pt-1">
                <span className="inline-block px-3 py-1.5 rounded-md bg-[#15803D] text-white font-bold text-[11px]">
                  Create repository
                </span>
              </div>
            </div>

            <p className="text-stone-600 leading-relaxed">
              Connectez-vous sur <strong>github.com</strong>, cliquez sur <strong>+</strong> en haut à
              droite → <strong>New repository</strong>, entrez le nom, cochez{' '}
              <strong>Private</strong> puis cliquez sur <strong>Create repository</strong>.
            </p>
          </div>
        </div>

        {/* ÉTAPE 2: ENVOYER LES FICHIERS */}
        <div className="border border-stone-200 rounded-xl overflow-hidden bg-[#FAF9F6] flex flex-col">
          <div className="px-4 py-2.5 bg-stone-900 text-white text-xs font-bold flex items-center justify-between">
            <span>2. Envoyer les fichiers décompressés</span>
            <span className="text-[11px] font-normal text-stone-300">Écran GitHub</span>
          </div>

          <div className="p-4 flex-1 space-y-3 text-xs">
            <div className="bg-white border border-stone-200 rounded-lg p-3 space-y-2.5">
              <div className="text-[11px] text-stone-600">
                Quick setup — Get started by{' '}
                <span className="text-blue-700 underline font-semibold">
                  uploading an existing file
                </span>
              </div>

              <div className="border-2 border-dashed border-stone-300 rounded-lg p-3 bg-stone-50 text-center space-y-1.5">
                <Upload className="w-4 h-4 mx-auto text-[#C8102E]" />
                <p className="font-semibold text-stone-800">
                  Glissez tout le contenu du dossier ici :
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 text-[10px] font-mono text-stone-700">
                  <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded inline-flex items-center gap-1">
                    <FolderOpen className="w-2.5 h-2.5" /> src/
                  </span>
                  <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded inline-flex items-center gap-1">
                    <FolderOpen className="w-2.5 h-2.5" /> public/
                  </span>
                  <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded inline-flex items-center gap-1">
                    <FolderOpen className="w-2.5 h-2.5" /> netlify/
                  </span>
                  <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded">
                    package.json
                  </span>
                  <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded">
                    netlify.toml
                  </span>
                </div>
              </div>

              <div>
                <span className="inline-block px-3 py-1.5 rounded-md bg-[#15803D] text-white font-bold text-[11px]">
                  Commit changes
                </span>
              </div>
            </div>

            <p className="text-stone-600 leading-relaxed">
              Attention : ouvrez le dossier décompressé et sélectionnez tous les éléments{' '}
              <strong>à l’intérieur</strong> (pas le dossier parent), glissez-les puis cliquez sur{' '}
              <strong>Commit changes</strong>.
            </p>
          </div>
        </div>

        {/* ÉTAPE 3: IMPORTER SUR NETLIFY */}
        <div className="border border-stone-200 rounded-xl overflow-hidden bg-[#FAF9F6] flex flex-col">
          <div className="px-4 py-2.5 bg-[#00AD9F] text-stone-950 text-xs font-bold flex items-center justify-between">
            <span>3. Connecter GitHub à Netlify</span>
            <span className="text-[11px] font-semibold">Écran app.netlify.com</span>
          </div>

          <div className="p-4 flex-1 space-y-3 text-xs">
            <div className="bg-white border border-stone-200 rounded-lg p-3 space-y-2.5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="font-semibold text-stone-800">Add new site</span>
                <span className="text-[11px] font-semibold text-teal-800">
                  Import an existing project
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded border border-teal-600 bg-teal-50/60 font-semibold text-stone-900 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-teal-700" />
                  <span>GitHub → crete-royal-boutique</span>
                </div>
                <div className="p-2 rounded border border-stone-200 bg-stone-50 text-stone-700 font-mono">
                  Build: npm run build
                  <br />
                  Publish: dist
                </div>
              </div>

              <div>
                <span className="inline-block px-3 py-1.5 rounded-md bg-[#00AD9F] text-stone-950 font-bold text-[11px]">
                  Deploy crete-royal-boutique
                </span>
              </div>
            </div>

            <p className="text-stone-600 leading-relaxed">
              Sur <strong>app.netlify.com</strong>, cliquez sur{' '}
              <strong>Add new site → Import an existing project → GitHub</strong>, autorisez
              l’accès au dépôt puis cliquez sur <strong>Deploy</strong>.
            </p>
          </div>
        </div>

        {/* ÉTAPE 4: VARIABLES D'ENVIRONNEMENT */}
        <div className="border border-stone-200 rounded-xl overflow-hidden bg-[#FAF9F6] flex flex-col">
          <div className="px-4 py-2.5 bg-[#00AD9F] text-stone-950 text-xs font-bold flex items-center justify-between">
            <span>4. Configurer les clés &amp; le domaine</span>
            <span className="text-[11px] font-semibold">Écran Netlify Settings</span>
          </div>

          <div className="p-4 flex-1 space-y-3 text-xs">
            <div className="bg-white border border-stone-200 rounded-lg p-3 space-y-2">
              <p className="text-[11px] font-semibold text-stone-700 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-teal-700" />
                <span>Site configuration → Environment variables</span>
              </p>

              <div className="space-y-1 font-mono text-[11px]">
                <div className="flex justify-between px-2 py-1 bg-stone-50 rounded border border-stone-200">
                  <span className="font-bold text-stone-800">SESSION_SECRET</span>
                  <span className="text-stone-500">phrase secrète 32+ car.</span>
                </div>
                <div className="flex justify-between px-2 py-1 bg-stone-50 rounded border border-stone-200">
                  <span className="font-bold text-stone-800">ADMIN_USERNAME</span>
                  <span className="text-stone-500">votre identifiant</span>
                </div>
                <div className="flex justify-between px-2 py-1 bg-stone-50 rounded border border-stone-200">
                  <span className="font-bold text-stone-800">ADMIN_PASSWORD</span>
                  <span className="text-stone-500">mot de passe fort</span>
                </div>
                <div className="flex justify-between px-2 py-1 bg-stone-50 rounded border border-stone-200">
                  <span className="font-bold text-stone-800">APP_URL</span>
                  <span className="text-stone-500">https://votre-site.netlify.app</span>
                </div>
              </div>

              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D]">
                <Check className="w-3.5 h-3.5" />
                <span>Puis Deploys → Trigger deploy → Deploy site</span>
              </div>
            </div>

            <p className="text-stone-600 leading-relaxed">
              Ajoutez ces variables (plus vos clés MTN MoMo et Celtis Money dès réception) puis
              relancez un déploiement pour activer la boutique complète en ligne.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
