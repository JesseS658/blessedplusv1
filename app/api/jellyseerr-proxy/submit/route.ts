import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  let payload
  
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { mediaId, mediaType } = payload

  if (!mediaId || !mediaType) {
    return NextResponse.json(
      { error: 'Missing mediaId or mediaType' },
      { status: 400 }
    )
  }

  const jellyHost = process.env.JELLYSEERR_HOST
  const jellyKey = process.env.JELLYSEERR_KEY

  if (!jellyHost || !jellyKey) {
    return NextResponse.json(
      { error: 'Jellyseerr not configured' },
      { status: 500 }
    )
  }

  try {
    const url = `${jellyHost}/api/v1/request`
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'X-Api-Key': jellyKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      return NextResponse.json(
        { error: errData.message || 'Request failed' },
        { status: res.status }
      )
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json({ error: 'Submission failed' }, { status: 500 })
  }
}
