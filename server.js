const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Сервер Lisoc работает!');
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер Lisoc запущен на порту ${PORT}`);
});