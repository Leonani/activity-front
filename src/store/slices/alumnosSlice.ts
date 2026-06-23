import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AlumnosState, Alumno, Inscripcion, EvaluacionHabilidad } from '@/types';

const initialState: AlumnosState = {
  alumnos: [],
};

const alumnosSlice = createSlice({
  name: 'alumnos',
  initialState,
  reducers: {
    addAlumno: (state, action: PayloadAction<Alumno>) => {
      state.alumnos.push(action.payload);
    },
    updateAlumno: (state, action: PayloadAction<Alumno>) => {
      const index = state.alumnos.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.alumnos[index] = action.payload;
      }
    },
    deleteAlumno: (state, action: PayloadAction<string>) => {
      state.alumnos = state.alumnos.filter(a => a.id !== action.payload);
    },
    addInscripcion: (state, action: PayloadAction<{ alumnoId: string; inscripcion: Inscripcion }>) => {
      const alumno = state.alumnos.find(a => a.id === action.payload.alumnoId);
      if (alumno) {
        alumno.inscripciones[action.payload.inscripcion.disciplinaId] = action.payload.inscripcion;
      }
    },
    removeInscripcion: (state, action: PayloadAction<{ alumnoId: string; disciplinaId: string }>) => {
      const alumno = state.alumnos.find(a => a.id === action.payload.alumnoId);
      if (alumno) {
        delete alumno.inscripciones[action.payload.disciplinaId];
      }
    },
    updateNivel: (state, action: PayloadAction<{ alumnoId: string; disciplinaId: string; nivel: string }>) => {
      const { alumnoId, disciplinaId, nivel } = action.payload;
      const alumno = state.alumnos.find(a => a.id === alumnoId);
      if (alumno && alumno.inscripciones[disciplinaId]) {
        (alumno.inscripciones[disciplinaId] as any).nivel = nivel;
      }
    },
    updateEvaluacion: (state, action: PayloadAction<{ 
      alumnoId: string; 
      disciplinaId: string; 
      habilidadId: string; 
      evaluacion: EvaluacionHabilidad | null
    }>) => {
      const { alumnoId, disciplinaId, habilidadId, evaluacion } = action.payload;
      const alumno = state.alumnos.find(a => a.id === alumnoId);
      if (alumno && alumno.inscripciones[disciplinaId]) {
        if (evaluacion === null) {
          delete (alumno.inscripciones[disciplinaId] as any).evaluaciones[habilidadId];
        } else {
          (alumno.inscripciones[disciplinaId] as any).evaluaciones[habilidadId] = evaluacion;
        }
      }
    },
  },
});

export const { 
  addAlumno, 
  updateAlumno, 
  deleteAlumno, 
  addInscripcion, 
  removeInscripcion,
  updateNivel,
  updateEvaluacion 
} = alumnosSlice.actions;
export default alumnosSlice.reducer;