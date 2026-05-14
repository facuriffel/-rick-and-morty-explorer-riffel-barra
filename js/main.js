
// 1. Declaramos nuestro "estado" inicial
let paginaActual = 1;
let nombreActual = '';
let estadoActual = '';


// 2. Función principal que orquesta todo
const cargarPersonajes = async () => {
   
    const datos = await obtenerDatos(paginaActual, nombreActual, estadoActual);
    
    if (datos) {
        renderizarTarjetas(datos.results);
        actualizarPaginacion(datos.info, paginaActual);
    }
};


document.getElementById('btn-buscar').addEventListener('click', () => {
    
    nombreActual = document.getElementById('filtro-nombre').value;
    estadoActual = document.getElementById('filtro-estado').value;
    
    
    paginaActual = 1;
    
    
    cargarPersonajes();
});



document.getElementById('btn-siguiente').addEventListener('click', () => {
    paginaActual++;
    console.log("Página actual:", paginaActual);

    cargarPersonajes();

});

document.getElementById('btn-anterior').addEventListener('click', () => {
    if (paginaActual > 1) {
        paginaActual--;
        console.log("Página actual:", paginaActual);
  
        cargarPersonajes();

    } else {
        console.log("Ya estás en la primera página.");
    }
});


// 3. Esperamos a que el HTML esté completamente listo
document.addEventListener('DOMContentLoaded', async () => {
    console.log("Iniciando la aplicación...");

    const datos = await obtenerDatos(paginaActual);


    console.log("Datos crudos de la API:", datos);
    
    // Si la petición fue exitosa (no devolvió null por el catch)
    if (datos) {
         console.log("Listado de 20 personajes:", datos.results);
         console.log("Información de paginación:", datos.info);
    }



    cargarPersonajes();
});