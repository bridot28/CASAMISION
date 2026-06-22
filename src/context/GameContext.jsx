import { createContext, useState } from "react";

export const GameContext = createContext();

export function GameProvider({ children }) {

  const [points, setPoints] = useState(0);

  const [rules, setRules] = useState([]);

  const [missionsCompleted, setMissionsCompleted] =
    useState([]);

  const addRule = (rule) => {

    const exists = rules.some(
      r =>
        r.room === rule.room &&
        r.sensor === rule.sensor &&
        r.actuator === rule.actuator
    );

    if (exists) return;

    const newRules = [...rules, rule];

    setRules(newRules);

    setPoints(prev => prev + 10);

    checkMission(rule);
  };

  const checkMission = (rule) => {

    const missionId =
      `${rule.room}-${rule.sensor}-${rule.actuator}`;

    if (!missionsCompleted.includes(missionId)) {

      setMissionsCompleted(prev => [
        ...prev,
        missionId
      ]);

      setPoints(prev => prev + 25);
    }
  };

  return (
    <GameContext.Provider
      value={{
        points,
        setPoints,
        rules,
        addRule,
        missionsCompleted
      }}
    >
      {children}
    </GameContext.Provider>
  );
}