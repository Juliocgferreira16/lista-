// let quantidade = 0;
// let total = 0;
// let maiorPreco = 0;

// while (true) {
//     let entrada = prompt("Digite o preço do produto ou 'fim' para encerrar:");

//     if (entrada === null || entrada.toLowerCase() === "fim") {
//         break;
//     }

//     let preco = Number(entrada);

//     if (entrada === "" || isNaN(preco) || preco <= 0) {
//         console.log("Valor inválido! Digite um preço válido.");
//         continue;
//     }

//     quantidade++;

//     if (preco > maiorPreco) {
//         maiorPreco = preco;
//     }

//     total = total + preco;
// }

// let desconto = 0;

// if (total > 300) {
//     desconto = total * 0.10;
//     total = total - desconto;
// }

// console.log("Quantidade de itens: " + quantidade);
// console.log("Item mais caro: R$ " + maiorPreco.toFixed(2));
// console.log("Desconto: R$ " + desconto.toFixed(2));
// console.log("Total a pagar: R$ " + total.toFixed(2));

//exercicio 27

// let consumo = Number(prompt("Quanto a bateria gasta por hora (%):"));

// let bateria = 100;
// let hora = 0;
// let economia = false;
// let horaEconomia = 0;

// while (bateria > 0) {
//     hora++;

//     if (bateria <= 15 && economia === false) {
//         economia = true;
//         horaEconomia = hora;
//         console.log("Modo economia ativado na hora " + hora + "!");
//     }

//     if (economia === true) {
//         bateria = bateria - (consumo / 2);
//     } else {
//         bateria = bateria - consumo;
//     }

//     if (bateria < 0) {
//         bateria = 0;
//     }

//     console.log("Hora " + hora + ": Bateria em " + bateria.toFixed(2) + "%");
// }

// if (horaEconomia === 0) {
//     console.log("O modo economia não foi ativado.");
// } else {
//     console.log("Modo economia ligou na hora: " + horaEconomia);
// }

// console.log("A bateria acabou em " + hora + " horas.");

// exercicio 28

// let investimento = Number(prompt("Digite o valor investido (R$):"));
// let taxa = Number(prompt("Digite a taxa de rendimento mensal (%):"));

// let saldo = investimento;
// let meses = 0;

// while (saldo < investimento * 2) {
//     saldo = saldo + (saldo * taxa / 100);
//     meses++;

//     console.log("Mês " + meses + ": R$ " + saldo.toFixed(2));
// }

// console.log("-------------------------");
// console.log("Valor inicial: R$ " + investimento.toFixed(2));
// console.log("Valor final: R$ " + saldo.toFixed(2));
// console.log("Meses necessários para dobrar: " + meses);

// exercicio 29

// let menor = 1;
// let maior = 100;
// let tentativas = 0;
// let resposta = "";

// while (resposta !== "acertou") {
//     let chute = Math.floor((menor + maior) / 2);

//     tentativas++;

//     resposta = prompt("Meu chute é " + chute + ". É maior, menor ou acertei?").toLowerCase();

//     if (resposta === "maior") {
//         menor = chute + 1;
//     } else if (resposta === "menor") {
//         maior = chute - 1;
//     } else if (resposta === "acertou") {
//         console.log("Acertei!");
//         console.log("Número de tentativas: " + tentativas);
//     } else {
//         console.log("Resposta inválida! Digite maior, menor ou acertou.");
//         tentativas--;
//     }

//     if (menor > maior) {
//         console.log("As respostas foram inconsistentes. Não existe mais um número possível no intervalo.");
//         break;
//     }
// }

// exercicio 30

let faturamento = 0;
let vendas = 0;

let estoqueA1 = 3;
let estoqueA2 = 2;
let estoqueB1 = 2;
let estoqueB2 = 1;

while (true) {
    let codigo = prompt(
        "MÁQUINA DE SNACKS\n\n" +
        "A1 - Água - R$ 3,50\n" +
        "A2 - Refrigerante - R$ 6,00\n" +
        "B1 - Salgadinho - R$ 7,50\n" +
        "B2 - Chocolate - R$ 5,00\n\n" +
        "Digite o código do produto ou 'sair':"
    );

    if (codigo === null || codigo.toLowerCase() === "sair") {
        break;
    }

    codigo = codigo.toUpperCase();

    let produto = "";
    let preco = 0;
    let estoque = 0;

    switch (codigo) {
        case "A1":
            produto = "Água";
            preco = 3.50;
            estoque = estoqueA1;
            break;

        case "A2":
            produto = "Refrigerante";
            preco = 6.00;
            estoque = estoqueA2;
            break;

        case "B1":
            produto = "Salgadinho";
            preco = 7.50;
            estoque = estoqueB1;
            break;

        case "B2":
            produto = "Chocolate";
            preco = 5.00;
            estoque = estoqueB2;
            break;

        default:
            console.log("Código inválido!");
            continue;
    }

    if (estoque === 0) {
        console.log("Produto esgotado!");
        continue;
    }

    console.log("Produto escolhido: " + produto);
    console.log("Preço: R$ " + preco.toFixed(2));

    let dinheiro = 0;

    while (dinheiro < preco) {
        let entrada = prompt(
            "Preço: R$ " + preco.toFixed(2) +
            "\nValor inserido: R$ " + dinheiro.toFixed(2) +
            "\nInsira mais dinheiro:"
        );

        if (entrada === null) {
            console.log("Pagamento cancelado.");
            dinheiro = 0;
            break;
        }

        let valor = Number(entrada);

        if (isNaN(valor) || valor <= 0) {
            console.log("Valor inválido!");
        } else {
            dinheiro += valor;
        }
    }

    if (dinheiro < preco) {
        continue;
    }

    let troco = dinheiro - preco;

    console.log("Compra realizada com sucesso!");
    console.log("Produto: " + produto);
    console.log("Troco: R$ " + troco.toFixed(2));

    faturamento += preco;
    vendas++;

    switch (codigo) {
        case "A1":
            estoqueA1--;
            break;

        case "A2":
            estoqueA2--;
            break;

        case "B1":
            estoqueB1--;
            break;

        case "B2":
            estoqueB2--;
            break;
    }
}

console.log("============================");
console.log("MÁQUINA DESLIGADA");
console.log("============================");
console.log("Total de vendas: " + vendas);
console.log("Faturamento total: R$ " + faturamento.toFixed(2));