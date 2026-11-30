import express from 'express';
import config from './config/index.js';
import bookRoutes from './routes/book.routes.js';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', env: config.env }));
app.use('/api/books', bookRoutes);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
