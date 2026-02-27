import { useEffect, useState } from "react";
import type { Personaje } from "../types";

const usePersonaje = () => {
    const [personajes, setPersonajes] = useState<Personaje[]>([]);

    const traerPersonajes = async () => {
        try {
            const respuesta = await fetch("https://rickandmortyapi.com/api/character");
            const datos = await respuesta.json();
            const listaPersonajes = datos.results.map((personaje: any) => ({
                nombre: personaje.name,
                estado: personaje.status,
                ubicacion: personaje.location.name,
                imagen: personaje.image,
                aparicion: personaje.episode[0],
            }));
            setPersonajes(listaPersonajes);
        }
    catch (error) {
        console.error("Error al traer los personajes:", error);
    }
};

useEffect(() => {
    traerPersonajes();
}, []);

return personajes;
};

export default usePersonaje;