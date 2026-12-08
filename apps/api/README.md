# API

Aplicación HTTP NestJS. Su única ruta inicial es GET /api/v1/health, que verifica que la API está respondiendo y no consulta PostgreSQL.

## Desarrollo

Desde la raíz del monorepo, crea .env a partir de .env.example y ejecuta:

    pnpm dev:api

La API usa prefijo global /api/v1, CORS configurable, Helmet, validación global de solicitudes, un filtro global de excepciones y cierre ordenado ante señales del sistema operativo. Swagger se controla con SWAGGER_ENABLED y, cuando está habilitado, se publica en /api/v1/docs.

Define en `.env` `DATABASE_URL` y las variables PostgreSQL requeridas por `@erp/configuration`. La API no abre una conexión a la base de datos durante el bootstrap inicial.

## Comprobaciones

    pnpm --filter @erp/configuration build
    pnpm --filter @erp/api build
    pnpm --filter @erp/api typecheck
    pnpm --filter @erp/api test
    pnpm --filter @erp/api test:e2e
