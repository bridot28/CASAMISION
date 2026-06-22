import { Link } from "react-router-dom";
import "../styles/PlanetMap.css";

import imgHom from "../assets/planets/planetsmart.png";
import imgIA from "../assets/planets/planetaIA.png";
import imgCode from "../assets/planets/Planetacode.png";
import imgParuro from "../assets/planets/planetaparuro.png";


function PlanetMap() {

  return (
    <div className="planet-bg">

      <h1 className="text-center pt-4">
        🌌 Sistema NovaTech
      </h1>

      <div className="solar-system">

        <div className="planet p1">
          <img src={imgIA} alt="Icono IA" className="planet-icon" />
          <p>IA</p>
        </div>

        <div className="planet p2">
          <img src={imgParuro} alt="Icono Paruro Zone" className="planet-icon" />
          <p>Paruro Zone</p>
        </div>

        <Link
          to="/home"
          className="planet home-planet"
        >
          <img src={imgHom} alt="Icono SmartHome" className="planet-icon" />
          <p>SmartHome</p>
        </Link>

        <div className="planet p3">
          <img src={imgCode} alt="Icono Code" className="planet-icon" />
          <p>Codeplanet</p>
        </div>

      </div>

    </div>
  );
}

export default PlanetMap;