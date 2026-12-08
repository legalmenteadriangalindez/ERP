# Persistencia

Este paquete es dueño de los esquemas Prisma, sus migraciones, los clientes generados y las fábricas de conexión. Mantiene dos esquemas independientes: Control Plane y Tenant. En esta etapa son esqueletos PostgreSQL sin modelos; la estructura define límites de persistencia, no funcionalidades comerciales ni multi-tenancy ejecutada.

## Límites

- **Control Plane**: base central futura para cuentas, organizaciones, membresías, suscripciones y el registro que resolverá dónde viven los datos de cada tenant. Los modelos y su autoridad aún no están definidos.
- **Tenant**: esquema de datos operativos de un cliente. Este mismo esquema se reutilizará sobre una base compartida, una base por tenant o un clúster dedicado.
- **`database`**: único paquete propietario de Prisma y de los clientes generados. Los módulos de negocio no importan el cliente generado directamente.
- **`packages/shared/database`**: queda para contratos neutrales al ORM, si aparecen. No contiene ni duplicará esquemas o clientes Prisma.

## Variables locales

Copia `.env.example` a `.env` y define `POSTGRES_PASSWORD`, `DATABASE_URL`, `CONTROL_PLANE_DATABASE_URL` y `TENANT_DATABASE_URL` para tu PostgreSQL local. El archivo de ejemplo no incluye una contraseña. Usa una contraseña local no compartida y codifica caracteres especiales según las reglas de URL. `DATABASE_URL` satisface el contrato de configuración actual de las aplicaciones y puede apuntar al mismo destino que Control Plane; las aplicaciones todavía no crean conexiones. El nombre inicial de Control Plane lo determina `POSTGRES_DB` (por defecto `erp_dev`); Compose crea `erp_tenant_shared` al inicializar un volumen nuevo. El script de inicialización solo se ejecuta cuando PostgreSQL crea un volumen vacío.

Las configuraciones Prisma leen `.env` desde la raíz del repositorio. Control Plane exige `CONTROL_PLANE_DATABASE_URL`; Tenant exige `TENANT_DATABASE_URL`. Cada configuración apunta a su propio esquema y carpeta de migraciones.

## Comandos desde la raíz

| Comando | Acción |
| --- | --- |
| `pnpm db:validate` | Valida ambos esquemas |
| `pnpm db:format` | Formatea ambos esquemas |
| `pnpm db:generate` | Genera los dos clientes |
| `pnpm db:control-plane:validate` | Valida Control Plane |
| `pnpm db:control-plane:generate` | Genera el cliente Control Plane |
| `pnpm db:control-plane:migrate:dev` | Crea una migración local de Control Plane cuando existan modelos |
| `pnpm db:control-plane:migrate:deploy` | Aplica migraciones revisadas de Control Plane |
| `pnpm db:tenant:validate` | Valida Tenant |
| `pnpm db:tenant:generate` | Genera el cliente Tenant |
| `pnpm db:tenant:migrate:dev` | Crea una migración local Tenant cuando existan modelos |
| `pnpm db:tenant:migrate:deploy` | Aplica migraciones Tenant revisadas a un destino explícito |
| `pnpm --filter @erp/database build` | Genera ambos clientes y compila el paquete |
| `pnpm --filter @erp/database typecheck` | Comprueba tipos del paquete y clientes generados |

No hay migraciones de negocio en esta fase. No ejecutes los comandos de migración hasta definir los modelos, revisar el SQL generado y seleccionar el destino correcto. Un despliegue Tenant en modalidad de base por tenant debe orquestar el mismo artefacto de migración para cada destino previsto; ese orquestador aún no existe.

Las fábricas exportadas crean un cliente ligado a una cadena de conexión. No implementan el enrutamiento de tenants, el ciclo de vida compartido ni la caché de conexiones. Cuando se integren en API o Worker, una capa de composición deberá reutilizar clientes y limitar los pools; no se debe construir un cliente por petición.
