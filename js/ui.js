


const obtenerClaseEstado = (status) => {
    if (status === 'Alive') return 'estado-vivo';
    if (status === 'Dead') return 'estado-muerto';
    return 'estado-desconocido';
};


// 1. Función para dibujar las tarjetas en el HTML
const renderizarTarjetas = (personajes) => {
    //contenedor donde van a ir las tarjetas
    const contenedor = document.getElementById('contenedor-personajes');
    
    contenedor.innerHTML = '';

    // Iteramos sobre los 20 personajes que nos pasa main.js
    personajes.forEach(personaje => {
        
        const tarjetaHTML = `
            <article class="tarjeta-personaje">
                <img src="${personaje.image}" alt="Foto de ${personaje.name}">
                <h2>${personaje.name}</h2>
                <p>Especie: ${personaje.species}</p>
                <p>Origen: ${personaje.origin.name}</p>
                <p class="estado ${obtenerClaseEstado(personaje.status)}">Estado: ${personaje.status}</p>
                </article>
        `;
        
        // Le sumamos la tarjeta recién armada al contenedor
        contenedor.innerHTML += tarjetaHTML;
    });
};

// 2. Función para actualizar la botonera y el texto
const actualizarPaginacion = (infoApi, paginaActual) => {
    // Agarramos los elementos del DOM (respetando los IDs del contrato)
    const spanInfo = document.getElementById('info-pagina');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');
    

    // A. Actualizar el texto
    spanInfo.textContent = `Página ${paginaActual} de ${infoApi.pages}`;

    // B. Lógica para deshabilitar el botón Anterior
    if (infoApi.prev === null) {
        btnAnterior.disabled = true;
    } else {
        btnAnterior.disabled = false;
    }

    // C. Lógica para deshabilitar el botón Siguiente
    if (infoApi.next === null) {
        btnSiguiente.disabled = true;
    } else {
        btnSiguiente.disabled = false;
    }
};