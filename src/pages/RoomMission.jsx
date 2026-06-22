import { Link } from "react-router-dom";
import imgSala from '../assets/rooms/Salanueva.png';

function RoomMission() {
  return (
    <div className="container text-center mt-5">

      <h1>Sala Inteligente</h1>

      {/* Aquí configuramos el tamaño directamente con 'style' */}
      <img 
        src={imgSala} 
        alt="Vista de la sala inteligente" 
        style={{
          width: "700px",       /* Cambia este número para el ancho */
          height: "425px",      /* Cambia este número para el alto */
          objectFit: "cover",   /* Evita que se deforme */
          borderRadius: "15px"  /* Opcional: bordes redondeados */
        }}
      />

      <br />

      <Link
        className="btn btn-warning mt-3"
        to="/programming"
      >
        Programar
      </Link>

    </div>
  );
}

export default RoomMission;