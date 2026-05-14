
const obtenerDatos = async (numeroPagina) => {
    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character?page=${numeroPagina}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();

        return data;
    
    } catch (error) {
        console.error('Error al obtener los datos:', error);
        return null;
    }};