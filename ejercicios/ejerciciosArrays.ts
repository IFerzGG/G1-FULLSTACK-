/*
let listaNumeros:number[] = [3,-1,0,5,-8,2];
let numerosPositivos:number[] = [];
let numerosNegativos:number[] =[];
for(let i:number = 0; i < listaNumeros.length; i++) {
    if(listaNumeros[i] > 0){
        let num = listaNumeros[i];
        numerosPositivos.push(num);
    }
    else{
        let num = listaNumeros[i];
        numerosNegativos.push(num);
    }
}
console.log(numerosPositivos);
console.log(numerosNegativos);
*/
/*
let valores:number[] = [8,9,7,4,1,3];
let valoresX:string[] = [];
let media:number = 0;
for(let i:number = 0; i < valores.length; i++) {
    let num = valores[i];
    media += num;
    if(valores [i] % 2 == 1){
        let impar = valores[i].toString();
        valoresX.push(impar);
        valoresX.push("X");
    }
    else{
        let par = valores[i].toString();
        valoresX.push(par);
    }
}
media = media / valores.length;
console.log(media.toFixed(2));
console.log(valoresX);
*/
/*
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });
// 🚫 No eliminar las líneas de arriba ⬆️

// ✍️ Escribe tu código aquí 👇
let pagos:number[] = [];
let op:number;
do{
    let monto = await rl.question("Ingresa el monto a pagar: ");
    op = parseInt(monto)
    pagos.push(op);
}while(op != 0);
console.log(pagos);


// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();
*/

let invitadosPueblo:string[] = ["Moe","Barnie","Lenny","Carl","Homero","Krusty","homero","Alcalde"];
let invitadosOficial:string[] = [];
let swich:boolean = true;
for(let i:number = 0; i < invitadosPueblo.length; i++) {
    if(invitadosPueblo[i].toLowerCase() === "homero"){
        if(swich){
            invitadosOficial.push(invitadosPueblo[i]);
            swich = false;
        }
        else{
            console.log("Ya hay un Homero en la lista");
        }
    }
    else{
        invitadosOficial.push(invitadosPueblo[i]);
    }
}
console.log(invitadosPueblo);
console.log(invitadosOficial);