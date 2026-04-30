/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class PenSizeDisplay extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("button3-a", "./PenSizeDisplay/costumes/button3-a.svg", {
        x: 72,
        y: 72,
      }),
      new Costume("button3-b", "./PenSizeDisplay/costumes/button3-b.svg", {
        x: 72,
        y: 72,
      }),
    ];

    this.sounds = [new Sound("pop", "./PenSizeDisplay/sounds/pop.wav")];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
    ];
  }

  *whenGreenFlagClicked() {
    while (true) {
      if (this.touching("mouse")) {
        this.penDown = false;
        this.stage.vars.touchingPenSizeDisplay = 1;
        /* TODO: Implement text_setText */ null;
      } else {
        this.stage.vars.touchingPenSizeDisplay = 0;
        /* TODO: Implement text_setText */ null;
      }
      yield;
    }
  }
}
