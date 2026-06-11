const prompt = require('prompt-sync')();

let angka1 = Number(prompt("masukkan angka pertama "));


let operasi = prompt("+, -, *, / ");
let angka2 = Number(prompt("masukkan angka kedua "));
let hasil;

if (operasi === "+") {
    hasil = angka1 + angka2;
} else if (operasi === "-") {
    hasil = angka1 - angka2;
} else if (operasi === "*") {
    hasil = angka1 * angka2;
} else if (operasi === "/") {
    hasil = angka1 / angka2; 
}
else {    console.log("operasi tidak valid");
}

console.log(`Hasil dari ${angka1} ${operasi} ${angka2} = ${hasil}`);