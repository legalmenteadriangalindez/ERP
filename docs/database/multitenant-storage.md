# Persistencia multitenant híbrida

## Decisión estructural

El monorepo conserva API y Worker como aplicaciones separadas dentro de un monolito modular. La base de datos se divide en dos planos lógicos con esquemas Prisma independientes:

```text
database/
  control-plane/
    prisma/schema.prisma
    prisma/migrations/
    prisma7.config.ts
  tenant/
    prisma/schema.prisma
    prisma/migrations/
    prisma7.config.ts
  src/clients/control-plane/
  src/clients/tenant/
```

Solo existen dos fuentes Prisma. No se crea un esquema por módulo, por modalidad de almacenamiento ni por tenant.

## Plano central y plano de datos

**Control Plane** mantiene la fuente central futura para identidad global, organizaciones, membresías, planes y el registro de tenants. El registro deberá relacionar cada tenant con su modalidad y con una referencia segura al destino de conexión. Este proyecto no implementa esas entidades, el resolver, el registro ni la gestión de secretos.

**Tenant Data Plane** usa un solo esquema Prisma para los datos operativos. El entorno elige el destino físico mediante `TENANT_DATABASE_URL` y una configuración Prisma; los tres modos se describen así:

| Modo | Destino físico | Consideración de aislamiento |
| --- | --- | --- |
| Compartido | Una base para varios tenants | Las tablas compartidas llevarán `tenantId`; el filtrado y las políticas de seguridad deberán proteger cada consulta. |
| Base por tenant | Una base PostgreSQL por tenant, con el esquema Tenant | Separa bases y credenciales; la provisión y las migraciones deben recorrer los destinos registrados. |
| Clúster dedicado | Un PostgreSQL dedicado por tenant, con el mismo esquema Tenant | Aísla la infraestructura; requiere administración de capacidad, credenciales, copias y actualización por destino. |

La modalidad híbrida combina la base central de Control Plane con una modalidad elegida por tenant para su Tenant Data Plane. Cambiar el destino no cambia el modelo Prisma Tenant ni justifica una tercera fuente de esquema.

## Fronteras y responsabilidades futuras

- Un **tenant** es el límite de aislamiento de datos y despliegue; una **organización** es una entidad del dominio y no debe asumirse automáticamente equivalente al tenant.
- La identidad global y la membresía viven conceptualmente en Control Plane. La autorización de recursos de Tenant también debe validar el contexto de tenant; conocer un `tenantId` no basta.
- En almacenamiento compartido, `tenantId` y políticas PostgreSQL/RLS podrán complementar la autorización de aplicación. RLS no está configurado por este cambio.
- Las fábricas de `@erp/database` son adaptadores de bajo nivel. API y Worker deberán recibir clientes reutilizados desde su composición, con pools limitados y cierre coordinado.
- Los módulos de dominio expresan contratos y reglas; solo adaptadores de infraestructura dependen del paquete de persistencia. Ningún módulo importa rutas del cliente generado.
- `packages/shared/database` puede alojar puertos neutrales al ORM cuando se necesiten. No es propietario de Prisma.

## Migraciones

Control Plane y Tenant tienen carpetas de migraciones separadas. Las migraciones de Control Plane se aplican al destino central. Las de Tenant se generan una vez desde el esquema Tenant y se aplican a los destinos elegidos: base compartida, cada base tenant o cada clúster dedicado. El proceso de fan-out con seguimiento de versión y reintentos queda pendiente; no debe simularse ejecutando una migración contra una URL ambigua.

Los comandos de `migrate dev` y `migrate deploy` están separados por plano. Antes de migrar, revisa el SQL, confirma el destino en `.env`/secrets del entorno y prepara un plan de respaldo y reversión. No hay modelos ni migraciones de negocio todavía.

## Configuración de Prisma 7

Cada plano tiene su configuración `prisma7.config.ts`; la ruta del esquema y de migraciones se interpreta desde el archivo de configuración. La URL se toma de una variable distinta para evitar que un comando Tenant use por accidente la conexión central. Prisma ORM 7 requiere configurar el cliente con un driver adapter; las fábricas actuales usan `@prisma/adapter-pg`. Cada cliente mantiene su propio pool, así que la composición de runtime debe reutilizar instancias y dimensionar conexiones para el total de procesos.
