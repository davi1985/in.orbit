import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { createGoal } from '../../features/create-goal'
import {
  createGoalBodySchema,
  createGoalResponseSchema,
  errorResponseSchema,
} from '../contracts'

export const createGoalRoute: FastifyPluginAsyncZod = async app => {
  app.post(
    '/goals',
    {
      schema: {
        tags: ['goals'],
        summary: 'Create a goal',
        description:
          'Creates a new weekly goal with a target number of completions between 1 and 7.',
        operationId: 'createGoal',
        body: createGoalBodySchema,
        response: {
          201: createGoalResponseSchema,
          400: errorResponseSchema,
          500: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { title, desiredWeeklyFrequency } = request.body

      const { goal } = await createGoal({
        title,
        desiredWeeklyFrequency,
      })

      return reply.status(201).send({ goal })
    }
  )
}
