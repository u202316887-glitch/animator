//# sourceMappingURL=shape.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  remainderInt,
} from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class ColorLine extends $CustomType {
  constructor(start, end, color) {
    super();
    this.start = start;
    this.end = end;
    this.color = color;
  }
}
export const Shape$ColorLine = (start, end, color) =>
  new ColorLine(start, end, color);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$color = (value) => value.color;
export const Shape$ColorLine$2 = (value) => value.color;

export const Shape$end = (value) => value.end;
export const Shape$start = (value) => value.start;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;

/**
 * The named colors a drawing can ask for, in index order, with the CSS color
 * each is drawn in. The draw language binds each name to its index.
 */
export const palette = /* @__PURE__ */ listPrepend(
  ["red", "#ff6b6b"],
  listPrepend(
    ["yellow", "#ffd166"],
    listPrepend(
      ["green", "#06d6a0"],
      listPrepend(
        ["blue", "#4cc9f0"],
        listPrepend(
          ["purple", "#c77dff"],
          listPrepend(
            ["white", "#ffffff"],
            listPrepend(["orange", "#ff9f43"], $List$Empty$const),
          ),
        ),
      ),
    ),
  ),
);

function palette_entry(index) {
  let i = remainderInt($int.absolute_value(index), $list.length(palette));
  let $ = $list.drop(palette, i);
  if ($ instanceof $Empty) {
    return ["white", "#ffffff"];
  } else {
    let entry = $.head;
    return entry;
  }
}

/**
 * The CSS color for a palette index (out-of-range indices wrap around).
 */
export function color_css(index) {
  return palette_entry(index)[1];
}

/**
 * The name of a palette index, such as "red".
 */
export function color_name(index) {
  return palette_entry(index)[0];
}
