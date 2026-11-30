
# Gestión de Artículos y Categorías - Frontend

Aplicación frontend desarrollada con **React y Vite** que permite gestionar artículos y categorías mediante una interfaz web. Se integra con una API REST desarrollada con Spring Boot para realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

## Tecnologías utilizadas

- **React 19:** biblioteca para la construcción de interfaces de usuario.
- **Vite 8:** herramienta de desarrollo y compilación.
- **JavaScript:** lenguaje utilizado para la lógica de la aplicación.
- **Bootstrap 5:** framework CSS para el diseño responsive.
- **Fetch API:** utilizada para realizar solicitudes HTTP al backend.

## Funcionalidades

### Gestión de artículos

- Listar artículos registrados.
- Crear nuevos artículos.
- Modificar artículos existentes.
- Eliminar artículos.
- Asociar artículos con una categoría.
- Validar los datos ingresados:
  - Nombre obligatorio.
  - Precio mayor que cero.
  - Stock entero mayor o igual a cero.
  - Selección obligatoria de una categoría.

### Gestión de categorías

- Listar categorías registradas.
- Crear nuevas categorías.
- Modificar categorías existentes.
- Eliminar categorías.
- Validar que el nombre de la categoría no esté vacío.

### Características adicionales

- Actualización dinámica de las listas sin necesidad de recargar la página.
- Manejo de estados de carga durante las solicitudes.
- Visualización de mensajes de éxito y error.
- Confirmación antes de eliminar registros.
- Deshabilitación de botones durante determinadas operaciones para evitar solicitudes duplicadas.
- Diseño adaptable a diferentes tamaños de pantalla mediante Bootstrap.

## Requisitos previos

Para ejecutar el proyecto se necesita:

- [Node.js](https://nodejs.org/).
- npm.
- Backend del proyecto ejecutándose localmente.

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/marconovas/CursoBackendJava-front.git
   ```

2. Ingresar al directorio del proyecto:

   ```bash
   cd proyecto-final-frontend
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección indicada por Vite. Por defecto:

   ```text
   http://localhost:5173
   ```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción. |
| `npm run preview` | Permite previsualizar la versión de producción. |
| `npm run lint` | Ejecuta ESLint para analizar el código. |

## Integración con el backend

El frontend consume una API REST desarrollada con **Spring Boot**, que debe estar ejecutándose para poder utilizar las funcionalidades de gestión.

La URL base utilizada es:

```text
http://localhost:8080
```

### Endpoints utilizados

| Método HTTP | Endpoint | Operación |
|---|---|---|
| GET | `/api/articulos` | Obtener artículos. |
| POST | `/api/articulos` | Crear un artículo. |
| PUT | `/api/articulos/{id}` | Modificar un artículo. |
| DELETE | `/api/articulos/{id}` | Eliminar un artículo. |
| GET | `/api/categorias` | Obtener categorías. |
| POST | `/api/categorias` | Crear una categoría. |
| PUT | `/api/categorias/{id}` | Modificar una categoría. |
| DELETE | `/api/categorias/{id}` | Eliminar una categoría. |

## Estructura del proyecto

```text
src/
├── components/
│   ├── articulos/
│   │   ├── FormularioArticulo.jsx
│   │   └── ListaArticulos.jsx
│   │
│   └── categorias/
│       ├── FormularioCategoria.jsx
│       └── ListaCategorias.jsx
│
├── assets/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Screenshots

A continuación, se muestran algunas capturas de pantalla de la aplicación:

### Gestión de artículos

![Listado de artículos](./screenshots/articulos.png)

### Gestión de categorías

![Listado de categorías](./screenshots/categorias.png)

### Formulario de artículos

![Formulario de artículos](./screenshots/formArticulos.png)

## Objetivo del proyecto

Este proyecto forma parte de un desarrollo Full Stack realizado en el marco de Talento Tech.

Su objetivo es aplicar conocimientos de desarrollo frontend utilizando React, gestionar estados y componentes, implementar formularios controlados e integrar una aplicación web con un backend mediante una API REST.

Además, permite poner en práctica conceptos fundamentales como la comunicación cliente-servidor, las solicitudes HTTP, las operaciones CRUD y la actualización dinámica de interfaces.
