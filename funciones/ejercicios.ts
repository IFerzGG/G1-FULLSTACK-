/*
const mostrarBienvenida = ():void => {
    console.log("Bienvenido a la pizzeria Don Mario");
}
mostrarBienvenida();
*/
/*
const obtenerNoSucursal = ():number => {
    return 105;
}
console.log(obtenerNoSucursal());
*/
/*
const imprimirTicket = (producto:string, precio:number):void => {
    console.log("Producto: ",producto,"-Precio: ",precio);
}
imprimirTicket("Leche",35);
*/
/*
const totalCompra = (kilos:number, precio:number):number => {
    return kilos * precio;
}
console.log(totalCompra(2,45));
*/
/*
const descuentoPago = (precio:number, descuento:number):number => {
    return precio - (precio * descuento / 100);
}
console.log(descuentoPago(200,15));
*/
/*
const mostrarMenu = ():void => {
    console.log(`
        Pasta
        Arroz
        Pechuga`);
}
mostrarMenu();
*/
/*
const cambio = (total:number, recibido:number):number => {
    if(recibido < total){
        console.log("Le falta dinero");
        return total - recibido;
    }
    console.log("Cambio: ");
    return recibido - total;
}
console.log(cambio(250,100));
*/
/*
const ingreso = (edad:number):boolean => {
    return edad >= 18;
}
console.log(ingreso(15));
*/
/*
let nota1:number[] = [8,5,3];
let nota2:number[] = [6,9,9];
const calcularPromedio = (nota:number[]):number => {
    let suma:number = 0;
    for(let i:number = 0; i < nota.length; i++){
        suma += nota[i];
    }
    return suma / nota.length;
}
console.log(calcularPromedio(nota1));
*/
const calculadora = (a:number, b:number, callback:(x:number,y:number) => number):number =>{
    return callback(a,b);
}
console.log(calculadora(5, 8, (x,y) => x+y ));