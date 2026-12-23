
import { DatabaseSync } from 'node:sqlite'
import path from 'node:path'
import fs from 'node:fs'

// Crear carpeta para almacenar la base de datos
const dataDirectory = path.join(process.cwd(), 'server', 'data')

if (!fs.existsSync(dataDirectory)) {
  fs.mkdirSync(dataDirectory, { recursive: true })
}

// Crear o abrir la base de datos
const databasePath = path.join(dataDirectory, 'gameexplorer.db')

export const db = new DatabaseSync(databasePath)

// Crear tabla de videojuegos con todos los campos de la aplicación
db.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    genre TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Aventura',
    platform TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    year INTEGER NOT NULL,
    rating REAL NOT NULL
  )
`)

// Comprobar si existen las columnas category y description
const columns = db.prepare('PRAGMA table_info(games)').all() as {
  name: string
}[]

const columnNames = columns.map(column => column.name)

// Agregar category si todavía no existe
if (!columnNames.includes('category')) {
  db.exec(`
    ALTER TABLE games
    ADD COLUMN category TEXT NOT NULL DEFAULT 'Aventura'
  `)
}

// Agregar description si todavía no existe
if (!columnNames.includes('description')) {
  db.exec(`
    ALTER TABLE games
    ADD COLUMN description TEXT NOT NULL DEFAULT ''
  `)
}

// Insertar videojuegos iniciales solamente si la tabla está vacía
const result = db.prepare('SELECT COUNT(*) AS total FROM games').get() as {
  total: number
}

if (result.total === 0) {
  const insertGame = db.prepare(`
    INSERT INTO games (
      id, title, genre, category, platform,
      description, year, rating
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const games = [
    [1, 'Elden Ring', 'RPG', 'Aventura', 'PC', 'Un RPG de mundo abierto desarrollado por FromSoftware.', 2022, 9.5],
    [2, 'Minecraft', 'Sandbox', 'Creatividad', 'PC', 'Explora mundos, construye estructuras y sobrevive.', 2011, 9.0],
    [3, 'Resident Evil 4', 'Survival Horror', 'Terror', 'PC', 'Una aventura de supervivencia y terror.', 2023, 9.2],
    [4, 'The Witcher 3', 'RPG', 'Aventura', 'PC', 'Acompaña a Geralt en una aventura de fantasía.', 2015, 9.7],
    [5, 'Forza Horizon 5', 'Carreras', 'Deportes', 'Xbox', 'Compite en carreras dentro de un mundo abierto.', 2021, 9.0],
  ]

  for (const game of games) {
    insertGame.run(...game)
  }
}
