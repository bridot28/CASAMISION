import Phaser from "phaser";

export default class DormitorioGame extends Phaser.Scene {

  constructor() {
    super("DormitorioGame");
  }

  create() {

    this.cameras.main.setBackgroundColor("#d97706");

    // ===== TÍTULO =====
    this.add.text(
      300,
      20,
      "SMART BEDROOM",
      {
        fontSize: "30px",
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

    // ===== VENTANA =====
    this.add.rectangle(
      150,
      130,
      120,
      80,
      0x87ceeb
    );

    this.add.text(
      110,
      120,
      "WINDOW",
      {
        fontSize: "16px",
        color: "#000000"
      }
    );

    // ===== CAMA =====
    this.add.rectangle(
      450,
      320,
      280,
      140,
      0x4b5563
    );

    this.add.rectangle(
      450,
      270,
      250,
      40,
      0xe5e7eb
    );

    this.add.text(
      410,
      315,
      "BED",
      {
        fontSize: "20px",
        color: "#ffffff"
      }
    );

    // ===== ESCRITORIO =====
    this.add.rectangle(
      750,
      320,
      140,
      80,
      0x8b5a2b
    );

    this.add.text(
      705,
      315,
      "DESK",
      {
        fontSize: "18px",
        color: "#ffffff"
      }
    );

    // ===== SENSOR =====
    this.add.circle(
      150,
      420,
      20,
      0xff6600
    );

    this.add.text(
      80,
      450,
      "TEMP SENSOR",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== FAN =====
    this.ventilador = this.add.circle(
      700,
      150,
      30,
      0x60a5fa
    );

    this.ventilador.setVisible(false);

    this.add.text(
      645,
      190,
      "SMART FAN",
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

    const bedroomRules =
      rules.filter(
        r => r.room === "Bedroom"
      );

    this.add.text(
      20,
      200,
      "PROGRAMMED RULES",
      {
        fontSize: "18px",
        color: "#ffff00"
      }
    );

    bedroomRules.forEach(
      (rule, index) => {

        this.add.text(
          20,
          230 + index * 25,
          `IF ${rule.sensor} THEN ${rule.actuator}`,
          {
            fontSize: "14px",
            color: "#ffffff"
          }
        );

      }
    );

    // ===== ESTADO =====
    this.estado = this.add.text(
      140,
      520,
      "Waiting for temperature change...",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    // ===== REGLA CORRECTA =====
    this.ruleExists =
      bedroomRules.some(
        rule =>
          rule.sensor === "Temperature Sensor" &&
          rule.actuator === "Fan"
      );

    // ===== TECLAS =====
    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.esc = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.add.text(
      120,
      560,
      "SPACE = Increase Temperature | ESC = Return",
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
          "Program the Temperature Sensor -> Fan rule first"
        );

        return;
      }

      const highTemperature =
        !this.ventilador.visible;

      this.ventilador.setVisible(
        highTemperature
      );

      if (highTemperature) {

        this.estado.setText(
          "Temperature High -> Fan ON"
        );

      } else {

        this.estado.setText(
          "Temperature Normal -> Fan OFF"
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