import React, { useState } from 'react';

function PdfViewer({ chant, onClose, onPrevious, onNext, hasPrevious, hasNext, isFavorite, onToggleFavorite }) {
  const [zoomMode, setZoomMode] = useState('fit-page');
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const zoomModes = [
    { id: 'fit-page', label: 'Page entière', icon: '📄' },
    { id: 'two-page', label: 'Deux pages', icon: '📖' },
    { id: 'fit-width', label: 'Plein largeur', icon: '↔️' },
  ];

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`h-screen flex flex-col ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}
         style={{ backgroundColor: 'var(--bg-primary)' }}>
      <header className="flex items-center justify-between px-6 py-4 border-b" 
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
            style={{ backgroundColor: 'var(--bg-card)' }}
            title="Fermer"
          >
            <span className="text-xl">✕</span>
          </button>
          
          <div className="border-l pl-4" style={{ borderColor: 'var(--border-color)' }}>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {chant.type} {chant.numero}
            </div>
            <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {chant.titre}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleFavorite}
            className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: 'var(--bg-card)' }}
            title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            <span className="text-xl">{isFavorite ? '❤️' : '🤍'}</span>
          </button>

          <div className="flex gap-1 p-1 rounded-lg" 
               style={{ backgroundColor: 'var(--bg-card)' }}>
            {zoomModes.map(mode => (
              <button
                key={mode.id}
                onClick={() => setZoomMode(mode.id)}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  zoomMode === mode.id ? '' : 'opacity-70'
                }`}
                style={{
                  backgroundColor: zoomMode === mode.id ? 'var(--color-primary)' : 'transparent',
                  color: zoomMode === mode.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
                title={mode.label}
              >
                <span className="mr-1">{mode.icon}</span>
                <span className="hidden md:inline">{mode.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
            style={{ backgroundColor: 'var(--bg-card)' }}
            title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
          >
            <span className="text-xl">{isFullscreen ? '🗗' : '🎼'}</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6 overflow-hidden"
           style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="flex items-center gap-4 h-full w-full max-w-6xl">
          <button
            onClick={onPrevious}
            disabled={!hasPrevious}
            className={`p-4 rounded-lg transition-all duration-200 ${
              hasPrevious ? 'hover:scale-110' : 'opacity-30 cursor-not-allowed'
            }`}
            style={{ backgroundColor: 'var(--bg-card)' }}
            title="Chant précédent (Ctrl + ←)"
          >
            <span className="text-2xl">⬅️</span>
          </button>

          <div className="flex-1 h-full flex items-center justify-center">
            <div className="card p-8 text-center h-full flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">📄</div>
              <div className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Visionneuse PDF
              </div>
              <div className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                Mode: {zoomModes.find(m => m.id === zoomMode)?.label}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Le fichier PDF {chant.pdf} sera affiché ici
              </div>
              <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Note: Pour afficher les PDFs, placez les fichiers PDF dans le dossier assets/pdfs
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`p-4 rounded-lg transition-all duration-200 ${
              hasNext ? 'hover:scale-110' : 'opacity-30 cursor-not-allowed'
            }`}
            style={{ backgroundColor: 'var(--bg-card)' }}
            title="Chant suivant (Ctrl + →)"
          >
            <span className="text-2xl">➡️</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 px-6 py-4 border-t"
           style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <button
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Page précédente (Ctrl + ↑)"
        >
          <span className="text-lg">⬆️</span>
        </button>
        
        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Page {currentPage} / {numPages}
        </div>
        
        <button
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Page suivante (Ctrl + ↓)"
        >
          <span className="text-lg">⬇️</span>
        </button>

        <div className="flex-1"></div>

        <button
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Zoom moins"
        >
          <span className="text-lg">🔍-</span>
        </button>
        
        <button
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Zoom plus"
        >
          <span className="text-lg">🔍+</span>
        </button>
        
        <button
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Réinitialiser le zoom (Ctrl + 0)"
        >
          <span className="text-lg">⟲</span>
        </button>
      </div>
    </div>
  );
}

export default PdfViewer;
