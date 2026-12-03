import React from 'react';
import { Plus, Check, X, MessageSquare, Crown } from 'lucide-react';
import Button from '../common/Button';
import Modal from '../common/Modal';
import RatingDisplay from '../common/RatingDisplay';
import UserAvatar from '../common/UserAvatar';
import GenreChip from './GenreChip';

/**
 * Modal con ficha técnica detallada y reseñas de un anime
 */
export default function AnimeDetailModal({
  anime,
  isOpen,
  onClose,
  reviews = [],
  user,
  isAlreadyInLibrary,
  onAddToLibrary,
  onNavigateToReviews,
}) {
  if (!isOpen || !anime) return null;

  return (
    <Modal
      onClose={onClose}
      closeOnBackdrop
      variant="detail"
    >
        {/* Header con portada y título */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src={anime.imagenPortada}
              alt={anime.titulo}
              referrerPolicy="no-referrer"
              className="w-14 sm:w-16 h-20 sm:h-24 rounded-xl object-cover bg-kiroku-surface shadow-md flex-shrink-0"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/150x200/121422/a855f7?text=Sin+Portada";
              }}
            />
            <div>
              <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                {anime.titulo}
              </h3>
              {anime.tituloOriginal && (
                <p className="text-xs text-slate-400 italic mt-0.5">{anime.tituloOriginal}</p>
              )}
              <div className="flex items-center gap-2 text-xs font-bold mt-1">
                <RatingDisplay value={anime.calificacionPromedio} />
                <span className="text-slate-500 font-normal">({anime.totalResenas || 0} reseñas)</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-kiroku-border hover:bg-kiroku-card-hover text-slate-400 hover:text-white flex items-center justify-center text-sm cursor-pointer flex-shrink-0 transition-colors"
            title="Cerrar ficha"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ficha técnica resumida */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-2 rounded-xl bg-kiroku-surface border border-kiroku-border">
            <span className="text-[10px] text-slate-500 uppercase block">Episodios</span>
            <span className="font-bold text-white">
              {anime.totalEpisodios > 0 ? anime.totalEpisodios : 'Continuo'}
            </span>
          </div>
          <div className="p-2 rounded-xl bg-kiroku-surface border border-kiroku-border">
            <span className="text-[10px] text-slate-500 uppercase block">Estado</span>
            <span className="font-bold text-blue-300 truncate block">{anime.estadoEmision}</span>
          </div>
          <div className="p-2 rounded-xl bg-kiroku-surface border border-kiroku-border">
            <span className="text-[10px] text-slate-500 uppercase block">Año</span>
            <span className="font-bold text-white">{anime.anioEstreno || '—'}</span>
          </div>
        </div>

        {/* Géneros */}
        <div className="flex flex-wrap gap-1.5">
          {Array.isArray(anime.generos) && anime.generos.map((g) => (
            <GenreChip key={g} variant="detail">
              {g}
            </GenreChip>
          ))}
        </div>

        {/* Sinopsis */}
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Sinopsis</span>
          <p className="text-xs text-slate-300 leading-relaxed bg-kiroku-surface p-3 rounded-xl border border-kiroku-border">
            {anime.sinopsis || 'Sin sinopsis disponible.'}
          </p>
        </div>

        {/* Lista de reseñas comunitarias */}
        <div className="flex flex-col gap-2 pt-2 border-t border-kiroku-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Reseñas de la Comunidad
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-blue-400 font-semibold">{reviews.length} registradas</span>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToReviews(anime._id);
                }}
                className="text-[10px] text-blue-300 hover:text-white font-bold flex items-center gap-1 bg-blue-900/50 hover:bg-blue-800/60 border border-blue-700/50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                title="Ir a publicar reseña para este anime"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Escribir reseña</span>
              </button>
            </div>
          </div>

          <div className="max-h-48 overflow-y-auto flex flex-col gap-2">
            {reviews.map((r) => {
              const autor = r.usuario_id || {};
              const esAdmin = autor.rol === 'ADMIN' 
                || autor.nombre === 'Administrador' 
                || autor.nombre?.toLowerCase().includes('admin')
                || (user?.rol === 'ADMIN' && (String(autor._id) === String(user?.id) || autor.nombre === user?.name));

              const avatarSrc = (String(autor._id) === String(user?.id) && user?.avatar) ? user.avatar : autor.avatar;

              return (
                <div
                  key={r._id}
                  className={`p-3 rounded-xl text-xs transition-all flex flex-col gap-1.5 ${
                    esAdmin
                      ? 'border-2 border-amber-400/80 bg-gradient-to-r from-amber-950/25 via-kiroku-card to-kiroku-card shadow-md shadow-amber-950/20'
                      : 'border border-kiroku-border bg-kiroku-surface'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2">
                      <UserAvatar
                        src={avatarSrc}
                        name={autor.nombre}
                        isAdmin={esAdmin}
                        variant="compact"
                        referrerPolicy="no-referrer"
                      />

                      <span className="font-bold text-white flex items-center gap-1.5">
                        <span>{autor.nombre || 'Usuario'}</span>
                        {esAdmin && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase flex items-center gap-0.5 border border-amber-400/40">
                            <Crown className="w-2 h-2 text-amber-400" />
                            <span>Admin</span>
                          </span>
                        )}
                      </span>
                    </div>

                    <RatingDisplay
                      value={r.calificacion}
                      max={10}
                      className="font-bold"
                    />
                  </div>

                  {r.spoiler && (
                    <span className="text-[10px] font-semibold text-rose-400 bg-rose-950/30 px-2 py-0.5 rounded border border-rose-900/30 w-fit">
                      ⚠️ Contiene spoilers
                    </span>
                  )}

                  <p className="text-slate-300 text-xs leading-relaxed">{r.texto}</p>
                </div>
              );
            })}

            {reviews.length === 0 && (
              <p className="text-xs text-slate-500 text-center py-4 bg-kiroku-surface rounded-xl border border-kiroku-border">
                Aún no hay reseñas registradas para este anime. ¡Sé el primero en compartir tu opinión!
              </p>
            )}
          </div>
        </div>

        {/* Acciones inferiores */}
        <div className="flex items-center gap-3 pt-2 border-t border-kiroku-border">
          <Button
            variant={isAlreadyInLibrary ? 'success' : 'primary'}
            disabled={isAlreadyInLibrary}
            onClick={() => !isAlreadyInLibrary && onAddToLibrary(anime._id, anime.titulo)}
            className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
              isAlreadyInLibrary
                ? 'opacity-90 cursor-default'
                : 'cursor-pointer shadow-lg'
            }`}
          >
            {isAlreadyInLibrary ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{isAlreadyInLibrary ? 'En tu Biblioteca' : 'Añadir a mi Biblioteca'}</span>
          </Button>
          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-kiroku-border hover:bg-kiroku-card-hover text-slate-300 text-xs font-medium transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
    </Modal>
  );
}
