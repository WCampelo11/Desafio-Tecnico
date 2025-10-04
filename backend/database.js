// CÓDIGO CORRIGIDO E MAIS SEGURO para o backend/database.js
const sqlite3 = require('sqlite3').verbose();
const DBSOURCE = "db.sqlite";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        // Apenas mostra o erro no console, mas não quebra a aplicação
        console.error("Erro ao conectar ao banco de dados:", err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
    }
});

// db.serialize garante que os comandos dentro dele rodem em ordem
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT, 
        email TEXT UNIQUE, 
        password TEXT,
        points INTEGER DEFAULT 0,
        referral_code TEXT UNIQUE
        )`,
    (err) => {
        if (err) {
            console.error("Erro ao criar a tabela:", err.message);
        } else {
            // Esta mensagem não é estritamente necessária, mas é bom saber que funcionou
            // console.log('Tabela de usuários verificada/criada com sucesso.');
        }
    });
});

module.exports = db;