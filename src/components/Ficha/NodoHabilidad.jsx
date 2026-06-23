import { useState } from 'react';
import { ProgressBar } from '../ui/ProgressBar';

export function NodoHabilidad({ nodo, modoEdicion, onExpChange, onAddSubRama, nivel = 0 }) {
  const [isOpen, setIsOpen] = useState(true);
  const tieneHijos = nodo.hijos && nodo.hijos.length > 0;

  return (
    <div className="ml-4 border-l-2 border-slate-700 pl-4 py-2">
      <div className="bg-[#1e293b] border border-slate-700/50 rounded-lg p-4 hover:border-emerald-500/30 transition-all">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {tieneHijos && (
              <button onClick={() => setIsOpen(!isOpen)}
                      className="text-slate-400 hover:text-slate-200 transition-colors text-sm w-5">
                {isOpen ? '▼' : '▶'}
              </button>
            )}
            <span className="text-slate-200 font-semibold truncate">{nodo.nombre}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-48">
            <ProgressBar value={nodo.expActual} max={nodo.expMaxima} showLabel />
          </div>

          {modoEdicion && (
            <div className="flex items-center gap-2 shrink-0">
              <input type="range" min={0} max={nodo.expMaxima} value={nodo.expActual}
                     onChange={e => onExpChange(nodo.id, parseInt(e.target.value))}
                     className="w-24 accent-emerald-500" />
              <button onClick={() => onAddSubRama(nodo.id)}
                      className="px-2 py-1 text-xs border border-amber-500 text-amber-400 rounded hover:bg-amber-500/10 transition-all uppercase tracking-wider whitespace-nowrap">
                + Sub-rama
              </button>
            </div>
          )}
        </div>
      </div>

      {isOpen && tieneHijos && (
        <div className="mt-1">
          {nodo.hijos.map(hijo => (
            <NodoHabilidad key={hijo.id} nodo={hijo} modoEdicion={modoEdicion}
                           onExpChange={onExpChange} onAddSubRama={onAddSubRama} nivel={nivel + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
