import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const searchTerm = req.nextUrl.searchParams.get('term')
  
  if (!searchTerm) {
    return NextResponse.json({ error: 'Missing term parameter' }, { status: 400 })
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
    const url = `${jellyHost}/api/v1/search?query=${encodeURIComponent(searchTerm)}`
    const res = await fetch(url, {
      headers: { 'X-Api-Key': jellyKey },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Search failed' }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json({ error: 'Request failed' }, { status: 500 })
  }
}
