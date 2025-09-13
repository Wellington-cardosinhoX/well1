const form = document.getElementById('cadastroForm');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // evita o reload da página

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  mensagem.textContent = `Usuário ${nome} com email ${email} cadastrado com sucesso!`;


  setTimeout(() => {
    window.location.href = 'index.html';
  }, 4000); // redireciona após 4 segundos
});
