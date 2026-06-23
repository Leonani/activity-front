import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/alumnos');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-rpg-darker">
      <div className="w-full max-w-md">
        <div className="bg-rpg-card border border-rpg-border rounded-lg p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rpg-emerald/20 border-2 border-rpg-emerald flex items-center justify-center text-2xl font-bold text-rpg-emerald"
                 style={{ boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}>
              AR
            </div>
            <h1 className="text-2xl font-bold text-rpg-emerald tracking-wider uppercase"
                style={{ textShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}>
              Activity Roller
            </h1>
            <p className="text-rpg-muted mt-2 text-sm">Sistema de Seguimiento Deportivo</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)}
                   placeholder="tu@email.com" required />
            <Input label="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)}
                   placeholder="••••••••" required />

            {error && (
              <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2">
                <p className="text-rpg-red text-sm">{error}</p>
              </div>
            )}

            <Button type="submit" variant="solid" disabled={loading} className="w-full">
              {loading ? 'Ingresando...' : 'Iniciar Sesión'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
