type Summary = {
  completed: number
  total: number
  goalsPerDay: Record<
    string,
    { id: string; title: string; completedAt: string }[]
  >
}

type SummaryResponse = { summary: Summary }

export const getSummary = async (): Promise<Summary> => {
  const response = await fetch('http://localhost:3333/summary')
  const { summary }: SummaryResponse = await response.json()

  return summary
}
