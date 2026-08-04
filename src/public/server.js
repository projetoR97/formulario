require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve arquivos estáticos

// Conexão com MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234567',
    database: process.env.DB_NAME || 'formulario',
    port: process.env.DB_PORT || 3303
    
});

db.connect((err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao MySQL:', err.message);
        console.log('⚠️  Verifique se o MySQL está rodando e as credenciais estão corretas.');
        return;
    }
    console.log('✅ Conectado ao MySQL');
});

// Rota para página inicial
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota para receber os dados do formulário
app.post('/api/contato', (req, res) => {
    const { nome, sobrenome, email, telefone, pais, interesses, genero, mensagem } = req.body;

    // Validação básica
    if (!nome || !email || !pais || !genero || !mensagem) {
        return res.status(400).json({ 
            sucesso: false, 
            mensagem: 'Campos obrigatórios: nome, email, país, gênero e mensagem' 
        });
    }

    // Converter interesses (array) para string separada por vírgula
    const interessesStr = Array.isArray(interesses) ? interesses.join(', ') : interesses || '';

    const sql = `INSERT INTO contatos 
                 (nome, sobrenome, email, telefone, pais, interesses, genero, mensagem) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [nome, sobrenome || null, email, telefone || null, pais, interessesStr, genero, mensagem];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Erro ao salvar:', err.message);
            return res.status(500).json({ 
                sucesso: false, 
                mensagem: 'Erro ao salvar no banco de dados: ' + err.message 
            });
        }
        res.status(201).json({ 
            sucesso: true, 
            mensagem: 'Contato salvo com sucesso!',
            id: result.insertId 
        });
    });
});

// Rota para listar todos os contatos (opcional)
app.get('/api/contatos', (req, res) => {
    db.query('SELECT * FROM contatos ORDER BY data_criacao DESC', (err, results) => {
        if (err) {
            return res.status(500).json({ sucesso: false, mensagem: 'Erro ao buscar dados' });
        }
        res.json({ sucesso: true, dados: results });
    });
});

// Rota de teste
app.get('/api/teste', (req, res) => {
    res.json({ mensagem: 'API funcionando! 🚀' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log('📝 Acesse o formulário em http://localhost:3000');
});


