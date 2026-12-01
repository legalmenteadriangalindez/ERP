# Vista general

El proyecto empieza como un monolito modular dentro de un monorepo pnpm. API y Worker son aplicaciones de ejecución separadas; los módulos de plataforma y negocio se mantienen dentro del mismo límite de despliegue hasta que el dominio y las necesidades operativas justifiquen otra decisión.

    apps/api       HTTP, validación de entrada y composición de módulos
    apps/worker    contexto de aplicación para trabajo asíncrono futuro
    database       esquema, migraciones y configuración de Prisma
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
- Prisma ORM 7 preparado con salida de cliente generada personalizada, una fábrica de cliente y driver adapter de PostgreSQL.
- Vitest para pruebas ESM y Supertest para la prueba HTTP.

Esta base no diseña todavía multi-tenancy, identidad, autorización, licencias, modelos comerciales ni reglas contables. Esas decisiones pertenecen al diseño de dominio y deben realizarse antes de implementar datos de clientes.
