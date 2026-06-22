import { Link } from "react-router-dom";

function Intro() {
  return (
    <div className="container text-center mt-5">

      <h1>🌌 Planeta NovaTech</h1>

      <p>
        Bienvenido explorador.
        Tu misión es aprender
        automatización e IoT.
      </p>

      <Link
        className="btn btn-warning"
        to="/planet-map"
      >
        Comenzar
      </Link>

    </div>
  );
}

export default Intro;