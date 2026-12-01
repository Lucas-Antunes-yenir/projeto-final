// Projeto final — Tópicos 22 a 25
// Abra F12 > Console para acompanhar os resultados.

// Console.log escreve uma mensagem na aba Console do navegador (F12).
console.log("O JavaScript da Pulso Informática está funcionando!");

// Variáveis e tipos de dados
// Const guarda um valor que não será trocado. O nome da empresa é um texto (string).
const nomeEmpresa = "Pulso Informática";
// Let cria variáveis que podem receber outros valores. Os anos abaixo são números.
let anoFundacao = 2024;
// New Date consulta o relógio do computador. GetFullYear pega o ano com quatro dígitos.
let anoAtual = new Date().getFullYear();
// True é um valor booleano que significa verdadeiro; false significa falso.
let orcamentoGratis = true;

console.log("Empresa:", nomeEmpresa);
// Typeof informa o tipo do valor guardado. Aqui, o resultado é boolean.
console.log("Tipo de orcamentoGratis:", typeof orcamentoGratis);

// Contas e comparações — exemplos da loja fictícia
// A subtração calcula a diferença entre o ano atual e o ano de fundação do exemplo.
let anosDeMercado = anoAtual - anoFundacao;
let valorServico = 120;
// Multiplicar por 0.10 calcula dez por cento do valor do serviço.
let descontoPix = valorServico * 0.10;
// O preço com desconto é o valor original menos os dez por cento calculados acima.
let precoPix = valorServico - descontoPix;
let clienteVip = false;
// >= compara se o valor é pelo menos 100. O operador || significa OU:
// a pessoa ganha o brinde se o valor for suficiente ou se ela for cliente VIP.
let ganhaBrinde = valorServico >= 100 || clienteVip;

console.log("Anos de mercado no exemplo:", anosDeMercado);
console.log("Formatação:", valorServico);
console.log("Preço com 10% de desconto no Pix:", precoPix);
console.log("Ganha brinde?", ganhaBrinde);
console.log("Orçamento grátis?", orcamentoGratis);

// Saudação de acordo com a hora do computador
// GetHours pega a hora atual, de 0 até 23. Por exemplo, 14 significa duas da tarde.
let hora = new Date().getHours();
// A saudação começa sem valor. A decisão abaixo escolhe qual texto guardar nela.
let saudacao;

// If testa a primeira condição. Else if testa a próxima, caso a primeira seja falsa.
// Else é o caminho restante. Apenas uma saudação é escolhida.
if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log(saudacao);

// && significa E: as duas condições precisam ser verdadeiras.
// Às 9h a loja está aberta; a partir das 18h ela está fechada.
if (hora >= 9 && hora < 18) {
    console.log("Loja aberta! Atendimento das 9h às 18h.");
} else {
    console.log("Loja fechada. Atendimento das 9h às 18h.");
}

// Promoções ilustrativas de cada dia
// GetDay devolve 0 para domingo, 1 para segunda, até 6 para sábado.
let diaSemana = new Date().getDay();
let promocao;

// Switch compara o dia com cada case e escolhe a promoção correspondente.
// Break encerra a escolha para evitar que os casos seguintes também sejam executados.
// Default define uma mensagem alternativa se nenhum case combinar.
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
// O sinal + junta os textos. Alert mostra o resultado na janela de boas-vindas.
alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ". " + promocao);
