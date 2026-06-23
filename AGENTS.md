# AGENTS.md - Activity Roller (Sistema de Seguimiento Deportivo)

Directrices para agentes de codificación que trabajan en este proyecto React + TypeScript + Vite.

> Este archivo es el **bootloader** del proyecto. Contiene la información esencial para iniciar una sesión.
> Las guías detalladas viven en [`ai_docs/`](./ai_docs/) y se cargan bajo demanda.

---

## Descripción del Proyecto

- **Framework**: React 19 + JavaScript (JSX) + Vite
- **Gestión de Estado**: React Context API (AuthContext)
- **API**: fetch con interceptor de JWT
- **Estilos**: Tailwind CSS con tema RPG oscuro (fondos #0f172a, acentos verde esmeralda/cian/amarillo)
- **Tipografía**: RobotoMono

---

## Comandos

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo
npm run build            # Build de producción
npm run preview          # Vista previa de producción
```

---

## Estructura del Proyecto

```
src/
├── api/                 # Cliente HTTP con interceptor de JWT
├── assets/              # Imágenes, iconos estáticos
├── components/
│   ├── ui/              # Button, ProgressBar, Input (átomos)
│   ├── Ficha/           # PerfilHeader, ArbolHabilidades, NodoHabilidad, PerfilPsicologico
│   └── Compartido/      # Navbar
├── context/             # AuthContext (JWT, reemplaza Redux)
├── views/               # Login, ListaAlumnos, VistaAlumno, PanelAdmin
├── skills/              # Skills de AI copiados de ai_docs
└── index.css            # Estilos globales theme RPG oscuro

ai_docs/                # Documentación para agentes de IA
├── agents/             # Definiciones de agentes (Software Developer, PRD, etc.)
├── checklists/         # Checklists de calidad (modales, app-rebuild)
├── skills/             # Skills del sistema AI Skills
├── resources/          # Documentación del sistema de skills
├── reports/            # Reportes generados (code review, etc.)
├── architecture_guidelines.md
├── development_guidelines.md
├── documentation_guidelines.md
├── pull_request_guidelines.md
└── assets-module.md
```

---

## Guías Detalladas (ai_docs)

| Guía | Archivo | Propósito |
|------|---------|-----------|
| Arquitectura | [`ai_docs/architecture_guidelines.md`](./ai_docs/architecture_guidelines.md) | Estructura del proyecto, state management, routing, UI, styling, testing |
| Desarrollo | [`ai_docs/development_guidelines.md`](./ai_docs/development_guidelines.md) | Flujos de trabajo, estándares de calidad, git, env vars, debugging |
| Documentación | [`ai_docs/documentation_guidelines.md`](./ai_docs/documentation_guidelines.md) | Estándares para documentación AI-first, tamaños de archivo, estructura |
| Pull Requests | [`ai_docs/pull_request_guidelines.md`](./ai_docs/pull_request_guidelines.md) | Checklist de verificación, comandos, informes de code review |
| Skills | [`ai_docs/resources/SKILLS_DOCUMENTATION.md`](./ai_docs/resources/SKILLS_DOCUMENTATION.md) | Documentación del sistema AI Skills |

## Available Skills

Skills disponibles en `ai_docs/skills/` (también copiadas a `src/skills/` para OpenCode):

| Skill | Propósito |
|-------|-----------|
| `ant-design` | Ant Design 6 + Pro 5 + X v2 patterns |
| `changelog-manager` | Keep a Changelog format |
| `code-review` | Automated PR review |
| `find-skills` | Discover/install skills del ecosistema |
| `frontend-design` | Bold UI design guidelines |
| `git-commit` | Conventional Commits workflow |
| `react-19` | React 19 patterns (Compiler, use(), Actions) |
| `redux` | Redux Toolkit + RTK Query patterns |
| `refactor` | Surgical code refactoring |
| `skill-creator` | Template para crear nuevos skills |
| `skill-repair` | Reparar skills dañados |
| `skill-sync` | Sincronizar skills entre ai_docs y .opencode |
| `typescript` | Typing patterns |
| `vercel-react-best-practices` | Vercel React best practices |
| `vite-init` | Inicializar proyectos Vite |
| `vitest` | Testing con Vitest Browser Mode |
| `web-design-reviewer` | Web design review |

## Checklists

- [Modal Checklist](./ai_docs/checklists/modal-checklist.md) — Criterios de aceptación para modales (CA-01..CA-06)

## Agents

- [Software Developer](./ai_docs/agents/software-developer.agent.md) — Agente de desarrollo general para el proyecto
- [PRD Agent](./ai_docs/agents/prd.agent.md) — Create PRD Chat Mode

---

## Estilo de Código

### Orden de Imports
1. React y hooks
2. Terceros (router, redux)
3. Imports de tipos (`import type`)
4. Locales con alias `@`

### Alias de Rutas
- `@/` → `src/`
- **SIN imports relativos** (`./`, `../`)

### Convenciones TypeScript
- **Interfaces** para props y APIs públicas
- **Types** para uniones y lógica interna

---

## Datos - Modelo Principal

### Usuario (Backend - Mongoose)
```typescript
{ _id, nombre, email, password (bcrypt), rol: 'admin' | 'profesor' | 'alumno', arbolHabilidades }
```

### HabilidadNodo (árbol recursivo)
```typescript
{ id, nombre, expActual, expMaxima, hijos: HabilidadNodo[] }
```

---

## Reglas de Negocio

1. **Admin** gestiona: usuarios, disciplinas, asignar profesores a disciplinas
2. **Profesor**: crea habilidades propias por disciplina, evalúa alumnos de sus disciplinas
3. **Habilidades**: evaluadas con progreso 0-100% (no estados)
4. **Alumnos**: inscritos en disciplinas con nivel (principiante/intermedio/avanzado)

---

## Datos de Prueba (Seed)

| Email | Password | Rol | Nombre |
|-------|----------|-----|--------|
| admin@activity.com | Lore123 | admin | Admin |
| martin@activity.com | martin123 | profesor | Martín |
| luciana@activity.com | luciana123 | profesor | Luciana |
| diego@activity.com | diego123 | profesor | Diego |
| sofia@activity.com | sofia123 | profesor | Sofía |
| tomas@activity.com | tomas123 | alumno | Tomás |
| valentina@activity.com | vale123 | alumno | Valentina |

Para crear el seed: `cd Backend && npm run seed`

---

## Colores CSS (paleta RPG)

```css
--rpg-dark: #0f172a
--rpg-darker: #0a0f1e
--rpg-card: #1e293b
--rpg-border: #334155
--rpg-emerald: #10b981
--rpg-cyan: #06b6d4
--rpg-yellow: #eab308
--rpg-red: #ef4444
--rpg-text: #e2e8f0
--rpg-muted: #64748b
```

---

**Fuente**: `AGENTS.md` es el punto de entrada. Las guías detalladas y skills están en [`ai_docs/`](./ai_docs/).