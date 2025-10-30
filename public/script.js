
// Função de cadastro
async function cadastrar(event) {
  if (event) event.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("/cadastro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ nome, email, senha })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert("Erro: " + (dados.erro || dados.mensagem || "Erro"));
      return;
    }

    alert("Cadastro realizado com sucesso! Redirecionando para o login...");
    window.location.href = "/login.html";
  } catch (erro) {
    console.error("Erro no cadastro:", erro);
    alert("Erro ao se conectar com o servidor.");
  }
}

// Função de login
async function login(event) {
  if (event) event.preventDefault();
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok && dados.sucesso) {
      window.location.href = "/home.html";
    } else {
      alert(dados.mensagem || dados.erro || "Credenciais inválidas.");
    }
  } catch (erro) {
    console.error("Erro no login:", erro);
    alert("Erro ao se conectar com o servidor.");
  }
}

async function verificarSessao() {
  const resp = await fetch('/sessao', { credentials: 'same-origin' });
  if (!resp.ok) {
    console.warn("Não foi possível verificar sessão:", resp.status);
    return;
  }

  try {
    const dados = await resp.json();
    console.log(dados);
  } catch (err) {
    console.error("Erro ao interpretar JSON da sessão:", err);
  }
}

verificarSessao();



document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById('menuToggle');
  const sideMenu = document.getElementById('sideMenu');
  const overlay = document.getElementById('overlay');

  if (!toggle || !sideMenu || !overlay) return;

  toggle.addEventListener('click', () => {
    sideMenu.classList.toggle('active');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
  });
});
