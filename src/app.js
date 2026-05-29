const express = require('express');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.send('Bem-vindo ao SeuPedido!');
});
module.exports = app;
