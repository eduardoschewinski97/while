const prompt = require("prompt-sync")();

const num = parseInt(prompt("Digite um número: "));

do {
    num = parseFloat(prompt("Digite um número: "));
} while (isNaN(num) || num <= 0);

console.log(`O número digitado foi: ${num}`);