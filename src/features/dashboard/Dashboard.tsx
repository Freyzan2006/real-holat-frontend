import { useState } from 'react'
import { ThumbsUp, ThumbsDown, Send, MessageCircle } from 'lucide-react'
import type { Comment } from './types/Dashboard.types'
import { Button } from '@base-ui/react'

export function Dashboard() {
  const [comments, setComments] = useState<Comment[]>([])
  const [input, setInput] = useState('')
  // const [sending, setSending] = useState(false) — больше не нужен

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    // Ничего не делаем — комментарий не добавляется
    setInput('') // просто очищаем поле
  }

  const like = (id: number) => {
    setComments(prev =>
      prev.map(c => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
    )
  }

  const dislike = (id: number) => {
    setComments(prev =>
      prev.map(c => (c.id === id ? { ...c, dislikes: c.dislikes + 1 } : c))
    )
  }

  // Статистика для круга (всегда 0, т.к. комментариев нет)
  const totalComments = comments.length
  const totalLikes = comments.reduce((sum, c) => sum + c.likes, 0)
  const totalDislikes = comments.reduce((sum, c) => sum + c.dislikes, 0)
  const totalReactions = totalLikes + totalDislikes || 1
  const positiveRatio = Math.round((totalLikes / totalReactions) * 100) || 0

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-16">

        {/* Круглый индикатор настроения */}
        <div className="mb-12 flex justify-center">
          <div className="relative h-40 w-40 sm:h-48 sm:w-48">
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 100 100"
            >
              {/* Фон */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Прогресс */}
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="10"
                strokeDasharray={`${positiveRatio * 2.64} 264`}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold sm:text-5xl">
                {positiveRatio}
                <span className="text-2xl sm:text-3xl">%</span>
              </span>
              <span className="mt-1 text-sm text-muted-foreground">
                позитив
              </span>
            </div>
          </div>
        </div>

        {/* Краткая статистика */}
        <div className="mb-10 grid grid-cols-3 gap-4 text-center">
          <div className="rounded-lg border bg-card p-4">
            <div className="text-2xl font-semibold">{totalComments}</div>
            <div className="text-xs text-muted-foreground">сообщений</div>
          </div>
          <div className="rounded-lg border bg-card p-4 text-green-600 dark:text-green-400">
            <div className="text-2xl font-semibold">{totalLikes}</div>
            <div className="text-xs text-muted-foreground">лайка</div>
          </div>
          <div className="rounded-lg border bg-card p-4 text-red-600 dark:text-red-400">
            <div className="text-2xl font-semibold">{totalDislikes}</div>
            <div className="text-xs text-muted-foreground">дизлайка</div>
          </div>
        </div>

        {/* Форма ввода — отображается, но ничего не сохраняет */}
        <form onSubmit={handleSubmit} className="mb-12">
          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Твоё мнение..."
              rows={2}
              className="min-h-[80px] w-full resize-none rounded-lg border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 focus:outline-none"
              maxLength={300}
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 sm:h-[80px] sm:w-28 sm:flex-col"
            >
              <Send className="h-4 w-4" />
              <span className="text-sm sm:text-xs">Отправить</span>
            </button>
          </div>
        </form>

        {/* Список комментариев */}
        <div className="space-y-5">
          {comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border bg-card/50 py-16 text-center text-muted-foreground">
              <MessageCircle className="mb-3 h-10 w-10 opacity-40" />
              <p>Пока никто ничего не написал</p>
            </div>
          ) : (
            comments.map(comment => (
              <div
                key={comment.id}
                className="rounded-lg border bg-card p-5 shadow-sm transition-all hover:shadow"
              >
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {comment.text}
                </p>
                <div className="mt-4 flex items-center gap-6 text-xs text-muted-foreground">
                  <Button
                    onClick={() => like(comment.id)}
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {comment.likes}
                  </Button>
                  <Button
                    onClick={() => dislike(comment.id)}
                    className="inline-flex items-center gap-1.5 hover:text-destructive transition-colors"
                  >
                    <ThumbsDown className="h-3.5 w-3.5" />
                    {comment.dislikes}
                  </Button>
                  <span>{comment.createdAt}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}