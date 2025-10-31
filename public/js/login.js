const form = document.getElementById("formLogin");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    email: form.email.value,
    senha: form.senha.value,
  };

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"  // importante para sessão
  });

  const result = await res.json().catch(() => null);
  if (res.ok) {
    window.location.href = "home.html";
  } else {
    alert(result?.message || "Falha no login.");
  }
});


 async function verificarSessao() {
    try {
      const res = await fetch("/session-info", { credentials: "include" });
      const data = await res.json();
      if (data.loggedIn) {
        window.location.href = "/home";
      }
    } catch (err) {
      console.error("Erro ao verificar sessão:", err);
    }
  }

  verificarSessao();
