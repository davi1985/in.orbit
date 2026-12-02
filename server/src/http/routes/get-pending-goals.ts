import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { getWeekPendingGoals } from '../../features/get-week-pending-goals'
import { errorResponseSchema, pendingGoalsResponseSchema } from '../contracts'

export const getPendingRoute: FastifyPluginAsyncZod = async app => {
  app.get(
    '/pending-goals',
    {
      schema: {
        tags: ['goals'],
        summary: 'List pending goals',
        description:
          'Returns every goal tracked for the current week together with how many times it was completed.',
        operationId: 'getWeekPendingGoals',
        response: {
          200: pendingGoalsResponseSchema,
          500: errorResponseSchema,
        },
      },
    },
    async (_, reply) => {
      const { pendingGoals } = await getWeekPendingGoals()

      return reply.status(200).send({ pendingGoals })
    }
  )
}
