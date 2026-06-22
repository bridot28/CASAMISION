import { Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  return (
    <div className="space-container">

      <div className="stars"></div>

      <div className="login-panel">

        <h1 className="game-title">
          SMARTHOME
        </h1>

        <h2 className="game-subtitle">
          GALAXY
        </h2>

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