import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { Link } from "react-router-dom"; // Corregido el import de Link
import imgSensor from "../assets/rooms/Salaconluz.png";

function Victory() { // Eliminamos el SensorZone() que estaba sobrando

  const {
    points,
    missionsCompleted
  } = useContext(GameContext);

  const victory = missionsCompleted.length >= 4;

  return (
    <div className="container mt-5 text-center">

      {/* --- AQUÍ INSERTAMOS TU IMAGEN CON SU TAMAÑO --- */}
      <img 
        src={imgSensor} 
        alt="Sala con luz encendida" 
        style={{
          width: "400px",       /* Ajusta este número si la quieres más ancha o angosta */
          height: "225px",      /* Ajusta este número para la altura */
          objectFit: "cover",   /* Evita que se deforme */
          borderRadius: "15px", /* Le da bordes redondeados bonitos */
          marginBottom: "30px"  /* Le da espacio antes de que empiece el texto de abajo */
        }} 
      />
      {/* ----------------------------------------------- */}

      {
        victory ? (
          <>
            <h1>🏆 SMART HOUSE COMPLETED</h1>
            <h2>
              Final Score: {points}
            </h2>
            <p>
              All automation rules created.
            </p>
          </>
        ) : (
          <>
            <h1>🚧 Continue Playing</h1>
            <p>
              Complete all missions.
            </p>
          </>
        )
      }

    </div>
  );
}

export default Victory;