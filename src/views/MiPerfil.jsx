import { useAuth } from '../context/AuthContext';
import { ArbolHabilidades } from '../components/Ficha/ArbolHabilidades';
import { PerfilPsicologico } from '../components/Ficha/PerfilPsicologico';

export function MiPerfil() {
  const { usuario } = useAuth();

  return (
    <div>
      <ArbolHabilidades alumnoId={usuario.id} />
      <PerfilPsicologico editable={false} />
    </div>
  );
}
