import express from 'express'

const app = express()
const PORT = process.env.PORT || 3001

let anecdotes = [
  {
    content: 'If it hurts, do it more often',
    id: '47145',
    votes: 0,
  },
  {
    content: 'Adding manpower to a late software project makes it later!',
    id: '21149',
    votes: 0,
  },
  {
    content:
      'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    id: '69581',
    votes: 0,
  },
  {
    content:
      'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    id: '36975',
    votes: 0,
  },
  {
    content: 'Premature optimization is the root of all evil.',
    id: '25170',
    votes: 0,
  },
  {
    content:
      'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    id: '98312',
    votes: 0,
  },
]

app.use(express.json())
app.use(express.static('dist'))

app.get('/health', (_req, res) => {
  res.send('ok')
})

app.get('/version', (_req, res) => {
  res.send('2')
})

app.get('/api/anecdotes', (_req, res) => {
  res.json(anecdotes)
})

app.post('/api/anecdotes', (req, res) => {
  const { content } = req.body

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    res.status(400).json({ error: 'content is required' })
    return
  }

  const created = {
    id: String(Math.floor(Math.random() * 100000)),
    content: content.trim(),
    votes: 0,
  }
  anecdotes = [...anecdotes, created]
  res.status(201).json(created)
})

app.put('/api/anecdotes/:id', (req, res) => {
  const { id } = req.params
  const existing = anecdotes.find((a) => a.id === id)

  if (!existing) {
    res.status(404).json({ error: 'anecdote not found' })
    return
  }

  const updated = {
    ...existing,
    content: req.body.content ?? existing.content,
    votes: typeof req.body.votes === 'number' ? req.body.votes : existing.votes,
  }

  anecdotes = anecdotes.map((a) => (a.id === id ? updated : a))
  res.json(updated)
})

app.delete('/api/anecdotes/:id', (req, res) => {
  const { id } = req.params
  anecdotes = anecdotes.filter((a) => a.id !== id)
  res.status(204).end()
})

app.listen(PORT, () => {
  console.log(`Anecdotes server running on port ${PORT}`)
})
