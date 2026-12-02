//// Challenge mode: the app describes a target drawing (a pattern and its colors)
//// and the user writes a draw function that reproduces it. check compares what
//// the user drew with the hidden target, and ghost gives the faint outline that
//// users can trace.

import gleam/float
import gleam/int
import gleam/list
import gleam/string
import render.{type RenderPath, RenderPath}
import shape.{type Path, type Point, ColorLine, Line, Path, Point}

/// One challenge. colors lists the palette indices the target uses, and target
/// is the drawing to match.
pub type Challenge {
  Challenge(
    title: String,
    prompt: String,
    colors: List(Int),
    target: List(Path),
  )
}

/// Whether a drawing matched, and a message that says why or why not.
pub type Verdict {
  Verdict(passed: Bool, message: String)
}

// A straight piece of a drawing; color is -1 for a plain Line, which has none.
type Segment {
  Segment(a: Point, b: Point, color: Int)
}

// A point within this distance (in canvas units) of a line counts as on it.
const tolerance = 25.0

// How much of the target must be covered, and how much of the user's drawing
// must lie on it, for a match.
const match_needed = 0.95

// Palette indices; they match the order of shape.palette.
const red = 0

const yellow = 1

const green = 2

const blue = 3

const purple = 4

const white = 5

const orange = 6

// ── The challenges ───────────────────────────────────────────────────────────

