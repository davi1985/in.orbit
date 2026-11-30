type PendingGoal = {
  id: string
  title: string
  desireWeeklyFrequency: number
  completionCount: number
}

type PendingGoalsResponse = { pendingGoals: PendingGoal[] }

export const getPendingGoals = async (): Promise<PendingGoal[]> => {
  const response = await fetch('http://localhost:3333/pending-goals')
  const { pendingGoals }: PendingGoalsResponse = await response.json()

  return pendingGoals
}
