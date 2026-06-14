import express from 'express'
import 'dotenv/config'
import gamesRouter from './routes/games.js'

const app = express()

app.use('/public', express.static('../client/public'))

app.use('/src', express.static('../client/src'))

app.use('/scripts', express.static('../client/public/scripts'))

app.use('/games', gamesRouter)

app.get('/', (req, res) => {
  res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">My Top PSP Games API</h1>')
})



const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`)
})