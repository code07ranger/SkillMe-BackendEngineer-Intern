const express = require('express');
const itemsRouter = require('./routes/items');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'CloudVault API is running' });
});

app.use('/api/items', itemsRouter);

app.get('/api/stats', (req, res) => {
  const notes = itemsRouter.items.filter((item) => item.type === 'note').length;
  const links = itemsRouter.items.filter((item) => item.type === 'link').length;

  return res.json({ notes, links, total: itemsRouter.items.length });
});

app.listen(PORT, () => {
  console.log(`CloudVault API server is running on http://localhost:${PORT}`);
});
