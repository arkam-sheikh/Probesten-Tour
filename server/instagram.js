const refreshInterval = 5 * 60 * 1000

function secureMediaUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}

export function createInstagramFeed({ token, accountId, request = fetch }) {
  if (!token || !/^\d+$/.test(accountId || '')) {
    return async () => ({ connected: false, reels: [] })
  }

  let cached
  let expires = 0
  let pending
  async function refresh() {
    const endpoint = new URL('https://graph.instagram.com/v27.0/' + accountId + '/media')
    endpoint.searchParams.set('fields', 'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink')
    endpoint.searchParams.set('limit', '35')
    const response = await request(endpoint, {
      headers: { Authorization: 'Bearer ' + token },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error('Instagram feed unavailable')
    const { data } = await response.json()
    if (!Array.isArray(data)) throw new Error('Invalid Instagram feed')
    cached = {
      connected: true,
      reels: data.filter((item) => item.media_type === 'VIDEO' && item.media_product_type === 'REELS')
        .map((item) => ({
          id: String(item.id),
          caption: typeof item.caption === 'string' ? item.caption.slice(0, 120) : '',
          video: secureMediaUrl(item.media_url),
          poster: secureMediaUrl(item.thumbnail_url),
          permalink: secureMediaUrl(item.permalink),
        }))
        .filter((item) => item.video).slice(0, 8),
    }
    expires = Date.now() + refreshInterval
    return cached
  }
  return async () => {
    if (Date.now() < expires) return cached || { connected: false, reels: [] }
    if (!pending) pending = refresh().catch(() => {
      expires = Date.now() + 30_000
      return cached || { connected: false, reels: [] }
    }).finally(() => { pending = null })
    return pending
  }
}

export function instagramMiddleware(feed) {
  return async (req, res, next) => {
    if (req.method !== 'GET' || req.url?.split('?')[0] !== '/api/instagram-reels') return next()
    const result = await feed()
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify(result))
  }
}
