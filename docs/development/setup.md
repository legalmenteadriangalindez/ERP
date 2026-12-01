# Configuración de desarrollo en Windows

## Requisitos

- Windows 11 y PowerShell.
- Node.js 26.13.1 y pnpm 10.34.9 instalados. No se usa Corepack.
- Docker Desktop iniciado, con Compose v2 disponible.
- Git para trabajar con el repositorio.

Valida las herramientas:

    node --version
    npm --version
    pnpm --version
    git --version
    docker --version
    docker compose version

El repositorio fija Node 26.13.1 en .node-version y exige Node 26 en package.json. Si hay varias instalaciones, revisa el orden con where.exe node y confirma que node --version devuelve v26.13.1 antes de instalar. Esta configuración no requiere cambiar la versión global de Node.

## Instalar y preparar entorno local

Desde la raíz del repositorio:

    Copy-Item .env.example .env
    pnpm install
    pnpm db:up
    pnpm db:status
    pnpm db:validate
    pnpm db:generate

.env contiene solo configuración de desarrollo local y queda excluido de Git. Los valores de .env.example son muestras locales; reemplázalos si expones el servicio fuera de tu equipo. Docker Compose crea el contenedor erp-postgres-dev y el volumen erp_postgres_data. pnpm db:down detiene el servicio y conserva los datos.

El esquema de Prisma no contiene modelos aún. db:generate prepara el cliente, pero no crea tablas ni ejecuta una migración.

## Iniciar aplicaciones

Abre una terminal para la API:

    pnpm dev:api

Abre otra terminal para el Worker:

    pnpm dev:worker

También puedes iniciar ambos en modo watch con pnpm dev. API: http://localhost:3000/api/v1/health. Swagger local: http://localhost:3000/api/v1/docs cuando SWAGGER_ENABLED=true.

## Calidad, pruebas y compilación

    pnpm lint
    pnpm format:check
    pnpm typecheck
    pnpm test
    pnpm test:unit
    pnpm test:integration
    pnpm test:e2e
    pnpm test:cov
    pnpm build

Las pruebas iniciales verifican el controlador Health, la respuesta HTTP de la API y el inicio/cierre del contexto NestJS del Worker. No hacen llamadas a PostgreSQL.

## Agregar un paquete interno

Para convertir un módulo existente en un paquete pnpm, crea su package.json en la carpeta del módulo, elige un nombre estable como @erp/business-sales, declara private: true y type: module, define sus scripts y exportaciones y añade la dependencia con workspace:* en el consumidor. Después ejecuta pnpm install desde la raíz. No crees dependencias circulares ni importes archivos internos entre módulos.

## Git

El remoto existente no se cambia y esta preparación no crea commits. Usa ramas con nombres descriptivos (feat/..., fix/..., chore/...) y mensajes cortos en estilo Conventional Commits, por ejemplo chore: prepare NestJS workspace. Revisa git status y el diff antes de registrar cambios.
