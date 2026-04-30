/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class ClearDrawings extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./ClearDrawings/costumes/costume1.svg", {
        x: 40.00000000000006,
        y: 15.981249999999989,
      }),
    ];

    this.sounds = [];

    this.triggers = [
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];
  }

  *whenthisspriteclicked() {
    this.clearPen();
  }

  *whenGreenFlagClicked() {
    this.visible = true;
    this.clearPen();
    this.goto(218, -171);
    while (true) {
      if (this.touching("mouse")) {
        this.stage.vars.toucingResetButton = 1;
        this.penDown = false;
      }
      if (!this.touching("mouse")) {
        this.stage.vars.toucingResetButton = 0;
      }
      yield;
    }
  }
}
