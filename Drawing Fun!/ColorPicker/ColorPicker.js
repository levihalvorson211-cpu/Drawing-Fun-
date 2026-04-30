/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class ColorPicker extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./ColorPicker/costumes/costume1.svg", {
        x: 62.074070000000034,
        y: 15.990910000000014,
      }),
    ];

    this.sounds = [];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.CLICKED, this.whenthisspriteclicked),
    ];
  }

  *whenGreenFlagClicked() {
    this.goto(-199, -171);
    while (true) {
      this.visible = true;
      if (this.touching("mouse")) {
        this.stage.vars.touchingPickColor = 1;
        this.penDown = false;
      }
      if (!this.touching("mouse")) {
        this.stage.vars.touchingPickColor = 0;
      }
      yield;
    }
  }

  *whenthisspriteclicked() {
    /* TODO: Implement shovelColorPicker_showPicker */ null;
    /* TODO: Implement shovelColorPicker_setPos */ null;
    while (true) {
      this.penColor = Color.num(
        this.toNumber(/* TODO: Implement shovelColorPicker_getColor */ null)
      );
      yield;
    }
  }
}
