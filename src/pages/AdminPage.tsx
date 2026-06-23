import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { addUsuario, deleteUsuario, updateUsuario } from '@/store/slices/usuariosSlice';
import { addDisciplina, deleteDisciplina, assignProfesor, removeProfesor } from '@/store/slices/disciplinasSlice';
import type { Usuario, Rol } from '@/types';

export function AdminPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const usuario = useAppSelector(state => state.auth.usuario);
  const usuarios = useAppSelector(state => state.usuarios.usuarios);
  const disciplinas = useAppSelector(state => state.disciplinas.disciplinas);
  
  const [tab, setTab] = useState<'usuarios' | 'disciplinas'>('usuarios');
  const [showForm, setShowForm] = useState(false);
  const [editando, setEditando] = useState<Usuario | null>(null);

  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState<Rol>('profesor');
  const [disciplinasAsignadas, setDisciplinasAsignadas] = useState<string[]>([]);

  if (usuario?.rol !== 'admin') {
    return (
      <div className="cyber-box">
        <p style={{ color: 'var(--cyber-red)' }}>Acceso denegado. Solo administradores.</p>
        <button className="cyber-button" onClick={() => navigate('/dashboard')}>
          Volver al Dashboard
        </button>
      </div>
    );
  }

  const resetForm = () => {
    setNombre('');
    setPassword('');
    setRol('profesor');
    setDisciplinasAsignadas([]);
    setShowForm(false);
    setEditando(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editando) {
      dispatch(updateUsuario({
        ...editando,
        nombre,
        password: password || editando.password,
        rol,
      }));
      
      if (editando.rol === 'profesor' && editando.id) {
        const actuales = disciplinas
          .filter(d => d.profesorIds.includes(editando.id))
          .map(d => d.id);
        
        const nuevas = disciplinasAsignadas;
        
        actuales.forEach(discId => {
          if (!nuevas.includes(discId)) {
            dispatch(removeProfesor({ disciplinaId: discId, profesorId: editando.id }));
          }
        });
        
        nuevas.forEach(discId => {
          if (!actuales.includes(discId)) {
            dispatch(assignProfesor({ disciplinaId: discId, profesorId: editando.id }));
          }
        });
      }
    } else {
      dispatch(addUsuario({
        id: Date.now().toString(),
        nombre,
        password,
        rol,
      }));
      
      if (rol === 'profesor') {
        const nuevoId = Date.now().toString();
        disciplinasAsignadas.forEach(discId => {
          dispatch(assignProfesor({ disciplinaId: discId, profesorId: nuevoId }));
        });
      }
    }
    resetForm();
  };

  const handleEdit = (user: Usuario) => {
    setEditando(user);
    setNombre(user.nombre);
    setPassword('');
    setRol(user.rol);
    
    if (user.rol === 'profesor' && user.id) {
      const discs = disciplinas
        .filter(d => d.profesorIds.includes(user.id))
        .map(d => d.id);
      setDisciplinasAsignadas(discs);
    } else {
      setDisciplinasAsignadas([]);
    }
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar usuario?')) {
      dispatch(deleteUsuario(id));
    }
  };

  const toggleDisciplina = (discId: string) => {
    setDisciplinasAsignadas(prev => 
      prev.includes(discId) 
        ? prev.filter(id => id !== discId)
        : [...prev, discId]
    );
  };

  return (
    <div>
      <button 
        className="cyber-button" 
        onClick={() => navigate('/dashboard')}
        style={{ marginBottom: '1rem' }}
      >
        ← Volver
      </button>

      <div className="cyber-box" style={{ marginBottom: '2rem' }}>
        <h2 className="cyber-title">Panel de Administración</h2>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button
          className="cyber-button"
          onClick={() => setTab('usuarios')}
          style={{
            background: tab === 'usuarios' ? 'var(--cyber-red)' : 'var(--cyber-dark)',
            color: tab === 'usuarios' ? 'var(--cyber-black)' : 'var(--cyber-red)',
          }}
        >
          Usuarios
        </button>
        <button
          className="cyber-button"
          onClick={() => setTab('disciplinas')}
          style={{
            background: tab === 'disciplinas' ? 'var(--cyber-red)' : 'var(--cyber-dark)',
            color: tab === 'disciplinas' ? 'var(--cyber-black)' : 'var(--cyber-red)',
          }}
        >
          Disciplinas
        </button>
      </div>

      {tab === 'usuarios' && (
        <div>
          {!showForm ? (
            <button className="cyber-button" onClick={() => setShowForm(true)} style={{ marginBottom: '2rem' }}>
              + Nuevo Usuario
            </button>
          ) : (
            <div className="cyber-box" style={{ marginBottom: '2rem', maxWidth: '500px' }}>
              <h3 className="cyber-title" style={{ marginBottom: '1rem' }}>
                {editando ? 'Editar Usuario' : 'Nuevo Usuario'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    className="cyber-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                    Contraseña {editando && '(dejar vacío para mantener)'}
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="cyber-input"
                    style={{ width: '100%' }}
                    required={!editando}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                    Rol
                  </label>
                  <select
                    value={rol}
                    onChange={e => setRol(e.target.value as Rol)}
                    className="cyber-input"
                    style={{ width: '200px' }}
                  >
                    <option value="admin">Admin</option>
                    <option value="profesor">Profesor</option>
                  </select>
                </div>
                
                {rol === 'profesor' && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                      Disciplinas Asignadas
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {disciplinas.map(disc => (
                        <button
                          key={disc.id}
                          type="button"
                          className="cyber-button"
                          onClick={() => toggleDisciplina(disc.id)}
                          style={{
                            background: disciplinasAsignadas.includes(disc.id) ? 'var(--cyber-red)' : 'var(--cyber-dark)',
                            color: disciplinasAsignadas.includes(disc.id) ? 'var(--cyber-black)' : 'var(--cyber-red)',
                          }}
                        >
                          {disc.nombre}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="cyber-button">
                    {editando ? 'Guardar' : 'Crear'}
                  </button>
                  <button type="button" className="cyber-button" onClick={resetForm}>
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          <div style={{ display: 'grid', gap: '1rem' }}>
            {usuarios.map(user => (
              <div key={user.id} className="cyber-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ color: 'var(--cyber-white)', fontWeight: 'bold' }}>{user.nombre}</span>
                  <span style={{ color: 'var(--cyber-gray)', marginLeft: '1rem' }}>{user.rol}</span>
                  {user.rol === 'profesor' && (
                    <div style={{ marginTop: '0.5rem' }}>
                      {disciplinas
                        .filter(d => d.profesorIds.includes(user.id))
                        .map(d => (
                          <span key={d.id} style={{ 
                            background: 'var(--cyber-gray)', 
                            padding: '0.15rem 0.4rem', 
                            marginRight: '0.3rem',
                            fontSize: '0.75rem',
                            color: 'var(--cyber-white)'
                          }}>
                            {d.nombre}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="cyber-button" onClick={() => handleEdit(user)}>Editar</button>
                  <button 
                    className="cyber-button" 
                    onClick={() => handleDelete(user.id)}
                    style={{ borderColor: 'var(--cyber-red)', color: 'var(--cyber-red)' }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'disciplinas' && (
        <AdminDisciplinas />
      )}
    </div>
  );
}

function AdminDisciplinas() {
  const dispatch = useAppDispatch();
  const disciplinas = useAppSelector(state => state.disciplinas.disciplinas);
  const usuarios = useAppSelector(state => state.usuarios.usuarios);
  const [showForm, setShowForm] = useState(false);
  const [nombre, setNombre] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(addDisciplina({
      id: Date.now().toString(),
      nombre,
      profesorIds: [],
    }));
    setNombre('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar disciplina?')) {
      dispatch(deleteDisciplina(id));
    }
  };

  const toggleProfesor = (discId: string, profesorId: string, tiene: boolean) => {
    if (tiene) {
      dispatch(removeProfesor({ disciplinaId: discId, profesorId }));
    } else {
      dispatch(assignProfesor({ disciplinaId: discId, profesorId }));
    }
  };

  const profesores = usuarios.filter(u => u.rol === 'profesor');

  return (
    <div>
      {!showForm ? (
        <button className="cyber-button" onClick={() => setShowForm(true)} style={{ marginBottom: '2rem' }}>
          + Nueva Disciplina
        </button>
      ) : (
        <div className="cyber-box" style={{ marginBottom: '2rem', maxWidth: '500px' }}>
          <h3 className="cyber-title" style={{ marginBottom: '1rem' }}>Nueva Disciplina</h3>
          <form onSubmit={handleCreate}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                Nombre
              </label>
              <input
                type="text"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                className="cyber-input"
                style={{ width: '100%' }}
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="cyber-button">Crear</button>
              <button type="button" className="cyber-button" onClick={() => setShowForm(false)}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {disciplinas.map(disc => (
          <div key={disc.id} className="cyber-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--cyber-white)', fontSize: '1.2rem' }}>{disc.nombre}</span>
              <button 
                className="cyber-button"
                onClick={() => handleDelete(disc.id)}
                style={{ borderColor: 'var(--cyber-red)', color: 'var(--cyber-red)' }}
              >
                Eliminar
              </button>
            </div>
            <div>
              <span style={{ color: 'var(--cyber-gray)', fontSize: '0.9rem' }}>Profesores asignados: </span>
              {disc.profesorIds.length === 0 ? (
                <span style={{ color: 'var(--cyber-gray)', fontSize: '0.9rem' }}>Ninguno</span>
              ) : (
                disc.profesorIds.map(pid => {
                  const prof = usuarios.find(u => u.id === pid);
                  return prof ? (
                    <span key={pid} style={{ 
                      background: 'var(--cyber-gray)', 
                      padding: '0.2rem 0.5rem', 
                      marginLeft: '0.5rem',
                      fontSize: '0.8rem',
                      color: 'var(--cyber-white)'
                    }}>
                      {prof.nombre}
                    </span>
                  ) : null;
                })
              )}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <span style={{ color: 'var(--cyber-gray)', fontSize: '0.9rem' }}>Asignar/Quitar: </span>
              {profesores.map(prof => {
                const tiene = disc.profesorIds.includes(prof.id);
                return (
                  <button
                    key={prof.id}
                    className="cyber-button"
                    onClick={() => toggleProfesor(disc.id, prof.id, tiene)}
                    style={{ 
                      marginLeft: '0.5rem', 
                      fontSize: '0.8rem',
                      background: tiene ? 'var(--cyber-red)' : 'var(--cyber-dark)',
                      color: tiene ? 'var(--cyber-black)' : 'var(--cyber-red)',
                    }}
                  >
                    {tiene ? '✕' : '+'} {prof.nombre}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}