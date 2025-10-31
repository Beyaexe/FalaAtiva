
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