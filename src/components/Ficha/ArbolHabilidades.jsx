import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';
import { PerfilHeader } from './PerfilHeader';
import { NodoHabilidad } from './NodoHabilidad';
import { Button } from '../ui/Button';

function generarId() {
  return `nodo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function actualizarNodoEnArbol(nodos, id, cambios) {
  return nodos.map(nodo => {
    if (nodo.id === id) return { ...nodo, ...cambios };
    if (nodo.hijos?.length) return { ...nodo, hijos: actualizarNodoEnArbol(nodo.hijos, id, cambios) };
    return nodo;
  });
}

function agregarHijoEnArbol(nodos, parentId, nuevo) {
  return nodos.map(nodo => {
    if (nodo.id === parentId) return { ...nodo, hijos: [...(nodo.hijos || []), nuevo] };
    if (nodo.hijos?.length) return { ...nodo, hijos: agregarHijoEnArbol(nodo.hijos, parentId, nuevo) };
    return nodo;
  });
}

export function ArbolHabilidades({ alumnoId }) {
  const { rol } = useAuth();
  const [arbol, setArbol] = useState([]);
  const [alumnoNombre, setAlumnoNombre] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const editable = rol === 'admin' || rol === 'profesor';

  const cargarArbol = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.obtenerArbol(alumnoId);
      setArbol(data.arbolHabilidades || []);
      setAlumnoNombre(data.nombre);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [alumnoId]);

  useEffect(() => { cargarArbol(); }, [cargarArbol]);

  const handleExpChange = (id, expActual) => setArbol(prev => actualizarNodoEnArbol(prev, id, { expActual }));

  const handleAddSubRama = (parentId) => {
    const nombre = prompt('Nombre de la nueva sub-rama:');
    if (!nombre?.trim()) return;
    setArbol(prev => agregarHijoEnArbol(prev, parentId, {
      id: generarId(), nombre: nombre.trim(), expActual: 0, expMaxima: 100, hijos: [],
    }));
  };

  const handleAddRamaRaiz = () => {
    const nombre = prompt('Nombre de la nueva rama principal:');
    if (!nombre?.trim()) return;
    setArbol(prev => [...prev, {
      id: generarId(), nombre: nombre.trim(), expActual: 0, expMaxima: 100, hijos: [],
    }]);
  };

  const handleGuardar = async () => {
    try {
      setSaving(true);
      setError('');
      setSuccessMsg('');
      await api.actualizarArbol(alumnoId, arbol);
      setSuccessMsg('Árbol guardado exitosamente');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-12"><p className="text-rpg-muted animate-pulse">Cargando...</p></div>;

  return (
    <div>
      <PerfilHeader nombre={alumnoNombre} arbolHabilidades={arbol} />

      {error && <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2 mb-4"><p className="text-rpg-red text-sm">{error}</p></div>}
      {successMsg && <div className="bg-emerald-900/30 border border-rpg-emerald/50 rounded px-4 py-2 mb-4"><p className="text-rpg-emerald text-sm">{successMsg}</p></div>}

      {editable && (
        <div className="flex items-center gap-3 mb-6">
          <Button variant="cyan" onClick={handleAddRamaRaiz}>+ Rama Principal</Button>
          <Button variant="solid" onClick={handleGuardar} disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </div>
      )}

      {arbol.length === 0 ? (
        <div className="text-center py-12 bg-rpg-card border border-rpg-border rounded-lg">
          <p className="text-rpg-muted mb-4">Sin habilidades aún.</p>
          {editable && <Button variant="cyan" onClick={handleAddRamaRaiz}>Crear Primera Rama</Button>}
        </div>
      ) : (
        <div className="space-y-2">
          {arbol.map(rama => (
            <NodoHabilidad key={rama.id} nodo={rama} editable={editable}
                           onExpChange={handleExpChange} onAddSubRama={handleAddSubRama} nivel={0} />
          ))}
        </div>
      )}
    </div>
  );
}
