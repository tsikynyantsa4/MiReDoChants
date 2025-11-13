import { useEffect } from 'react';

function useKeyboardShortcuts(callbacks) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
          case 'f':
          case 'F':
            event.preventDefault();
            if (callbacks.onSearch) callbacks.onSearch();
            break;
          
          case 'ArrowUp':
            event.preventDefault();
            if (callbacks.onPreviousPage) callbacks.onPreviousPage();
            break;
          
          case 'ArrowDown':
            event.preventDefault();
            if (callbacks.onNextPage) callbacks.onNextPage();
            break;
          
          case 'ArrowLeft':
            event.preventDefault();
            if (callbacks.onPreviousChant) callbacks.onPreviousChant();
            break;
          
          case 'ArrowRight':
            event.preventDefault();
            if (callbacks.onNextChant) callbacks.onNextChant();
            break;
          
          case '0':
            event.preventDefault();
            if (callbacks.onResetZoom) callbacks.onResetZoom();
            break;
          
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [callbacks]);
}

export default useKeyboardShortcuts;
