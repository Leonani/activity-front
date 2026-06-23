import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import { logout } from '@/store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export function Layout({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const usuario = useAppSelector(state => state.auth.usuario);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-rpg-darker">
      <header className="bg-rpg-dark border-b border-rpg-border px-6 py-3 flex justify-between items-center">
        <h1
          className="text-lg font-bold text-rpg-emerald tracking-wider uppercase cursor-pointer"
          style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}
          onClick={() => navigate('/dashboard')}
        >
          Activity Roller
        </h1>
        <div className="flex items-center gap-3">
          {usuario && usuario.rol !== 'alumno' && (
            <button
              onClick={() => navigate('/habilidades')}
              className="px-3 py-1.5 text-sm border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider"
            >
              Habilidades
            </button>
          )}
          {usuario?.rol === 'admin' && (
            <button
              onClick={() => navigate('/admin')}
              className="px-3 py-1.5 text-sm border border-rpg-yellow text-rpg-yellow rounded hover:bg-rpg-yellow/10 transition-all uppercase tracking-wider"
            >
              Admin
            </button>
          )}
          <span className="text-rpg-muted text-sm">
            {usuario?.nombre} <span className="text-rpg-border">|</span>{' '}
            <span className="text-rpg-emerald">{usuario?.rol}</span>
          </span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 text-sm border border-rpg-red text-rpg-red rounded hover:bg-rpg-red/10 transition-all uppercase tracking-wider"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
