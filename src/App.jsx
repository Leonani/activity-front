import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Compartido/Navbar';
import { Login } from './views/Login';

const ListaAlumnos = lazy(() => import('./views/ListaAlumnos').then(m => ({ default: m.ListaAlumnos })));
const VistaAlumno = lazy(() => import('./views/VistaAlumno').then(m => ({ default: m.VistaAlumno })));
const MiPerfil = lazy(() => import('./views/MiPerfil').then(m => ({ default: m.MiPerfil })));
const PanelAdmin = lazy(() => import('./views/PanelAdmin').then(m => ({ default: m.PanelAdmin })));

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-rpg-darker flex items-center justify-center">
    <p className="text-rpg-muted animate-pulse">Cargando...</p>
  </div>;
  return isAuthenticated ? children : <Navigate to="/" />;
}

function RoleRoute({ children, allowed, redirectTo }) {
  const { rol, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-rpg-darker flex items-center justify-center">
    <p className="text-rpg-muted animate-pulse">Cargando...</p>
  </div>;
  if (!allowed.includes(rol)) return <Navigate to={redirectTo} />;
  return children;
}

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-rpg-darker">
      <Navbar />
      <main className="p-6">
        <Suspense fallback={<div className="text-center py-12"><p className="text-rpg-muted animate-pulse">Cargando...</p></div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/alumnos" element={
        <ProtectedRoute>
          <RoleRoute allowed={['admin', 'profesor']} redirectTo="/mi-perfil">
            <AppLayout><ListaAlumnos /></AppLayout>
          </RoleRoute>
        </ProtectedRoute>
      } />
      <Route path="/alumno/:id" element={
        <ProtectedRoute>
          <RoleRoute allowed={['admin', 'profesor']} redirectTo="/mi-perfil">
            <AppLayout><VistaAlumno /></AppLayout>
          </RoleRoute>
        </ProtectedRoute>
      } />
      <Route path="/mi-perfil" element={<ProtectedRoute><AppLayout><MiPerfil /></AppLayout></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><AppLayout><PanelAdmin /></AppLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
