const express = require('express');

const router = express.Router();

const items = [
  {
    id: 1,
    title: 'Express Routing Basics',
    type: 'link',
    content: 'https://expressjs.com/en/starter/basic-routing.html',
    tags: ['express', 'study'],
  },
  {
    id: 2,
    title: 'Project Kickoff Notes',
    type: 'note',
    content: 'Set up the CloudVault API with in-memory storage for week 1.',
    tags: ['project', 'notes'],
  },
  {
    id: 3,
    title: 'Node.js Documentation',
    type: 'link',
    content: 'https://nodejs.org/en/docs',
    tags: ['node', 'study'],
  },
  {
    id: 4,
    title: 'API Endpoints Checklist',
    type: 'note',
    content: 'Implement GET /, GET /api/items, GET /api/items/:id, and GET /api/stats.',
    tags: ['project', 'study'],
  },
  {
    id: 5,
    title: 'MDN HTTP Status Codes',
    type: 'link',
    content: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
    tags: ['http', 'reference'],
  },
];

let nextId = 6;

function validateItem(body) {
  if (!body || typeof body !== 'object') {
    return 'Request body is required';
  }

  const { title, type, content } = body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return 'title is required';
  }

  if (title.trim().length >= 100) {
    return 'title must be under 100 characters';
  }

  if (type !== 'note' && type !== 'link') {
    return 'type must be either "note" or "link"';
  }

  if (type === 'link') {
    if (!content || typeof content !== 'string' || !content.startsWith('http')) {
      return 'links must have content starting with http';
    }
  }

  return null;
}

router.get('/', (req, res) => {
  const { type, tag } = req.query;
  let result = items;

  if (type) {
    result = result.filter((item) => item.type === type);
  }

  if (tag) {
    result = result.filter((item) => Array.isArray(item.tags) && item.tags.includes(tag));
  }

  return res.json(result);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  return res.json(item);
});

router.post('/', (req, res) => {
  const validationError = validateItem(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { title, type, content, tags } = req.body;
  const newItem = {
    id: nextId++,
    title: title.trim(),
    type,
    content: content || '',
    tags: Array.isArray(tags) ? tags : [],
  };

  items.push(newItem);
  return res.status(201).json(newItem);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const validationError = validateItem(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { title, type, content, tags } = req.body;
  item.title = title.trim();
  item.type = type;
  item.content = content || '';
  if (Array.isArray(tags)) {
    item.tags = tags;
  }

  return res.json(item);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const [deleted] = items.splice(index, 1);
  return res.json({ message: 'Item deleted', item: deleted });
});

router.items = items;
module.exports = router;
