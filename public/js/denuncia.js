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
