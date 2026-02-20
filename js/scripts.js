function gerenciamentoEstoque(nomePeca = "Peça genérica") {
  let estoque = 0;

  return {
    estoqueAtual: function() {
      console.log("Nome da peça:", nomePeca, "| Estoque atual:", estoque);
    },
    aumentarEstoque: function(quantidadeParaAdicionar) {
      if(quantidadeParaAdicionar > 0){
        estoque += quantidadeParaAdicionar;
        console.log("Você adicionou", quantidadeParaAdicionar, "no estoque de", nomePeca, "! Agora ela possui", estoque);
      } else {
        console.log("Quantidade inválida!");
      }
    },
    abaterEstoque: function(quantidadeParaAbater) {
      if(quantidadeParaAbater > 0 && quantidadeParaAbater < estoque){
        estoque -= quantidadeParaAbater;
        console.log("Você abateu", quantidadeParaAbater, "do estoque de", nomePeca, "! Agora ela possui", estoque);
      } else {
        console.log("Quantidade inválida!");
      }
    },
  };
};


let novaPeca1 = gerenciamentoEstoque("Prego");
let novaPeca2 = gerenciamentoEstoque("Rosca");
let novaPeca3 = gerenciamentoEstoque();

novaPeca1.estoqueAtual();
novaPeca1.aumentarEstoque(40);
novaPeca1.abaterEstoque(34);

console.log("--------------------------------------------------------")

novaPeca2.estoqueAtual();
novaPeca2.aumentarEstoque(20);
novaPeca2.abaterEstoque(7);

console.log("--------------------------------------------------------")

novaPeca3.estoqueAtual();
novaPeca3.aumentarEstoque(10);
novaPeca3.abaterEstoque(1);