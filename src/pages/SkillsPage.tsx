import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { addHabilidad, deleteHabilidad, updateHabilidad } from '@/store/slices/habilidadesSlice';
import type { Habilidad } from '@/types';

export function SkillsPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const usuario = useAppSelector(state => state.auth.usuario);
  const disciplinas = useAppSelector(state => state.disciplinas.disciplinas);
  const habilidades = useAppSelector(state => state.habilidades.habilidades);
  
  const [selectedDisciplina, setSelectedDisciplina] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [editNombre, setEditNombre] = useState('');

  if (!usuario || usuario.rol === 'alumno') {
    return (
      <div className="cyber-box-highlight">
        <p style={{ color: 'var(--cyber-red)' }}>Acceso denegado.</p>
        <button className="cyber-button" onClick={() => navigate('/dashboard')}>
          ← Volver
        </button>
      </div>
    );
  }

  const misDisciplinas = usuario.rol === 'admin'
    ? disciplinas
    : disciplinas.filter(d => d.profesorIds.includes(usuario.id));

  const filteredSkills = selectedDisciplina
    ? habilidades.filter(h => h.disciplinaId === selectedDisciplina && (usuario.rol === 'admin' || h.profesorId === usuario.id))
    : habilidades.filter(h => usuario.rol === 'admin' || h.profesorId === usuario.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDisciplina || !nombre.trim()) return;
    
    dispatch(addHabilidad({
      id: Date.now().toString(),
      disciplinaId: selectedDisciplina,
      profesorId: usuario.id,
      nombre: nombre.trim(),
    }));
    setNombre('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar habilidad?')) {
      dispatch(deleteHabilidad(id));
    }
  };

  const handleEditStart = (hab: Habilidad) => {
    setEditandoId(hab.id);
    setEditNombre(hab.nombre);
  };

  const handleEditSave = (hab: Habilidad) => {
    if (!editNombre.trim()) return;
    dispatch(updateHabilidad({
      ...hab,
      nombre: editNombre.trim(),
    }));
    setEditandoId(null);
    setEditNombre('');
  };

  const handleEditCancel = () => {
    setEditandoId(null);
    setEditNombre('');
  };

  return (
    <div>
      <button 
        className="cyber-button cyber-button-cyan" 
        onClick={() => navigate('/dashboard')}
        style={{ marginBottom: '1rem' }}
      >
        ← Volver
      </button>

      <div className="cyber-box-highlight" style={{ marginBottom: '2rem' }}>
        <h2 className="cyber-title">Gestión de Habilidades</h2>
        <p style={{ color: 'var(--cyber-gray)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
          Crea, edita y elimina las habilidades que evaluarás en tus alumnos
        </p>
      </div>

      <div className="cyber-box" style={{ marginBottom: '2rem' }}>
        <label style={{ color: 'var(--cyber-white)', marginRight: '1rem' }}>Filtrar por disciplina:</label>
        <select 
          value={selectedDisciplina} 
          onChange={e => setSelectedDisciplina(e.target.value)}
          className="cyber-input"
          style={{ minWidth: '200px' }}
        >
          <option value="">Todas mis disciplinas</option>
          {misDisciplinas.map(d => (
            <option key={d.id} value={d.id}>{d.nombre}</option>
          ))}
        </select>
      </div>

      {!showForm ? (
        <button 
          className="cyber-button cyber-button-cyan" 
          onClick={() => setShowForm(true)}
          disabled={!selectedDisciplina}
          style={{ marginBottom: '2rem', opacity: selectedDisciplina ? 1 : 0.5 }}
        >
          + Nueva Habilidad
        </button>
      ) : (
        <div className="cyber-box" style={{ marginBottom: '2rem', maxWidth: '500px' }}>
          <h3 className="cyber-title" style={{ marginBottom: '1rem' }}>Nueva Habilidad</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
                Nombre de la Habilidad
              </label>
              <input
                type="text"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                className="cyber-input"
                style={{ width: '100%' }}
                placeholder="Ej: Frenado en curva, Slalom básico..."
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="cyber-button cyber-button-cyan">Crear</button>
              <button type="button" className="cyber-button" onClick={() => setShowForm(false)}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredSkills.length === 0 ? (
          <div className="cyber-box" style={{ textAlign: 'center', color: 'var(--cyber-gray)' }}>
            {selectedDisciplina 
              ? 'No hay habilidades para esta disciplina. ¡Crea una!'
              : 'No hay habilidades definidas'}
          </div>
        ) : (
          filteredSkills.map(hab => {
            const disc = disciplinas.find(d => d.id === hab.disciplinaId);
            return (
              <div key={hab.id} className="cyber-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  {editandoId === hab.id ? (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        type="text"
                        value={editNombre}
                        onChange={e => setEditNombre(e.target.value)}
                        className="cyber-input"
                        style={{ flex: 1 }}
                        autoFocus
                      />
                      <button 
                        className="cyber-button cyber-button-green"
                        onClick={() => handleEditSave(hab)}
                      >
                        ✓
                      </button>
                      <button 
                        className="cyber-button"
                        onClick={handleEditCancel}
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <>
                      <span style={{ color: 'var(--cyber-cyan)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                        {hab.nombre}
                      </span>
                      {disc && (
                        <span style={{ color: 'var(--cyber-yellow)', marginLeft: '1rem', fontSize: '0.85rem' }}>
                          [{disc.nombre}]
                        </span>
                      )}
                    </>
                  )}
                </div>
                {editandoId !== hab.id && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="cyber-button"
                      onClick={() => handleEditStart(hab)}
                      style={{ borderColor: 'var(--cyber-cyan)', color: 'var(--cyber-cyan)' }}
                    >
                      Editar
                    </button>
                    <button 
                      className="cyber-button"
                      onClick={() => handleDelete(hab.id)}
                      style={{ borderColor: 'var(--cyber-red)', color: 'var(--cyber-red)' }}
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}