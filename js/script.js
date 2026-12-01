// Resultados no Console do navegador (F12).
console.log("O JavaScript da Pulso Informática está funcionando!");

// Dados da loja fictícia. Let pode mudar de valor. Const mantém o valor atribuído.
const nomeEmpresa = "Pulso Informática";
let anoFundacao = 2024;
// Pega o ano atual no relógio do computador.
let anoAtual = new Date().getFullYear();
let orcamentoGratis = true;

console.log("Empresa:", nomeEmpresa);

// Mostra o tipo da variável: boolean.
console.log("Tipo de orcamentoGratis:", typeof orcamentoGratis);

// Tempo de funcionamento da loja.
let anosDeMercado = anoAtual - anoFundacao;

// Exemplo: formatação de R$ 120, com 10% de desconto no Pix.
let valorServico = 120;
let descontoPix = valorServico * 0.10;
let precoPix = valorServico - descontoPix;

// O brinde é para serviços de R$ 100 ou mais, ou para clientes VIP.
let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;

console.log("Anos de mercado no exemplo:", anosDeMercado);
console.log("Formatação: R$ " + valorServico);
console.log("No Pix: R$ " + precoPix);
console.log("Ganha brinde?", ganhaBrinde);
console.log("Orçamento grátis?", orcamentoGratis);

// A hora vai de 0 a 23. O if escolhe a saudação.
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

// && exige as duas condições: a partir das 9h e antes das 18h.
if (hora >= 9 && hora < 18) {
    console.log("Loja aberta! Atendimento das 9h às 18h.");
} else {
    console.log("Loja fechada. Atendimento das 9h às 18h.");
}

// Dia da semana: 0 é domingo, 1 é segunda e assim até 6, sábado.
let diaSemana = new Date().getDay();
let promocao;

// Cada case escolhe uma promoção. Break encerra o caso escolhido.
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
    // Mensagem usada quando o dia não corresponde a nenhum caso.
    default:
        promocao = "Peça seu orçamento grátis.";
}

console.log(promocao);

// Junta os textos e mostra a mensagem de boas-vindas.
alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ". " + promocao);
