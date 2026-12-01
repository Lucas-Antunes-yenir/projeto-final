// Projeto final — Tópicos 22 a 25
// Abra F12 > Console para acompanhar os resultados.

console.log("O JavaScript da Pulso Informática está funcionando!");

// Variáveis e tipos de dados
const nomeEmpresa = "Pulso Informática";
let anoFundacao = 2024;
let anoAtual = new Date().getFullYear();
let orcamentoGratis = true;

console.log("Empresa:", nomeEmpresa);
console.log("Tipo de orcamentoGratis:", typeof orcamentoGratis);

// Contas e comparações — exemplos da loja fictícia
let anosDeMercado = anoAtual - anoFundacao;
let valorServico = 120;
let descontoPix = valorServico * 0.10;
let precoPix = valorServico - descontoPix;
let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;

console.log("Anos de mercado no exemplo:", anosDeMercado);
console.log("Formatação:", valorServico);
console.log("Preço com 10% de desconto no Pix:", precoPix);
console.log("Ganha brinde?", ganhaBrinde);
console.log("Orçamento grátis?", orcamentoGratis);

// Saudação de acordo com a hora do computador
let hora = new Date().getHours();
let saudacao;

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log(saudacao);

if (hora >= 9 && hora < 18) {
    console.log("Loja aberta! Atendimento das 9h às 18h.");
} else {
    console.log("Loja fechada. Atendimento das 9h às 18h.");
}

// Promoções ilustrativas de cada dia
let diaSemana = new Date().getDay();
let promocao;

switch (diaSemana) {
    case 0:
        promocao = "Domingo: orçamento de montagem grátis.";
        break;
    case 1:
        promocao = "Segunda: 10% de desconto na limpeza interna.";
        break;
    case 2:
        promocao = "Terça: 10% de desconto na formatação.";
        break;
    case 3:
        promocao = "Quarta: diagnóstico grátis para seu upgrade.";
        break;
    case 4:
        promocao = "Quinta: 10% de desconto na montagem.";
        break;
    case 5:
        promocao = "Sexta: brinde em serviços a partir de R$ 100.";
        break;
    case 6:
        promocao = "Sábado: 10% de desconto na instalação de SSD.";
        break;
    default:
        promocao = "Peça seu orçamento grátis.";
}

console.log(promocao);
alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ". " + promocao);
