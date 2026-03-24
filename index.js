const express = require('express');
const db = require('./database'); // Importando o setup do SQLite
const app = express();
app.use(express.json());

// POST - Criar Livro (Com Validações Completas)
app.post('/api/livros', (req, res) => {
    try {
        const { titulo, autor, ano, genero } = req.body;

        // 1. Validação: Campos obrigatórios
        if (!titulo || !autor || !ano || !genero) {
            return res.status(400).json({ erro: "Todos os campos (titulo, autor, ano, genero) são obrigatórios." });
        }

        // 2. Validação: Tipo de dado
        if (typeof ano !== 'number') {
            return res.status(400).json({ erro: "O campo 'ano' deve ser um número." });
        }

        // 3. Validação: Lógica de negócio (Ex: ano não pode ser no futuro)
        const anoAtual = new Date().getFullYear();
        if (ano > anoAtual + 1) {
            return res.status(400).json({ erro: "O ano de publicação não pode ser no futuro." });
        }

        const stmt = db.prepare('INSERT INTO livros (titulo, autor, ano, genero) VALUES (?, ?, ?, ?)');
        stmt.run(titulo, autor, ano, genero, function(err) {
            if (err) {
                return res.status(500).json({ erro: "Erro interno no servidor." });
            }
            db.get('SELECT * FROM livros WHERE id = ?', this.lastID, (err, row) => {
                if (err) {
                    return res.status(500).json({ erro: "Erro interno no servidor." });
                }
                res.status(201).json(row);
            });
        });
        stmt.finalize();

    } catch (error) {
        res.status(500).json({ erro: "Erro interno no servidor." });
    }
});

// GET - Listar Todos
app.get('/api/livros', (req, res) => {
    db.all('SELECT * FROM livros', (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: "Erro interno no servidor." });
        }
        res.json(rows);
    });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));