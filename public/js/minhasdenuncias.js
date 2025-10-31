document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("denunciasContainer");

  try {
    const res = await fetch("/minhas-denuncias");
    if (!res.ok) {
      alert("Você precisa estar logado para acessar suas denúncias.");
      window.location.href = "login.html";
      return;
    }

    const denuncias = await res.json();
    container.innerHTML = "";

    if (denuncias.length === 0) {
      container.innerHTML = `<p class="text-center text-muted">Nenhuma denúncia encontrada.</p>`;
      return;
    }

    const statusColor = {
      "Em análise": "text-warning",
      "Finalizado": "text-success",
      "Reprovado": "text-danger",
    };

    denuncias.forEach((d) => {
      const statusClass = statusColor[d.STATUS] || "text-secondary";

      const card = document.createElement("div");
      card.classList.add("status-card");

      card.innerHTML = `
        <div class="status-info">
          <h5 class="mb-1">${d.TITULO}</h5>
          <small class="${statusClass}">${d.STATUS} — ${d.DATA}</small>
        </div>
        <i class="fa-solid fa-plus"></i>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    console.error("Erro ao carregar denúncias:", err);
    container.innerHTML = `<p class="text-danger text-center">Erro ao carregar denúncias.</p>`;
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