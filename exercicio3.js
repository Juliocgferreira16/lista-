// exercicio 15

// let placa = Number(prompt("Digite o último número da placa:"));
// let dia = prompt("Digite o dia da semana:").toLowerCase();
// let hora = Number(prompt("Digite a hora (0 a 23):"));

// let finalRestrito = false;

// if (dia === "segunda" && (placa === 1 || placa === 2)) {
//     finalRestrito = true;
// } else if (dia === "terça" || dia === "terca") {
//     if (placa === 3 || placa === 4) {
//         finalRestrito = true;
//     }
// } else if (dia === "quarta" && (placa === 5 || placa === 6)) {
//     finalRestrito = true;
// } else if (dia === "quinta" && (placa === 7 || placa === 8)) {
//     finalRestrito = true;
// } else if (dia === "sexta" && (placa === 9 || placa === 0)) {
//     finalRestrito = true;
// }

// if (placa < 0 || placa > 9 || !Number.isInteger(placa) || hora < 0 || hora > 23) {
//     console.log("Dados inválidos!");
// } else if (finalRestrito && ((hora >= 7 && hora < 10) || (hora >= 17 && hora < 20))) {
//     console.log("Carro NÃO pode circular!");
// } else {
//     console.log("Carro pode circular!");
// }

//exercicio 16

// let codigo = Number(prompt("Digite o código HTTP:"));

// switch (codigo) {
//     case 200:
//         console.log("200 - OK: Requisição realizada com sucesso.");
//         break;

//     case 201:
//         console.log("201 - Created: Recurso criado com sucesso.");
//         break;

//     case 301:
//         console.log("301 - Moved Permanently: Página movida permanentemente.");
//         break;

//     case 400:
//         console.log("400 - Bad Request: Requisição inválida.");
//         break;

//     case 401:
//         console.log("401 - Unauthorized: Não autorizado.");
//         break;

//     case 403:
//         console.log("403 - Forbidden: Acesso proibido.");
//         break;

//     case 404:
//         console.log("404 - Not Found: Página não encontrada.");
//         break;

//     case 500:
//         console.log("500 - Internal Server Error: Erro interno do servidor.");
//         break;

//     default:
//         if (codigo >= 200 && codigo <= 299) {
//             console.log("Categoria: 2xx - Sucesso.");
//         } else if (codigo >= 400 && codigo <= 499) {
//             console.log("Categoria: 4xx - Erro do cliente.");
//         } else if (codigo >= 500 && codigo <= 599) {
//             console.log("Categoria: 5xx - Erro do servidor.");
//         } else {
//             console.log("Código HTTP desconhecido.");
//         }
// }

// exercicio 17

// let status = prompt("Digite a letra do status (P, A, S, E ou C):").toUpperCase();

// switch (status) {
//     case "P":
//         console.log("Status: Pendente");
//         console.log("O pedido ainda pode ser cancelado.");
//         break;

//     case "A":
//         console.log("Status: Aceito");
//         console.log("O pedido ainda pode ser cancelado.");
//         break;

//     case "S":
//         console.log("Status: Saiu para entrega");
//         console.log("O pedido não pode mais ser cancelado.");
//         break;

//     case "E":
//         console.log("Status: Entregue");
//         console.log("O pedido não pode mais ser cancelado.");
//         break;

//     case "C":
//         console.log("Status: Cancelado");
//         console.log("O pedido já foi cancelado.");
//         break;

//     default:
//         console.log("Status inválido!");
// }

// exercicio 18

// let reais = Number(prompt("Digite o valor em reais (R$):"));
// let moeda = prompt("Digite o código da moeda (USD, EUR, ARS, JPY):").toUpperCase();

// let cotacao;
// let valorRecebido;

// switch (moeda) {
//     case "USD":
//         cotacao = 5.80;
//         break;

//     case "EUR":
//         cotacao = 6.20;
//         break;

//     case "ARS":
//         cotacao = 0.005;
//         break;

//     case "JPY":
//         cotacao = 0.039;
//         break;

//     default:
//         console.log("Moeda inválida!");
// }

// if (moeda === "USD" || moeda === "EUR" || moeda === "ARS" || moeda === "JPY") {
//     valorRecebido = (reais * 0.98) / cotacao;

//     console.log("Valor em reais: R$ " + reais.toFixed(2));
//     console.log("Moeda escolhida: " + moeda);
//     console.log("Taxa de serviço: 2%");
//     console.log("Valor recebido: " + valorRecebido.toFixed(2) + " " + moeda);
// }

//exercicio 19

// let consumo = Number(prompt("Digite o consumo em kWh:"));
// let bandeira = prompt("Digite a bandeira (verde, amarela, vermelha1, vermelha2):").toLowerCase();

// let tarifa = 0.80;

// switch (bandeira) {
//     case "verde":
//         tarifa = 0.80;
//         break;

//     case "amarela":
//         tarifa = 0.80 + 0.02;
//         break;

//     case "vermelha1":
//         tarifa = 0.80 + 0.04;
//         break;

//     case "vermelha2":
//         tarifa = 0.80 + 0.08;
//         break;

//     default:
//         console.log("Bandeira inválida!");
// }

// if (bandeira === "verde" || bandeira === "amarela" || bandeira === "vermelha1" || bandeira === "vermelha2") {
//     let total = consumo * tarifa;

//     console.log("Consumo: " + consumo + " kWh");
//     console.log("Bandeira: " + bandeira);
//     console.log("Tarifa por kWh: R$ " + tarifa.toFixed(2));
//     console.log("Total a pagar: R$ " + total.toFixed(2));
// }