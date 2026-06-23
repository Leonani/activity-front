import { configureStore } from '@reduxjs/toolkit';
import usuariosReducer from './slices/usuariosSlice';
import disciplinasReducer from './slices/disciplinasSlice';
import habilidadesReducer from './slices/habilidadesSlice';
import alumnosReducer from './slices/alumnosSlice';
import authReducer from './slices/authSlice';

interface PreloadedState {
  usuarios?: { usuarios: any[] };
  disciplinas?: { disciplinas: any[] };
  habilidades?: { habilidades: any[] };
  alumnos?: { alumnos: any[] };
}

const loadState = (): PreloadedState | undefined => {
  try {
    const serializedState = localStorage.getItem('appState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify({
      usuarios: state.usuarios,
      disciplinas: state.disciplinas,
      habilidades: state.habilidades,
      alumnos: state.alumnos,
    });
    localStorage.setItem('appState', serializedState);
  } catch (err) {
    console.error('Error saving state:', err);
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    usuarios: usuariosReducer,
    disciplinas: disciplinasReducer,
    habilidades: habilidadesReducer,
    alumnos: alumnosReducer,
  },
  ...(preloadedState && {
    preloadedState: {
      usuarios: preloadedState.usuarios || { usuarios: [] },
      disciplinas: preloadedState.disciplinas || { disciplinas: [] },
      habilidades: preloadedState.habilidades || { habilidades: [] },
      alumnos: preloadedState.alumnos || { alumnos: [] },
    }
  }),
});

store.subscribe(() => {
  saveState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;