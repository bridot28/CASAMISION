function XPBar({ xp = 40, maxXp = 100 }) {

  const porcentaje = (xp / maxXp) * 100;

  return (
    <div className="container mt-3">

      <h5>Experiencia</h5>

      <div className="progress">

        <div
          className="progress-bar bg-info"
          style={{
            width: `${porcentaje}%`
          }}
        >
          {xp} XP
        </div>

      </div>

    </div>
  );
}

export default XPBar;