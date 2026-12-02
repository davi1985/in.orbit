import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { createGoal } from '../../features/create-goal'

export const createGoalRoute: FastifyPluginAsyncZod = async app => {
  app.post(
    '/goals',
    {
      schema: {
        tags: ['goals'],
        description: 'Create a new goal',
        body: z.object({
          title: z.string(),
          desiredWeeklyFrequency: z.number().int().min(1).max(7),
        }),
        response: {
          201: z.object({
            goal: z.object({
              title: z.string(),
              desiredWeeklyFrequency: z.number(),
              id: z.uuid(),
              createdAt: z.date(),
            }),
          }),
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
