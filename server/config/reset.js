import 'dotenv/config'
import { pool } from './database.js'
import gameData from '../data/games.js'

async function createGamesTable() {
    const createTableQuery = `
        DROP TABLE IF EXISTS games;

        CREATE TABLE IF NOT EXISTS games (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            genre VARCHAR(255) NOT NULL,
            mode VARCHAR(255) NOT NULL,
            image VARCHAR(255) NOT NULL,
            description TEXT NOT NULL
        )
    `

    try {
        const res = await pool.query(createTableQuery)
        console.log('games table cerated successfully')
    } catch (err) {
        console.error('error creating games table', err)
    }
}

async function seedGamesTable() {
    await createGamesTable()

    gameData.forEach((game) => {
        const insertQuery = {
            text: 'INSERT INTO games (name, genre, mode, image, description) VALUES ($1, $2, $3, $4, $5)'
        }

        const values = [
            game.name,
            game.genre,
            game.mode,
            game.image,
            game.description
        ]

        pool.query(insertQuery, values, (err,res) => {
            if (err) {
                console.error('error inserting game', err)
                return
            }
            console.log(`${game.name} added successfully`)
        })
    })
}

seedGamesTable()
