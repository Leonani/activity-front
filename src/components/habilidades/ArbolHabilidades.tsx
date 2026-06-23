import { useState, useEffect, useCallback } from 'react';
import { useAppSelector } from '@/hooks/useRedux';
import { api } from '@/services/api';
import { NodoHabilidad } from './NodoHabilidad';
import type { HabilidadNodo } from '@/types';

interface Props {
  alumnoId: string;
}

function generarId(): string {
  return `nodo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function actualizarNodoEnArbol(nodos: HabilidadNodo[], id: string, cambios: Partial<HabilidadNodo>): HabilidadNodo[] {
  return nodos.map(nodo => {
    if (nodo.id === id) {
      return { ...nodo, ...cambios };
    }
    if (nodo.hijos && nodo.hijos.length > 0) {
      return { ...nodo, hijos: actualizarNodoEnArbol(nodo.hijos, id, cambios) };
    }
    return nodo;
  });
}

function agregarHijoEnArbol(nodos: HabilidadNodo[], parentId: string, nuevo: HabilidadNodo): HabilidadNodo[] {
  return nodos.map(nodo => {
    if (nodo.id === parentId) {
      return { ...nodo, hijos: [...(nodo.hijos || []), nuevo] };
    }
    if (nodo.hijos && nodo.hijos.length > 0) {
      return { ...nodo, hijos: agregarHijoEnArbol(nodo.hijos, parentId, nuevo) };
    }
    return nodo;
  });
}

export function ArbolHabilidades({ alumnoId }: Props) {
  const [arbol, setArbol] = useState<HabilidadNodo[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [alumnoNombre, setAlumnoNombre] = useState('');
  const usuario = useAppSelector(state => state.auth.usuario);
  const esProfesor = usuario?.rol === 'admin' || usuario?.rol === 'profesor';

  const cargarArbol = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.obtenerArbol(alumnoId);
      setArbol(data.arbolHabilidades || []);
      setAlumnoNombre(data.nombre);
    } catch (err: any) {
      setError(err.message || 'Error al cargar el árbol');
    } finally {
      setLoading(false);
    }
  }, [alumnoId]);

  useEffect(() => {
    cargarArbol();
  }, [cargarArbol]);

  const handleExpChange = (id: string, expActual: number) => {
    setArbol(prev => actualizarNodoEnArbol(prev, id, { expActual }));
  };

  const handleAddSubRama = (parentId: string) => {
    const nombre = prompt('Nombre de la nueva sub-rama:');
    if (!nombre || !nombre.trim()) return;

    const nuevo: HabilidadNodo = {
      id: generarId(),
      nombre: nombre.trim(),
      expActual: 0,
      expMaxima: 100,
      hijos: [],
    };

    setArbol(prev => agregarHijoEnArbol(prev, parentId, nuevo));
  };

  const handleAddRamaRaiz = () => {
    const nombre = prompt('Nombre de la nueva rama principal:');
    if (!nombre || !nombre.trim()) return;

    const nuevo: HabilidadNodo = {
      id: generarId(),
      nombre: nombre.trim(),
      expActual: 0,
      expMaxima: 100,
      hijos: [],
    };

    setArbol(prev => [...prev, nuevo]);
  };

  const handleGuardar = async () => {
    try {
      setSaving(true);
      setError('');
      setSuccessMsg('');
      await api.actualizarArbol(alumnoId, arbol);
      setSuccessMsg('Árbol guardado exitosamente');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-rpg-muted animate-pulse">Cargando ficha del alumno...</p>
      </div>
    );
  }

  if (error && arbol.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-rpg-red mb-4">{error}</p>
        <button
          onClick={cargarArbol}
          className="px-4 py-2 border border-rpg-emerald text-rpg-emerald rounded hover:bg-rpg-emerald/10 transition-all uppercase tracking-wider text-sm"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-rpg-emerald uppercase tracking-wider"
              style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}>
            {alumnoNombre}
          </h1>
          <p className="text-rpg-muted text-sm mt-1">Ficha de personaje</p>
        </div>

        {esProfesor && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddRamaRaiz}
              className="px-4 py-2 border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider text-sm"
            >
              + Rama Principal
            </button>
            <button
              onClick={handleGuardar}
              disabled={saving}
              className="px-6 py-2 bg-rpg-emerald text-white rounded hover:bg-emerald-600 transition-all uppercase tracking-wider text-sm disabled:opacity-50"
              style={{ boxShadow: saving ? 'none' : '0 0 15px rgba(16, 185, 129, 0.3)' }}
            >
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2 mb-4">
          <p className="text-rpg-red text-sm">{error}</p>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-900/30 border border-rpg-emerald/50 rounded px-4 py-2 mb-4">
          <p className="text-rpg-emerald text-sm">{successMsg}</p>
        </div>
      )}

      {arbol.length === 0 ? (
        <div className="text-center py-12 bg-rpg-card border border-rpg-border rounded-lg">
          <p className="text-rpg-muted mb-4">Este alumno aún no tiene habilidades asignadas.</p>
          {esProfesor && (
            <button
              onClick={handleAddRamaRaiz}
              className="px-4 py-2 border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider text-sm"
            >
              Crear Primera Rama
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {arbol.map(rama => (
            <NodoHabilidad
              key={rama.id}
              nodo={rama}
              esProfesor={esProfesor}
              onExpChange={handleExpChange}
              onAddSubRama={handleAddSubRama}
              nivel={0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
