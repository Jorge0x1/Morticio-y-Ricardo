import './App.css';
import { Card } from "./components";
import { usePersonaje } from "./hooks";


function App() {
  const personajes = usePersonaje();
  return (
    <>
      {
        personajes.map((personaje) => (
          <Card
            key={personaje.nombre}
            imagen={personaje.imagen}
            nombre={personaje.nombre}
            estado={personaje.estado}
            ubicacion={personaje.ubicacion}
            aparicion={personaje.aparicion}
          />
        ))
      }
    </>
  )
}

export default App;