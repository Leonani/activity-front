import { useState } from 'react';
import type { HabilidadNodo } from '@/types';

interface Props {
  nodo: HabilidadNodo;
  esProfesor: boolean;
  onExpChange: (id: string, expActual: number) => void;
  onAddSubRama: (parentId: string) => void;
  nivel: number;
}

function getExpColor(porcentaje: number): string {
  if (porcentaje >= 80) return '#10b981';
  if (porcentaje >= 50) return '#eab308';
  if (porcentaje >= 25) return '#f97316';
  return '#ef4444';
}

export function NodoHabilidad({ nodo, esProfesor, onExpChange, onAddSubRama, nivel }: Props) {
  const [isOpen, setIsOpen] = useState(true);
  const porcentaje = nodo.expMaxima > 0 ? Math.round((nodo.expActual / nodo.expMaxima) * 100) : 0;
  const color = getExpColor(porcentaje);
  const tieneHijos = nodo.hijos && nodo.hijos.length > 0;

  return (
    <div className="ml-4 border-l-2 border-rpg-border pl-4 py-2" style={{ borderLeftColor: nivel === 0 ? '#10b981' : '#334155' }}>
      <div className="bg-rpg-card border border-rpg-border rounded-lg p-4 hover:border-rpg-emerald/30 transition-all">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {tieneHijos && (
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-rpg-muted hover:text-rpg-text transition-colors text-sm w-5"
              >
                {isOpen ? '▼' : '▶'}
              </button>
            )}
            <span className="text-rpg-text font-semibold truncate">{nodo.nombre}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="w-32 bg-rpg-darker rounded-full h-2 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(porcentaje, 100)}%`,
                  background: color,
                  boxShadow: `0 0 8px ${color}`,
                }}
              />
            </div>
            <span className="text-sm font-bold min-w-[4rem] text-right" style={{ color }}>
              {nodo.expActual}/{nodo.expMaxima}
            </span>
          </div>

          {esProfesor && (
            <div className="flex items-center gap-2 shrink-0">
              <input
                type="range"
                min={0}
                max={nodo.expMaxima}
                value={nodo.expActual}
                onChange={e => onExpChange(nodo.id, parseInt(e.target.value))}
                className="w-24"
              />
              <button
                onClick={() => onAddSubRama(nodo.id)}
                className="px-2 py-1 text-xs border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider whitespace-nowrap"
              >
                + Sub-rama
              </button>
            </div>
          )}
        </div>
      </div>

      {isOpen && tieneHijos && (
        <div className="mt-1">
          {nodo.hijos.map(hijo => (
            <NodoHabilidad
              key={hijo.id}
              nodo={hijo}
              esProfesor={esProfesor}
              onExpChange={onExpChange}
              onAddSubRama={onAddSubRama}
              nivel={nivel + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
