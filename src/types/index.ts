export type Rol = 'admin' | 'profesor' | 'alumno';

export interface HabilidadNodo {
  id: string;
  nombre: string;
  expActual: number;
  expMaxima: number;
  hijos: HabilidadNodo[];
}

export interface Usuario {
  _id?: string;
  id: string;
  nombre: string;
  email?: string;
  password?: string;
  rol: Rol;
  arbolHabilidades?: HabilidadNodo[];
}

export interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface UsuariosState {
  usuarios: Usuario[];
}

export interface Disciplina {
  id: string;
  nombre: string;
  profesorIds: string[];
}

export interface DisciplinasState {
  disciplinas: Disciplina[];
}

export interface Habilidad {
  id: string;
  disciplinaId: string;
  profesorId: string;
  nombre: string;
}

export interface HabilidadesState {
  habilidades: Habilidad[];
}

export interface EvaluacionHabilidad {
  progreso: number;
}

export interface Inscripcion {
  disciplinaId: string;
  nivel: string;
  evaluaciones: Record<string, EvaluacionHabilidad>;
}

export interface Alumno {
  id: string;
  nombre: string;
  dni: string;
  edad: number;
  inscripciones: Record<string, Inscripcion>;
}

export interface AlumnosState {
  alumnos: Alumno[];
}

export const NIVELES = ['principiante', 'intermedio', 'avanzado'] as const;
export type Nivel = typeof NIVELES[number];

export const EVALUACION_DEFAULT: EvaluacionHabilidad = {
  progreso: 0,
};
