const express = require('express');

const app = express();
const PORT = 3000;

const items = [
  {
    id: 1,
    title: 'Express Routing Basics',
    type: 'link',
    content: 'https://expressjs.com/en/starter/basic-routing.html',
  },
  {
    id: 2,
    title: 'Project Kickoff Notes',
    type: 'note',
    content: 'Set up the CloudVault API with in-memory storage for week 1.',
  },
  {
    id: 3,
    title: 'Node.js Documentation',
    type: 'link',
    content: 'https://nodejs.org/en/docs',
  },
  {
    id: 4,
    title: 'API Endpoints Checklist',
    type: 'note',
    content: 'Implement GET /, GET /api/items, GET /api/items/:id, and GET /api/stats.',
  },
  {
    id: 5,
    title: 'MDN HTTP Status Codes',
    type: 'link',
    content: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
  },
];

app.get('/', (req, res) => {
  res.json({ message: 'CloudVault API is running' });
});

app.get('/api/items', (req, res) => {
  const { type } = req.query;

  if (type) {
    const filteredItems = items.filter((item) => item.type === type);
    return res.json(filteredItems);
  }

  return res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  return res.json(item);
});

app.get('/api/stats', (req, res) => {
  const notes = items.filter((item) => item.type === 'note').length;
  const links = items.filter((item) => item.type === 'link').length;

  return res.json({ notes, links, total: items.length });
});

app.listen(PORT, () => {
  console.log(`CloudVault API server is running on http://localhost:${PORT}`);
});
