require('dotenv').config();
const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const postRoutes = require('./routes/postRoutes');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method')); // lets HTML forms send PUT and DELETE

app.get('/', (req, res) => res.redirect('/posts'));
app.use('/posts', postRoutes);

app.use((req, res) => res.status(404).send('Page not found'));
app.use((err, req, res, next) => {
  if (err.name === 'CastError' && err.path === '_id') return res.status(404).send('Post not found');
  console.error(err);
  res.status(500).send('Something went wrong. Please try again.');
});

const PORT = process.env.PORT || 3000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
