const campo = document.getElementById("campo");
const btn = document.getElementById("btn");
const resposta = document.getElementById("resposta");

btn.addEventListener("click", () => {
  // Pega o valor do campo e converte para número
  const preco = Number(campo.value);

  // Usa o operador ternário para definir a mensagem
  const mensagem = preco < 40 ? "Livro está  barato!" : "Livro está caro!";

  // Exibe a mensagem no elemento resposta
  resposta.textContent = mensagem;
});
