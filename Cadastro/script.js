const form = document.getElementById("cadastroForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  
  const senha = document.getElementById("senha").value;
  const confirmaSenha = document.getElementById("confirmaSenha").value;

  if (senha !== confirmaSenha) {
    alert("Senha errada!");
    return;
  }

  alert("Cadastro realizado com sucesso!");
  form.reset();
});
