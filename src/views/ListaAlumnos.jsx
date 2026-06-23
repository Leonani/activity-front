import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import { Button } from '../components/ui/Button';

export function ListaAlumnos() {
  const { rol, usuario } = useAuth();
  const navigate = useNavigate();
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarAlumnos();
  }, []);

  const cargarAlumnos = async () => {
    try {
      setLoading(true);
      const data = await api.obtenerAlumnos();
      const lista = Array.isArray(data) ? data : data.usuarios || [];
      setAlumnos(lista);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12"><p className="text-rpg-muted animate-pulse">Cargando alumnos...</p></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-rpg-emerald uppercase tracking-wider"
            style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}>
          {rol === 'alumno' ? 'Mi Ficha' : 'Alumnos'}
        </h1>
        {rol !== 'alumno' && (
          <Button variant="cyan" onClick={() => navigate('/alumno/nuevo')}>
            + Nuevo Alumno
          </Button>
        )}
      </div>

      {error && <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2 mb-4"><p className="text-rpg-red text-sm">{error}</p></div>}

      {alumnos.length === 0 ? (
        <div className="text-center py-12 bg-rpg-card border border-rpg-border rounded-lg">
          <p className="text-rpg-muted mb-4">No hay alumnos registrados.</p>
          <Button variant="cyan" onClick={() => navigate('/alumno/nuevo')}>+ Nuevo Alumno</Button>
        </div>
      ) : (
        <div className="grid gap-3">
          {alumnos.map(a => (
            <div key={a._id || a.id}
                 className="bg-rpg-card border border-rpg-border rounded-lg p-4 flex items-center justify-between hover:border-rpg-emerald/30 transition-all cursor-pointer"
                 onClick={() => navigate(`/alumno/${a._id || a.id}`)}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-rpg-emerald/20 border border-rpg-emerald/50 flex items-center justify-center text-sm font-bold text-rpg-emerald">
                  {a.nombre?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-rpg-text font-semibold">{a.nombre}</p>
                  <p className="text-rpg-muted text-xs">{a.email}</p>
                </div>
              </div>
              <span className="text-rpg-emerald text-sm">Ver Ficha →</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
