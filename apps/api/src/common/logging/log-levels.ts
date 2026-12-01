import type { LogLevel } from '@nestjs/common';

const LEVELS: Record<string, LogLevel[]> = {
  error: ['error'],
  warn: ['error', 'warn'],
  log: ['error', 'warn', 'log'],
  debug: ['error', 'warn', 'log', 'debug'],
  verbose: ['error', 'warn', 'log', 'debug', 'verbose'],
};

export function getNestLogLevels(value: string | undefined): LogLevel[] {
  return LEVELS[value?.toLowerCase() ?? 'log'] ?? LEVELS.log ?? ['error', 'warn', 'log'];
}
