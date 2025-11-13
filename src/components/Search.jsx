import React, { useState, useMemo } from 'react';

function Search({ chants, onOpenChant }) {
  const [selectedType, setSelectedType] = useState('FFPM');
  const [numero, setNumero] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const types = ['FFPM', 'FF', 'AN', 'TS'];

  const getChantsCountByType = (type) => {
    return chants.filter(c => c.type === type).length;
  };

  const handleSearch = () => {
    if (!numero.trim()) {
      setSearchResult({ found: false, message: 'Veuillez entrer un numéro' });
      return;
    }

    const chant = chants.find(c => 
      c.type === selectedType && c.numero === numero.trim()
    );

    if (chant) {
      setSearchResult({ found: true, chant });
      setTimeout(() => {
        onOpenChant(chant);
        setSearchResult(null);
        setNumero('');
      }, 500);
    } else {
      setSearchResult({ 
        found: false, 
        message: `Aucun chant ${selectedType} n°${numero} trouvé` 
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8 fade-in">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Recherche rapide
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Recherchez un chant par son numéro et son type
          </p>
        </div>

        <div className="card p-8 slide-in">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4" 
                style={{ color: 'var(--text-primary)' }}>
              Type de partition
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
              Sélectionnez le type de chant recherché
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {types.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`p-4 rounded-lg font-bold text-lg transition-all duration-200 ${
                    selectedType === type ? 'scale-105' : ''
                  }`}
                  style={{
                    backgroundColor: selectedType === type ? 'var(--color-primary)' : 'var(--bg-secondary)',
                    color: selectedType === type ? 'var(--text-primary)' : 'var(--text-secondary)',
                    border: `2px solid ${selectedType === type ? 'var(--color-primary)' : 'var(--border-color)'}`,
                  }}
                >
                  <div>{type}</div>
                  <div className="text-xs mt-1 opacity-75">
                    {getChantsCountByType(type)} chants
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4" 
                style={{ color: 'var(--text-primary)' }}>
              Numéro du chant
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
              Entrez le numéro du chant que vous recherchez
            </p>
            
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Numéro..."
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                onKeyPress={handleKeyPress}
                className="input-field flex-1 text-lg"
                autoFocus
              />
              <button
                onClick={handleSearch}
                className="btn-primary px-6 flex items-center gap-2"
              >
                <span>🔍</span>
                <span>Chercher</span>
              </button>
            </div>
          </div>

          {searchResult && (
            <div 
              className={`p-4 rounded-lg fade-in ${
                searchResult.found ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
              }`}
            >
              {searchResult.found ? (
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Chant trouvé!
                    </div>
                    <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {searchResult.chant.type} {searchResult.chant.numero} - {searchResult.chant.titre}
                    </div>
                    <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      Ouverture en cours...
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-2xl">❌</span>
                  <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {searchResult.message}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;
