import React from 'react';
import Button from '../common/Button';
import Modal from '../common/Modal';

/**
 * Modal para anexar géneros a un anime existente sin reemplazar los previos (PATCH)
 */
export default function GenerosPatchModal({
  anime,
  generos = [],
  selectedGeneros = [],
  onToggleGenero,
  onClose,
  onSubmit,
}) {
  if (!anime) return null;

  return (
    <Modal
      onClose={onClose}
      variant="genrePatch"
    >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">
            Sumar géneros a "{anime.titulo}"
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-slate-400">
          Elige los géneros que deseas anexar. Los géneros previos se conservarán intactos en el backend.
        </p>

        <div className="p-3.5 rounded-xl bg-kiroku-surface border border-kiroku-border max-h-40 overflow-y-auto flex flex-wrap gap-1.5">
          {generos.map((g) => {
            const yaLoTiene = anime.generos?.includes(g.nombre);
            const isSelected = selectedGeneros.includes(g.nombre);
            return (
              <button
                key={g._id}
                disabled={yaLoTiene}
                type="button"
                onClick={() => onToggleGenero(g.nombre)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  yaLoTiene
                    ? 'bg-kiroku-card-hover text-slate-600 cursor-not-allowed'
                    : isSelected
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'bg-kiroku-card-hover text-slate-300 hover:text-white'
                }`}
              >
                {yaLoTiene ? `✓ ${g.nombre}` : isSelected ? `+ ${g.nombre}` : g.nombre}
              </button>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            Cancelar
          </button>
          <Button
            variant="warning"
            onClick={onSubmit}
            disabled={selectedGeneros.length === 0}
            className="px-5 py-2 rounded-xl font-bold text-xs cursor-pointer disabled:opacity-40"
          >
            Guardar ({selectedGeneros.length})
          </Button>
        </div>
    </Modal>
  );
}
