const express = require('express');
const cors = require('cors');
const booksRouter = require('./routes/books');
const categoriesRouter = require('./routes/categories');
const authorsRouter = require('./routes/authors');
const publishersRouter = require('./routes/publishers');
const usersRouter = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/books', booksRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/authors', authorsRouter);
app.use('/api/publishers', publishersRouter);
app.use('/api/users', usersRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server đang chạy!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📚 API endpoints:`);
  console.log(`   - GET    /api/books`);
  console.log(`   - POST   /api/books`);
  console.log(`   - GET    /api/categories`);
  console.log(`   - GET    /api/authors`);
  console.log(`   - POST   /api/users/login`);
  console.log(`   - POST   /api/users/register`);
});

