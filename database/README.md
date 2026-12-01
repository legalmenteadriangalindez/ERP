# Database package

Este paquete administra Prisma ORM 7 para PostgreSQL. El esquema inicial solo declara el proveedor y una ruta de generación; aún no define modelos.

## Comandos desde la raíz

    pnpm db:validate
    pnpm db:generate
    pnpm --filter @erp/database build
    pnpm --filter @erp/database typecheck

El Prisma Client generado se guarda bajo prisma/generated/client y se excluye de Git. El punto de entrada exporta createPrismaClient(connectionString), que construye un cliente Prisma 7 usando el driver adapter @prisma/adapter-pg. No abre una conexión hasta ejecutar una operación y ninguna aplicación lo instancia todavía.

Las migraciones se añadirán después de diseñar el modelo y sus límites de dominio. No ejecutes migrate dev sobre una base que contenga datos que quieras conservar sin revisar primero la migración propuesta.
