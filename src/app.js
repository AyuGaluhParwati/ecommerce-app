require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('API Running');
});

// TEST API
app.get('/api', (req, res) => {
    res.send('<h1>API Aktif</h1>');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});