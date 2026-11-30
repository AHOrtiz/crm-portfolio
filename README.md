# CRM Portfolio

CRM sencillo para que un negocio pequeño gestione clientes, seguimiento de ventas y tareas.

> 🚧 En desarrollo. Actualmente funciona el módulo de clientes en el frontend; el backend está en construcción.

## Stack

- **Frontend:** Angular 22, TypeScript, SCSS
- **Backend (en construcción):** NestJS, PostgreSQL, JWT, Swagger
- **Herramientas:** Git, GitHub, Docker (próximamente)

## Funcionalidades

- [x] Lista de clientes con etapa del pipeline
- [x] Alta de clientes con formulario reactivo y validaciones
- [x] Eliminación de clientes
- [ ] Login con roles (admin y vendedor)
- [ ] Pipeline de ventas tipo tablero
- [ ] Notas y tareas de seguimiento
- [ ] Dashboard y reporte en PDF

## Modelo de datos

![Modelo de datos](docs/modelo-datos.png)

## Cómo correrlo

```bash
git clone https://github.com/AHOrtiz/crm-portfolio.git
cd crm-portfolio/frontend
npm install
ng serve
```

Abre `http://localhost:4200`.

## Autora

Allison Herrera Ortiz: [GitHub](https://github.com/AHOrtiz)
