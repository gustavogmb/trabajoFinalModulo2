# 📋 Guía de Inicio Rápido - Proyecto Final Angular

## ⚡ Pasos para ejecutar el proyecto

### 1️⃣ Preparación inicial (Solo la primera vez)

```bash
# Instalar todas las dependencias
npm install
```

### 2️⃣ Levantar el JSON Server

**Terminal 1:**
```bash
npm run json-server
```

✅ Verás este mensaje: `JSON Server started on PORT :3000`

**⚠️ IMPORTANTE:** Deja esta terminal abierta mientras trabajas en el proyecto.

### 3️⃣ Levantar la aplicación Angular

**Terminal 2:**
```bash
npm start
```

✅ La aplicación se abrirá automáticamente en: `http://localhost:4200/`

**⚠️ IMPORTANTE:** Deja esta terminal abierta también.

---

## 🔐 Credenciales de Acceso

### Usuario Administrador (puede gestionar usuarios)
- **Usuario:** `jane.smith`
- **Contraseña:** `password123`

### Usuario Normal
- **Usuario:** `john.doe`
- **Contraseña:** `password123`

---

## 🧪 Ejecutar Tests

```bash
npm test
```

Esto abrirá Chrome y ejecutará todas las pruebas unitarias.

---

## 📂 Características Implementadas

### ✅ CRUD de Usuarios (Requiere rol Admin)
- ➕ Crear nuevos usuarios
- 📋 Ver lista de usuarios
- ✏️ Editar usuarios existentes
- 🗑️ Eliminar usuarios

### ✅ CRUD de Stock (Todos los usuarios)
- ➕ Agregar productos al inventario
- 📋 Ver lista de productos
- ✏️ Editar productos existentes
- 🗑️ Eliminar productos
- ⚠️ Alertas de stock bajo (< 10 unidades)

### ✅ Formularios Reactivos
- Todos los formularios usan `ReactiveFormsModule`
- Validaciones en tiempo real
- Mensajes de error descriptivos

### ✅ Testing
- 61 pruebas unitarias implementadas
- 100% de tests pasando
- Cobertura de servicios y componentes principales

---

## 🚨 Solución de Problemas Comunes

### Error: "Cannot GET /users"
❌ **Causa:** El JSON Server no está corriendo
✅ **Solución:** Ejecuta `npm run json-server` en una terminal

### Error: "Connection refused on port 3000"
❌ **Causa:** El puerto 3000 está ocupado
✅ **Solución:** Cierra otras aplicaciones que usen el puerto 3000

### La aplicación no carga
❌ **Causa:** Angular no está corriendo
✅ **Solución:** Ejecuta `npm start` en una segunda terminal

### No puedo acceder a la gestión de usuarios
❌ **Causa:** Estás usando un usuario con rol USER
✅ **Solución:** Inicia sesión con el usuario `jane.smith` (Admin)

---

## 📦 Estructura de Datos

### Archivo: `public/data/users.json`

```json
{
  "users": [
    {
      "id": 1,
      "fullname": "John Doe",
      "username": "john.doe",
      "password": "password123",
      "role": "USER"
    }
  ]
}
```

### LocalStorage: Stock
Los productos se guardan automáticamente en el navegador usando LocalStorage.

---

## 🎯 Criterios de Evaluación Cumplidos

| Criterio | Estado | Detalles |
|----------|--------|----------|
| Complejidad del proyecto | ✅ | Dos módulos CRUD completos (Usuarios y Stock) |
| Funcionalidad del CRUD | ✅ | CREATE, READ, UPDATE, DELETE implementados |
| Formularios reactivos | ✅ | Todos los formularios con validaciones |
| Unit testing | ✅ | 61 tests implementados y pasando |

---

## 💡 Características Adicionales

- 🔒 Sistema de autenticación con guards
- 👥 Gestión de roles (Admin/User)
- 💾 Persistencia de datos (JSON Server + LocalStorage)
- 🎨 Interfaz responsive con Bootstrap
- ⚡ Signals de Angular para reactividad
- 🔄 Arquitectura modular y escalable

---

## 📞 Soporte

Si tienes problemas ejecutando el proyecto:

1. Verifica que Node.js esté instalado: `node --version`
2. Asegúrate de estar en la carpeta correcta del proyecto
3. Verifica que ambas terminales estén corriendo (JSON Server y Angular)
4. Revisa que no haya otros procesos usando los puertos 3000 y 4200

---

**Proyecto desarrollado para el módulo de Angular - Diplomado en Desarrollo de Aplicaciones**
