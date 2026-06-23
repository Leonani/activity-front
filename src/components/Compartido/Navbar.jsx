import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';

export function Navbar() {
  const { usuario, logout, rol } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-rpg-dark border-b border-rpg-border px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg font-bold text-rpg-emerald tracking-wider uppercase cursor-pointer"
          style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}
          onClick={() => navigate(rol === 'alumno' ? '/mi-perfil' : '/alumnos')}>
        Activity Roller
      </h1>
      <div className="flex items-center gap-3">
        {rol === 'admin' && (
          <button onClick={() => navigate('/admin')}
                  className={`px-3 py-1.5 text-sm rounded transition-all uppercase tracking-wider ${
                    isActive('/admin') ? 'bg-rpg-yellow text-rpg-darker' : 'border border-rpg-yellow text-rpg-yellow hover:bg-rpg-yellow/10'
                  }`}>
            Admin
          </button>
        )}
        {(rol === 'admin' || rol === 'profesor') && (
          <button onClick={() => navigate('/alumnos')}
                  className={`px-3 py-1.5 text-sm rounded transition-all uppercase tracking-wider ${
                    isActive('/alumnos') ? 'bg-rpg-cyan text-rpg-darker' : 'border border-rpg-cyan text-rpg-cyan hover:bg-rpg-cyan/10'
                  }`}>
            Alumnos
          </button>
        )}
        {rol === 'alumno' && (
          <button onClick={() => navigate('/mi-perfil')}
                  className={`px-3 py-1.5 text-sm rounded transition-all uppercase tracking-wider ${
                    isActive('/mi-perfil') ? 'bg-rpg-cyan text-rpg-darker' : 'border border-rpg-cyan text-rpg-cyan hover:bg-rpg-cyan/10'
                  }`}>
            Mi Perfil
          </button>
        )}
        <span className="text-rpg-muted text-sm">
          {usuario?.nombre} <span className="text-rpg-border">|</span>{' '}
          <span className="text-rpg-emerald">{rol}</span>
        </span>
        <Button variant="red" onClick={handleLogout}>Cerrar Sesión</Button>
      </div>
    </header>
  );
}
