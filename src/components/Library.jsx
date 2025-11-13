import React, { useState, useMemo } from 'react';

function Library({ chants, onOpenChant, isFavorite, onToggleFavorite }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const types = [
    { id: 'all', label: 'Tous les chants' },
    { id: 'FFPM', label: 'Fihirana FFPM' },
    { id: 'FF', label: 'Fihirana Fanampiny' },
    { id: 'AN', label: 'Antema' },
    { id: 'TS', label: 'Tsanta' },
  ];

  const filteredChants = useMemo(() => {
    return chants.filter(chant => {
      const matchesType = selectedType === 'all' || chant.type === selectedType;
      const matchesSearch = searchQuery === '' || 
        chant.titre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chant.numero.includes(searchQuery) ||
        chant.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesType && matchesSearch;
    });
  }, [chants, selectedType, searchQuery]);

  const getChantsCountByType = (type) => {
    if (type === 'all') return chants.length;
    return chants.filter(c => c.type === type).length;
  };

  return (
    <div className="h-full flex flex-col p-6">
      <div className="mb-6 fade-in">
        <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Bibliothèque
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
          {chants.length} chants disponibles
        </p>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher par titre ou numéro..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field w-full"
        />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {types.map(type => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
              selectedType === type.id ? '' : 'opacity-70'
            }`}
            style={{
              backgroundColor: selectedType === type.id ? 'var(--color-primary)' : 'var(--bg-card)',
              color: selectedType === type.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              border: `1px solid ${selectedType === type.id ? 'transparent' : 'var(--border-color)'}`,
            }}
          >
            {type.label}
            <span className="ml-2 text-xs opacity-75">
              {getChantsCountByType(type.id)}
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChants.map((chant, index) => (
            <div
              key={`${chant.type}-${chant.numero}`}
              className="card cursor-pointer slide-in"
              style={{ animationDelay: `${index * 0.02}s` }}
              onClick={() => onOpenChant(chant)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-3xl">🎵</div>
                  <div className="flex-1">
                    <div className="text-xs font-medium mb-1" 
                         style={{ color: 'var(--color-secondary)' }}>
                      {chant.type} {chant.numero}
                    </div>
                    <h3 className="font-semibold text-sm leading-tight" 
                        style={{ color: 'var(--text-primary)' }}>
                      {chant.titre}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(chant);
                  }}
                  className="text-xl transition-all duration-200 hover:scale-125"
                  title={isFavorite(chant) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                >
                  {isFavorite(chant) ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredChants.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
              Aucun chant trouvé
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Library;
