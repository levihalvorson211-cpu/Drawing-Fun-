/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class _ extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("+", "./_/costumes/+.svg", {
        x: 17.5,
        y: 15.928571428571388,
      }),
    ];

    this.sounds = [];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
    ];
  }

  *whenGreenFlagClicked() {
    this.goto(-143, -178);
    while (true) {
      this.visible = true;
      if (this.touching(this.sprites["Pen"].andClones())) {
        this.stage.vars.touching = 1;
        this.penDown = false;
      }
      if (!this.touching(this.sprites["Pen"].andClones())) {
        this.stage.vars.touching = 0;
      }
      yield;
    }
  }

  *whenthisspriteclicked() {
    this.stage.vars.penSize++;
    while (true) {
      if (this.compare(this.stage.vars.penSize, 200) > 0) {
        this.stage.vars.penSize = 1;
      }
      yield;
    }
  }
}
