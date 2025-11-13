import React, { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function PdfViewer({ chant, onClose, onPrevious, onNext, hasPrevious, hasNext, isFavorite, onToggleFavorite }) {
  const [zoomMode, setZoomMode] = useState('fit-page');
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        if (window.electronAPI) {
          const path = await window.electronAPI.getPdfPath(chant.pdf);
          if (path) {
            setPdfUrl(path);
          } else {
            setError('PDF file not found');
          }
        } else {
          setPdfUrl(`/assets/pdfs/${chant.pdf}`);
        }
      } catch (err) {
        console.error('Error loading PDF:', err);
        setError('Error loading PDF file');
      }
    };

    loadPdf();
    setCurrentPage(1);
  }, [chant]);

  const nextPage = () => {
    if (currentPage < numPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const resetZoom = () => {
    setZoomMode('fit-page');
  };

  useKeyboardShortcuts({
    onPreviousPage: previousPage,
    onNextPage: nextPage,
    onPreviousChant: onPrevious,
    onNextChant: onNext,
    onResetZoom: resetZoom,
  });

  const zoomModes = [
    { id: 'fit-page', label: 'Page entière', icon: '📄' },
    { id: 'two-page', label: 'Deux pages', icon: '📖' },
    { id: 'fit-width', label: 'Plein largeur', icon: '↔️' },
  ];

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setError(null);
  };

  const onDocumentLoadError = (error) => {
    console.error('Error loading PDF:', error);
    setError(`Could not load PDF: ${chant.pdf}. Please ensure the PDF file exists in assets/pdfs/`);
  };

  const getPageWidth = () => {
    const container = document.querySelector('.pdf-container');
    if (!container) return 800;
    
    switch(zoomMode) {
      case 'fit-width':
        return container.clientWidth - 40;
      case 'two-page':
        return (container.clientWidth - 60) / 2;
      case 'fit-page':
      default:
        return Math.min(800, container.clientWidth - 40);
    }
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

      <div className="flex-1 flex items-center justify-center p-6 overflow-auto pdf-container"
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

          <div className="flex-1 h-full flex items-center justify-center overflow-auto">
            {error ? (
              <div className="card p-8 text-center max-w-lg">
                <div className="text-6xl mb-4">⚠️</div>
                <div className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Erreur de chargement
                </div>
                <div className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {error}
                </div>
                <div className="text-xs p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                  <p className="mb-2"><strong>Pour afficher les PDFs:</strong></p>
                  <p>1. Créez le dossier <code className="bg-black bg-opacity-20 px-1 rounded">assets/pdfs/</code></p>
                  <p>2. Ajoutez vos fichiers PDF (ex: {chant.pdf})</p>
                  <p>3. Les PDFs seront automatiquement chargés</p>
                </div>
              </div>
            ) : pdfUrl ? (
              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={
                  <div className="text-center">
                    <div className="text-4xl mb-2">⏳</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Chargement du PDF...
                    </div>
                  </div>
                }
              >
                {zoomMode === 'two-page' && numPages > 1 ? (
                  <div className="flex gap-4">
                    {currentPage <= numPages && (
                      <Page
                        pageNumber={currentPage}
                        width={getPageWidth()}
                        renderTextLayer={true}
                        renderAnnotationLayer={true}
                      />
                    )}
                    {currentPage + 1 <= numPages && (
                      <Page
                        pageNumber={currentPage + 1}
                        width={getPageWidth()}
                        renderTextLayer={true}
                        renderAnnotationLayer={true}
                      />
                    )}
                  </div>
                ) : (
                  <Page
                    pageNumber={currentPage}
                    width={getPageWidth()}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                )}
              </Document>
            ) : (
              <div className="text-center">
                <div className="text-4xl mb-2">⏳</div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Chargement...
                </div>
              </div>
            )}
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
          onClick={previousPage}
          disabled={currentPage === 1}
          className={`p-2 rounded-lg transition-all duration-200 ${
            currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-opacity-80'
          }`}
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Page précédente (Ctrl + ↑)"
        >
          <span className="text-lg">⬆️</span>
        </button>
        
        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Page {currentPage} / {numPages || 1}
        </div>
        
        <button
          onClick={nextPage}
          disabled={currentPage === numPages}
          className={`p-2 rounded-lg transition-all duration-200 ${
            currentPage === numPages ? 'opacity-30 cursor-not-allowed' : 'hover:bg-opacity-80'
          }`}
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Page suivante (Ctrl + ↓)"
        >
          <span className="text-lg">⬇️</span>
        </button>

        <div className="flex-1"></div>

        <button
          onClick={() => {
            const modes = ['fit-page', 'two-page', 'fit-width'];
            const currentIndex = modes.indexOf(zoomMode);
            const prevIndex = (currentIndex - 1 + modes.length) % modes.length;
            setZoomMode(modes[prevIndex]);
          }}
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Mode zoom précédent"
        >
          <span className="text-lg">🔍-</span>
        </button>
        
        <button
          onClick={() => {
            const modes = ['fit-page', 'two-page', 'fit-width'];
            const currentIndex = modes.indexOf(zoomMode);
            const nextIndex = (currentIndex + 1) % modes.length;
            setZoomMode(modes[nextIndex]);
          }}
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title="Mode zoom suivant"
        >
          <span className="text-lg">🔍+</span>
        </button>
        
        <button
          onClick={resetZoom}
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
