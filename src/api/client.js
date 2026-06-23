const API_BASE = 'http://localhost:4000/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    if (res.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/';
    }
    throw new Error(data.error || 'Error en la solicitud');
  }
  return data;
}

export const api = {
  login: (email, password) =>
    request('/usuarios/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  registrar: (data) =>
    request('/usuarios/registro', { method: 'POST', body: JSON.stringify(data) }),

  obtenerArbol: (alumnoId) =>
    request(`/habilidades/alumno/${alumnoId}`),

  actualizarArbol: (alumnoId, arbolHabilidades) =>
    request(`/habilidades/alumno/${alumnoId}/arbol`, { method: 'PUT', body: JSON.stringify({ arbolHabilidades }) }),

  obtenerAlumnos: () =>
    request('/usuarios?rol=alumno'),

  obtenerProfesores: () =>
    request('/usuarios?rol=profesor'),
};
