/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class _2 extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("-", "./_2/costumes/-.svg", {
        x: 9.210527500000012,
        y: 8.428570000000008,
      }),
    ];

    this.sounds = [];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
    ];
  }

  *whenGreenFlagClicked() {
    this.goto(-131, -170);
    this.stage.vars.penSize = 1;
    while (true) {
      this.visible = true;
      if (this.touching("mouse")) {
        this.stage.vars.touching2 = 1;
        this.penDown = false;
      }
      if (!this.touching("mouse")) {
        this.stage.vars.touching2 = 0;
      }
      yield;
    }
  }

  *whenthisspriteclicked() {
    this.stage.vars.penSize--;
    while (true) {
      if (
        this.compare(this.stage.vars.penSize, 0) < 0 ||
        this.toNumber(this.stage.vars.penSize) === 0
      ) {
        this.stage.vars.penSize = 1;
      }
      yield;
    }
  }
}
