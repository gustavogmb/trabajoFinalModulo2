# Enterprise System - Proyecto Final Angular

Sistema de gestión empresarial desarrollado con Angular que incluye gestión de usuarios y control de stock.

## Características

✅ **CRUD Completo de Usuarios**
- Crear, leer, actualizar y eliminar usuarios
- Roles: ADMIN y USER
- Formularios reactivos con validación

✅ **CRUD Completo de Stock**
- Crear, leer, actualizar y eliminar productos
- Gestión de inventario con alertas de stock bajo
- Formularios reactivos con validación

✅ **Autenticación y Autorización**
- Sistema de login
- Guards para proteger rutas
- Roles de usuario (Admin/User)

✅ **Unit Testing**
- Pruebas unitarias para servicios
- Pruebas unitarias para componentes
- Cobertura de funcionalidades principales

## Tecnologías

- Angular 20.3.0
- TypeScript 5.9.2
- RxJS 7.8.0
- Bootstrap (estilos)
- JSON Server (backend simulado)
- Jasmine & Karma (testing)

## Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/fazozela/ModuloCodigo.git
cd ModuloCodigo
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecución del Proyecto

### 1. Iniciar JSON Server (Backend)

En una terminal, ejecutar:

```bash
npm run json-server
```

Esto iniciará el servidor en `http://localhost:3000` con los datos del archivo `public/data/users.json`.

### 2. Iniciar la Aplicación Angular

En otra terminal (mantener el JSON server corriendo), ejecutar:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`.

## Usuarios de Prueba

El sistema incluye usuarios predefinidos en `public/data/users.json`:

**Admin:**
- Usuario: `jane.smith`
- Contraseña: `password123`

**Usuario Regular:**
- Usuario: `john.doe`
- Contraseña: `password123`

## Ejecutar Tests

Para ejecutar las pruebas unitarias:

```bash
npm test
```

Esto abrirá Karma y ejecutará todos los tests en el navegador Chrome.

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/          # Componentes reutilizables
│   │   ├── login/          # Componente de login
│   │   ├── stockAdd/       # Formulario de stock (crear/editar)
│   │   └── stockList/      # Lista de productos
│   ├── guards/             # Guards de autenticación
│   ├── interfaces/         # Interfaces TypeScript
│   ├── pages/              # Páginas principales
│   │   ├── home/
│   │   ├── stock/          # Página de gestión de stock
│   │   ├── user/           # Módulo de usuarios
│   │   └── reactive-forms/ # Ejemplos de formularios
│   ├── services/           # Servicios
│   │   ├── auth.service.ts
│   │   ├── stockService.ts
│   │   └── user.service.ts
│   └── app.routes.ts       # Configuración de rutas
└── public/
    └── data/
        └── users.json      # Base de datos simulada
```

## Funcionalidades Principales

### Gestión de Stock
- **Crear productos:** Formulario reactivo con validaciones
- **Listar productos:** Vista con indicadores de stock bajo/alto
- **Editar productos:** Carga de datos en formulario para modificación
- **Eliminar productos:** Confirmación antes de eliminar
- **Persistencia:** Los datos se guardan en LocalStorage

### Gestión de Usuarios (Solo Admin)
- **Crear usuarios:** Formulario con validaciones de campos
- **Listar usuarios:** Tabla con todos los usuarios
- **Editar usuarios:** Modificación de datos existentes
- **Eliminar usuarios:** Eliminación con confirmación
- **Persistencia:** Los datos se guardan en JSON Server

## Validaciones de Formularios

### Formulario de Stock
- **Nombre:** Requerido, mínimo 3 caracteres
- **Cantidad:** Requerido, valor mínimo 0

### Formulario de Usuarios
- **Nombre completo:** Requerido, mínimo 3 caracteres
- **Usuario:** Requerido, mínimo 3 caracteres
- **Contraseña:** Requerido, mínimo 6 caracteres
- **Rol:** Requerido (USER o ADMIN)

## Testing

El proyecto incluye pruebas unitarias para:

- **Servicios:**
  - `StockService` - Gestión de operaciones CRUD de stock
  - `UserService` - Gestión de peticiones HTTP de usuarios

- **Componentes:**
  - `StockAdd` - Formulario de stock
  - `StockList` - Lista de productos
  - `Stock` - Página principal de stock
  - `UserCreate` - Creación de usuarios
  - `UserList` - Lista de usuarios

## Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Compila el proyecto para producción
- `npm test` - Ejecuta las pruebas unitarias
- `npm run json-server` - Inicia el servidor JSON

## Criterios de Evaluación Cumplidos

✅ **Complejidad del proyecto:** Sistema completo con dos módulos CRUD (Usuarios y Stock)
✅ **Funcionalidad del CRUD:** CRUD completo implementado en ambos módulos
✅ **Formularios reactivos:** Todos los formularios utilizan ReactiveFormsModule con validaciones
✅ **Unit testing:** Pruebas unitarias para servicios y componentes principales

## Autor

**Diplomado en Desarrollo de Aplicaciones**

Proyecto desarrollado como práctica final del módulo de Angular.

## Licencia

Este proyecto es de uso educativo.
