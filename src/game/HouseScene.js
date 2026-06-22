import Phaser from "phaser";

export default class HouseScene extends Phaser.Scene {

  constructor() {
    super("HouseScene");
  }

  create() {

    // Fondo
    this.cameras.main.setBackgroundColor("#1e293b");

    // Título
    this.add.text(20, 20, "SMART HOUSE", {
      fontSize: "28px",
      color: "#ffffff"
    });

    // Living Room
    this.add.rectangle(225, 180, 350, 220, 0x1e40af);
    this.add.text(130, 170, "LIVING ROOM", {
      fontSize: "24px",
      color: "#ffffff"
    });

    // Kitchen
    this.add.rectangle(675, 180, 350, 220, 0x15803d);
    this.add.text(610, 170, "KITCHEN", {
      fontSize: "24px",
      color: "#ffffff"
    });

    // Bedroom
    this.add.rectangle(225, 450, 350, 220, 0xea580c);
    this.add.text(140, 440, "BEDROOM", {
      fontSize: "24px",
      color: "#ffffff"
    });

    // Garage
    this.add.rectangle(675, 450, 350, 220, 0xdc2626);
    this.add.text(620, 440, "GARAGE", {
      fontSize: "24px",
      color: "#ffffff"
    });

    // Jugador
    this.player = this.add.rectangle(
      450,
      300,
      30,
      30,
      0xffffff
    );

    this.physics.add.existing(this.player);

    this.player.body.setCollideWorldBounds(true);

    // Teclado
    this.cursors = this.input.keyboard.createCursorKeys();

    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    this.enterKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ENTER
    );

    // Texto estado
    this.roomText = this.add.text(
      20,
      560,
      "Move with WASD or Arrows | ENTER to enter room",
      {
        fontSize: "18px",
        color: "#ffffff"
      }
    );

    console.log("HouseScene loaded");
  }

  update() {

    const speed = 200;

    this.player.body.setVelocity(0);

    // Movimiento
    if (this.cursors.left.isDown || this.wasd.left.isDown) {
      this.player.body.setVelocityX(-speed);
    }

    if (this.cursors.right.isDown || this.wasd.right.isDown) {
      this.player.body.setVelocityX(speed);
    }

    if (this.cursors.up.isDown || this.wasd.up.isDown) {
      this.player.body.setVelocityY(-speed);
    }

    if (this.cursors.down.isDown || this.wasd.down.isDown) {
      this.player.body.setVelocityY(speed);
    }

    const x = this.player.x;
    const y = this.player.y;

    // Mostrar habitación actual
    if (x > 50 && x < 400 && y > 70 && y < 290) {
      this.roomText.setText("LIVING ROOM - Press ENTER");
    }
    else if (x > 500 && x < 850 && y > 70 && y < 290) {
      this.roomText.setText("KITCHEN - Press ENTER");
    }
    else if (x > 50 && x < 400 && y > 340 && y < 560) {
      this.roomText.setText("BEDROOM - Press ENTER");
    }
    else if (x > 500 && x < 850 && y > 340 && y < 560) {
      this.roomText.setText("GARAGE - Press ENTER");
    }
    else {
      this.roomText.setText(
        "Move with WASD or Arrows | ENTER to enter room"
      );
    }

    // Entrar
    if (Phaser.Input.Keyboard.JustDown(this.enterKey)) {

      console.log("ENTER", x, y);

      if (x > 50 && x < 400 && y > 70 && y < 290) {
        this.scene.start("SalaGame");
      }
      else if (x > 500 && x < 850 && y > 70 && y < 290) {
        this.scene.start("CocinaGame");
      }
      else if (x > 50 && x < 400 && y > 340 && y < 560) {
        this.scene.start("DormitorioGame");
      }
      else if (x > 500 && x < 850 && y > 340 && y < 560) {
        this.scene.start("GarageGame");
      }
    }
  }
}