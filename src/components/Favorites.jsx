import React from 'react';

function Favorites({ chants, favorites, onOpenChant, onToggleFavorite }) {
  const favoriteChants = chants.filter(chant => 
    favorites.some(f => f.type === chant.type && f.numero === chant.numero)
  );

  if (favoriteChants.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-md fade-in">
          <div className="text-8xl mb-6">❤️</div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Aucun favori
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Vous n'avez pas encore ajouté de chants à vos favoris.
          </p>
          <p className="text-sm mt-4" style={{ color: 'var(--text-secondary)' }}>
            Cliquez sur le cœur 🤍 sur n'importe quel chant pour l'ajouter à vos favoris.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-6">
      <div className="mb-6 fade-in">
        <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Mes favoris
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
          {favoriteChants.length} chant{favoriteChants.length > 1 ? 's' : ''} favori{favoriteChants.length > 1 ? 's' : ''}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favoriteChants.map((chant, index) => (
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
                  title="Retirer des favoris"
                >
                  ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Favorites;
