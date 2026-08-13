//WHILE
let ventas:number = 0;
while(ventas < 10){
    console.log(`Ventas realizada`);
    ventas++;
}
//DO WHILE
//FOR
for(let i:number = 0; i < 10; i++){
    console.log(`Hola Funval`);
}

let num1: number = 5;
let num2: number = 10;
let resultado: number = 0;
for(let i:number = 0; i < num2; i++) {
    resultado += num1;
    console.log(`El resultado de la suma es: ${resultado}`);
}

let N :number = 10;
let par:number = 1;
for(let i:number = 0; i < N; i++) {
    console.log(par);
    par += 2;
}
console.log("SEPARACION");

let factoriaL:number = 3;
let NUM:number = 1;
for(let i:number = 1; i <= factoriaL; i++) {
    NUM *= i;
}
console.log(`El factorial de ${factoriaL}! es: ${NUM}`);

let ps5:number = 9500;
let ahorro: number = 5;
let semana: number = 1;
/*for (let i: number = 0; i < 15; i++) {
    ahorro += ahorro;
    semana ++;
    if (ahorro >= ps5) {
        break;
    }
}*/
do{
    ahorro += ahorro;
    semana ++;
}while(ahorro <=ps5);
console.log(`En la semana ${semana} junnto el dinero para comprarse la play: ${ahorro}`);