pub fn all() -> List(Challenge) {
  [
    Challenge(
      "Red line",
      "Draw a red horizontal line from (-200, 0) to (200, 0).",
      [red],
      [edge(-200, 0, 200, 0, red)],
    ),
    Challenge(
      "Blue square",
      "Draw a blue square, 300 wide, centered on (0, 0): its corners are (±150, ±150).",
      [blue],
      polygon([#(-150, -150), #(150, -150), #(150, 150), #(-150, 150)], blue),
    ),
    Challenge(
      "Green triangle",
      "Draw a green triangle with corners (0, -170), (170, 130), and (-170, 130).",
      [green],
      polygon([#(0, -170), #(170, 130), #(-170, 130)], green),
    ),
    Challenge(
      "Purple fan",
      "Draw 5 purple lines that all start at (0, 200) and end at (-200, -200), (-100, -200), (0, -200), (100, -200), and (200, -200).",
      [purple],
      [
        edge(0, 200, -200, -200, purple),
        edge(0, 200, -100, -200, purple),
        edge(0, 200, 0, -200, purple),
        edge(0, 200, 100, -200, purple),
        edge(0, 200, 200, -200, purple),
      ],
    ),
    Challenge(
      "Crossed square",
      "Draw a white square, 300 wide, centered on (0, 0), and cross it with two yellow lines from corner to opposite corner.",
      [white, yellow],
      list.append(
        polygon([#(-150, -150), #(150, -150), #(150, 150), #(-150, 150)], white),
        [edge(-150, -150, 150, 150, yellow), edge(-150, 150, 150, -150, yellow)],
      ),
    ),
    Challenge(
      "Orange star",
      "Draw an orange five-pointed star in one stroke: (0, -200), (118, 162), (-190, -62), (190, -62), (-118, 162), and back to the start.",
      [orange],
      polygon(
        [#(0, -200), #(118, 162), #(-190, -62), #(190, -62), #(-118, 162)],
        orange,
      ),
    ),
  ]
}

/// How many challenges there are.
pub fn count() -> Int {
  list.length(all())
}

/// The challenge at index (counting from 0), if there is one.
pub fn get(index: Int) -> Result(Challenge, Nil) {
  case list.drop(all(), index) {
    [challenge, ..] -> Ok(challenge)
    [] -> Error(Nil)
  }
}

// One colored line of a target, drawn instantly.
fn edge(x1: Int, y1: Int, x2: Int, y2: Int, color: Int) -> Path {
  let a = Point(int.to_float(x1), int.to_float(y1))
  let b = Point(int.to_float(x2), int.to_float(y2))
  Path(ColorLine(a, b, color), 0.0, 0.0, 3.0)
}

// The closed outline through these points, in order.
fn polygon(points: List(#(Int, Int)), color: Int) -> List(Path) {
  case points {
    [first, ..] -> close(points, first, color)
    [] -> []
  }
}

fn close(
  points: List(#(Int, Int)),
  first: #(Int, Int),
  color: Int,
) -> List(Path) {
  case points {
    [a, b, ..rest] -> [
      edge(a.0, a.1, b.0, b.1, color),
      ..close([b, ..rest], first, color)
    ]
    [last] -> [edge(last.0, last.1, first.0, first.1, color)]
    [] -> []
  }
}

// ── The outline users can trace ──────────────────────────────────────────────

/// The target as faint, thick lines to draw underneath the user's drawing.
pub fn ghost(challenge: Challenge) -> List(RenderPath) {
  list.map(segments(challenge.target), fn(seg) {
    RenderPath([seg.a, seg.b], 10.0, "rgba(255, 255, 255, 0.14)", 0.0, 0.0)
  })
}

// ── Checking a drawing ───────────────────────────────────────────────────────

/// Compare what the user drew with the challenge's target.
pub fn check(challenge: Challenge, drawn: List(Path)) -> Verdict {
  let target = segments(challenge.target)
  let mine = segments(drawn)
  case mine {
    [] -> Verdict(False, "Nothing drawn yet. Return some Paths from draw.")
    _ -> {
      let target_samples = samples(target)
      let my_samples = samples(mine)
      // Ignoring color: how much of the target is covered, and how much of the
      // user's drawing lies on the target.
      let covered = fraction(target_samples, mine, False)
      let clean = fraction(my_samples, target, False)
      // The same two numbers, but a point only counts when its color matches.
      let covered_color = fraction(target_samples, mine, True)
      let clean_color = fraction(my_samples, target, True)
      case covered_color >=. match_needed && clean_color >=. match_needed {
        True -> Verdict(True, "Matched! Nice work.")
        False ->
          case covered >=. match_needed && clean >=. match_needed {
            True ->
              Verdict(
                False,
                "The shape is right, but a color is wrong. Expected: "
                  <> string.join(list.map(challenge.colors, shape.color_name), ", ")
                  <> ". Use ColorLine(start, end, color); a plain Line has no color.",
              )
            False ->
              case covered <. match_needed {
                True ->
                  Verdict(
                    False,
                    "Not quite: only "
                      <> percent(covered)
                      <> " of the target is covered. Something is missing or in the wrong place.",
                  )
                False ->
                  Verdict(
                    False,
                    "Not quite: "
                      <> percent(1.0 -. clean)
                      <> " of your drawing is off the target. You drew extra or misplaced lines.",
                  )
              }
          }
      }
    }
  }
}

fn percent(fraction: Float) -> String {
  int.to_string(float.round(fraction *. 100.0)) <> "%"
}

// Every Path's line, without its timing.
fn segments(paths: List(Path)) -> List(Segment) {
  list.map(paths, fn(path) {
    case path.shape {
      ColorLine(a, b, color) -> Segment(a, b, color)
      Line(a, b) -> Segment(a, b, -1)
    }
  })
}

// Eleven evenly spaced points along each segment, each with its color.
fn samples(segs: List(Segment)) -> List(#(Point, Int)) {
  list.flat_map(segs, fn(seg) {
    list.map([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], fn(i) {
      let t = int.to_float(i) /. 10.0
      let x = seg.a.x +. t *. { seg.b.x -. seg.a.x }
      let y = seg.a.y +. t *. { seg.b.y -. seg.a.y }
      #(Point(x, y), seg.color)
    })
  })
}

// The fraction of these sample points that lie on some segment of against
// (and, if match_color, on one of the same color).
fn fraction(
  points: List(#(Point, Int)),
  against: List(Segment),
  match_color: Bool,
) -> Float {
  case points {
    [] -> 1.0
    _ -> {
      let hits =
        list.filter(points, fn(sample) { near(sample, against, match_color) })
      int.to_float(list.length(hits)) /. int.to_float(list.length(points))
    }
  }
}

fn near(
  sample: #(Point, Int),
  against: List(Segment),
  match_color: Bool,
) -> Bool {
  list.any(against, fn(seg) {
    { !match_color || seg.color == sample.1 }
    && squared_distance(sample.0, seg.a, seg.b) <=. tolerance *. tolerance
  })
}

// The squared distance from p to the segment from a to b.
fn squared_distance(p: Point, a: Point, b: Point) -> Float {
  let dx = b.x -. a.x
  let dy = b.y -. a.y
  let length_squared = dx *. dx +. dy *. dy
  let along = case length_squared == 0.0 {
    True -> 0.0
    False -> { { p.x -. a.x } *. dx +. { p.y -. a.y } *. dy } /. length_squared
  }
  let t = float.min(1.0, float.max(0.0, along))
  let cx = a.x +. t *. dx
  let cy = a.y +. t *. dy
  { p.x -. cx } *. { p.x -. cx } +. { p.y -. cy } *. { p.y -. cy }
}
