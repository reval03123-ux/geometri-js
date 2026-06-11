const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. volume, 2. luas permukaan): "));

if (pilih === 1) {
    let sisi = Number(prompt("masukkan sisi kubus: "));
    let volume = sisi * sisi * sisi;
    console.log(`Volume kubus ${sisi} X ${sisi} X ${sisi} = ${volume}`);
}
else if (pilih === 2) {
    let sisi = Number(prompt("masukkan sisi kubus: "));
    let luas = 6 * sisi * sisi;
    console.log(`Luas permukaan kubus: 6 X ${sisi} X ${sisi} = ${luas}`);

}
else {
    console.log("Pilihan tidak valid");
}