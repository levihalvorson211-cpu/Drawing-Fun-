/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class BlackBackround extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./BlackBackround/costumes/costume1.svg", {
        x: 5.333333333333343,
        y: 5.333333333333314,
      }),
      new Costume("costume2", "./BlackBackround/costumes/costume2.svg", {
        x: 6.083333333333343,
        y: 6.083333333333314,
      }),
    ];

    this.sounds = [];

    this.triggers = [new Trigger(Trigger.CLICKED, this.whenthisspriteclicked)];
  }

  *whenthisspriteclicked() {
    this.stage.costume = "black";
    this.costume = "costume2";
  }
}
