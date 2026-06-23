const API_BASE = 'http://localhost:4000/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Error en la solicitud');
  }

  return data;
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; usuario: { _id: string; nombre: string; email: string; rol: string } }>(
      '/usuarios/login',
      { method: 'POST', body: JSON.stringify({ email, password }) }
    ),

  registrar: (data: { nombre: string; email: string; password: string; rol: string }) =>
    request('/usuarios/registro', { method: 'POST', body: JSON.stringify(data) }),

  obtenerArbol: (alumnoId: string) =>
    request<{ _id: string; nombre: string; email: string; rol: string; arbolHabilidades: any[] }>(
      `/habilidades/alumno/${alumnoId}`
    ),

  actualizarArbol: (alumnoId: string, arbolHabilidades: any[]) =>
    request<{ mensaje: string; arbolHabilidades: any[] }>(
      `/habilidades/alumno/${alumnoId}/arbol`,
      { method: 'PUT', body: JSON.stringify({ arbolHabilidades }) }
    ),
};
