# Worker

Aplicación NestJS sin servidor HTTP, iniciada con NestFactory.createApplicationContext(). Los directorios jobs, processors y consumers quedan disponibles para trabajo futuro; todavía no se instala una cola ni se ejecutan tareas de negocio.

## Desarrollo

Desde la raíz del monorepo, prepara .env y ejecuta:

    pnpm dev:worker

El proceso valida configuración, inicializa el contexto, habilita los hooks de apagado y registra errores de inicio. En modo watch el compilador mantiene el proceso de desarrollo activo. En producción, sin consumidores ni otros recursos activos, el proceso puede finalizar después del bootstrap; no se añade un temporizador artificial para mantenerlo vivo.

## Comprobaciones

    pnpm --filter @erp/configuration build
    pnpm --filter @erp/worker build
    pnpm --filter @erp/worker typecheck
    pnpm --filter @erp/worker test
    pnpm --filter @erp/worker test:integration
