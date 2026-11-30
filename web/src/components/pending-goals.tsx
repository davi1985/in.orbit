import { Plus } from 'lucide-react'
import { OutlineButton } from './ui/outline-button'
import { useQuery } from '@tanstack/react-query'
import { getPendingGoals } from '../http/get-pending-goals'

export const PendingGoals = () => {
  const { data } = useQuery({
    queryKey: ['pending-goals'],
    queryFn: getPendingGoals,
  })

  if (!data) return null

  return (
    <div className="flex gap-3 flex-wrap">
      {data.map(({ id, title, completionCount, desireWeeklyFrequency }) => (
        <OutlineButton
          key={id}
          disabled={completionCount >= desireWeeklyFrequency}
        >
          <Plus className="size-4 text-zinc-600" />
          {title}
        </OutlineButton>
      ))}
    </div>
  )
}
