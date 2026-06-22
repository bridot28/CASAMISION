import { Link } from "react-router-dom";
import "../styles/Avatar.css";
import imghombre from "../assets/personajes/hombre.png";
import imgmujer from "../assets/personajes/mujer.png";
import imgavatar from "../assets/backgrounds/Mascota.png";

function Avatar() {
  return (
    <div className="container py-5">

      <h1 className="text-center">
        👨‍🚀 Centro de Clonación
      </h1>

      <div className="row mt-5">

        <div className="col-md-4">

          <div className="avatar-card">
            <img src={imgmujer} alt="mujer" className="avatar-img" />
          </div>

        </div>

        <div className="col-md-4">

          <div className="avatar-card">
            <img src={imghombre} alt="Primera mascota" className="avatar-img" />
          </div>

        </div>

        <div className="col-md-4">

          <div className="avatar-card">
            <img src={imgavatar} alt="Primera mascota" className="avatar-img" />
          </div>

        </div>

      </div>

      <input
        className="form-control mt-5"
        placeholder="Nombre del explorador"
      />

      <div className="text-center">

        <Link
          className="btn btn-info mt-4"
          to="/intro"
        >
          Continuar
        </Link>

      </div>

    </div>
  );
}

export default Avatar;