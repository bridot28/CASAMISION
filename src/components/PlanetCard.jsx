function PlanetCard({
  name,
  description,
  image
}) {

  return (
    <div className="card bg-dark text-light p-3">

      <img
        src={image}
        alt={name}
        className="img-fluid mb-3"
      />

      <h3>{name}</h3>

      <p>{description}</p>

    </div>
  );
}

export default PlanetCard;