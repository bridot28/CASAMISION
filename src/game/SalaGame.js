import Phaser from "phaser";

export default class SalaGame extends Phaser.Scene {

  constructor() {
    super("SalaGame");
  }

  create() {

    this.cameras.main.setBackgroundColor("#1e3a8a");

    // ===== TITULO =====
    this.add.text(
      260,
      20,
      "SMART LIVING ROOM",
      {
        fontSize: "28px",
        color: "#ffffff"
      }
    );

    // ===== PARED =====
    this.add.rectangle(
      450,
      70,
      900,
      20,
      0x8b5a2b
    );

    // ===== TV =====
    this.add.rectangle(
      450,
      140,
      180,
      90,
      0x111111
    );

    this.add.rectangle(
      450,
      140,
      150,
      60,
      0x222222
    );

    this.add.text(
      425,
      130,
      "TV",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    // ===== SOFA =====
    this.add.rectangle(
      450,
      430,
      280,
      100,
      0x8b5a2b
    );

    this.add.text(
      395,
      420,
      "SOFA",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    // ===== TABLE =====
    this.add.rectangle(
      450,
      300,
      140,
      70,
      0xc19a6b
    );

    this.add.text(
      390,
      290,
      "TABLE",
      {
        fontSize: "18px",
        color: "#000000"
      }
    );

    // ===== MOTION SENSOR =====
    this.motionSensor = this.add.circle(
      150,
      180,
      18,
      0x00ffff
    );

    this.add.text(
      90,
      210,
      "MOTION",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    this.add.text(
      95,
      230,
      "SENSOR",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== SMART LAMP =====
    this.smartLamp = this.add.circle(
      750,
      180,
      30,
      0xffff00
    );

    this.smartLamp.setVisible(false);

    this.add.text(
      690,
      220,
      "SMART",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    this.add.text(
      700,
      240,
      "LAMP",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== REGLAS =====
    const rules =
      JSON.parse(
        localStorage.getItem("rules")
      ) || [];

    const livingRules =
      rules.filter(
        r => r.room === "Living Room"
      );

    this.add.text(
      20,
      280,
      "PROGRAMMED RULES",
      {
        fontSize: "18px",
        color: "#ffff00"
      }
    );

    livingRules.forEach(
      (rule, index) => {

        this.add.text(
          20,
          310 + (index * 25),
          `IF ${rule.sensor} THEN ${rule.actuator}`,
          {
            fontSize: "14px",
            color: "#ffffff"
          }
        );

      }
    );

    // ===== VALIDAR REGLA =====
    this.ruleExists =
      livingRules.some(
        rule =>
          rule.sensor === "Motion Sensor" &&
          rule.actuator === "Smart Lamp"
      );

    // ===== ESTADO =====
    this.estado = this.add.text(
      140,
      510,
      "Waiting for motion detection...",
      {
        fontSize: "24px",
        color: "#ffffff"
      }
    );

    // ===== TECLAS =====
    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.esc = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.add.text(
      110,
      560,
      "SPACE = Simulate Motion | ESC = Return",
      {
        fontSize: "18px",
        color: "#ffffff"
      }
    );
  }

  update() {

    if (
      Phaser.Input.Keyboard.JustDown(
        this.space
      )
    ) {

      if (!this.ruleExists) {

        this.estado.setText(
          "Program the Motion Sensor -> Smart Lamp rule first"
        );

        return;
      }

      const motionDetected =
        !this.smartLamp.visible;

      this.smartLamp.setVisible(
        motionDetected
      );

      if (motionDetected) {

        this.estado.setText(
          "Motion detected -> Smart Lamp ON"
        );

      } else {

        this.estado.setText(
          "No motion -> Smart Lamp OFF"
        );
      }
    }

    if (
      Phaser.Input.Keyboard.JustDown(
        this.esc
      )
    ) {

      this.scene.start(
        "HouseScene"
      );

    }
  }
}