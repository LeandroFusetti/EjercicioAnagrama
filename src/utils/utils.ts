export function contarCantidadLetrasDistintas(word:string):Record<string,number>{
    const obj:Record<string,number>={};
    const letrasDePalabra:string[]= word.trim().toLocaleLowerCase().split("")
  
    for(let w of letrasDePalabra){
        obj[w]?obj[w]++:obj[w]=1
    }
    return obj
}   

export function sonAnagramas(palabra1:string,palabra2:string):boolean{
    const objPalabra1=contarCantidadLetrasDistintas(palabra1)
    const objPalabra2=contarCantidadLetrasDistintas(palabra2)
    for(let w in objPalabra1){
            if (!objPalabra2.hasOwnProperty(w) || objPalabra1[w] !== objPalabra2[w]) {
            return false;
        }
    }
    return true
}