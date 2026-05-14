
let paginaActual = 1;



const cargarPersonajes = async () => {
    
    const datos = await obtenerDatos(paginaActual);
    
    if (datos) {
        console.log("Datos de la página", paginaActual, ":", datos);
    }
};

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


document.addEventListener('DOMContentLoaded', async () => {
    console.log("Iniciando la aplicación...");

    const datos = await obtenerDatos(paginaActual);


    console.log("Datos crudos de la API:", datos);
    
    if (datos) {
        console.log("Listado de 20 personajes:", datos.results);
        console.log("Información de paginación:", datos.info);
    }


    cargarPersonajes();
});