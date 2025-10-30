// Função de cadastro
async function cadastrar() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("/cadastro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, senha })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      // Se o servidor retornou erro (ex: e-mail já cadastrado)
      alert("Erro: " + dados.erro);
      return;
    }

    // Cadastro bem-sucedido
    alert("Cadastro realizado com sucesso! Redirecionando para o login...");
    
    // Redireciona o usuário para a página de login
    window.location.href = "login.html"; // <-- coloque aqui o nome do seu arquivo de login
  } catch (erro) {
    console.error("Erro no cadastro:", erro);
    alert("Erro ao se conectar com o servidor.");
  }
}


// Função de login
async function login() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok && dados.sucesso) {
      window.location.href = "home.html";
    } else {
      alert(dados.mensagem);
    }
  } catch (erro) {
    console.error("Erro no login:", erro);
    alert("Erro ao se conectar com o servidor.");
  }
}



// Verifica se o usuário está logado ao carregar a página
async function verificarLogin() {
  const resposta = await fetch("/sessao");
  const dados = await resposta.json();

  if (!dados.logado) {
    window.location.href = "login.html";
  } else {
    document.getElementById("usuarioNome").innerText = dados.nome;
  }
}

verificarLogin();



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

