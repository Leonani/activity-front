import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArbolHabilidades } from '../components/Ficha/ArbolHabilidades';
import { PerfilPsicologico } from '../components/Ficha/PerfilPsicologico';
import { Button } from '../components/ui/Button';

export function VistaAlumno() {
  const { id } = useParams();
  const { rol, usuario } = useAuth();
  const navigate = useNavigate();
  const editable = rol === 'admin' || rol === 'profesor';

  if (rol === 'alumno') return <Navigate to="/mi-perfil" />;

  if (!id) {
    return (
      <div className="text-center py-12">
        <p className="text-rpg-red mb-4">ID de alumno no válido</p>
        <Button variant="cyan" onClick={() => navigate('/alumnos')}>Volver</Button>
      </div>
    );
  }

  return (
    <div>
      <Button variant="cyan" onClick={() => navigate('/alumnos')} className="mb-4">
        ← Volver
      </Button>

      <ArbolHabilidades alumnoId={id} />
      <PerfilPsicologico editable={editable} />
    </div>
  );
}
