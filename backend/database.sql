-- 1. Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS eventos;
USE eventos;

-- 2. Criação da Tabela de Categorias (Tabela Domínio)
CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(100) NOT NULL
);

-- 3. Populando a Tabela de Categorias com as regras informadas
INSERT INTO categorias (nome, tipo) VALUES
    ('Iniciacao Cientifica', 'extensao'),
    ('Projeto de Extensao', 'extensao'),
    ('Projeto de Horas Complementares', 'horas complementares'),
    ('Palestras', 'horas complementares'),
    ('Eventos Culturais', 'cultural');

-- 4. Criação da Tabela de Projetos vinculada à Categoria
CREATE TABLE IF NOT EXISTS projetos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_projeto VARCHAR(150) NOT NULL,
    professor_responsavel VARCHAR(100) NOT NULL,
    categoria_id INT,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE SET NULL
);

-- 5. Populando a Tabela de Projetos (Exemplos vinculados pelos IDs das categorias)
INSERT INTO projetos (nome_projeto, professor_responsavel, categoria_id) VALUES
    ('Análise de Algoritmos Eficientes', 'Prof. Ivan Pires', 1),         -- ID 1: Iniciação Científica (extensão)
    ('Inclusão Digital para Idosos', 'Prof.ª Joana', 2),       -- ID 2: Projeto de Extensão (extensão)
    ('Maratona de Programação Interna', 'Prof. Carlos Silva', 3),       -- ID 3: Horas Complementares
    ('Palestra: Novas Tendências no Dev Web', 'Prof. Ivan Pires', 4),  -- ID 4: Palestras
    ('Mostra de Cinema e Tecnologia', 'Prof.ª Mariana Souza', 5);      -- ID 5: Eventos Culturais