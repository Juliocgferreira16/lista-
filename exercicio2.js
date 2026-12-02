// let etanol = Number(prompt("Qual o valor do etanol?"))
// let gasolina = Number(prompt("Qual o valor da gasolina?"))

// let percentual = (etanol / gasolina) * 100;

// if(percentual <= 70){
//     console.log("Compensa abastecer com Etanol")
// }else{  
//     console.log("Compensa abastecer com Gasolina")
// }

// console.log("O etanol custa " + percentual.toFixed(2) + "% do preço da gasolina.");
// console.log("Diferença percentual: " + (100 - percentual).toFixed(2) + "%");


// exercicio 7 

// let compra = Number(prompt("Digite o valor da compra (R$):"));
// let peso = Number(prompt("Digite o peso do pacote (kg):"));

// let frete;

// if (compra > 250) {
//     frete = 0;
// } else if (peso <= 1) {
//     frete = 15;
// } else if (peso <= 5) {
//     frete = 25;
// } else {
//     frete = 25 + (peso - 5) * 4;
// }

// console.log("Valor da compra: R$ " + compra.toFixed(2));
// console.log("Valor do frete: R$ " + frete.toFixed(2));
// console.log("Valor total: R$ " + (compra + frete).toFixed(2));

// exercicio 8

// let idade = Number(prompt("Digite sua idade:"));
// let estudante = prompt("É estudante? (s/n)");
// let dia = prompt("Digite o dia da semana:");

// let ingresso = 40;

// if (idade < 12 || idade >= 60 || estudante.toLowerCase() === "s" || dia.toLowerCase() === "terça" || dia.toLowerCase() === "terca") {
//     ingresso = ingresso / 2;
// }

// console.log("Valor final do ingresso: R$ " + ingresso.toFixed(2));

// exercicio 9

// let hora = Number(prompt("Digite a hora (0 a 23):"));
// let minuto = Number(prompt("Digite os minutos (0 a 59):"));

// if (hora >= 0 && hora <= 23 && minuto >= 0 && minuto <= 59) {

//     if (hora >= 0 && hora < 6) {
//         console.log("Boa madrugada!");
//     } else if (hora >= 6 && hora < 12) {
//         console.log("Bom dia!");
//     } else if (hora >= 12 && hora < 18) {
//         console.log("Boa tarde!");
//     } else {
//         console.log("Boa noite!");
//     }

// } else {
//     console.log("Horário inválido!");
// }

// exercicio 10

// let salario = Number(prompt("Digite seu salário (R$):"));
// let parcela = Number(prompt("Digite o valor da parcela do empréstimo (R$):"));

// let parcelaMaxima = salario * 0.30;

// if (parcela <= parcelaMaxima) {
//     console.log("Empréstimo Aprovado!");
// } else {
//     console.log("Empréstimo Negado!");
//     console.log("Parcela máxima permitida: R$ " + parcelaMaxima.toFixed(2));
// }

// exercicio 11

// let uso = Number(prompt("Quantos GB você usa por mês?"));

// let planoA = 55;
// let planoB = 30;

// if (uso > 5) {
//     planoB = planoB + (uso - 5) * 3;
// }

// if (uso > 20) {
//     console.log("Plano mais barato: Plano B");
//     console.log("Valor mensal: R$ " + planoB.toFixed(2));
//     console.log("O Plano A não atende ao seu consumo.");
// } else if (planoA < planoB) {
//     console.log("Plano mais barato: Plano A");
//     console.log("Valor mensal: R$ " + planoA.toFixed(2));
//     console.log("Economia: R$ " + (planoB - planoA).toFixed(2));
// } else if (planoB < planoA) {
//     console.log("Plano mais barato: Plano B");
//     console.log("Valor mensal: R$ " + planoB.toFixed(2));
//     console.log("Economia: R$ " + (planoA - planoB).toFixed(2));
// } else {
//     console.log("Os dois planos possuem o mesmo preço.");
//     console.log("Valor mensal: R$ 55.00");
//     console.log("Economia: R$ 0.00");
// }

// exercicio 12

// let urgencia = Number(prompt("Digite a urgência (1 a 3):"));
// let impacto = Number(prompt("Digite o impacto (1 a 3):"));

// let soma = urgencia + impacto;

// if (urgencia < 1 || urgencia > 3 || impacto < 1 || impacto > 3) {
//     console.log("Valores inválidos! Digite números de 1 a 3.");
// } else if (urgencia === 3 && impacto === 3) {
//     console.log("P1 Crítico");
// } else if (soma === 5) {
//     console.log("P2 Alto");
// } else if (soma === 3 || soma === 4) {
//     console.log("P3 Médio");
// } else {
//     console.log("P4 Baixo");
// }

// exercicio 13

// let nota1 = Number(prompt("Digite a primeira nota:"));
// let nota2 = Number(prompt("Digite a segunda nota:"));
// let frequencia = Number(prompt("Digite a frequência (%):"));

// let media = (nota1 + nota2) / 2;

// if (frequencia < 75) {
//     console.log("Reprovado por falta!");
// } else {

//     if (frequencia > 90) {
//         media = media + 0.5;

//         if (media > 10) {
//             media = 10;
//         }
//     }

//     console.log("Média final: " + media.toFixed(2));

//     if (media >= 6) {
//         console.log("Aprovado!");
//     } else {
//         console.log("Reprovado!");
//     }
// }

// exercicio 14

// let entrada = prompt("Digite um número:");

// if (entrada === null) {
//     console.log("Operação cancelada");
// } else if (entrada === "") {
//     console.log("Nada foi digitado");
// } else if (isNaN(Number(entrada))) {
//     console.log("Valor inválido");
// } else {
//     let numero = Number(entrada);
//     console.log("O dobro é: " + (numero * 2));
// }

// console.log(null == undefined); 
// console.log(null === undefined); 