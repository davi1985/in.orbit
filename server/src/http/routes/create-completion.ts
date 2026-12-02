import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { createGoalCompletion } from '../../features/create-goal-completion'
import { createCompletionBodySchema, errorResponseSchema } from '../contracts'

export const createCompletionRoute: FastifyPluginAsyncZod = async app => {
  app.post(
    '/completions',
    {
      schema: {
        tags: ['completions'],
        summary: 'Complete a goal',
        description:
          'Registers a completion for a goal in the current week. A goal cannot be completed more times than its desired weekly frequency.',
        operationId: 'createGoalCompletion',
        body: createCompletionBodySchema,
        response: {
          201: z.null(),
          400: errorResponseSchema,
          500: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { goalId } = request.body

      await createGoalCompletion({
        goalId,
      })

      return reply.status(201).send(null)
    }
  )
}
