interface computadora{
    ram:number;
    procesador:string;
    ssd:number;
    grafica:string;
    note:number[];
}
let pc1:computadora = {
    ram:16,
    procesador:"ryzen 5800x",
    ssd:900,
    grafica:"rtx 3060",
    note:[55,32,65,43],
};
/*
let promedio:number = 0;
for(let i:number = 0; i < pc1.note.length; i++) {
    promedio += pc1.note[i];
}
promedio = promedio / pc1.note.length;
console.log("El promedio es: ",promedio);
*/
let promedio:number = 0;
for(const notas of pc1.note) {
    promedio += notas;
}
promedio = promedio / pc1.note.length;
console.log("El promedio usando FOR OF es : ",pc1.procesador,"y ",promedio);