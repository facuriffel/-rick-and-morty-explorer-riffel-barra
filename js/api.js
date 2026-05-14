
const obtenerDatos = async (numeroPagina, nombre = '', estado = '') => {
    try {
        // 1. Arrancamos con la URL base y la página
        let url = `https://rickandmortyapi.com/api/character?page=${numeroPagina}`;
        
        // 2. Si el usuario escribió un nombre, lo concatenamos a la URL
        if (nombre !== '') {
            url += `&name=${nombre}`;
        }
        
        // 3. Si el usuario eligió un estado, lo concatenamos
        if (estado !== '') {
            url += `&status=${estado}`;
        }

        const response = await fetch(url);
        
        // El resto de tu función queda EXACTAMENTE IGUAL
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        return data; 
    
    } catch (error) {
        console.error('Error al obtener los datos:', error);
        return null;
    }
};