//Iniciar un array
let estudianteFunval: string[] = ["Manuel","Efrain","Vargas","Pamela"];
//acceder los datos de un array
console.log(estudianteFunval[1]);

//Metodos Basicos
console.log(estudianteFunval.length); // Cantidad de elementos del array
let largo = estudianteFunval.push("Carlos"); //Ingresa dato al final del array y retorna valor a largo
estudianteFunval.unshift("Carlos"); //Agrega datos al inicio del array
console.log(estudianteFunval);
estudianteFunval.pop(); //Elimina el ultimo dato
estudianteFunval.shift(); //Elimina el primer dato
console.log(estudianteFunval);

//Iteracion de array
let mascotas:string[] = ["perro","gato","loros","conejos"];
let contador:number = 0;
for (let index = 0; index < mascotas.length; index++) {
    const element = mascotas[index];
    if(mascotas[index] == "cuy"){
        console.log("Si tienes un cuy")
        contador ++;
    }
    console.log(element);
}
if(contador == 0){
 console.log("No lo tenemos")
}

let notas:number[] = [34,100,97,25,55];
let promedio:number = 0;
for (let index = 0; index < notas.length; index++) {
    promedio = promedio + notas[index];
}
promedio = promedio / notas.length;
console.log("el promedio es: "+promedio);

