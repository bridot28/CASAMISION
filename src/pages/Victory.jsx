import { useContext } from "react";
import { GameContext } from "../context/GameContext";

function Victory() {

  const {
    points,
    missionsCompleted
  } = useContext(GameContext);

  const victory =
    missionsCompleted.length >= 4;

  return (

    <div className="container mt-5 text-center">

      {
        victory ? (

          <>
            <h1>🏆 SMART HOUSE COMPLETED</h1>

            <h2>
              Final Score: {points}
            </h2>

            <p>
              All automation rules created.
            </p>
          </>

        ) : (

          <>
            <h1>🚧 Continue Playing</h1>

            <p>
              Complete all missions.
            </p>
          </>
        )
      }

    </div>
  );
}

export default Victory;