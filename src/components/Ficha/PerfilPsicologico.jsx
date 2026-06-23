import { useState } from 'react';

const RASGOS = [
  { id: 'ansiedad', labelIzq: 'Ansioso', labelDer: 'Tranquilo', color: '#ef4444' },
  { id: 'confianza', labelIzq: 'Inseguro', labelDer: 'Confiado', color: '#eab308' },
  { id: 'concentracion', labelIzq: 'Distraído', labelDer: 'Enfocado', color: '#06b6d4' },
  { id: 'motivacion', labelIzq: 'Desmotivado', labelDer: 'Motivado', color: '#10b981' },
  { id: 'disciplina', labelIzq: 'Inconstante', labelDer: 'Disciplinado', color: '#8b5cf6' },
];

export function PerfilPsicologico({ editable, valores, onChange }) {
  const [local, setLocal] = useState(valores || {});
  const [editando, setEditando] = useState(false);

  const handleChange = (id, value) => {
    const updated = { ...local, [id]: parseInt(value) };
    setLocal(updated);
    if (onChange) onChange(updated);
  };

  return (
    <div className="bg-rpg-card border border-rpg-border rounded-lg p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-rpg-cyan uppercase tracking-wider"
            style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.3)' }}>
          Perfil Psicológico
        </h2>
        {editable && (
          <button onClick={() => setEditando(!editando)}
                  className="px-3 py-1 text-xs border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider">
            {editando ? 'Cerrar' : 'Editar'}
          </button>
        )}
      </div>

      <div className="space-y-5">
        {RASGOS.map(r => {
          const valor = local[r.id] ?? 50;
          return (
            <div key={r.id}>
              <div className="flex justify-between text-xs text-slate-400 font-semibold mb-1.5">
                <span>{r.labelIzq}</span>
                <span>{r.labelDer}</span>
              </div>
              {editando ? (
                <input type="range" min={0} max={100} value={valor}
                       onChange={e => handleChange(r.id, e.target.value)}
                       className="w-full accent-amber-500" />
              ) : (
                <div className="relative h-2 bg-rpg-darker rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-300"
                       style={{ width: `${valor}%`, background: r.color, boxShadow: `0 0 6px ${r.color}` }} />
                  <div className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-amber-400 border-2 border-amber-300 rotate-45"
                       style={{
                         left: `calc(${valor}% - 7px)`,
                         boxShadow: '0 0 10px rgba(234, 179, 8, 0.6)',
                       }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
