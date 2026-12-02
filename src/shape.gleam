//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

import gleam/int
import gleam/list

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // A line with its own color: an index into palette, such as `red` or `blue`.
  ColorLine(start: Point, end: Point, color: Int)
}

/// The named colors a drawing can ask for, in index order, with the CSS color
/// each is drawn in. The draw language binds each name to its index.
pub const palette: List(#(String, String)) = [
  #("red", "#ff6b6b"),
  #("yellow", "#ffd166"),
  #("green", "#06d6a0"),
  #("blue", "#4cc9f0"),
  #("purple", "#c77dff"),
  #("white", "#ffffff"),
  #("orange", "#ff9f43"),
]

fn palette_entry(index: Int) -> #(String, String) {
  let i = int.absolute_value(index) % list.length(palette)
  case list.drop(palette, i) {
    [entry, ..] -> entry
    [] -> #("white", "#ffffff")
  }
}

/// The CSS color for a palette index (out-of-range indices wrap around).
pub fn color_css(index: Int) -> String {
  palette_entry(index).1
}

/// The name of a palette index, such as "red".
pub fn color_name(index: Int) -> String {
  palette_entry(index).0
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
