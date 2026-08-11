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


// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();