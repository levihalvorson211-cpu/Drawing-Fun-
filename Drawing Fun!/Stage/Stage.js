/* eslint-disable require-yield, eqeqeq */

import {
  Stage as StageBase,
  Trigger,
  Watcher,
  Costume,
  Color,
  Sound,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

export default class Stage extends StageBase {
  constructor(...args) {
    super(...args);

    this.costumes = [
      new Costume("White", "./Stage/costumes/White.svg", { x: 240, y: 180 }),
      new Costume("black", "./Stage/costumes/black.svg", {
        x: 369.8686186186185,
        y: 264.7635135135135,
      }),
    ];

    this.sounds = [];

    this.triggers = [];

    this.vars.toucingResetButton = 0;
    this.vars.touchingPickColor = 0;
    this.vars.penSize = 1;
    this.vars.touching = 0;
    this.vars.touching2 = 0;
    this.vars.touchingPenSizeDisplay = 0;
  }
}
