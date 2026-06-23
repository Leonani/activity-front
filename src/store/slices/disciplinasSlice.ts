import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { DisciplinasState, Disciplina } from '@/types';

const initialState: DisciplinasState = {
  disciplinas: [
    { id: '1', nombre: 'Roller Hockey', profesorIds: ['2', '5'] },
    { id: '2', nombre: 'Roller Maratón', profesorIds: ['3', '5'] },
    { id: '3', nombre: 'Patinaje Recreativo', profesorIds: ['4', '5'] },
  ],
};

const disciplinasSlice = createSlice({
  name: 'disciplinas',
  initialState,
  reducers: {
    addDisciplina: (state, action: PayloadAction<Disciplina>) => {
      state.disciplinas.push(action.payload);
    },
    updateDisciplina: (state, action: PayloadAction<Disciplina>) => {
      const index = state.disciplinas.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.disciplinas[index] = action.payload;
      }
    },
    deleteDisciplina: (state, action: PayloadAction<string>) => {
      state.disciplinas = state.disciplinas.filter(d => d.id !== action.payload);
    },
    assignProfesor: (state, action: PayloadAction<{ disciplinaId: string; profesorId: string }>) => {
      const disciplina = state.disciplinas.find(d => d.id === action.payload.disciplinaId);
      if (disciplina && !disciplina.profesorIds.includes(action.payload.profesorId)) {
        disciplina.profesorIds.push(action.payload.profesorId);
      }
    },
    removeProfesor: (state, action: PayloadAction<{ disciplinaId: string; profesorId: string }>) => {
      const disciplina = state.disciplinas.find(d => d.id === action.payload.disciplinaId);
      if (disciplina) {
        disciplina.profesorIds = disciplina.profesorIds.filter(id => id !== action.payload.profesorId);
      }
    },
  },
});

export const { addDisciplina, updateDisciplina, deleteDisciplina, assignProfesor, removeProfesor } = disciplinasSlice.actions;
export default disciplinasSlice.reducer;