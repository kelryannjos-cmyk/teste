document.addEventListener("DOMContentLoaded", function () {
  
  // ==========================================
  // 1. SISTEMA DE FILTRO DA VITRINE
  // ==========================================
  const botoesFiltro = document.querySelectorAll(".btn-filtro");
  const cardsProdutos = document.querySelectorAll(".produto-card");

  botoesFiltro.forEach(botao => {
    botao.addEventListener("click", function () {
      // Remove a classe ativa de todos os botões e coloca no botão clicado
      botoesFiltro.forEach(btn => btn.classList.remove("active"));
      this.classList.add("active");

      const categoriaSelecionada = this.getAttribute("data-categoria");

      // Mostra ou esconde os produtos de acordo com a categoria
      cardsProdutos.forEach(card => {
        const categoriaCard = card.getAttribute("data-categoria");

        if (categoriaSelecionada === "todos" || categoriaSelecionada === categoriaCard) {
          card.style.display = "block"; // Mostra o produto
        } else {
          card.style.display = "none";  // Esconde o produto
        }
      });
    });
  });

  // ==========================================
  // 2. INTERAÇÃO DO BOTÃO COMPRAR
  // ==========================================
  const botoesComprar = document.querySelectorAll(".btn-comprar");

  botoesComprar.forEach(botao => {
    botao.addEventListener("click", function () {
      // Pega o nome do produto direto do título <h3> do card
      const nomeProduto = this.parentElement.querySelector("h3").innerText;
      alert(`Obrigado! "${nomeProduto}" foi adicionado ao seu carrinho.`);
    });
  });

  // ==========================================
  // 3. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
  // ==========================================
  const formContato = document.getElementById("form-contato");
  const feedbackEnvio = document.getElementById("feedback-envio");

  if (formContato) {
    formContato.addEventListener("submit", function (e) {
      e.preventDefault(); // Impede a página de atualizar
      
      const nome = document.getElementById("nome").value;
      
      if (feedbackEnvio) {
        feedbackEnvio.innerText = `Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`;
        formContato.reset(); // Limpa os campos do formulário
      }
    });
  }
});