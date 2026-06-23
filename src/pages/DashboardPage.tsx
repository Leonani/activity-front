import { useState } from 'react';
import { useAppSelector } from '@/hooks/useRedux';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
  const navigate = useNavigate();
  const usuario = useAppSelector(state => state.auth.usuario);
  const disciplinas = useAppSelector(state => state.disciplinas.disciplinas);
  const alumnos = useAppSelector(state => state.alumnos.alumnos);
  
  const [filtroDisciplina, setFiltroDisciplina] = useState<string>('');

  const misDisciplinas = usuario?.rol === 'admin' 
    ? disciplinas 
    : disciplinas.filter(d => d.profesorIds.includes(usuario?.id || ''));

  const filteredAlumnos = filtroDisciplina 
    ? alumnos.filter(a => a.inscripciones[filtroDisciplina])
    : alumnos;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 className="cyber-title">Dashboard</h2>
        <button className="cyber-button" onClick={() => navigate('/alumno/nuevo')}>
          + Nuevo Alumno
        </button>
      </div>

      <div className="cyber-box" style={{ marginBottom: '2rem' }}>
        <label style={{ color: 'var(--cyber-white)', marginRight: '1rem' }}>Filtrar por disciplina:</label>
        <select 
          value={filtroDisciplina} 
          onChange={e => setFiltroDisciplina(e.target.value)}
          className="cyber-input"
        >
          <option value="">Todas las disciplinas</option>
          {misDisciplinas.map(d => (
            <option key={d.id} value={d.id}>{d.nombre}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredAlumnos.length === 0 ? (
          <div className="cyber-box" style={{ textAlign: 'center', color: 'var(--cyber-gray)' }}>
            No hay alumnos registrados
          </div>
        ) : (
          filteredAlumnos.map(alumno => (
            <div key={alumno.id} className="cyber-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: 'var(--cyber-white)', margin: 0 }}>{alumno.nombre}</h3>
                <p style={{ color: 'var(--cyber-gray)', margin: '0.25rem 0', fontSize: '0.9rem' }}>
                  DNI: {alumno.dni} | Edad: {alumno.edad} años
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {Object.entries(alumno.inscripciones).map(([discId, insp]) => {
                    const disc = disciplinas.find(d => d.id === discId);
                    return disc ? (
                      <span key={discId} style={{ 
                        background: 'var(--cyber-gray)', 
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.75rem',
                        color: 'var(--cyber-white)'
                      }}>
                        {disc.nombre}: {insp.nivel}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
              <button 
                className="cyber-button" 
                onClick={() => navigate(`/alumno/${alumno.id}`)}
              >
                Ver Ficha
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}