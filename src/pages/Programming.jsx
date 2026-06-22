import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameContext } from "../context/GameContext";

function Programming() {

  const navigate = useNavigate();

  const {
    addRule,
    points,
    rules
  } = useContext(GameContext);

  const [room, setRoom] =
    useState("Living Room");

  const [sensor, setSensor] =
    useState("Motion Sensor");

  const [actuator, setActuator] =
    useState("Smart Lamp");

  const saveRule = () => {
    const newRule = {
      room,
      sensor,
      actuator
    };
    addRule(newRule);

    const saved =
      JSON.parse(localStorage.getItem("rules")) || [];

    saved.push(newRule);

    localStorage.setItem(
      "rules",
      JSON.stringify(saved)
    );

    const exists = rules.some(
      rule =>
        rule.room === room &&
        rule.sensor === sensor &&
        rule.actuator === actuator
    );

    if (exists) {
      alert("This rule already exists.");
      return;
    }

    addRule({
      room,
      sensor,
      actuator
    });

    alert("Rule saved successfully! +10 points");

    // Si ya tiene 4 reglas creadas
    if (rules.length + 1 >= 4) {
      navigate("/victory");
    }
  };

  return (
    <div className="container mt-5">

      <h1 className="mb-4">
        Programming Center
      </h1>

      <div className="alert alert-warning">
        ⭐ Points: <strong>{points}</strong>
      </div>

      <div className="card p-4">

        <div className="mb-3">
          <label className="form-label">
            Room
          </label>

          <select
            className="form-select"
            value={room}
            onChange={(e) =>
              setRoom(e.target.value)
            }
          >
            <option>Living Room</option>
            <option>Kitchen</option>
            <option>Bedroom</option>
            <option>Garage</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Sensor
          </label>

          <select
            className="form-select"
            value={sensor}
            onChange={(e) =>
              setSensor(e.target.value)
            }
          >
            <option>Motion Sensor</option>
            <option>Smoke Sensor</option>
            <option>Temperature Sensor</option>
            <option>Proximity Sensor</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Actuator
          </label>

          <select
            className="form-select"
            value={actuator}
            onChange={(e) =>
              setActuator(e.target.value)
            }
          >
            <option>Smart Lamp</option>
            <option>Alarm</option>
            <option>Fan</option>
            <option>Garage Door</option>
          </select>
        </div>

        <div className="alert alert-info">

          <strong>Rule Preview</strong>

          <hr />

          IF <b>{sensor}</b>
          <br />
          THEN <b>{actuator}</b>

        </div>

        <button
          className="btn btn-success"
          onClick={saveRule}
        >
          Save Rule
        </button>

      </div>

      <div className="mt-4">

        <h3>Created Rules</h3>

        {
          rules.length === 0 ? (
            <p>No rules created yet.</p>
          ) : (
            <ul className="list-group">

              {
                rules.map((rule, index) => (

                  <li
                    key={index}
                    className="list-group-item"
                  >
                    <strong>
                      [{rule.room}]
                    </strong>

                    {" "}IF {rule.sensor}
                    {" "}THEN {rule.actuator}

                  </li>

                ))
              }

            </ul>
          )
        }

      </div>

      <div className="mt-4">

        <h4>
          Progress: {rules.length}/4 Rules
        </h4>

        <div className="progress">

          <div
            className="progress-bar"
            style={{
              width: `${(rules.length / 4) * 100}%`
            }}
          >
            {Math.round(
              (rules.length / 4) * 100
            )}%
          </div>

        </div>

      </div>

    </div>
  );
}

export default Programming;