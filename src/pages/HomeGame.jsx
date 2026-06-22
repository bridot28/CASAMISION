import { useEffect, useRef } from "react";
import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import Phaser from "phaser";

import HouseScene from "../game/HouseScene";
import SalaGame from "../game/SalaGame";
import CocinaGame from "../game/CocinaGame";
import DormitorioGame from "../game/DormitorioGame";
import GarageGame from "../game/GarageGame";


export default function HomeGame() {
  const gameRef = useRef(null);

  useEffect(() => {
    // Evita crear Phaser dos veces
    if (gameRef.current) return;

    const config = {
      type: Phaser.AUTO,
      width: 900,
      height: 600,
      parent: "game-container",

      backgroundColor: "#1e293b",

      physics: {
        default: "arcade",
        arcade: {
          debug: false,
        },
      },

      scene: [
        HouseScene,
        SalaGame,
        CocinaGame,
        DormitorioGame,
        GarageGame
      ],
    };

    gameRef.current = new Phaser.Game(config);

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      id="game-container"
      style={{
        width: "900px",
        height: "600px",
        margin: "0 auto",
        position: "relative",
      }}
      
    />


  );
}