import { Plus } from 'lucide-react'
import { OutlineButton } from './ui/outline-button'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getPendingGoals } from '../http/get-pending-goals'
import { createGoalCompletion } from '../http/create-goal-completion'

export const PendingGoals = () => {
  const queryClient = useQueryClient()
  const { data } = useQuery({
    queryKey: ['pending-goals'],
    queryFn: getPendingGoals,
  })

  if (!data) return null

  const handleCompleteGoal = async (goalId: string) => {
    await createGoalCompletion(goalId)

    queryClient.invalidateQueries({ queryKey: ['summary'] })
    queryClient.invalidateQueries({ queryKey: ['pending-goals'] })
  }

  return (
    <div className="flex gap-3 flex-wrap">
      {data.map(({ id, title, completionCount, desireWeeklyFrequency }) => (
        <OutlineButton
          key={id}
          disabled={completionCount >= desireWeeklyFrequency}
          onClick={() => handleCompleteGoal(id)}
        >
          <Plus className="size-4 text-zinc-600" />
          {title}
        </OutlineButton>
      ))}
    </div>
  )
}
