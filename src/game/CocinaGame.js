import Phaser from "phaser";

export default class CocinaGame extends Phaser.Scene {

  constructor() {
    super("CocinaGame");
  }

  create() {

    this.cameras.main.setBackgroundColor("#15803d");

    // ===== TITULO =====
    this.add.text(
      300,
      20,
      "SMART KITCHEN",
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

    // ===== REFRIGERADOR =====
    this.add.rectangle(
      120,
      260,
      90,
      180,
      0xe5e7eb
    );

    this.add.text(
      85,
      350,
      "FRIDGE",
      {
        fontSize: "18px",
        color: "#000000"
      }
    );

    // ===== ESTUFA =====
    this.add.rectangle(
      450,
      280,
      180,
      100,
      0x4b5563
    );

    this.add.text(
      405,
      275,
      "STOVE",
      {
        fontSize: "22px",
        color: "#ffffff"
      }
    );

    this.add.circle(410, 250, 12, 0x111111);
    this.add.circle(490, 250, 12, 0x111111);
    this.add.circle(410, 310, 12, 0x111111);
    this.add.circle(490, 310, 12, 0x111111);

    // ===== FREGADERO =====
    this.add.rectangle(
      760,
      280,
      140,
      90,
      0x94a3b8
    );

    this.add.text(
      720,
      275,
      "SINK",
      {
        fontSize: "20px",
        color: "#000000"
      }
    );

    // ===== GABINETES =====
    this.add.rectangle(
      450,
      140,
      400,
      60,
      0xc19a6b
    );

    // ===== SENSOR =====
    this.add.circle(
      250,
      130,
      18,
      0xffffff
    );

    this.add.text(
      175,
      160,
      "SMOKE SENSOR",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== ALARMA =====
    this.alarma = this.add.circle(
      700,
      130,
      25,
      0xff0000
    );

    this.alarma.setVisible(false);

    this.add.text(
      665,
      165,
      "ALARM",
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    );

    // ===== HUMO =====
    this.humo = this.add.circle(
      450,
      180,
      40,
      0xd1d5db
    );

    this.humo.setVisible(false);

    // ===== REGLAS =====
    const rules =
      JSON.parse(
        localStorage.getItem("rules")
      ) || [];

    const kitchenRules =
      rules.filter(
        r => r.room === "Kitchen"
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

    kitchenRules.forEach(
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
      120,
      500,
      "Waiting for smoke detection...",
      {
        fontSize: "22px",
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
      120,
      560,
      "SPACE = Simulate Smoke | ESC = Return",
      {
        fontSize: "18px",
        color: "#ffffff"
      }
    );

    // Verificar si existe la regla correcta
    this.ruleExists =
      kitchenRules.some(
        rule =>
          rule.sensor === "Smoke Sensor" &&
          rule.actuator === "Alarm"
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
          "Program the Smoke Sensor -> Alarm rule first"
        );

        return;
      }

      const active =
        !this.humo.visible;

      this.humo.setVisible(active);
      this.alarma.setVisible(active);

      if (active) {

        this.estado.setText(
          "Smoke detected -> Alarm activated"
        );

      } else {

        this.estado.setText(
          "Smoke cleared -> Alarm deactivated"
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