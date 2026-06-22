import { Link } from "react-router-dom";
import salaIcon from "../assets/rooms/Salanueva.png"; // Ajusta tus rutas si son diferentes
import cocinaIcon from "../assets/rooms/comedor.png";
import dormitorioIcon from "../assets/rooms/dormitorio.png";
import "../styles/HouseMap.css";

function HouseMap() {
  return (
    <div className="container mt-5 text-center">
      
      <h1 className="mb-5 text-white">Habitaciones</h1>

      {/* --- PRIMERA FILA: 2 Opciones (Sala y Cocina) --- */}
      <div className="row justify-content-center mb-4">
        
        <div className="col-md-5 mb-4">
          <Link to="/room" className="room-option">
            <img src={salaIcon} alt="Sala" className="room-icon" />
            <h3 className="room-title">Sala</h3>
          </Link>
        </div>

        <div className="col-md-5 mb-4">
          <Link to="/room" className="room-option">
            <img src={cocinaIcon} alt="Cocina" className="room-icon" />
            <h3 className="room-title">Cocina</h3>
          </Link>
        </div>

      </div>

      {/* --- SEGUNDA FILA: 1 Opción centrada (Dormitorio) --- */}
      <div className="row justify-content-center">
        
        <div className="col-md-5 mb-4">
          <Link to="/room" className="room-option">
            <img src={dormitorioIcon} alt="Dormitorio" className="room-icon" />
            <h3 className="room-title">Dormitorio</h3>
          </Link>
        </div>

      </div>

    </div>
  );
}

export default HouseMap;