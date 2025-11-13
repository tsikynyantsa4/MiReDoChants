import React, { useState, useEffect } from 'react';
import Library from './components/Library';
import Search from './components/Search';
import Favorites from './components/Favorites';
import About from './components/About';
import PdfViewer from './components/PdfViewer';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

function App() {
  const [currentTab, setCurrentTab] = useState('library');
  const [theme, setTheme] = useState('dark');
  const [chantsData, setChantsData] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedChant, setSelectedChant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const loadData = async () => {
    try {
      if (window.electronAPI) {
        const [chants, prefs] = await Promise.all([
          window.electronAPI.getChantsData(),
          window.electronAPI.getPreferences(),
        ]);
        
        setChantsData(chants);
        setTheme(prefs.theme || 'dark');
        setFavorites(prefs.favorites || []);
        
        if (prefs.lastOpened) {
          const lastChant = chants.find(c => 
            c.type === prefs.lastOpened.type && c.numero === prefs.lastOpened.numero
          );
          if (lastChant) {
            setSelectedChant(lastChant);
          }
        }
      } else {
        const response = await fetch('/data/chants_base.json');
        const chants = await response.json();
        setChantsData(chants);
        
        const savedPrefs = localStorage.getItem('miredo-preferences');
        if (savedPrefs) {
          const prefs = JSON.parse(savedPrefs);
          setTheme(prefs.theme || 'dark');
          setFavorites(prefs.favorites || []);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
      setDataLoaded(true);
    }
  };

  const savePreferences = async () => {
    const prefs = {
      theme,
      favorites,
      zoomMode: 'fit-page',
      lastOpened: selectedChant ? {
        type: selectedChant.type,
        numero: selectedChant.numero
      } : null
    };
    
    if (window.electronAPI) {
      await window.electronAPI.savePreferences(prefs);
    } else {
      localStorage.setItem('miredo-preferences', JSON.stringify(prefs));
    }
  };

  useEffect(() => {
    if (dataLoaded) {
      savePreferences();
    }
  }, [theme, favorites, selectedChant, dataLoaded]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleFavorite = (chant) => {
    setFavorites(prev => {
      const key = `${chant.type}-${chant.numero}`;
      const isFavorite = prev.some(f => `${f.type}-${f.numero}` === key);
      
      if (isFavorite) {
        return prev.filter(f => `${f.type}-${f.numero}` !== key);
      } else {
        return [...prev, { type: chant.type, numero: chant.numero }];
      }
    });
  };

  const isFavorite = (chant) => {
    const key = `${chant.type}-${chant.numero}`;
    return favorites.some(f => `${f.type}-${f.numero}` === key);
  };

  const openChant = (chant) => {
    setSelectedChant(chant);
  };

  const closeChant = () => {
    setSelectedChant(null);
  };

  const getChantByIndex = (index) => {
    return chantsData[index] || null;
  };

  const getCurrentChantIndex = () => {
    if (!selectedChant) return -1;
    return chantsData.findIndex(c => 
      c.type === selectedChant.type && c.numero === selectedChant.numero
    );
  };

  const navigateToPreviousChant = () => {
    const currentIndex = getCurrentChantIndex();
    if (currentIndex > 0) {
      setSelectedChant(chantsData[currentIndex - 1]);
    }
  };

  const navigateToNextChant = () => {
    const currentIndex = getCurrentChantIndex();
    if (currentIndex >= 0 && currentIndex < chantsData.length - 1) {
      setSelectedChant(chantsData[currentIndex + 1]);
    }
  };

  useKeyboardShortcuts({
    onSearch: () => {
      if (!selectedChant) {
        setCurrentTab('search');
      }
    },
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-6xl mb-4">🎵</div>
          <div className="text-xl" style={{ color: 'var(--text-primary)' }}>
            Chargement de MiReDo...
          </div>
        </div>
      </div>
    );
  }

  if (selectedChant) {
    return (
      <PdfViewer 
        chant={selectedChant}
        onClose={closeChant}
        onPrevious={navigateToPreviousChant}
        onNext={navigateToNextChant}
        hasPrevious={getCurrentChantIndex() > 0}
        hasNext={getCurrentChantIndex() < chantsData.length - 1}
        isFavorite={isFavorite(selectedChant)}
        onToggleFavorite={() => toggleFavorite(selectedChant)}
      />
    );
  }

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <header className="flex items-center justify-between px-6 py-4 border-b" 
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="flex items-center gap-3">
          <span className="text-4xl">🎵</span>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>MiReDo</h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Livre de chants numérique</p>
          </div>
        </div>

        <nav className="flex gap-2">
          <button
            onClick={() => setCurrentTab('library')}
            className={`tab-button ${currentTab === 'library' ? 'active' : ''}`}
          >
            📚 Bibliothèque
          </button>
          <button
            onClick={() => setCurrentTab('search')}
            className={`tab-button ${currentTab === 'search' ? 'active' : ''}`}
          >
            🔍 Recherche
          </button>
          <button
            onClick={() => setCurrentTab('favorites')}
            className={`tab-button ${currentTab === 'favorites' ? 'active' : ''}`}
          >
            ❤️ Favoris
          </button>
          <button
            onClick={() => setCurrentTab('about')}
            className={`tab-button ${currentTab === 'about' ? 'active' : ''}`}
          >
            ℹ️ À propos
          </button>
        </nav>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg transition-all duration-200 hover:bg-opacity-80"
          style={{ backgroundColor: 'var(--bg-card)' }}
          title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
        >
          <span className="text-2xl">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
      </header>

      <main className="flex-1 overflow-hidden">
        {currentTab === 'library' && (
          <Library 
            chants={chantsData}
            onOpenChant={openChant}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        )}
        {currentTab === 'search' && (
          <Search 
            chants={chantsData}
            onOpenChant={openChant}
          />
        )}
        {currentTab === 'favorites' && (
          <Favorites 
            chants={chantsData}
            favorites={favorites}
            onOpenChant={openChant}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {currentTab === 'about' && <About />}
      </main>

      <div className="musical-decoration" style={{ top: '10%', left: '5%', fontSize: '200px' }}>
        🎼
      </div>
      <div className="musical-decoration" style={{ bottom: '10%', right: '5%', fontSize: '150px' }}>
        🎵
      </div>
    </div>
  );
}

export default App;
