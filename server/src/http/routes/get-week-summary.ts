import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { getWeekSummary } from '../../features/get-week-summary'
import { errorResponseSchema, weekSummaryResponseSchema } from '../contracts'

export const getWeekSummaryRoute: FastifyPluginAsyncZod = async app => {
  app.get(
    '/summary',
    {
      schema: {
        tags: ['summary'],
        summary: 'Get week summary',
        description:
          'Returns the progress of the current week: total completions, target total and completions grouped by day.',
        operationId: 'getWeekSummary',
        response: {
          200: weekSummaryResponseSchema,
          500: errorResponseSchema,
        },
      },
    },
    async (_, reply) => {
      const { summary } = await getWeekSummary()

      return reply.status(200).send({ summary })
    }
  )
}
