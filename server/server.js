const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let cards = [];
let id = 1;
app.post('/api/cards', (req, res) => {
  const c = { id: id++, ...req.body };
  cards.push(c);
  res.json(c);
});
app.get('/api/cards', (req, res) => res.json(cards));
app.delete('/api/cards/:id', (req, res) => {
  cards = cards.filter(c => c.id != req.params.id);
  res.json({ ok: true });
});
app.listen(5000, () => console.log('Server on 5000'));