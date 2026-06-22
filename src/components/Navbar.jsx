import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">
        🚀 Casa Inteligente
      </span>

      <div>
        <Link className="btn btn-info mx-1" to="/planet-map">
          Mapa
        </Link>

        <Link className="btn btn-info mx-1" to="/missions">
          Misiones
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;