import Phaser from "phaser";

export default class GarageGame extends Phaser.Scene {

  constructor() {
    super("GarageGame");
  }

  create() {

    this.cameras.main.setBackgroundColor("#374151");

    // ===== TITULO =====
    this.add.text(
      320,
      20,
      "SMART GARAGE",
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

    // ===== ESTRUCTURA =====
    this.add.rectangle(
      450,
      320,
      700,
      420,
      0x6b7280
    );

    // ===== PUERTA =====
    this.garageDoor = this.add.rectangle(
      450,
      130,
      300,
      120,
      0x1f2937
    );

    this.add.text(
      365,
      120,
      "GARAGE DOOR",
      {
        fontSize: "20px",
        color: "#ffffff"
      }
    );

    // ===== AUTO =====
    this.add.rectangle(
      450,
      380,
      260,
      110,
      0xdc2626
    );

    this.add.rectangle(
      450,
      360,
      120,
      40,
      0x87ceeb
    );

    this.add.circle(
      360,
      430,
      22,
      0x111111
    );

    this.add.circle(
      540,
      430,
      22,
      0x111111
    );

    this.add.text(
      420,
      375,
      "CAR",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    // ===== SENSOR =====
    this.add.circle(
      180,
      260,
      18,
      0x00ffff
    );

    this.add.text(
      95,
      290,
      "PROXIMITY",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    this.add.text(
      120,
      310,
      "SENSOR",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== LUZ =====
    this.smartLight = this.add.circle(
      720,
      180,
      25,
      0xffff00
    );

    this.smartLight.setVisible(false);

    this.add.text(
      665,
      215,
      "SMART LIGHT",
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

    const garageRules =
      rules.filter(
        r => r.room === "Garage"
      );

    this.add.text(
      20,
      180,
      "PROGRAMMED RULES",
      {
        fontSize: "18px",
        color: "#ffff00"
      }
    );

    garageRules.forEach(
      (rule, index) => {

        this.add.text(
          20,
          210 + (index * 25),
          `IF ${rule.sensor} THEN ${rule.actuator}`,
          {
            fontSize: "14px",
            color: "#ffffff"
          }
        );

      }
    );

    // ===== VERIFICAR REGLA =====
    this.ruleExists =
      garageRules.some(
        rule =>
          rule.sensor === "Proximity Sensor" &&
          rule.actuator === "Garage Door"
      );

    // ===== ESTADO =====
    this.estado = this.add.text(
      120,
      510,
      "Waiting for vehicle detection...",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    this.doorOpen = false;

    // ===== TECLAS =====
    this.space =
      this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.SPACE
      );

    this.esc =
      this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.ESC
      );

    this.add.text(
      120,
      560,
      "SPACE = Detect Vehicle | ESC = Return",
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
          "Program the Proximity Sensor -> Garage Door rule first"
        );

        return;
      }

      this.doorOpen =
        !this.doorOpen;

      if (this.doorOpen) {

        this.garageDoor.setY(40);

        this.smartLight.setVisible(
          true
        );

        this.estado.setText(
          "Vehicle detected -> Door OPEN"
        );

      } else {

        this.garageDoor.setY(130);

        this.smartLight.setVisible(
          false
        );

        this.estado.setText(
          "No vehicle detected -> Door CLOSED"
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