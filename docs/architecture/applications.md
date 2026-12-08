# Aplicaciones

## API

apps/api es la entrada HTTP NestJS. src/main.ts construye la aplicación, aplica prefijo, CORS, Helmet, ValidationPipe, filtro de excepciones y Swagger opcional. src/health contiene únicamente la ruta técnica de liveness. La configuración de entorno se valida al iniciar.

La ruta Health no consulta PostgreSQL. No debe usarse como comprobación de disponibilidad de dependencias; cuando existan verificaciones de readiness, se añadirán explícitamente y con un contrato separado.

## Worker

apps/worker arranca con NestFactory.createApplicationContext() y no expone HTTP. Los directorios jobs, processors y consumers son puntos de organización para el futuro. La librería de colas se añadirá cuando se elija un transporte y se definan sus necesidades.

## Base de datos

database administra Prisma CLI, las configuraciones, dos esquemas y dos carpetas de migraciones. Control Plane y Tenant se compilan por separado y no definen entidades todavía. Las fábricas de cada cliente usan el adapter de PostgreSQL; las aplicaciones aún no las instancian ni abren conexiones durante el bootstrap. Tenant mantiene un único esquema para sus tres modalidades de almacenamiento. Consulta [el diseño de persistencia multitenant](../database/multitenant-storage.md).

## Dependencias internas

Las aplicaciones son paquetes pnpm (@erp/api, @erp/worker), la configuración de Prisma es @erp/database y ambos dependen de @erp/configuration. Los directorios de módulos existentes solo entrarán al grafo de dependencias cuando contengan un paquete publicado dentro del workspace. Declara esas dependencias como workspace:* y compílalas en orden desde la raíz.
