import {
  Project,
  Sprite,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

import Stage from "./Stage/Stage.js";
import Pen from "./Pen/Pen.js";
import ClearDrawings from "./ClearDrawings/ClearDrawings.js";
import ColorPicker from "./ColorPicker/ColorPicker.js";
import _ from "./_/_.js";
import _2 from "./_2/_2.js";
import BlackBackround from "./BlackBackround/BlackBackround.js";
import WhiteBackround from "./WhiteBackround/WhiteBackround.js";
import PenSizeDisplay from "./PenSizeDisplay/PenSizeDisplay.js";

const stage = new Stage({ costumeNumber: 1 });

const sprites = {
  Pen: new Pen({
    x: 211,
    y: 180,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: true,
    layerOrder: 1,
  }),
  ClearDrawings: new ClearDrawings({
    x: 218,
    y: -171,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 55.00000000000001,
    visible: true,
    layerOrder: 7,
  }),
  ColorPicker: new ColorPicker({
    x: -199,
    y: -171,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 55.00000000000001,
    visible: true,
    layerOrder: 8,
  }),
  _: new _({
    x: -143,
    y: -178,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: true,
    layerOrder: 4,
  }),
  _2: new _2({
    x: -131,
    y: -170,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: true,
    layerOrder: 5,
  }),
  BlackBackround: new BlackBackround({
    x: -218,
    y: 171,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 2,
    size: 100,
    visible: true,
    layerOrder: 3,
  }),
  WhiteBackround: new WhiteBackround({
    x: -232,
    y: 171,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 55.00000000000001,
    visible: true,
    layerOrder: 2,
  }),
  PenSizeDisplay: new PenSizeDisplay({
    x: -104,
    y: -175,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 90,
    visible: true,
    layerOrder: 6,
  }),
};

const project = new Project(stage, sprites, {
  frameRate: 30, // Set to 60 to make your project run faster
});
export default project;
