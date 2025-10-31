const form = document.getElementById("formRegister");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nome: form.nome.value,
    email: form.email.value,
    senha: form.senha.value,
  };

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const msg = await res.text();
  alert(msg);
  if (res.ok) window.location.href = "login.html";
});
