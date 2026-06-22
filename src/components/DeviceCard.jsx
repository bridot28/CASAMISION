function DeviceCard({
  name,
  image,
  status
}) {

  return (
    <div className="card bg-dark text-light p-3">

      <img
        src={image}
        alt={name}
        className="img-fluid mb-3"
      />

      <h4>{name}</h4>

      <p>
        Estado:
        {" "}
        {status ? "🟢 Activo" : "🔴 Inactivo"}
      </p>

    </div>
  );
}

export default DeviceCard;