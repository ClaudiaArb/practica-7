function saludar(){
    console.log("Hola, Soy una funcion");
}

saludar();

function suma(a,b){
    return a+b;
}

console.log(suma(5,10));

//Funcion independiente

function calcularIva(precio){
    return precio*0.19;
}

const iva = calcularIva(500);
console.log(iva);

//EJERCICIOS


function esPrimo(num){
    if(num <= 1) return false; 

    for(let i = 2; i <= num ; i++){
        if(num % i === 0){
            return false;
        }
    }
    return true;
}
console.log("Se verifico el numero y es: ", esPrimo(11));
console.log("Se verifico el numero y es: ", esPrimo(100));
console.log("Se verifico el numero y es: ", esPrimo(13));

//2. 

function remover (params) {
    let arr = [];

    for (let i =0; i < params.length; i++){
        if (!arr.includes(params[i])){
            arr.push(params[i]);
        }
    }
    return arr.reverse();
}

console.log(remover([1,3,3,5,5]));


//3

function uniqueArr(array) {
      let resultado = [];
        for (let i = 0; i < array.length; i++) {
    let numero = array[i];
      if (numero > 0 && numero % 2 === 0) {
      resultado.push(numero);
    }
  }
   return resultado;
}

console.log(uniqueArr([10, 6, -12, 13, 5, 13])); 
console.log(uniqueArr([2, 4, 6, 8, 10]));
console.log(uniqueArr([1, 3, 5, 7, 9]));
console.log(uniqueArr([-2, -4, 8, 0, 12])); 
console.log(uniqueArr([15, 20, -8, 30, 7])); 
