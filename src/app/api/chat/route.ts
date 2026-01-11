import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const message = body?.message ?? ''

    if (!message) {
      return NextResponse.json(
        { error: 'No message provided' },
        { status: 400 }
      )
    }

    // Prefer server env key. For local development we allow a client-provided key
    // (via `x-openai-api-key` header or `apiKey` in the body) ONLY when
    // NODE_ENV !== 'production'. This prevents leaking/storing production keys.
    const providedKey = request.headers.get('x-openai-api-key') || body?.apiKey
    const serverKey = process.env.OPENAI_API_KEY

    if (!serverKey && !providedKey) {
      return NextResponse.json(
        {
          error:
            'Missing OpenAI API key (set OPENAI_API_KEY on the server or provide apiKey in request for local development)',
        },
        { status: 500 }
      )
    }

    if (providedKey && process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Client-provided API keys are not allowed in production' },
        { status: 403 }
      )
    }

    const apiKey = serverKey ?? providedKey
    const usingProvidedKey = !!providedKey && !serverKey

    // Call OpenAI Chat Completions API
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 800,
        temperature: 0.7,
      }),
    })

    if (!resp.ok) {
      const text = await resp.text()
      return NextResponse.json(
        { error: 'OpenAI API error', details: text },
        { status: resp.status }
      )
    }

    const data = await resp.json()
    const reply = data?.choices?.[0]?.message?.content ?? null
    const model = data?.model ?? null
    const usage = data?.usage ?? null
    const warning = usingProvidedKey
      ? 'Using API key provided in request (insecure). Add OPENAI_API_KEY server-side to avoid this.'
      : undefined

    return NextResponse.json({ reply, model, usage, warning })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
