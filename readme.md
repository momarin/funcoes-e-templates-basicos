# Versão texto para visualização rápida

1. Desestruturação
   // Objeto user
   const user = { name: "Maria", age: 30 };
   // Desestruturando objeto user
   const { name, age } = user;
   console.log(name);
   console.log(age);

   ------------------------------------------------------------//

2. Operador Ternário
   const mensagem = preco < 40 ? "Livro está barato!" : "Livro está caro!";
   ------------------------------------------------------------//

3. Saudação
   const saudacao = (nome = "Visitante") => `Olá, ${nome}!`;
   console.log(saudacao());
   console.log(saudacao("Ana"));
   ------------------------------------------------------------//
