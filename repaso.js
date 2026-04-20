//funcion declaracion, esta se puede llamar antes o despues de crearse.
export function suma(a,b){
    console.log(`Desde la funcion declaracion: la suma de ${a}+${b} es: ${a+b}`);   
}

//funcion expresion, no puede llamarse antes de crearse y la funcion se guarda en una variable.
export const resta = function(a,b) {
    console.log(`Desde una funcion expresion: la resta de ${a}-${b} es: ${a-b}`);
}


//funcion flecha, moderna, hecha para la optimizacion.
export const multiplicacion = (a, b) => {
  console.log(
    "Desde una funcion flecha: la multiplicacion de " +
    `${a}x${b} da como resultado: ${a*b}`
  );
};

//funcion expresion con callback, es una funcion que se llama dentro de-
//otra que la recibe como parametro
export const dividir = function(a,b,callback){
    const resultado = a / b;
    callback(a,b,resultado);
};
export function mostrarresultado(a,b,resultado){
    console.log("Desde una funcion expresion con callback: El resultado de la division de " +
                `${a} entre ${b} es: ${resultado}`);
}

//Arrays con bucles
const numeros =[1,2,3,4,5];

//foreach:Se usa para recorrer todos los elementos del arreglo y ejecutar algo con ellos.
export function Foreach() {
    numeros.forEach(function(numero){
        console.log("Desde forEach:", numero);
    });
}

//find:Busca el primer elemento que cumpla una condición.
export function Find() {
    const encontrado = numeros.find(function(numero){
        return numero > 3;
    });
    console.log("Desde find:", encontrado);
}

//some:Verifica si al menos un elemento cumple la condición.
export function Some() {
    const resultado = numeros.some(function(numero){
        return numero > 4;
    });
    console.log("Desde some:", resultado);
}

//map:Crea un nuevo arreglo transformando cada elemento.
export function Map() {
    const duplicados = numeros.map(function(numero){
        return numero * 2;
    });
    console.log("Desde map:", duplicados);
}

//filter:Devuelve un nuevo array con los elementos que cumplen la condición.
export function Filter() {
    const mayores = numeros.filter(function(numero){
        return numero > 3;
    });
    console.log("Desde filter:", mayores);
}

//reduce:Reduce todo el array a un solo valor.
export function Reduce() {
    const suma = numeros.reduce(function(acumulador, numero){
        return acumulador + numero;
    }, 0);
    console.log("Desde reduce:", suma);
}