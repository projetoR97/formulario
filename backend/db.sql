CREATE DATABASE IF NOT EXISTS formulario;

USE formulario;

CREATE TABLE IF NOT EXISTS contatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    sobrenome VARCHAR(100),
    email VARCHAR(255) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    pais VARCHAR(50) NOT NULL,
    interesses TEXT,
    genero VARCHAR(20) NOT NULL,
    mensagem TEXT NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


select * from formulario.contatos;
