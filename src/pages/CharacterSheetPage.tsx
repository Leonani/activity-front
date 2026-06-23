import { useParams, useNavigate } from 'react-router-dom';
import { ArbolHabilidades } from '@/components/habilidades/ArbolHabilidades';

export function CharacterSheetPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) {
    return (
      <div className="text-center py-12">
        <p className="text-rpg-red mb-4">ID de alumno no válido</p>
        <button
          className="px-4 py-2 border border-rpg-emerald text-rpg-emerald rounded hover:bg-rpg-emerald/10 transition-all uppercase tracking-wider text-sm"
          onClick={() => navigate('/dashboard')}
        >
          Volver al Dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate('/dashboard')}
        className="mb-4 px-4 py-2 border border-rpg-cyan text-rpg-cyan rounded hover:bg-rpg-cyan/10 transition-all uppercase tracking-wider text-sm"
      >
        ← Volver al Dashboard
      </button>

      <ArbolHabilidades alumnoId={id} />
    </div>
  );
}
