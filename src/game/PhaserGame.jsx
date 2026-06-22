import { useEffect } from "react";
import Phaser from "phaser";
import HouseScene from "./HouseScene";

function PhaserGame() {

  useEffect(() => {

    const game = new Phaser.Game({
      type: Phaser.AUTO,

      width: 1000,
      height: 600,

      parent: "game-container",

      backgroundColor: "#0f172a",

      scene: [HouseScene]
    });

    return () => {
      game.destroy(true);
    };

  }, []);

  return <div id="game-container"></div>;
}

export default PhaserGame;