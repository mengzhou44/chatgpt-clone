'use client'

import { useState } from 'react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

export default function Page() {
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState<string | null>(null)
  const [model, setModel] = useState<string | null>(null)
  const [usage, setUsage] = useState<{
    prompt_tokens?: number
    completion_tokens?: number
    total_tokens?: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function send() {
    setLoading(true)
    setError(null)
    setWarning(null)
    setModel(null)
    setUsage(null)
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      }

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({ message }),
      })
      const data = await res.json()
      if (!res.ok) {
        const details = data?.details ?? data?.error ?? 'Unknown error'
        setError(String(details))
        return
      }

      if (data?.warning) setWarning(data.warning)
      setReply(data.reply ?? null)
      setModel(data.model ?? null)
      setUsage(data.usage ?? null)
    } catch (err) {
      setError('Error: could not reach API')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <div className='flex items-center justify-between mb-4'>
        <h1 className='text-2xl font-semibold'>Chat UI (scaffold)</h1>
        <div className='text-sm text-slate-600 flex items-center gap-3'>
          <div className='text-sm text-slate-600'>
            {model ? (
              <span className='px-2 py-1 bg-slate-100 rounded'>
                Model: {model}
              </span>
            ) : (
              <span className='px-2 py-1 bg-yellow-50 rounded'>
                Model: local
              </span>
            )}
          </div>
        </div>
      </div>

      <div className='space-y-3'>
        {error && (
          <div className='p-3 bg-red-50 text-red-800 border border-red-100 rounded'>
            <strong>Error:</strong> {error}
          </div>
        )}

        {warning && (
          <div className='p-3 bg-yellow-50 text-yellow-800 border border-yellow-100 rounded'>
            <strong>Warning:</strong> {warning}
          </div>
        )}

        <Input
          placeholder='Say something...'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className='flex gap-2'>
          <Button onClick={send} disabled={loading || !message}>
            {loading ? 'Sending...' : 'Send'}
          </Button>
        </div>

        {reply && (
          <div className='mt-4 p-4 bg-white rounded-md border'>
            <div className='flex items-start justify-between'>
              <h3 className='font-medium'>Reply</h3>
              {usage && (
                <div className='text-sm text-slate-500'>
                  Tokens: {usage.total_tokens ?? '-'}
                </div>
              )}
            </div>
            <p className='mt-2 whitespace-pre-wrap'>{reply}</p>
          </div>
        )}
      </div>
    </main>
  )
}
