import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, Usuario } from '@/types';

const token = localStorage.getItem('token');
let usuarioInicial: Usuario | null = null;
try {
  const stored = localStorage.getItem('usuario');
  if (stored) usuarioInicial = JSON.parse(stored);
} catch {}

const initialState: AuthState = {
  usuario: usuarioInicial,
  token,
  isAuthenticated: !!token,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{ token: string; usuario: Usuario }>) => {
      state.token = action.payload.token;
      state.usuario = action.payload.usuario;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('usuario', JSON.stringify(action.payload.usuario));
    },
    logout: (state) => {
      state.token = null;
      state.usuario = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
