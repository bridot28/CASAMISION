import { useContext } from "react";
import { GameContext } from "../context/GameContext";

function Missions() {

  const { missionsCompleted } =
    useContext(GameContext);

  const missions = [

    {
      room: "Living Room",
      sensor: "Motion Sensor",
      actuator: "Smart Lamp"
    },

    {
      room: "Kitchen",
      sensor: "Smoke Sensor",
      actuator: "Alarm"
    },

    {
      room: "Bedroom",
      sensor: "Temperature Sensor",
      actuator: "Fan"
    },

    {
      room: "Garage",
      sensor: "Proximity Sensor",
      actuator: "Garage Door"
    }

  ];

  return (
    <div className="container mt-5">

      <h1>Missions</h1>

      {
        missions.map((m, i) => {

          const id =
            `${m.room}-${m.sensor}-${m.actuator}`;

          const completed =
            missionsCompleted.includes(id);

          return (
            <div
              key={i}
              className="card mb-3 p-3"
            >
              <h5>
                {completed ? "✅" : "❌"}
              </h5>

              IF {m.sensor}
              THEN {m.actuator}
            </div>
          );
        })
      }

    </div>
  );
}

export default Missions;