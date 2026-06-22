import { Link } from "react-router-dom";
import "../styles/Login.css";
import imgLogo from "../assets/backgrounds/logo2.png";

function Login() {
  return (
    <div className="space-container">

      <div className="stars"></div>

      <div className="login-panel">

        <img src={imgLogo} alt="Logo del juego" className="login-logo" />

        <br></br>
        <p>
          ¡Bienvenido explorador espacial! 
        
        </p>

        <input
          type="email"
          placeholder="Correo"
          className="form-control mb-3"
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="form-control mb-3"
        />

        <Link
          to="/avatar"
          className="btn btn-info w-100"
        >
          🚀 Iniciar Misión
        </Link>

      </div>

    </div>
  );
}

export default Login;