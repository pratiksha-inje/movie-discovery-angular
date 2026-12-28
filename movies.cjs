const http = require('node:http')
const key = process.env.OMDB_API_KEY
if (!key) throw new Error('Set OMDB_API_KEY before starting the movie service.')
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (req.method !== 'GET' || url.pathname !== '/api/movies') return res.writeHead(404).end()
  const target = new URL('https://www.omdbapi.com/')
  for (const field of ['s','i','type','page','plot']) {
    const value = url.searchParams.get(field)
    if (value) target.searchParams.set(field, value.slice(0, 160))
  }
  if (!target.searchParams.has('s') && !target.searchParams.has('i')) return res.writeHead(400).end()
  target.searchParams.set('apikey',key)
  try {
    const response = await fetch(target,{signal:AbortSignal.timeout(8000),redirect:'error'})
    const data = await response.json()
    res.writeHead(response.status,{'Content-Type':'application/json'}).end(JSON.stringify(data))
  } catch { res.writeHead(502).end() }
}).listen(4312,'127.0.0.1')
