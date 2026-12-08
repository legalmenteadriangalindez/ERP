# Vista general

El proyecto empieza como un monolito modular dentro de un monorepo pnpm. API y Worker son aplicaciones de ejecución separadas; los módulos de plataforma y negocio se mantienen dentro del mismo límite de despliegue hasta que el dominio y las necesidades operativas justifiquen otra decisión.

    apps/api       HTTP, validación de entrada y composición de módulos
    apps/worker    contexto de aplicación para trabajo asíncrono futuro
    database       esquemas Prisma independientes de Control Plane y Tenant,
                   migraciones, clientes generados y adaptadores de conexión
    packages/      librerías internas cuando exista código y un contrato útil
    extensions/    extensiones futuras, aún sin paquetes ejecutables
    infrastructure/ herramientas locales y operativas
    docs/          decisiones y guías técnicas
    tests/         espacio para comprobaciones transversales futuras

La API y el Worker usan TypeScript ESM con resolución NodeNext. Cada aplicación conserva su bootstrap y dependencias de runtime. Las carpetas de dominio no necesitan convertirse automáticamente en paquetes pnpm; se crean paquetes cuando hay código reutilizable, interfaces estables y una razón para administrar la dependencia explícitamente.

## Alcance técnico inicial

- API NestJS con endpoint Health de liveness, documentación Swagger opcional, configuración validada y cierre ordenado.
- Worker NestJS con createApplicationContext(), configuración validada y hooks de apagado.
- PostgreSQL local como servicio Docker Compose con volumen persistente y healthcheck.
- Prisma ORM 7 preparado con dos esquemas vacíos e independientes, dos clientes generados y driver adapter de PostgreSQL.
- Vitest para pruebas ESM y Supertest para la prueba HTTP.

El diseño prevé un Control Plane central y un Tenant Data Plane que reutiliza el mismo esquema en base compartida, base por tenant o clúster dedicado. No implementa todavía el resolver de tenant, registro, identidad, autorización, RLS, licencias ni modelos comerciales. Las responsabilidades y límites están descritos en [persistencia multitenant](../database/multitenant-storage.md).
