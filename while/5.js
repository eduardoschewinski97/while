const prompt = require("prompt-sync")();

let n = parseInt(prompt("Digite um número: "));

do {
    console.log(n);
    n--;
} while (n >= 1);