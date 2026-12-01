# Guía para módulos

Estas reglas preparan los límites; no crean todavía funcionalidad de ERP.

## Crear un módulo

1. Define el subdominio y el propietario de sus reglas antes de crear archivos.
2. Mantén el código primero dentro del módulo correspondiente bajo packages/platform/ o packages/business/.
3. Añade un package.json al módulo cuando tenga una API pública útil para otra aplicación o módulo. Usa nombre con ámbito, por ejemplo @erp/business-sales, private: true y type: module.
4. Exporta solo interfaces públicas desde un punto de entrada. No importes archivos internos de otro módulo por rutas relativas.
5. Añade la dependencia desde el consumidor con "@erp/business-sales": "workspace:*" y ejecuta pnpm install para actualizar el lockfile raíz.
6. Añade pruebas del módulo y verifica pnpm lint, pnpm typecheck, pnpm test y pnpm build.

## Capas

- domain: reglas, entidades, objetos de valor, eventos y contratos de repositorio del subdominio.
- application: casos de uso y coordinación a través de puertos.
- infrastructure: adaptadores de persistencia e integraciones externas.
- presentation: controladores HTTP, validación y mapeo de transporte.

El dominio no depende de NestJS, Prisma, Express ni otros módulos. La infraestructura implementa los contratos definidos por el dominio o aplicación. La presentación traduce el protocolo de entrada y delega en casos de uso.

## Dependencias entre módulos

- Evita ciclos; pnpm puede resolver paquetes, pero no valida el diseño del dominio.
- No leas directamente las tablas o repositorios internos de otro módulo.
- Usa contratos públicos, puertos o eventos cuando un módulo necesite colaborar con otro.
- Mantén las transacciones que requieren consistencia inmediata en una frontera de módulo bien definida; no conviertas cada carpeta en un servicio distribuido.
- El código compartido debe ser pequeño y técnico. Las reglas de negocio pertenecen al módulo que las posee.

## Multi-tenancy

El aislamiento por cliente no está implementado en esta fase. Antes de guardar datos de clientes, diseña cómo se resuelven tenant y usuario en cada petición, cómo se filtran las consultas y cómo se prueban los intentos de acceso cruzado. No confíes únicamente en que cada controlador recuerde agregar un filtro.
