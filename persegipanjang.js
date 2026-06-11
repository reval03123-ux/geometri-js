const prompt = require("prompt-sync")();

let panjang = Number(prompt("masukkan panjang "));
let lebar = Number(prompt("masukkan lebar "));

let opsi = Number(prompt("1.luas / 2.keliling "));

if (opsi === 1) {
    luas = panjang * lebar;
    console.log(`Luas persegi panjang: ${luas}`);
}
else if (opsi === 2) {
    keliling = 2 * (panjang + lebar);
    console.log(`Keliling persegi panjang: ${keliling}`);
}