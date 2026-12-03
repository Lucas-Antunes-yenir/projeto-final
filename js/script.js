// Pulso Informática — exemplos para acompanhar no Console (F12).
console.log("JavaScript funcionando!");

// Dados da loja fictícia.
const nomeEmpresa = "Pulso Informática";
let anoFundacao = 2024;
let anoAtual = new Date().getFullYear();
let orcamentoGratis = true;

console.log("Loja: " + nomeEmpresa);
console.log("Orçamento gratuito? " + orcamentoGratis);
console.log("Tipo de orcamentoGratis: " + typeof orcamentoGratis);

// Subtração: há quantos anos a loja funciona neste exemplo?
let anosDeMercado = anoAtual - anoFundacao;
console.log("Anos de mercado: " + anosDeMercado);

// Exemplo com o preço da formatação que aparece na tabela.
let valorServico = 120;
let desconto = valorServico * 10 / 100;
let valorPix = valorServico - desconto;

console.log("Formatação: R$ " + valorServico);
console.log("Desconto de 10%: R$ " + desconto);
console.log("Total no Pix: R$ " + valorPix);

// || significa OU. Uma das condições já basta para ganhar o brinde.
let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;
console.log("Ganha brinde? " + ganhaBrinde);

// GetHours pega a hora do computador, entre 0 e 23.
let hora = new Date().getHours();
let saudacao;

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log(saudacao + "!");

// && significa E. A loja abre às 9h e fecha às 18h.
let lojaAberta = hora >= 9 && hora < 18;

if (lojaAberta) {
    console.log("A loja está aberta.");
} else {
    console.log("A loja está fechada. Atendimento das 9h às 18h.");
}

// GetDay usa 0 para domingo e 6 para sábado.
let diaSemana = new Date().getDay();
let promocao;

// Três dias com ofertas. Break termina cada caso.
switch (diaSemana) {
    case 1:
        promocao = "Segunda: 10% de desconto na limpeza interna.";
        break;
    case 3:
        promocao = "Quarta: 10% de desconto na instalação de SSD.";
        break;
    case 5:
        promocao = "Sexta: brinde em serviços a partir de R$ 100.";
        break;
    default:
        promocao = "Hoje você pode pedir seu orçamento gratuito.";
}

console.log("Oferta de exemplo: " + promocao);

// Uma janela de boas-vindas ao abrir o site.
alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ". " + promocao);
