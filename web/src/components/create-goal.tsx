import { X } from 'lucide-react'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import {
  RadioGroup,
  RadioGroupIndicator,
  RadioGroupItem,
} from './ui/radio-group'
import { Button } from './ui/button'
import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createGoal } from '../http/create-goal'
import { useQueryClient } from '@tanstack/react-query'

const createGoalForm = z.object({
  title: z.string().min(1, 'Informe a atividade que deseja atualizar'),
  desiredWeeklyFrequency: z.number().min(1).max(7),
})

type CreateGoalForm = z.infer<typeof createGoalForm>

const days = [
  { value: 1, emoji: '🥱' },
  { value: 2, emoji: '🙂' },
  { value: 3, emoji: '😎' },
  { value: 4, emoji: '🤩' },
  { value: 5, emoji: '😴' },
  { value: 6, emoji: '😐' },
  { value: 7, emoji: '🔥' },
]

export const CreateGoal = () => {
  const queryClient = useQueryClient()
  const { register, control, handleSubmit, formState, reset } =
    useForm<CreateGoalForm>({
      resolver: zodResolver(createGoalForm),
    })

  const handleCreateGoal = async ({
    title,
    desiredWeeklyFrequency,
  }: CreateGoalForm) => {
    await createGoal({
      title,
      desiredWeeklyFrequency,
    })

    queryClient.invalidateQueries({ queryKey: ['summary'] })
    queryClient.invalidateQueries({ queryKey: ['pending-goals'] })
    reset()
  }

  return (
    <DialogContent>
      <div className="flex flex-col gap-6 h-full">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <DialogTitle>Cadastrar meta</DialogTitle>

            <DialogClose>
              <X className="size-5 text-zinc-600" />
            </DialogClose>
          </div>

          <DialogDescription>
            Adicione atividades que te fazem bem e que você quer continuar
            praticando toda semana.
          </DialogDescription>
        </div>

        <form
          className="flex flex-col justify-between flex-1"
          onSubmit={handleSubmit(handleCreateGoal)}
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label htmlFor={'title'}>Qual a atividade ?</Label>
              <Input
                id="title"
                autoFocus
                placeholder="Praticar exercícios, estudar ingles, etc ..."
                {...register('title')}
              />

              {formState.errors.title && (
                <p className="text-red-400 text-sm">
                  {formState.errors.title.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor={'title'}>Quantas vezes na semana ?</Label>

              <Controller
                control={control}
                name="desiredWeeklyFrequency"
                defaultValue={3}
                render={({ field }) => {
                  return (
                    <RadioGroup
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={String(field.value)}
                    >
                      {days.map(({ value, emoji }) => (
                        <RadioGroupItem value={value.toString()} key={value}>
                          <RadioGroupIndicator />
                          <span className="text-zinc-300 text-sm font-medium leading-none">
                            {value === 7
                              ? 'Todos os dias da semana'
                              : `${value}x na semana`}
                          </span>
                          <span className="text-lg leading-none">{emoji}</span>
                        </RadioGroupItem>
                      ))}
                    </RadioGroup>
                  )
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <DialogClose asChild>
              <Button variant="secondary" className="flex-1" type="button">
                Fechar
              </Button>
            </DialogClose>

            <Button className="flex-1">Salvar</Button>
          </div>
        </form>
      </div>
    </DialogContent>
  )
}
