import React from 'react';
import { Check, ExternalLink, Plus } from 'lucide-react';
import RatingDisplay from '../common/RatingDisplay';
import GenreChip from './GenreChip';

export default function AnimeCard({ anime, isAdded, onAddToLibrary, onOpenDetail }) {
  return (
    <article className="p-3 rounded-2xl bg-kiroku-card border border-kiroku-border hover:border-blue-500/40 transition-all flex flex-col justify-between gap-3 group">
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-kiroku-surface">
        <img
          src={anime.imagenPortada}
          alt={anime.titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(event) => {
            event.currentTarget.src = 'https://placehold.co/300x450/121422/a855f7?text=Sin+Portada';
          }}
        />

        <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/80 px-2 py-0.5 rounded-md text-[11px] font-bold border border-kiroku-border-light">
          <RatingDisplay value={anime.calificacionPromedio} />
        </div>

        <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] text-blue-300 font-semibold border border-kiroku-border-light">
          {anime.totalEpisodios > 0 ? `${anime.totalEpisodios} ep` : 'Emisión'}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-xs font-bold text-white line-clamp-1 group-hover:text-blue-300">
          {anime.titulo}
        </h3>

        <div className="flex flex-wrap gap-1 max-h-12 overflow-hidden">
          {Array.isArray(anime.generos) && anime.generos.length > 0 ? (
            anime.generos.map((genero) => (
              <GenreChip key={genero}>
                {genero}
              </GenreChip>
            ))
          ) : (
            <span className="text-[10px] text-slate-500">Sin géneros</span>
          )}
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
          <span>{anime.estadoEmision}</span>
          <span>{anime.anioEstreno || '—'}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 pt-2 border-t border-kiroku-border">
        <button
          onClick={() => !isAdded && onAddToLibrary && onAddToLibrary(anime._id, anime.titulo)}
          disabled={isAdded}
          className={`w-full py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
            isAdded
              ? 'bg-lime-400 text-slate-950 font-bold opacity-90 cursor-default'
              : 'bg-kiroku-card-hover hover:bg-blue-600 text-slate-200 hover:text-white cursor-pointer'
          }`}
          title={isAdded ? 'Este anime ya está en tu biblioteca personal' : 'Agregar a mi biblioteca'}
        >
          {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{isAdded ? 'En biblioteca' : '+ Biblioteca'}</span>
        </button>

        <button
          onClick={() => onOpenDetail(anime)}
          className="w-full py-1 rounded-lg text-[11px] text-slate-400 hover:text-blue-300 flex items-center justify-center gap-1 transition-colors cursor-pointer"
        >
          <span>Ficha técnica</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </article>
  );
}
