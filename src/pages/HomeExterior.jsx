import { Link } from "react-router-dom";
import "../styles/HomeExterior.css";

function HomeExterior() {
  return (
    <div className="home-space">

      <div className="space-overlay">

        <h1 className="home-title">
          🏠 SmartHome NovaTech
        </h1>

        <p className="home-description">
          Has llegado a la primera casa inteligente
          de la galaxia. Explora cada habitación y
          completa misiones para desbloquear nuevas tecnologías.
        </p>

        <div className="house-container">

          <div className="floating-house">
            🏠
          </div>

        </div>

        <Link
          to="/house-map"
          className="btn btn-space mt-4"
        >
          Entrar a la Casa
        </Link>

      </div>

    </div>
  );
}

export default HomeExterior;