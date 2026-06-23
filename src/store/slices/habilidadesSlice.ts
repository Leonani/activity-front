import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { HabilidadesState, Habilidad } from '@/types';

const initialState: HabilidadesState = {
  habilidades: [],
};

const habilidadesSlice = createSlice({
  name: 'habilidades',
  initialState,
  reducers: {
    addHabilidad: (state, action: PayloadAction<Habilidad>) => {
      state.habilidades.push(action.payload);
    },
    updateHabilidad: (state, action: PayloadAction<Habilidad>) => {
      const index = state.habilidades.findIndex(h => h.id === action.payload.id);
      if (index !== -1) {
        state.habilidades[index] = action.payload;
      }
    },
    deleteHabilidad: (state, action: PayloadAction<string>) => {
      state.habilidades = state.habilidades.filter(h => h.id !== action.payload);
    },
  },
});

export const { addHabilidad, updateHabilidad, deleteHabilidad } = habilidadesSlice.actions;
export default habilidadesSlice.reducer;