import { useState, useEffect } from 'react'
import './App.css'
const API = 'http://localhost:5000/api/cards'

export default function App() {
  const [name, setName] = useState('')
  const [occasion, setOccasion] = useState('Birthday')
  const [message, setMessage] = useState('')
  const [theme, setTheme] = useState('pink')
  const [open, setOpen] = useState(false)
  const [cards, setCards] = useState([])

  const load = () => fetch(API).then(r => r.json()).then(setCards)
  useEffect(() => { load() }, [])

  const save = async () => {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, occasion, message, theme })
    })
    load()
  }
  const del = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div className="app">
      <h1>🎉 Greeting Card Maker</h1>
      <div className="form">
        <input placeholder="Recipient name" value={name}
          onChange={e => setName(e.target.value)} />
        <select value={occasion} onChange={e => setOccasion(e.target.value)}>
          <option>Birthday</option><option>Friendship</option>
          <option>Festival</option><option>Congratulations</option>
          <option>Thank You</option>
        </select>
        <textarea placeholder="Personal message" value={message}
          onChange={e => setMessage(e.target.value)} />
        <select value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="pink">Pink</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
        </select>
        <button onClick={save}>Save Card</button>
      </div>

      <div className={`card ${theme}`}>
        {!open ? (
          <button onClick={() => setOpen(true)}>Open Card</button>
        ) : (
          <>
            <div className="balloons">🎈 🎈 🎈 ✨ ⭐</div>
            <h2>{occasion}!</h2>
            <h3>Dear {name || 'Friend'},</h3>
            <p>{message || 'Your message here'}</p>
            <button onClick={() => setOpen(false)}>Close</button>
          </>
        )}
      </div>

      <h2>Saved Cards</h2>
      {cards.map(c => (
        <div key={c.id} className={`saved ${c.theme}`}>
          <b>{c.occasion}</b> for {c.name}: {c.message}
          <button onClick={() => del(c.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}