import { Link } from "react-router-dom";
import "../styles/Register.css";


function Register() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark">
      <div
        className="card shadow-lg border-0"
        style={{
          width: "450px",
          borderRadius: "20px",
          background: "#1e293b",
        }}
      >
        <div className="card-body p-4">
          <h2 className="text-center text-white mb-4">
            Crear Cuenta
          </h2>

          <form>
            <div className="mb-3">
              <label className="form-label text-light">
                Nombre Completo
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Ingrese su nombre"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-light">
                Correo Electrónico
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-light">
                Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="********"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-light">
                Confirmar Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="********"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
            >
              Registrarse
            </button>

            <p className="text-center text-light mt-3">
              ¿Ya tienes cuenta?{" "}
              <Link
                to="/"
                className="text-info text-decoration-none"
              >
                Iniciar sesión
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;