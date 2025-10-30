
fetch("/clientes")
  .then(res => res.json())
  .then(data => {
    console.log(data); // aqui você recebe os dados do Oracle
    // ex: atualizar uma tabela no HTML
  })
  .catch(err => console.error(err));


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

