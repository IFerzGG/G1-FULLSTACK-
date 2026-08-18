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
interface task{
    id:number;
    title:string;
    completed:boolean;  
}
let tituloTarea: task[] = [];
let idTarea:number = 1;
let estado:boolean = false;

const saveToDB = (tarea: task): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`La tarea "${tarea.title}" fue guardada en la base de datos`);
            resolve();
        }, 2000);
    });
};

const markCompleted = (id:number)=>{
    const tarea = tituloTarea.find(task =>task.id === id);
    if (tarea){
        tarea.completed = true;
        console.log("La tarea ",tarea.title,"fue completada")
    }
}

const filterPending = () =>{
    return tituloTarea.filter(task => task.completed === false);
}

const filterCompleted = () => {
    return tituloTarea.filter(task => task.completed === true);
}

const addTask = async (titulo: string) => {
    try {
        if (titulo.trim() === "") {
            throw new Error("El título de la tarea no puede estar vacío");
        }

        let tareaNueva: task = {
            id: idTarea,
            title: titulo,
            completed: estado,
        };

        await saveToDB(tareaNueva);

        tituloTarea.push(tareaNueva);
        idTarea++;

        console.log(`La tarea "${tareaNueva.title}" fue agregada correctamente`);

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
};

const listTasks = () => {
    if(tituloTarea.length === 0){
        console.log("No hay tareas por mostrar");
        return;
    }
    const tareasIngresadas = tituloTarea.map(task =>{
        const{id,title,completed}=task;
        return `Id: ${id} Titulo: ${title} Completada: ${completed}`;
    });
    tareasIngresadas.forEach(tarea =>{
        console.log(tarea);
    });
}

const removeTaks = () => {
    let eliminado = tituloTarea.pop();
    console.log(`Dato eliminado es el: ${eliminado?.title}`);
}

let menu:string = `
        Bienvenidos al programa Seleccione una opcion: 
        1. Agregar Tareas
        2. Eliminar ultima tarea
        3. Lista de Tareas
        4. Marcar Tarea Completada
        5. Ver Tareas Pendientes
        6. Ver Tareas Completadas
        7. salir
    `
console.log(menu);  
let op:number;
do{
    let opcion = await rl.question("Opcion: ");
    op = parseInt(opcion);
    switch (op){
        case 1:
            let tarea = await rl.question("Agregue el nombre de la tarea: ");
            await addTask(tarea);
            //tituloTarea.push(tarea);
            break;
        case 2:
            removeTaks();
            //let eliminado = tituloTarea.pop();
            //console.log(`Dato eliminado es el: ${eliminado}`);
            break;
        case 3:
            listTasks();
            break;
        case 4:
            let id = await rl.question("Ingrese el ID de la tarea");
            markCompleted(parseInt(id));
            break;
        case 5:
            console.log("Tareas Pendientes");
            const pendientes = filterPending();
            pendientes.forEach(task => {
                console.log(`Id: ${task.id} Titulo: ${task.title} Completada: ${task.completed}`);
            });
            break;
        case 6:
            console.log("Tareas Completasas");
            const completadas = filterCompleted();
            completadas.forEach(task => {
                console.log(`Id: ${task.id} Titulo: ${task.title} Completada: ${task.completed}`);
            });
            break;
        case 7:
            console.log("Gracias, Vuelva pronto");
            break;
        default:
            console.log("Equivocado");
            break;
   }

}while(op != 7);
console.log(tituloTarea);


// 🚫 No eliminar las líneas de abajo ⬇️
rl.close();