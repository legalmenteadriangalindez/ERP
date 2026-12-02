
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export function findWorkspaceEnvFile(
  startDirectory: string = process.cwd(),
): string {
  let currentDirectory = resolve(startDirectory);

  while (true) {
    const envFile = resolve(currentDirectory, '.env');

    if (existsSync(envFile)) {
      return envFile;
    }

    const parentDirectory = dirname(currentDirectory);

    if (parentDirectory === currentDirectory) {
      break;
    }

    currentDirectory = parentDirectory;
  }

  // Nest ConfigModule admite un archivo inexistente:
  // las variables también pueden proceder del entorno del proceso.
  return resolve(startDirectory, '.env');
}
