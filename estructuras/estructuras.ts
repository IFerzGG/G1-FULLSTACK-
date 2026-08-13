//CONDICION IF
let edad: number = 18;
if (edad>=18){
    console.log("Eres mayor de edad");
}
//CONDICION IF ELSE
let dinero: number = 700;
if (dinero >= 1000) {
    console.log("Eres whitexican");
}else {
    console.log("Eres color carton");
}

//CONDICION IF ELSE IF
let calificacion: string = "A";
if (calificacion == "A") {
    console.log("Excelente, Aprobado");
}
else if (calificacion == "B") {
    console.log("Muy bien, Regular");
}
else{
    console.log("Reprobado");
}

//SWITCH CASE
let menu: string = `
    Bienvenido a nuestro menu
    1. Fideos
    2. Pollo
    3. Ceviche
    4. Pastel
    5. Tallarin
`;
console.log(menu);
let pedido: number = 3;
switch (pedido) {
    case 1:
        console.log("preparando tus ricos fideos");
        break;
    case 2:
        console.log("correteando a la gallina");
        break;
    case 3:
        console.log("preparando rico ceviche");
        break;
    case 4:
        console.log("Horneando rico pastel");
        break;
    case 5:
        console.log("preparando tu tallarin");
        break;
    default:
        console.log("ese plato no esta dentro del menu intenta de nuevo");
        break;
}

//OPERADOR TERNARIO
let ahorros: number = 1000;
ahorros >= 220
    ? console.log("felicidades puedes comprar tu teclado")
    : console.log("no tienes suficiente dinero para comprar tu teclado");