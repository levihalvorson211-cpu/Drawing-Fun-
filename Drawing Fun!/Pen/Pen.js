/* eslint-disable require-yield, eqeqeq */

import {
  Sprite,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Pen extends Sprite {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("costume1", "./Pen/costumes/costume1.svg", {
        x: 0.75,
        y: 0.75,
      }),
    ];

    this.sounds = [];

    this.triggers = [
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked2),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked3),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked4),
      new Trigger(Trigger.GREEN_FLAG, this.whenGreenFlagClicked5),
    ];
  }

  *whenGreenFlagClicked() {
    /* TODO: Implement shovelColorPicker_setColor */ null;
    while (true) {
      this.goto(this.mouse.x, this.mouse.y);
      if (this.toNumber(this.stage.vars.toucingResetButton) === 0) {
        if (this.toNumber(this.stage.vars.touching) === 0) {
          if (this.toNumber(this.stage.vars.touching2) === 0) {
            if (this.toNumber(this.stage.vars.touchingPickColor) === 0) {
              if (this.toNumber(this.stage.vars.toucingResetButton) === 0) {
                if (
                  this.toNumber(this.stage.vars.touchingPenSizeDisplay) === 0
                ) {
                  if (this.mouse.down) {
                    this.penDown = true;
                  }
                }
              }
            }
          }
        }
        if (!this.mouse.down) {
          this.penDown = false;
        }
        if (this.keyPressed("space")) {
          /* TODO: Implement penP_stampSprite */ null;
        }
      }
      this.penColor = Color.num(
        this.toNumber(/* TODO: Implement shovelColorPicker_getColor */ null)
      );
      yield;
    }
  }

  *whenGreenFlagClicked2() {
    while (true) {
      this.goto(this.mouse.x, this.mouse.y);
      this.moveBehind();
      yield;
    }
  }

  *whenGreenFlagClicked3() {
    this.stage.vars.penSize = 1;
  }

  *whenGreenFlagClicked4() {
    while (true) {
      this.visible = true;
      yield;
    }
  }

  *whenGreenFlagClicked5() {
    while (true) {
      this.penSize = this.toNumber(this.stage.vars.penSize);
      yield;
    }
  }
}
