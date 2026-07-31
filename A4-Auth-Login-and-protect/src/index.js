require('dotenv').config();
const express = require('express');
const supabase = require('./supabase');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Auth API',
    version: '1.0',
    endpoints: [
      '/public/info',
      '/protected/profile',
      '/auth/signup',
      '/auth/login',
      '/auth/logout'
    ]
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Server running and connected to Supabase on port ${port}`);
});
