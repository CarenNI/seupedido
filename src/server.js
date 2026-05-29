@"
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:' + PORT);
});
"@ | Out-File -FilePath server.js -Encoding UTF8