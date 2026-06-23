import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { UsuariosState, Usuario } from '@/types';

const initialState: UsuariosState = {
  usuarios: [
    {
      id: '1',
      nombre: 'Admin',
      password: 'admin123',
      rol: 'admin',
    },
    {
      id: '2',
      nombre: 'Martín',
      password: 'martin123',
      rol: 'profesor',
    },
    {
      id: '3',
      nombre: 'Luciana',
      password: 'luciana123',
      rol: 'profesor',
    },
    {
      id: '4',
      nombre: 'Diego',
      password: 'diego123',
      rol: 'profesor',
    },
    {
      id: '5',
      nombre: 'Sofía',
      password: 'sofia123',
      rol: 'profesor',
    },
  ],
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState,
  reducers: {
    addUsuario: (state, action: PayloadAction<Usuario>) => {
      state.usuarios.push(action.payload);
    },
    updateUsuario: (state, action: PayloadAction<Usuario>) => {
      const index = state.usuarios.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.usuarios[index] = action.payload;
      }
    },
    deleteUsuario: (state, action: PayloadAction<string>) => {
      state.usuarios = state.usuarios.filter(u => u.id !== action.payload);
    },
  },
});

export const { addUsuario, updateUsuario, deleteUsuario } = usuariosSlice.actions;
export default usuariosSlice.reducer;