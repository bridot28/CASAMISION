import { Link } from "react-router-dom";
import "../styles/PlanetMap.css";

function PlanetMap() {

  return (
    <div className="planet-bg">

      <h1 className="text-center pt-4">
        🌌 Sistema NovaTech
      </h1>

      <div className="solar-system">

        <div className="planet p1">
          🤖
          <p>IA World</p>
        </div>

        <div className="planet p2">
          📡
          <p>Sensor Zone</p>
        </div>

        <Link
          to="/home"
          className="planet home-planet"
        >
          🏠
          <p>SmartHome</p>
        </Link>

        <div className="planet p3">
          💻
          <p>Code Planet</p>
        </div>

      </div>

    </div>
  );
}

export default PlanetMap;