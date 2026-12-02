// let conta = Number(prompt("Digite o valor da conta:"));
// let pessoas = Number(prompt("Digite o número de pessoas:"));
// let servico = prompt("Vai ter 10% de serviço? (s/n)");

// if (servico === "s") {
//     conta = conta * 1.10;
// }

// let valorPessoa = conta / pessoas;

// console.log("Cada pessoa deverá pagar: R$ " + valorPessoa.toFixed(2));
// alert("Cada pessoa deverá pagar: R$ " + valorPessoa.toFixed(2))

//exercicio 2 

// let saldo = Number(prompt("Digite o saldo do Bilhete Único:"));

// let tarifa = 5;

// let viagens = Math.floor(saldo / tarifa);

// let sobra = saldo % tarifa;


// console.log("Quantidade de viagens: " + viagens);
// console.log("Saldo restante: R$ " + sobra.toFixed(2));
// alert("Quantidade de viagens: " + viagens)       
// alert("Saldo restante: R$ " + sobra.toFixed(2))       

//exercicio 3


// let tamanho = Number(prompt("Digite o tamanho do arquivo em GB:"));

// let velocidade = Number(prompt("Digite a velocidade da internet em Mbps:"));

// let tamanhoMb = tamanho * 8192;

// let tempoSegundos = tamanhoMb / velocidade;

// let minutos = Math.floor(tempoSegundos / 60);
// let segundos = Math.round(tempoSegundos % 60);

// console.log("Tempo estimado: " + minutos + " minutos e " + segundos + " segundos.");
// alert("Tempo estimado: " + minutos + " minutos e " + segundos + " segundos.");

// exercicio 4 


// let troco = Number(prompt("Digite o valor do troco:"));

// let notas100 = Math.floor(troco / 100);
// troco = troco % 100;

// let notas50 = Math.floor(troco / 50);
// troco = troco % 50;

// let notas20 = Math.floor(troco / 20);
// troco = troco % 20;

// let notas10 = Math.floor(troco / 10);
// troco = troco % 10;

// let notas5 = Math.floor(troco / 5);
// troco = troco % 5;

// let notas2 = Math.floor(troco / 2);
// troco = troco % 2;

// let moedas1 = Math.floor(troco / 1);
// troco = troco % 1;

// console.log("Notas de R$ 100: " + notas100);
// console.log("Notas de R$ 50: " + notas50);
// console.log("Notas de R$ 20: " + notas20);
// console.log("Notas de R$ 10: " + notas10);
// console.log("Notas de R$ 5: " + notas5);
// console.log("Notas de R$ 2: " + notas2);
// console.log("Moedas de R$ 1: " + moedas1);

// alert(
//     "Resultado do troco:\n" +
//     "Notas de R$ 100: " + notas100 + "\n" +
//     "Notas de R$ 50: " + notas50 + "\n" +
//     "Notas de R$ 20: " + notas20 + "\n" +
//     "Notas de R$ 10: " + notas10 + "\n" +
//     "Notas de R$ 5: " + notas5 + "\n" +
//     "Notas de R$ 2: " + notas2 + "\n" +
//     "Moedas de R$ 1: " + moedas1
// );

// exercicio 5
// let distancia = Number(prompt("Digite a distância até o destino (km):"));
// let consumo = Number(prompt("Digite o consumo do carro (km/l):"));
// let precoLitro = Number(prompt("Digite o preço do litro do combustível (R$):"));

// let distanciaTotal = distancia * 2;
// let litros = distanciaTotal / consumo;
// let custoTotal = litros * precoLitro;
// let custoPorKm = precoLitro / consumo;

// console.log("Custo da ida e volta: R$ " + custoTotal.toFixed(2));
// console.log("Custo por km: R$ " + custoPorKm.toFixed(2));

