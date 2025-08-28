import { sonAnagramas } from "../utils/utils";

it("Dos palabras son anagramas",()=>{
    expect(sonAnagramas("amor","roma")).toBe(true)
    expect(sonAnagramas("hola","holA")).toBe(true)
    expect(sonAnagramas("Oola","oola")).toBe(true)
})
it("Dos palabras no son anagramas",()=>{
    expect(sonAnagramas("amor","romano")).toBe(false)
    expect(sonAnagramas("hola","holaa")).toBe(false)
    expect(sonAnagramas("Oola","oolaa")).toBe(false)
})

it("Dos palabras con espacios son anagramas",()=>{
    expect(sonAnagramas("amor "," roma")).toBe(true)
    expect(sonAnagramas(" hola","holA ")).toBe(true)
    expect(sonAnagramas(" Oo la","oola ")).toBe(true)
})
