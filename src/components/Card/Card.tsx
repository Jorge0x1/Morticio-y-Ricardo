import "./Card.css";

interface cardprops {
    imagen: string;
    nombre: string;
    estado: string;
    ubicacion: string;
    aparicion: string;
}

function Card({ imagen, nombre, estado, ubicacion, aparicion }: cardprops) {
    return (
        <>
        <div className="card">
            <img src={imagen} alt="" />
            <div className="info">
                <h2>{nombre}</h2>
                <p>{estado}</p>
                <p>{ubicacion}</p>
                <p>{aparicion}</p>
            </div>
        </div>
        </>
    )
}

export default Card;