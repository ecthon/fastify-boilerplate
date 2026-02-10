import Fastify from 'fastify';
import { env } from './config/env';
import { helloRoutes } from './routes/hello.routes';

const app = Fastify({
  logger: {
    level: env.NODE_ENV === 'production' ? 'info' : 'debug',
    transport: env.NODE_ENV === 'development' 
      ? {
          target: 'pino-pretty',
          options: {
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
  },
});

// Registrar rotas
app.register(helloRoutes);

// Health check
app.get('/health', async () => {
  return { status: 'ok', uptime: process.uptime() };
});

const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: env.HOST });
    console.log(`\n🚀 Servidor rodando em http://${env.HOST}:${env.PORT}`);
    console.log(`📝 Ambiente: ${env.NODE_ENV}`);
    console.log(`📦 App: ${env.APP_NAME}\n`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
