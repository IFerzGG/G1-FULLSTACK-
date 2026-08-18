//--------CONDICIONALES-----------
/*
let bateria: number = 80;
if (bateria <=20){
    console.log("Cargar dispositivo");
}
else {
    console.log("Dispositivo sigue optimo");
}
*/

//--------OPERADOR TERNARIO VIP AND STATUS-----------
/*
//OPERADOR TERNARIO
let precio: number = 200;
let vip: string = "si";
vip == "si"
    ? console.log(`Precio con descuento: $${precio * 0.85}`)
    : console.log(`Precio sin descuento $${precio}`);

let codigo: number = 200;
codigo == 200
    ? console.log(`Exito`)
    : console.log(`Error`);
*/

/*
//--------SWITCH CASE ESTACIONAMIENTO-----------
let estacionamiento = `
    Bienvenido a estacionamiento
    1. Bicicleta
    2. Automovil
    3. Bus
`;
console.log(estacionamiento);
let tipoVehiculo: number = 2;
switch (tipoVehiculo) {
    case 1:
        console.log("Pago de estacionamiento: $2.00")
        break;
    case 2:
        console.log("Pago de estacionamiento: $10.00")
        break;
    case 3:
        console.log("Pago de estacionamiento: $25.00")
        break;
    default:
        console.log("Tipo de vehiculo no valido")
        break;
}
*/

//--------SWITCH CONTROLES DE VIEOJUEGOS-----------
/*
let tecla: string = "W";
switch (tecla) {
    case "A":
        console.log("Izquierda");
        break;
    case "S":
        console.log("Abajo");
        break;
    case "D":
        console.log("Derecha");
        break;
    case "W":
        console.log("Arriba");
        break;
    default:
        console.log("Tecla no valida");
        break;
}
*/
//--------ESTRUCTURA BUCLES-----------
/*
let n:number = 13;
let num:number = 2;
let contador = 1;
for(let i:number = 0; i < n; i++) {
    console.log(num);
    if(contador == num){
        contador = 1;
        num +=2;
    }
    else{
        contador ++;
    }
}
*/

/*
let n: number = 15;
let valorInicialA: number = 1;
let valorInicialB: number = 4;
let contadorA: number = 0; //hasta 2
let contadorB: number = 1; //hasta 2, hasta 3, hasta n..
let limite: number = 2;
let swich:boolean = true;
for(let i: number = 0; i < n; i++){
    if(swich){
        if(contadorA == 1){
            console.log(valorInicialA);
            contadorA = 0;
            swich = false;
        }
        else {
            console.log(valorInicialA);
            valorInicialA ++;
            contadorA ++;
        }
    }
    else{
        if(contadorB == limite){
            console.log(valorInicialB);
            limite ++;
            contadorB = 1;
            swich = true;
        }
        else{
            console.log(valorInicialB);
            valorInicialB += 4;
            contadorB ++;
        }
    }
}
*/

/*
let n:number = 8;
let par:number = 2;
let resultado:number = 1;
let num1:number = 0;
let num2:number = 1;
let swich:boolean = true;
for(let i:number = 0; i < n; i++) {
    if(swich){
        console.log(resultado);
        resultado = num1 + num2;
        num1 = num2;
        num2 = resultado;
        swich = false;
    }
    else{
        console.log(par);
        par += 2;
        swich = true;
    }
}
*/

/*
let n:number = 6;
let resultado:number = 0;
for(let i:number = 1; i <= n; i++) {
    resultado += i;
}
console.log(resultado);
*/

/*
let n:number = 5;
while(n > 0){
    console.log(n);
    n--;
}
console.log("Despegue")
*/
/*
let n:number = 0;
let resultado:number = 0;
let num1:number = 0;
let num2:number = 1;
for(let i:number = 1; i < n; i++) {
    resultado = num1 + num2;
    num1 = num2;
    num2 = resultado;
}
console.log(resultado);
*/
/*
let n:number = 4;
let resultado:number = 0;
let swich:boolean = true;
for(let i:number = 1; i <= n; i++) {
    if(swich){
        resultado += i;
        swich = false;
    }
    else{
        resultado -= i;
        swich = true;
    }
}
console.log(resultado);
*/