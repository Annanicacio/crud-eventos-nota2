const API = 'http://localhost:3000/eventos';

// Elementos do DOM mapeados para o HTML
const form = document.getElementById('form-projeto');
const inputId = document.getElementById('projeto-id');
const inputNomeProjeto = document.getElementById('nome_projeto');
const inputProfessor = document.getElementById('professor_responsavel');
const selectCategoria = document.getElementById('categoria_id');
const btnCancelar = document.getElementById('btn-cancelar');
const tbody = document.querySelector('#tabela-eventos tbody');

// Elementos do sistema de busca
const inputBuscaId = document.getElementById('busca-id');
const btnBuscar = document.getElementById('btn-buscar');
const btnLimparBusca = document.getElementById('btn-limpar-busca');

function criarCelula(texto) {
  const td = document.createElement('td');
  td.textContent = texto;
  return td;
}

function criarBotao(rotulo, classe, id) {
  const botao = document.createElement('button');
  botao.textContent = rotulo;
  botao.className = classe;
  botao.dataset.id = id;
  return botao;
}

// Renderiza o array de projetos na tabela
function renderizarTabela(projetos) {
  tbody.replaceChildren();
  
  projetos.forEach((p) => {
    const tr = document.createElement('tr');
    
    tr.append(
      criarCelula(p.id),
      criarCelula(p.nome_projeto),
      criarCelula(p.professor_responsavel),
      criarCelula(p.categoria_nome),
      criarCelula(p.categoria_tipo)
    );

    const tdAcoes = document.createElement('td');
    tdAcoes.append(
      criarBotao('Editar', 'btn-editar', p.id),
      criarBotao('Excluir', 'btn-excluir', p.id),
    );
    tr.append(tdAcoes);

    tbody.append(tr);
  });
}

// 1. LISTAR TODOS OS PROJETOS
async function listarProjetos() {
  try {
    const resposta = await fetch(API);
    const projetos = await resposta.json();
    renderizarTabela(projetos);
  } catch (error) {
    console.error('Erro ao listar projetos:', error);
  }
}

// 2. PESQUISAR UM PROJETO PELO ID
async function buscarProjetoPorId() {
  const id = inputBuscaId.value.trim();

  if (!id) {
    listarProjetos();
    return;
  }

  try {
    const resposta = await fetch(`${API}/${id}`);

    if (resposta.status === 404) {
      alert('Projeto não encontrado!');
      return;
    }

    const projeto = await resposta.json();
    renderizarTabela([projeto]);

  } catch (error) {
    alert('Erro ao buscar o projeto: ' + error.message);
  }
}

// CORREÇÃO AQUI: Removido a palavra chave "void" que quebrava o script
async function limparBusca() {
  inputBuscaId.value = '';
  await listarProjetos();
}

// 3. SALVAR PROJETO (CRIAR OU ATUALIZAR)
async function salvarProjeto(evento) {
  evento.preventDefault();

  const dados = {
    nome_projeto: inputNomeProjeto.value,
    professor_responsavel: inputProfessor.value,
    categoria_id: parseInt(selectCategoria.value, 10),
  };

  const id = inputId.value;

  if (id) {
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
  } else {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
  }

  resetarFormulario();
  listarProjetos();
}

// 4. CARREGAR DADOS NO FORMULÁRIO PARA EDITAR
async function editarProjeto(id) {
  const resposta = await fetch(`${API}/${id}`);
  const projeto = await resposta.json();

  inputId.value = projeto.id;
  inputNomeProjeto.value = projeto.nome_projeto;
  inputProfessor.value = projeto.professor_responsavel;
  selectCategoria.value = projeto.categoria_id;
  
  btnCancelar.hidden = false;
}

// 5. EXCLUIR UM PROJETO
async function excluirProjeto(id) {
  if (!confirm('Deseja realmente excluir este evento/projeto?')) return;

  await fetch(`${API}/${id}`, { method: 'DELETE' });
  listarProjetos();
}

// 6. RESETAR O FORMULÁRIO
function resetarFormulario() {
  form.reset();
  inputId.value = '';
  btnCancelar.hidden = true;
}

// Ouvintes de Eventos (Event Listeners)
form.addEventListener('submit', salvarProjeto);
btnCancelar.addEventListener('click', resetarFormulario);

// Ouvintes para o sistema de busca
btnBuscar.addEventListener('click', buscarProjetoPorId);
btnLimparBusca.addEventListener('click', limparBusca);

inputBuscaId.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') buscarProjetoPorId();
});

tbody.addEventListener('click', (evento) => {
  const id = evento.target.dataset.id;
  if (!id) return;

  if (evento.target.classList.contains('btn-editar')) {
    editarProjeto(id);
  } else if (evento.target.classList.contains('btn-excluir')) {
    excluirProjeto(id);
  }
});

// Inicialização automática ao carregar a página
listarProjetos();