import { Link } from "react-router-dom";


function HouseMap() {
  return (
    <div className="container mt-5">

      <h1>Habitaciones</h1>

      <Link
        className="btn btn-info m-2"
        to="/room"
      >
        Sala
      </Link>

      <Link
        className="btn btn-info m-2"
        to="/room"
      >
        Cocina
      </Link>

      <Link
        className="btn btn-info m-2"
        to="/room"
      >
        Dormitorio
      </Link>

    </div>
  );
}

export default HouseMap;