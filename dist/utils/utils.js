"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contarCantidadLetras = contarCantidadLetras;
exports.sonAnagramas = sonAnagramas;
function contarCantidadLetras(word) {
    const obj = {};
    const letrasDePalabra = word.trim().split("");
    for (let w of letrasDePalabra) {
        obj[w] ? obj[w]++ : obj[w] = 1;
    }
    return obj;
}
function sonAnagramas(palabra1, palabra2) {
    const objPalabra1 = contarCantidadLetras(palabra1);
    const objPalabra2 = contarCantidadLetras(palabra2);
    for (let w in objPalabra1) {
        if (!objPalabra2.hasOwnProperty(w) || objPalabra1[w] !== objPalabra2[w]) {
            return false;
        }
    }
    return true;
}
//# sourceMappingURL=utils.js.map