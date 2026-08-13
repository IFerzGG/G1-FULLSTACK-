import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });
// 🚫 No eliminar las líneas de arriba ⬆️

// ✍️ Escribe tu código aquí 👇
let sistema: string = "Felux";
let version: number = 5.43;
let usuario: string = "Fernando";
console.log("Nombre del sistema " + sistema + " V" + version);
console.log("Bienvenido, [" + usuario + "] ");
let tituloTarea: string[] = [];

let menu:string = `
        Bienvenidos al programa Seleccione una opcion: 
        1. Agregar Tareas
        2. Eliminar ultima tarea
        3. Lista de Tareas
        4. salir
    `
console.log(menu);  
let op:number;
do{
    let opcion = await rl.question("Opcion: ");
    op = parseInt(opcion);
    switch (op){
        case 1:
            let tarea = await rl.question("Agregue el nombre de la tarea: ");
            tituloTarea.push(tarea);
            break;
        case 2:
            let eliminado = tituloTarea.pop();
            console.log(`Dato eliminado es el: ${eliminado}`);
            break;
        case 3:
            for(let i:number = 0; i< tituloTarea.length; i++){
                console.log(tituloTarea[i]);
            }
            break;
        case 4:
            console.log("Hasta la proxima");
            break;
        default:
            console.log("Equivocado");
            break;
   }

}while(op != 4);
console.log(tituloTarea);


// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();