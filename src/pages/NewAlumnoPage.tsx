import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { addAlumno, addInscripcion } from '@/store/slices/alumnosSlice';
import type { Nivel } from '@/types';

export function NewAlumnoPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const usuario = useAppSelector(state => state.auth.usuario);
  const disciplinas = useAppSelector(state => state.disciplinas.disciplinas);

  const [nombre, setNombre] = useState('');
  const [dni, setDni] = useState('');
  const [edad, setEdad] = useState<number>(0);
  const [selectedDisciplinas, setSelectedDisciplinas] = useState<string[]>([]);
  const [selectedNivel, setSelectedNivel] = useState<Nivel>('principiante');

  const misDisciplinas = usuario?.rol === 'admin'
    ? disciplinas
    : disciplinas.filter(d => d.profesorIds.includes(usuario?.id || ''));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const id = Date.now().toString();
    
    dispatch(addAlumno({
      id,
      nombre,
      dni,
      edad,
      inscripciones: {},
    }));

    if (selectedDisciplinas.length > 0) {
      selectedDisciplinas.forEach(discId => {
        dispatch(addInscripcion({
          alumnoId: id,
          inscripcion: {
            disciplinaId: discId,
            nivel: selectedNivel,
            evaluaciones: {},
          },
        }));
      });
    }

    navigate(`/alumno/${id}`);
  };

  const toggleDisciplina = (discId: string) => {
    setSelectedDisciplinas(prev => 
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

      <div className="cyber-box" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="cyber-title" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          Nuevo Alumno
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
              Nombre *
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

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
              DNI *
            </label>
            <input
              type="text"
              value={dni}
              onChange={e => setDni(e.target.value)}
              className="cyber-input"
              style={{ width: '100%' }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
              Edad *
            </label>
            <input
              type="number"
              value={edad}
              onChange={e => setEdad(parseInt(e.target.value) || 0)}
              className="cyber-input"
              style={{ width: '100px' }}
              min="1"
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
              Disciplinas
            </label>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {misDisciplinas.map(disc => (
                <button
                  key={disc.id}
                  type="button"
                  className="cyber-button"
                  onClick={() => toggleDisciplina(disc.id)}
                  style={{
                    background: selectedDisciplinas.includes(disc.id) ? 'var(--cyber-red)' : 'var(--cyber-dark)',
                    color: selectedDisciplinas.includes(disc.id) ? 'var(--cyber-black)' : 'var(--cyber-red)',
                  }}
                >
                  {disc.nombre}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cyber-white)' }}>
              Nivel Inicial
            </label>
            <select
              value={selectedNivel}
              onChange={e => setSelectedNivel(e.target.value as Nivel)}
              className="cyber-input"
              style={{ width: '200px' }}
            >
              <option value="principiante">Principiante</option>
              <option value="intermedio">Intermedio</option>
              <option value="avanzado">Avanzado</option>
            </select>
          </div>

          <button type="submit" className="cyber-button" style={{ width: '100%' }}>
            Crear Alumno
          </button>
        </form>
      </div>
    </div>
  );
}