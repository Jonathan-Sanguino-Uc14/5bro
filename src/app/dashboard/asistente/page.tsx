'use client'

import { useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useAuth } from '@/lib/auth/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

type Message = { role: 'user' | 'assistant'; content: string }
const enabled = process.env.NEXT_PUBLIC_AI_ENABLED === 'true'

export default function AssistantPage() {
  const { session } = useAuth()
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const request = useRef(false)

  async function ask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = question.trim()
    if (!message || !session || request.current || !enabled) return

    request.current = true
    setPending(true)
    setError('')
    try {
      const date = new Date()
      const today = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
        .map(part => String(part).padStart(2, '0')).join('-')
      const { data, error: responseError } = await createClient().functions.invoke<{ content: string }>('asistente', {
        headers: { Authorization: `Bearer ${session.access_token}` },
        body: { message, history: messages.slice(-10), today },
        signal: AbortSignal.timeout(100_000),
      })
      if (responseError || typeof data?.content !== 'string' || !data.content.trim()) {
        setError('El asistente no pudo responder. Intenta de nuevo en unos momentos.')
        return
      }
      setMessages(previous => [...previous, { role: 'user', content: message }, { role: 'assistant', content: data.content }])
      setQuestion('')
    } catch {
      setError('No se pudo conectar con el asistente.')
    } finally {
      request.current = false
      setPending(false)
    }
  }

  return <div className="max-w-3xl space-y-5">
    <h1 className="flex items-center gap-2 text-2xl font-bold"><Sparkles size={22} /> Asistente 5Bro</h1>
    <p className="text-muted-foreground">Consulta tus ventas, gastos o inventario. El asistente accede a tus registros en modo de solo lectura.</p>
    {!enabled ? <p role="status">El asistente todavía no está habilitado en esta versión web.</p> : <>
      {messages.length > 0 && <ol role="log" aria-label="Conversación" className="space-y-3">
        {messages.map(({ role, content }, index) => <li key={index}>
          <Card><CardHeader><CardTitle>{role === 'user' ? 'Tú' : '5Bro'}</CardTitle></CardHeader>
            <CardContent className="whitespace-pre-wrap break-words">{content}</CardContent>
          </Card>
        </li>)}
      </ol>}
      <form onSubmit={ask} className="space-y-3">
        <Label htmlFor="question">Tu pregunta</Label>
        <textarea id="question" className="w-full rounded-lg border bg-background p-3"
          value={question} onChange={event => setQuestion(event.target.value)} rows={3} maxLength={1000}
          placeholder="¿Cuánto vendí hoy?" required disabled={pending} />
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <Button type="submit" disabled={pending || !question.trim()}>{pending ? 'Consultando…' : 'Preguntar'}</Button>
      </form>
    </>}
  </div>
}
