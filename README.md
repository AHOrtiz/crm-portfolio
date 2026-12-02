# CRM Portfolio

CRM sencillo para que un negocio pequeño gestione clientes, seguimiento de ventas y tareas.

> 🚧 En desarrollo. Funciona el módulo de clientes en el frontend y la API REST de clientes con PostgreSQL. Próximo paso: conectar ambos y agregar login con roles.

## Stack

- **Frontend:** Angular 22, TypeScript, SCSS
- **Backend:** NestJS, TypeORM, PostgreSQL, class-validator
- **Próximamente:** JWT, Swagger, Docker
- **Herramientas:** Git, GitHub, Postman

## Funcionalidades

**Frontend**
- [x] Lista de clientes con etapa del pipeline
- [x] Alta de clientes con formulario reactivo y validaciones
- [x] Eliminación de clientes

**Backend**
- [x] API REST de clientes (crear, listar, consultar, actualizar, eliminar)
- [x] Persistencia en PostgreSQL con TypeORM
- [x] Validación de datos con DTOs y manejo de errores (400, 404)

**Pendiente**
- [ ] Conectar Angular con la API (`HttpClient`)
- [ ] Login con JWT y roles (admin y vendedor)
- [ ] Pipeline de ventas tipo tablero
- [ ] Notas y tareas de seguimiento
- [ ] Dashboard y reporte en PDF
- [ ] Docker y despliegue

## Modelo de datos

![Modelo de datos](docs/modelo-datos.png)

## Cómo correrlo

### Requisitos
- Node.js 22 LTS
- PostgreSQL con una base de datos llamada `crm_db`

### Backend

```bash
git clone https://github.com/AHOrtiz/crm-portfolio.git
cd crm-portfolio/backend
cp .env.example .env   # completa tus credenciales de PostgreSQL
npm install
npm run start:dev
```

La API queda en `http://localhost:3000/clientes`.

### Frontend

```bash
cd crm-portfolio/frontend
npm install
ng serve
```

Abre `http://localhost:4200`.

## Autora

Allison Herrera Ortiz: [GitHub](https://github.com/AHOrtiz)