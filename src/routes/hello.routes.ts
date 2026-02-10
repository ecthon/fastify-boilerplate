import { FastifyInstance } from 'fastify';
import { z } from 'zod';

const querySchema = z.object({
  name: z.string().optional().default('World'),
});

export async function helloRoutes(app: FastifyInstance) {
  app.get('/hello', async (request, reply) => {
    const { name } = querySchema.parse(request.query);

    return reply.send({
      message: `Hello, ${name}!`,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/', async (request, reply) => {
    return reply.send({
      message: 'Fastify Boilerplate API',
      version: '1.0.0',
      status: 'running',
    });
  });
}
