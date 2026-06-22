import { Link } from "react-router-dom";

function RoomMission() {
  return (
    <div className="container text-center mt-5">

      <h1>Sala Inteligente</h1>

      <img
        src="https://via.placeholder.com/600x300"
        className="img-fluid"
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