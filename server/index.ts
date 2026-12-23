
import express from 'express'
import { db } from './database'

const app = express()
const PORT = 3000

app.use(express.json())

// Servicio GET para consultar videojuegos
app.get('/api/games', (req, res) => {
  const search = String(req.query.search || '').trim()

  const games = db.prepare(`
    SELECT *
    FROM games
    WHERE LOWER(title) LIKE LOWER(?)
       OR LOWER(genre) LIKE LOWER(?)
    ORDER BY title ASC
  `).all(`%${search}%`, `%${search}%`)

  res.json({
    success: true,
    total: games.length,
    games,
  })
})

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`GameExplorer API ejecutándose en http://localhost:${PORT}`)
})
