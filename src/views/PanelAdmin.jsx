import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function PanelAdmin() {
  const { rol } = useAuth();
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [tab, setTab] = useState('crear');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rolCrear, setRolCrear] = useState('alumno');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (rol !== 'admin') { navigate('/alumnos'); return; }
    cargarUsuarios();
  }, [rol]);

  const cargarUsuarios = async () => {
    try {
      const [alumnos, profesores] = await Promise.all([
        api.obtenerAlumnos(),
        api.obtenerProfesores(),
      ]);
      setUsuarios([...(Array.isArray(profesores) ? profesores : []), ...(Array.isArray(alumnos) ? alumnos : [])]);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCrear = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await api.registrar({ nombre, email, password, rol: rolCrear });
      setSuccess(`Usuario ${nombre} creado exitosamente`);
      setNombre('');
      setEmail('');
      setPassword('');
      cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="cyan" onClick={() => navigate('/alumnos')}>← Volver</Button>
        <h1 className="text-2xl font-bold text-rpg-yellow uppercase tracking-wider"
            style={{ textShadow: '0 0 15px rgba(234, 179, 8, 0.4)' }}>
          Panel de Administración
        </h1>
      </div>

      <div className="flex gap-2 mb-6">
        <Button variant={tab === 'crear' ? 'solid' : 'emerald'} onClick={() => setTab('crear')}>Crear Usuario</Button>
        <Button variant={tab === 'lista' ? 'solid' : 'emerald'} onClick={() => setTab('lista')}>Lista de Usuarios</Button>
      </div>

      {error && <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2 mb-4"><p className="text-rpg-red text-sm">{error}</p></div>}
      {success && <div className="bg-emerald-900/30 border border-rpg-emerald/50 rounded px-4 py-2 mb-4"><p className="text-rpg-emerald text-sm">{success}</p></div>}

      {tab === 'crear' && (
        <div className="bg-rpg-card border border-rpg-border rounded-lg p-6 max-w-md">
          <h2 className="text-lg font-bold text-rpg-text mb-4">Crear Nuevo Usuario</h2>
          <form onSubmit={handleCrear} className="space-y-4">
            <Input label="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input label="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <div>
              <label className="block text-sm text-rpg-text mb-2">Rol</label>
              <select value={rolCrear} onChange={e => setRolCrear(e.target.value)}
                      className="w-full bg-rpg-darker border border-rpg-border rounded px-4 py-2.5 text-rpg-text focus:border-rpg-emerald focus:outline-none">
                <option value="alumno">Alumno</option>
                <option value="profesor">Profesor</option>
              </select>
            </div>
            <Button type="submit" variant="solid">Crear Usuario</Button>
          </form>
        </div>
      )}

      {tab === 'lista' && (
        <div className="bg-rpg-card border border-rpg-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-rpg-text mb-4">Usuarios del Sistema</h2>
          {usuarios.length === 0 ? (
            <p className="text-rpg-muted">No hay usuarios registrados.</p>
          ) : (
            <div className="space-y-2">
              {usuarios.map(u => (
                <div key={u._id || u.id} className="flex items-center justify-between bg-rpg-darker rounded px-4 py-3">
                  <div>
                    <span className="text-rpg-text font-semibold">{u.nombre}</span>
                    <span className="text-rpg-muted text-sm ml-3">{u.email}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded uppercase ${
                    u.rol === 'admin' ? 'bg-yellow-900/30 text-rpg-yellow' :
                    u.rol === 'profesor' ? 'bg-cyan-900/30 text-rpg-cyan' :
                    'bg-emerald-900/30 text-rpg-emerald'
                  }`}>{u.rol}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
