// CÓDIGO FINAL E COMPLETO para o backend/index.js

const express = require('express');
const cors = require('cors');
const db = require('./database.js');
const bcrypt = require('bcryptjs');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.post('/register', (req, res) => {
    console.log(">>>> CORPO DA REQUISIÇÃO RECEBIDO:", req.body); // <-- ADICIONE ESTA LINHA
    const { name, email, password, referrerCode } = req.body;
    // ... resto do código

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);
    const referralCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    const sql = 'INSERT INTO users (name, email, password, referral_code) VALUES (?,?,?,?)';
    const params = [name, email, passwordHash, referralCode];

    db.run(sql, params, function (err, result) {
        if (err) {
            console.error(err.message);
            res.status(400).json({ "error": "Este e-mail já está em uso." });
            return;
        }

        if (referrerCode) {
            const updateSql = 'UPDATE users SET points = points + 1 WHERE referral_code = ?';
            db.run(updateSql, [referrerCode], (updateErr) => {
                if (updateErr) {
                    console.error("Erro ao atualizar pontos do padrinho:", updateErr.message);
                } else {
                    console.log(`Ponto adicionado para o usuário com código de indicação: ${referrerCode}`);
                }
            });
        }

        res.status(201).json({
            "message": "Usuário cadastrado com sucesso!",
            "data": {
                "id": this.lastID,
                "referral_code": referralCode
            }
        });
    });
});

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});