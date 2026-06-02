import db from '../config/database.js';

// 1. LISTAR PROJETOS (Trazendo os dados da Categoria junto)
export const listar = async (req, res) => {
  try {
    const query = `
      SELECT p.id, p.nome_projeto, p.professor_responsavel, p.categoria_id,
             c.nome AS categoria_nome, c.tipo AS categoria_tipo
      FROM projetos p
      INNER JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.id DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// 2. BUSCAR UM PROJETO ESPECÍFICO PELO ID (Com dados da Categoria)
export const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT p.id, p.nome_projeto, p.professor_responsavel, p.categoria_id,
             c.nome AS categoria_nome, c.tipo AS categoria_tipo
      FROM projetos p
      INNER JOIN categorias c ON p.categoria_id = c.id
      WHERE p.id = ?
    `;
    const [rows] = await db.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// 3. CRIAR UM NOVO PROJETO
export const criar = async (req, res) => {
  try {
    const { nome_projeto, professor_responsavel, categoria_id } = req.body;

    // Validação dos campos obrigatórios do novo banco
    if (!nome_projeto || !professor_responsavel || !categoria_id) {
      return res.status(400).json({ erro: 'Nome do projeto, professor responsável e categoria são obrigatórios' });
    }

    const query = 'INSERT INTO projetos (nome_projeto, professor_responsavel, categoria_id) VALUES (?, ?, ?)';
    const [result] = await db.query(query, [nome_projeto, professor_responsavel, categoria_id]);

    res.status(201).json({
      id: result.insertId,
      nome_projeto,
      professor_responsavel,
      categoria_id
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// 4. ATUALIZAR UM PROJETO EXISTENTE
export const atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome_projeto, professor_responsavel, categoria_id } = req.body;

    if (!nome_projeto || !professor_responsavel || !categoria_id) {
      return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios' });
    }

    const query = 'UPDATE projetos SET nome_projeto = ?, professor_responsavel = ?, categoria_id = ? WHERE id = ?';
    const [result] = await db.query(query, [nome_projeto, professor_responsavel, categoria_id, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado' });
    }

    res.json({ id: Number(id), nome_projeto, professor_responsavel, categoria_id });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// 5. DELETAR UM PROJETO
export const deletar = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM projetos WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado' });
    }

    res.json({ mensagem: 'Projeto removido com sucesso!' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};