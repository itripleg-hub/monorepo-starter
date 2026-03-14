const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/status', (req, res) => {
  res.json({ message: 'Backend is up and running!', timestamp: new Date() });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});