# ERP SaaS Platform

Base técnica para desarrollar un ERP SaaS como monolito modular. El repositorio contiene dos aplicaciones NestJS (API y Worker), configuración compartida de TypeScript, persistencia Prisma con dos planos lógicos y PostgreSQL local con Docker Compose.

La base no incluye funcionalidades comerciales, autenticación, autorización, resolución de tenants, colas ni modelos de negocio. Los esquemas Control Plane y Tenant están vacíos. La modalidad de almacenamiento híbrido está documentada, pero no implementada en runtime. Los directorios de módulos existentes son límites de organización; se convertirán en paquetes importables al añadirles un package.json y código real.

## Requisitos

- Node.js 26.13.1.
- pnpm 10.34.9, instalado globalmente.
- Docker Desktop con Docker Compose v2.
- PowerShell en Windows 11.

No se utiliza Corepack. Comprueba que PowerShell encuentra la versión de Node requerida antes de instalar:

    node --version
    pnpm --version
    docker --version

## Inicio rápido

    Copy-Item .env.example .env
    # Edita .env y define una contraseña local y las tres URLs PostgreSQL.
    pnpm install
    pnpm db:up
    pnpm db:status
    pnpm db:generate
    pnpm dev:api

En otra ventana de PowerShell, inicia el Worker:

    pnpm dev:worker

La API responde en http://localhost:3000/api/v1/health. Swagger está habilitado por defecto en el ejemplo local en http://localhost:3000/api/v1/docs. El endpoint Health solo confirma que el proceso HTTP responde; no intenta conectarse a PostgreSQL.

El Worker solo prepara el contexto de NestJS. Como aún no hay colas ni consumidores, no realiza trabajo de fondo ni crea temporizadores artificiales.

## Comandos

| Comando                         | Uso                                                      |
| ------------------------------- | -------------------------------------------------------- |
| pnpm dev                        | Inicia API y Worker en modo watch                        |
| pnpm dev:api                    | Inicia la API en modo watch                              |
| pnpm dev:worker                 | Inicia el Worker en modo watch                           |
| pnpm build                      | Compila los paquetes que tengan script de build          |
| pnpm typecheck                  | Verifica tipos de los paquetes                           |
| pnpm lint / pnpm lint:fix       | Ejecuta ESLint, opcionalmente corrigiendo formato seguro |
| pnpm format / pnpm format:check | Formatea o verifica el formato con Prettier              |
| pnpm test                       | Ejecuta las pruebas técnicas                             |
| pnpm test:unit                  | Ejecuta pruebas unitarias                                |
| pnpm test:integration           | Ejecuta pruebas de integración                           |
| pnpm test:e2e                   | Ejecuta pruebas end-to-end                               |
| pnpm test:cov                   | Ejecuta las pruebas con cobertura V8                     |
| pnpm db:up                      | Inicia PostgreSQL en Docker                              |
| pnpm db:down                    | Detiene PostgreSQL y conserva el volumen                 |
| pnpm db:logs                    | Sigue los logs de PostgreSQL                             |
| pnpm db:status                  | Muestra estado y healthcheck del contenedor              |
| pnpm db:validate                | Valida ambos esquemas Prisma                              |
| pnpm db:format                  | Formatea ambos esquemas Prisma                            |
| pnpm db:generate                | Genera ambos clientes Prisma                              |
| pnpm db:control-plane:validate  | Valida el esquema de Control Plane                       |
| pnpm db:control-plane:generate  | Genera el cliente de Control Plane                       |
| pnpm db:control-plane:migrate:dev / :deploy | Migraciones de Control Plane                 |
| pnpm db:tenant:validate         | Valida el esquema Tenant                                 |
| pnpm db:tenant:generate         | Genera el cliente Tenant                                  |
| pnpm db:tenant:migrate:dev / :deploy | Migraciones Tenant                               |

No hay modelos de negocio ni migraciones en esta fase. Revisa el SQL y la URL destino antes de usar cualquier comando `migrate`.

## Documentación

- Configuración de desarrollo: docs/development/setup.md
- Vista general de arquitectura: docs/architecture/overview.md
- Aplicaciones API y Worker: docs/architecture/applications.md
- Guía de límites de módulos: docs/architecture/module-guidelines.md
- Persistencia multitenant híbrida: docs/database/multitenant-storage.md
