import pino, { Logger } from 'pino';

// Shared logging setup. OpenTelemetry SDK wiring (traces/metrics) is intentionally left to
// apps/api/src/main.ts and apps/worker/src/main.ts, each with a console exporter for now —
// swap in a real backend (OTel collector, etc.) before production.

export function createLogger(serviceName: string): Logger {
  return pino({
    name: serviceName,
    level: process.env.LOG_LEVEL ?? 'info',
    redact: ['req.headers.authorization', '*.password', '*.secret', '*.token'],
  });
}
