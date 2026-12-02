import { z } from 'zod'

export const errorResponseSchema = z
  .object({
    statusCode: z.number().int().describe('HTTP status code'),
    error: z.string().describe('Short, machine-friendly error name'),
    message: z.string().describe('Human-readable error message'),
    details: z
      .record(z.string(), z.unknown())
      .optional()
      .describe('Optional context, such as the validation issues'),
  })
  .describe('Standard error payload returned by the API')
z.globalRegistry.add(errorResponseSchema, { id: 'ErrorResponse' })

export const goalSchema = z
  .object({
    id: z.string().describe('Unique goal identifier (cuid2)'),
    title: z.string().describe('Goal title'),
    desiredWeeklyFrequency: z
      .number()
      .int()
      .min(1)
      .max(7)
      .describe('Target number of completions per week'),
    createdAt: z.date().describe('Moment the goal was created'),
  })
  .describe('A weekly goal')
z.globalRegistry.add(goalSchema, { id: 'Goal' })

export const createGoalBodySchema = z
  .object({
    title: z.string().describe('Goal title'),
    desiredWeeklyFrequency: z
      .number()
      .int()
      .min(1)
      .max(7)
      .describe('Target number of completions per week (between 1 and 7)'),
  })
  .describe('Payload used to create a new goal')
z.globalRegistry.add(createGoalBodySchema, { id: 'CreateGoalBody' })

export const createGoalResponseSchema = z
  .object({
    goal: goalSchema,
  })
  .describe('The goal that was just created')
z.globalRegistry.add(createGoalResponseSchema, { id: 'CreateGoalResponse' })

export const createCompletionBodySchema = z
  .object({
    goalId: z.string().describe('Identifier of the goal being completed'),
  })
  .describe('Payload used to register a goal completion')
z.globalRegistry.add(createCompletionBodySchema, { id: 'CreateCompletionBody' })

export const pendingGoalSchema = z
  .object({
    id: z.string().describe('Unique goal identifier (cuid2)'),
    title: z.string().describe('Goal title'),
    desiredWeeklyFrequency: z
      .number()
      .int()
      .describe('Target number of completions per week'),
    completionCount: z
      .number()
      .int()
      .describe('How many times the goal was completed in the current week'),
  })
  .describe('A goal and its progress for the current week')
z.globalRegistry.add(pendingGoalSchema, { id: 'PendingGoal' })

export const pendingGoalsResponseSchema = z
  .object({
    pendingGoals: z.array(pendingGoalSchema),
  })
  .describe('Goals tracked for the current week')
z.globalRegistry.add(pendingGoalsResponseSchema, {
  id: 'PendingGoalsResponse',
})

export const goalCompletionSchema = z
  .object({
    id: z.string().describe('Unique completion identifier (cuid2)'),
    title: z.string().describe('Title of the completed goal'),
    completedAt: z
      .string()
      .describe('Moment the goal was completed (ISO 8601 timestamp)'),
  })
  .describe('A single goal completion')
z.globalRegistry.add(goalCompletionSchema, { id: 'GoalCompletion' })

export const weekSummarySchema = z
  .object({
    completed: z
      .number()
      .int()
      .describe('Total number of completions in the current week'),
    total: z
      .number()
      .int()
      .nullable()
      .describe('Sum of the desired weekly frequency of all goals'),
    goalsPerDay: z
      .record(z.string(), z.array(goalCompletionSchema))
      .nullable()
      .describe('Completions grouped by day (YYYY-MM-DD)'),
  })
  .describe('Progress summary for the current week')
z.globalRegistry.add(weekSummarySchema, { id: 'WeekSummary' })

export const weekSummaryResponseSchema = z
  .object({
    summary: weekSummarySchema,
  })
  .describe('Weekly progress summary')
z.globalRegistry.add(weekSummaryResponseSchema, { id: 'WeekSummaryResponse' })
