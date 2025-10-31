const form = document.getElementById("formDenuncia");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const anonimato = document.getElementById("anonimato").checked;

  // ⚠️ Validação simples antes de enviar
  if (!titulo || titulo.length > 50) {
    alert("Título inválido. Máximo 50 caracteres.");
    return;
  }
  if (!descricao || descricao.length > 500) {
    alert("Descrição inválida. Máximo 500 caracteres.");
    return;
  }

  const data = { titulo, descricao, anonimato };

  try {
    const res = await fetch("/denuncia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (res.ok) {
      alert(result.message);
      form.reset(); // limpa o formulário
      window.location.href = "minhasdenuncias.html";
    } else {
      alert(result.message || "Erro ao enviar denúncia.");
    }
  } catch (err) {
    console.error("Erro na requisição:", err);
    alert("Erro na conexão com o servidor.");
  }
});



//logout
const logoutBtn = document.querySelector('#sideMenu a.btn'); // seleciona o botão "Sair"

logoutBtn.addEventListener('click', async (e) => {
  e.preventDefault(); // evita o comportamento padrão do link

  try {
    const res = await fetch('/logout', {
      method: 'POST',
      credentials: 'include' // importante para enviar a sessão
    });

    if (res.ok) {
      // opcional: alerta que a sessão foi encerrada
      alert('Você saiu com sucesso!');
      // redireciona para login
      window.location.href = 'login.html';
    } else {
      alert('Não foi possível sair. Tente novamente.');
    }
  } catch (err) {
    console.error(err);
    alert('Erro ao sair.');
  }
});