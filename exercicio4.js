// for (let hora = 8; hora <= 12; hora++) {
//     for (let minuto = 0; minuto < 60; minuto += 15) {

//         if (hora === 12 && minuto > 0) {
//             break;
//         }

//         let horario = String(hora).padStart(2, "0") + ":" + String(minuto).padStart(2, "0");

//         console.log(horario);
//     }
// }

// exercicio 21 

// let n = Number(prompt("Digite a altura da escada:"));

// for (let i = 1; i <= n; i++) {
//     let linha = "";

//     for (let j = 1; j <= n - i; j++) {
//         linha += " ";
//     }

//     for (let k = 1; k <= i; k++) {
//         linha += "#";
//     }

//     console.log(linha);
// }

//exercicio 22
// let palavra = prompt("Digite uma palavra:").toLowerCase();
// let invertida = "";

// for (let i = palavra.length - 1; i >= 0; i--) {
//     invertida += palavra[i];
// }

// console.log("Palavra original: " + palavra);
// console.log("Palavra invertida: " + invertida);

// if (palavra === invertida) {
//     console.log("É um palíndromo!");
// } else {
//     console.log("Não é um palíndromo!");
// }

//exercicio 23
// let frase = prompt("Digite uma frase:").toLowerCase();

// let vogais = 0;
// let consoantes = 0;
// let espacos = 0;
// let numeros = 0;

// for (let i = 0; i < frase.length; i++) {
//     let caractere = frase[i];

//     switch (caractere) {
//         case "a":
//         case "e":
//         case "i":
//         case "o":
//         case "u":
//             vogais++;
//             break;

//         default:
//             if (caractere === " ") {
//                 espacos++;
//             } else if (caractere >= "0" && caractere <= "9") {
//                 numeros++;
//             } else if (caractere >= "a" && caractere <= "z") {
//                 consoantes++;
//             }
//     }
// }

// console.log("Vogais: " + vogais);
// console.log("Consoantes: " + consoantes);
// console.log("Espaços: " + espacos);
// console.log("Números: " + numeros);

//exercicio 24

// let deposito = Number(prompt("Digite o valor do depósito mensal (R$):"));
// let meses = Number(prompt("Digite a quantidade de meses:"));

// let saldo = 0;
// let totalDepositado = 0;

// for (let i = 1; i <= meses; i++) {
//     saldo = saldo + deposito;
//     saldo = saldo * 1.005;

//     totalDepositado = totalDepositado + deposito;

//     console.log("Mês " + i + ": R$ " + saldo.toFixed(2));
// }

// let rendimento = saldo - totalDepositado;

// console.log("-------------------------");
// console.log("Total depositado: R$ " + totalDepositado.toFixed(2));
// console.log("Saldo final: R$ " + saldo.toFixed(2));
// console.log("Total rendido: R$ " + rendimento.toFixed(2));

//exercicio 25

// let quantidade = Number(prompt("Digite a quantidade de votos:"));

// let candidato1 = 0;
// let candidato2 = 0;
// let candidato3 = 0;
// let nulos = 0;

// for (let i = 1; i <= quantidade; i++) {
//     let voto = Number(prompt("Digite o voto " + i + " (1, 2, 3 ou 0):"));

//     switch (voto) {
//         case 1:
//             candidato1++;
//             break;

//         case 2:
//             candidato2++;
//             break;

//         case 3:
//             candidato3++;
//             break;

//         case 0:
//             nulos++;
//             break;

//         default:
//             console.log("Voto inválido!");
//             i--;
//             break;
//     }
// }

// console.log("Votos do candidato 1: " + candidato1);
// console.log("Votos do candidato 2: " + candidato2);
// console.log("Votos do candidato 3: " + candidato3);
// console.log("Votos nulos: " + nulos);

// if (candidato1 === candidato2 && candidato2 === candidato3) {
//     console.log("Houve empate entre os três candidatos!");
// } else if (candidato1 > candidato2 && candidato1 > candidato3) {
//     console.log("Vencedor: Candidato 1");
// } else if (candidato2 > candidato1 && candidato2 > candidato3) {
//     console.log("Vencedor: Candidato 2");
// } else if (candidato3 > candidato1 && candidato3 > candidato2) {
//     console.log("Vencedor: Candidato 3");
// } else {
//     console.log("Houve empate entre candidatos!");
// }