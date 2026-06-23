# App Rebuild Checklist

Estado: ⬜ Pendiente | 🔄 En progreso | ✅ Completado

---

## ✅ Prompt 1 — Backend: Configuración Inicial + Modelo Usuario
- [x] Inicializar `Backend/package.json` con dependencias
- [x] Crear estructura de carpetas (config, models, routes, middlewares, controllers)
- [x] `config/db.js` — conexión MongoDB
- [x] `.env` con MONGO_URI y PORT
- [x] `app.js` — servidor Express con middleware básico
- [x] `models/Usuario.js` — Schema con bcrypt y árbol recursivo

## 🔲 Prompt 2 — Sistema de Autenticación + JWT + Roles
- [ ] `middlewares/verificarToken.js` — verifica JWT
- [ ] `middlewares/permitirRoles.js` — check de roles
- [ ] `controllers/authController.js` — registro + login
- [ ] `routes/authRoutes.js` — montar en app.js

## 🔲 Prompt 3 — Endpoints del Árbol de Habilidades
- [ ] `controllers/habilidadesController.js` — GET y PUT
- [ ] `routes/habilidadesRoutes.js` — montar en app.js

## 🔲 Prompt 4 — Frontend: Vite + React + Tailwind + Login + Layout
- [ ] Configurar Tailwind CSS con paleta oscura RPG
- [ ] `LoginPage.jsx` — formulario email + password
- [ ] Layout principal con navbar adaptativa por rol

## 🔲 Prompt 5 — Componente Árbol Dinámico (Ficha del Alumno)
- [ ] Componente recursivo ArbolHabilidades
- [ ] Modo Profesor/Admin: slider, botón añadir, guardar
- [ ] Modo Alumno: solo lectura
- [ ] Integrar con endpoints del backend
