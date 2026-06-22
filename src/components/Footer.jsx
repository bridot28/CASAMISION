import { Link } from "react-router-dom";

function Victory() {
  return (
    <div className="container text-center mt-5">

      <h1>🎉 Misión Completada</h1>

      <h3>+100 XP</h3>

      <Link
        className="btn btn-primary"
        to="/missions"
      >
        Ver Misiones
      </Link>

    </div>
  );
}

export default Victory;