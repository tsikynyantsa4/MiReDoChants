import React from 'react';

function About() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-6 overflow-y-auto">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8 fade-in">
          <div className="text-8xl mb-6">🎵</div>
          <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
            MiReDo
          </h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>
            Livre de chants numérique
          </p>
        </div>

        <div className="card mb-6 slide-in">
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            À propos de MiReDo
          </h2>
          <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong>MiReDo</strong> est une application multiplateforme développée avec Electron et React, 
            compatible avec Windows, macOS et Linux. Elle permet la lecture, la recherche et la gestion 
            de partitions musicales au format PDF, en servant de livre de chants numérique complet et esthétique.
          </p>
          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            L'interface moderne est décorée de symboles musicaux et offre une expérience utilisateur fluide 
            avec un design clair/sombre harmonisé et une visionneuse PDF avancée.
          </p>
        </div>

        <div className="card mb-6 slide-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Fonctionnalités principales
          </h2>
          <ul className="space-y-3">
            {[
              '📚 Bibliothèque complète avec plus de 900 chants',
              '🔍 Recherche rapide par numéro et type',
              '❤️ Gestion des favoris',
              '🎼 Visionneuse PDF avancée avec modes de zoom',
              '🌓 Mode clair/sombre personnalisable',
              '⌨️ Raccourcis clavier pour une navigation rapide',
              '📱 Application hors-ligne complète',
            ].map((feature, index) => (
              <li key={index} className="flex items-center gap-3" 
                  style={{ color: 'var(--text-secondary)' }}>
                <span className="text-xl">{feature.split(' ')[0]}</span>
                <span>{feature.split(' ').slice(1).join(' ')}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card mb-6 slide-in" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Raccourcis clavier
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { keys: 'Ctrl + F', action: 'Recherche' },
              { keys: 'Ctrl + ↑/↓', action: 'Page suivante/précédente' },
              { keys: 'Ctrl + ←/→', action: 'Chant précédent/suivant' },
              { keys: 'Ctrl + 0', action: 'Réinitialiser le zoom' },
            ].map((shortcut, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg"
                   style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <span className="font-mono text-sm font-semibold" 
                      style={{ color: 'var(--color-primary)' }}>
                  {shortcut.keys}
                </span>
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {shortcut.action}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card slide-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Informations techniques
          </h2>
          <div className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <div className="flex justify-between">
              <span className="font-semibold">Version:</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Framework:</span>
              <span>Electron + React</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Plateforme:</span>
              <span>Windows, macOS, Linux</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Type:</span>
              <span>Application de bureau</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
          <p>© 2025 MiReDo. Tous droits réservés.</p>
          <p className="mt-2">Développé avec ❤️ pour les amoureux de la musique</p>
        </div>
      </div>
    </div>
  );
}

export default About;
