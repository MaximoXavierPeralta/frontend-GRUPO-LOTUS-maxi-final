import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, RefreshCw, X, ArrowUp } from 'lucide-react';
import { kirokuApi, generosService } from '../services/api';
import AnimeCard from '../components/anime/AnimeCard';
import Button from '../components/common/Button';
import ErrorBanner from '../components/common/ErrorBanner';

export default function CatalogView({ libraryMap = {}, onAddToLibrary, onShowToast, onOpenDetail }) {
  const [animes, setAnimes] = useState([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Filtros dinámicos
  const [buscar, setBuscar] = useState('');
  const [genero, setGenero] = useState('');
  const [estado, setEstado] = useState('');
  const [anio, setAnio] = useState('');
  const [orden, setOrden] = useState('recientes');

  // Catálogo dinámico de géneros desde el backend
  const [listaGeneros, setListaGeneros] = useState([]);
  const [cargandoGeneros, setCargandoGeneros] = useState(false);

  // Cargar géneros dinámicos (GET /api/generos)
  const cargarGeneros = async () => {
    setCargandoGeneros(true);
    try {
      const res = await generosService.obtenerGeneros();
      if (res?.generos) {
        setListaGeneros(res.generos);
      }
    } catch (err) {
      console.warn('Error al cargar catálogo de géneros:', err.message);
    } finally {
      setCargandoGeneros(false);
    }
  };

  useEffect(() => {
    cargarGeneros();
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cargar animes con filtros combinados (GET /api/animes)
  const cargarCatalogo = async (page = 1) => {
    setLoading(true);
    setErrorMsg('');
    const params = new URLSearchParams();
    if (buscar.trim()) params.append('buscar', buscar.trim());
    if (genero && genero !== 'Todos') params.append('genero', genero);
    if (estado) params.append('estado', estado);
    if (anio) params.append('anio', anio);
    if (orden) params.append('orden', orden);
    params.append('pagina', page);
    params.append('limite', 10);

    try {
      const res = await kirokuApi.getAnimes(params.toString());
      if (res?.animes) {
        setAnimes(res.animes);
        setTotal(res.total || 0);
        setPagina(res.pagina || 1);
        setTotalPaginas(res.totalPaginas || 1);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error al conectar con la base de datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCatalogo(1);
  }, [genero, estado, anio, orden]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    cargarCatalogo(1);
  };

  const handleClearSearch = () => {
    setBuscar('');
    const params = new URLSearchParams();
    if (genero && genero !== 'Todos') params.append('genero', genero);
    if (estado) params.append('estado', estado);
    if (anio) params.append('anio', anio);
    if (orden) params.append('orden', orden);
    params.append('pagina', 1);
    params.append('limite', 10);
    setLoading(true);
    kirokuApi.getAnimes(params.toString())
      .then(res => {
        if (res?.animes) {
          setAnimes(res.animes);
          setTotal(res.total || 0);
          setPagina(res.pagina || 1);
          setTotalPaginas(res.totalPaginas || 1);
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Catálogo Oficial de Animes
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Explora la colección completa, busca por nombre y filtra por género, año o estado de emisión.
        </p>
      </div>

      {/* Filter and Query Bar */}
      <form onSubmit={handleSearchSubmit} className="p-5 rounded-3xl bg-kiroku-card border border-kiroku-border flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px] flex items-center bg-kiroku-surface border border-kiroku-border focus-within:border-blue-500 rounded-xl px-3 py-2 text-xs">
            <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              value={buscar}
              onChange={(e) => setBuscar(e.target.value)}
              placeholder="Buscar por título..."
              className="bg-transparent border-none text-white focus:outline-none w-full"
            />
            {buscar && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-slate-400 hover:text-white p-0.5 ml-1 transition-colors cursor-pointer"
                title="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <Button
            type="submit"
            className="px-4 py-2 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
          >
            Buscar
          </Button>
        </div>

        {/* Combined Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300 pt-1">
          {/* Género dinámico */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-slate-500 font-semibold flex items-center justify-between">
              <span>Género</span>
              {cargandoGeneros && <span className="text-[10px] text-blue-400">cargando...</span>}
            </label>
            <select
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
              className="bg-kiroku-surface border border-kiroku-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="">Todos los géneros</option>
              {listaGeneros.map(g => (
                <option key={g._id} value={g.nombre}>{g.nombre}</option>
              ))}
            </select>
          </div>

          {/* Estado */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-slate-500 font-semibold">Estado de emisión</label>
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              className="bg-kiroku-surface border border-kiroku-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="">Todos los estados</option>
              <option value="Finalizado">Finalizado</option>
              <option value="En emisión">En emisión</option>
              <option value="Por estrenar">Por estrenar</option>
            </select>
          </div>

          {/* Año */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-slate-500 font-semibold">Año de estreno</label>
            <input
              type="number"
              min="1960"
              max="2035"
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
              placeholder="Ej: 2023"
              className="bg-kiroku-surface border border-kiroku-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
          </div>

          {/* Orden */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-slate-500 font-semibold">Ordenar por</label>
            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="bg-kiroku-surface border border-kiroku-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="recientes">Más recientes</option>
              <option value="calificacion">Mejor calificados</option>
              <option value="titulo">Título (A-Z)</option>
              <option value="episodios">Más episodios</option>
              <option value="antiguos">Más antiguos</option>
            </select>
          </div>
        </div>
      </form>

      {/* Error notification if server failed */}
      <ErrorBanner
        message={errorMsg}
        variant="catalog"
      />

      {/* Results Count & Status */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Mostrando <strong>{animes.length}</strong> de <strong>{total}</strong> series encontradas</span>
        {loading && (
          <span className="text-blue-400 font-medium flex items-center gap-1.5 animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Cargando catálogo...</span>
          </span>
        )}
      </div>

      {/* Anime Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {animes.map((anime) => (
          <AnimeCard
            key={anime._id}
            anime={anime}
            isAdded={!!libraryMap[String(anime._id)]}
            onAddToLibrary={onAddToLibrary}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>

      {animes.length === 0 && !loading && (
        <div className="p-12 text-center rounded-3xl bg-kiroku-card border border-kiroku-border text-slate-400 text-xs">
          No se encontraron animes con los filtros seleccionados.
        </div>
      )}

      {/* Pagination Controls */}
      {totalPaginas > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4 border-t border-kiroku-border">
          <button
            onClick={() => cargarCatalogo(pagina - 1)}
            disabled={pagina <= 1}
            className="px-3.5 py-1.5 rounded-xl bg-kiroku-card hover:bg-kiroku-card-hover border border-kiroku-border text-xs font-semibold text-slate-300 disabled:opacity-30 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          <span className="text-xs text-slate-400 font-mono">
            Página {pagina} de {totalPaginas}
          </span>
          <button
            onClick={() => cargarCatalogo(pagina + 1)}
            disabled={pagina >= totalPaginas}
            className="px-3.5 py-1.5 rounded-xl bg-kiroku-card hover:bg-kiroku-card-hover border border-kiroku-border text-xs font-semibold text-slate-300 disabled:opacity-30 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Volver arriba"
          title="Volver arriba"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white shadow-lg shadow-blue-950/40 flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
