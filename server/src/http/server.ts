import fastifyCors from '@fastify/cors'
import { fastifySwagger } from '@fastify/swagger'
import { fastifySwaggerUi } from '@fastify/swagger-ui'
import fastify, { type FastifyError } from 'fastify'
import {
  hasZodFastifySchemaValidationErrors,
  isResponseSerializationError,
  jsonSchemaTransform,
  jsonSchemaTransformObject,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { createCompletionRoute } from './routes/create-completion'
import { createGoalRoute } from './routes/create-goal'
import { getPendingRoute } from './routes/get-pending-goals'
import { getWeekSummaryRoute } from './routes/get-week-summary'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.register(fastifyCors, { origin: '*' })
app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler((error: FastifyError, request, reply) => {
  if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.status(400).send({
      statusCode: 400,
      error: 'Bad Request',
      message: "Request doesn't match the schema",
      details: {
        issues: error.validation,
        method: request.method,
        url: request.url,
      },
    })
  }

  if (isResponseSerializationError(error)) {
    return reply.status(500).send({
      statusCode: 500,
      error: 'Internal Server Error',
      message: "Response doesn't match the schema",
      details: {
        issues: error.cause.issues,
        method: error.method,
        url: error.url,
      },
    })
  }

  const statusCode = error.statusCode ?? 500

  return reply.status(statusCode).send({
    statusCode,
    error: error.code || error.name,
    message: error.message,
  })
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'in.orbit API',
      description:
        'HTTP API for tracking weekly goals, registering completions and following the progress of the current week.',
      version: '1.0.0',
    },
    servers: [
      {
        url: 'http://localhost:3333',
        description: 'Local development',
      },
    ],
    tags: [
      {
        name: 'goals',
        description: 'Create and inspect the goals of the current week',
      },
      {
        name: 'completions',
        description: 'Register completions for a goal',
      },
      {
        name: 'summary',
        description: 'Aggregated progress of the current week',
      },
    ],
  },
  transform: jsonSchemaTransform,
  transformObject: jsonSchemaTransformObject,
})

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
})

app.register(createGoalRoute)
app.register(createCompletionRoute)
app.register(getPendingRoute)
app.register(getWeekSummaryRoute)

app
  .listen({
    port: 3333,
  })
  .then(() => console.log('Server running at http://localhost:3333'))
