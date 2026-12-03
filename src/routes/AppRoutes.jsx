import React from 'react';
import { Route, Routes } from 'react-router-dom';
import RouteGuard from '../components/common/RouteGuard';
import AdminView from '../views/AdminView';
import CatalogView from '../views/CatalogView';
import DashboardView from '../views/DashboardView';
import LibraryView from '../views/LibraryView';
import NotFoundView from '../views/NotFoundView';
import ProfileView from '../views/ProfileView';
import ReviewsView from '../views/ReviewsView';

const NAV_PATHS = {
  catalogo: '/catalogo',
  dashboard: '/dashboard',
  biblioteca: '/biblioteca',
  resenas: '/resenas',
  perfil: '/perfil',
  admin: '/admin',
};

const PATH_NAVS = {
  '/': 'catalogo',
  '/catalogo': 'catalogo',
  '/dashboard': 'dashboard',
  '/biblioteca': 'biblioteca',
  '/resenas': 'resenas',
  '/perfil': 'perfil',
  '/admin': 'admin',
};

export const resolvePathToNav = (pathname = '/') => {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  return PATH_NAVS[cleanPath] || '404';
};

export const getPathForNav = (navId) => NAV_PATHS[navId] || NAV_PATHS.catalogo;

export default function AppRoutes({
  currentPath,
  user,
  libraryMap,
  initialAnimeId,
  onShowToast,
  onOpenDetail,
  onAddToLibrary,
  onOpenReviewModal,
  onLibraryChange,
  onNavigate,
  onUserUpdate,
  onLogout,
  onGoHome,
}) {
  const catalogView = (
    <CatalogView
      libraryMap={libraryMap}
      onAddToLibrary={onAddToLibrary}
      onShowToast={onShowToast}
      onOpenDetail={onOpenDetail}
    />
  );

  return (
    <Routes>
      <Route caseSensitive path="/" element={catalogView} />
      <Route caseSensitive path="/catalogo" element={catalogView} />
      <Route
        caseSensitive
        path="/dashboard"
        element={
          <DashboardView
            user={user}
            onShowToast={onShowToast}
            onOpenDetail={onOpenDetail}
          />
        }
      />
      <Route
        caseSensitive
        path="/biblioteca"
        element={
          <LibraryView
            onShowToast={onShowToast}
            onOpenReviewModal={onOpenReviewModal}
            onLibraryChange={onLibraryChange}
            onNavigate={onNavigate}
          />
        }
      />
      <Route
        caseSensitive
        path="/resenas"
        element={
          <ReviewsView
            user={user}
            onShowToast={onShowToast}
            initialAnimeId={initialAnimeId}
          />
        }
      />
      <Route
        caseSensitive
        path="/perfil"
        element={
          <ProfileView
            user={user}
            onUserUpdate={onUserUpdate}
            onShowToast={onShowToast}
            onLogout={onLogout}
          />
        }
      />
      <Route
        caseSensitive
        path="/admin"
        element={
          <RouteGuard
            user={user}
            requiredRole="ADMIN"
            onRedirect={() => onNavigate('catalogo')}
          >
            <AdminView onShowToast={onShowToast} />
          </RouteGuard>
        }
      />
      <Route
        path="*"
        element={<NotFoundView pathname={currentPath} onGoHome={onGoHome} />}
      />
    </Routes>
  );
}
