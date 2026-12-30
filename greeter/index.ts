import express from 'express'

const app = express()

const PORT = process.env.PORT || 3002;

app.get('/', async (req, res) => {
    res.send(process.env.GREETING)
})

app.listen(PORT, () => {
    console.log('Logger running on port', PORT)
})