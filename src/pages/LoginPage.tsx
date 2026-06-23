import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useRedux';
import { loginSuccess } from '@/store/slices/authSlice';
import { api } from '@/services/api';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await api.login(email, password);
      const usuario = { ...data.usuario, id: data.usuario._id } as any;
      dispatch(loginSuccess({ token: data.token, usuario }));
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-rpg-darker">
      <div className="w-full max-w-md">
        <div className="bg-rpg-card border border-rpg-border rounded-lg p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-rpg-emerald tracking-wider uppercase"
                style={{ textShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}>
              Activity Roller
            </h1>
            <p className="text-rpg-muted mt-2 text-sm">Sistema de Seguimiento Deportivo</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-rpg-text mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-rpg-darker border border-rpg-border rounded px-4 py-2.5 text-rpg-text placeholder:text-rpg-muted focus:border-rpg-emerald focus:outline-none focus:shadow-neon transition-all"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-rpg-text mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-rpg-darker border border-rpg-border rounded px-4 py-2.5 text-rpg-text placeholder:text-rpg-muted focus:border-rpg-emerald focus:outline-none focus:shadow-neon transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/30 border border-rpg-red/50 rounded px-4 py-2">
                <p className="text-rpg-red text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rpg-emerald hover:bg-emerald-600 text-white font-semibold py-2.5 rounded transition-all disabled:opacity-50 uppercase tracking-wider text-sm"
              style={{ boxShadow: loading ? 'none' : '0 0 15px rgba(16, 185, 129, 0.4)' }}
            >
              {loading ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
