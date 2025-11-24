const num1 = Number(prompt("Dame un 1er numero cualquiera"))
const num2 = Number(prompt("Dame un 2do numero cualquiera"))
const num3 = Number(prompt("Dame un 3er numero cualquiera"))
const numeros = [num1, num2, num3];


function comparador() {


    if (num1 === num2 && num2 === num3) {
        console.log("Los 3 números son iguales."
        )
    return;
    }
}

const mayor = numeros.sort((a, b) => a - b);
const numeroMenor = mayor[0];
const numeroCentro = mayor[1];
const numeroMayor = mayor[2];

console.log(`${numeroMayor}, ${numeroCentro}, ${numeroMenor}`);
console.log(`${numeroMenor}, ${numeroCentro}, ${numeroMayor}`);


comparador();