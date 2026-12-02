//# sourceMappingURL=challenge.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $render from "./render.mjs";
import { RenderPath } from "./render.mjs";
import * as $shape from "./shape.mjs";
import { ColorLine, Line, Path, Point } from "./shape.mjs";

export class Challenge extends $CustomType {
  constructor(title, prompt, colors, target) {
    super();
    this.title = title;
    this.prompt = prompt;
    this.colors = colors;
    this.target = target;
  }
}
export const Challenge$Challenge = (title, prompt, colors, target) =>
  new Challenge(title, prompt, colors, target);
export const Challenge$isChallenge = (value) => value instanceof Challenge;
export const Challenge$Challenge$title = (value) => value.title;
export const Challenge$Challenge$0 = (value) => value.title;
export const Challenge$Challenge$prompt = (value) => value.prompt;
export const Challenge$Challenge$1 = (value) => value.prompt;
export const Challenge$Challenge$colors = (value) => value.colors;
export const Challenge$Challenge$2 = (value) => value.colors;
export const Challenge$Challenge$target = (value) => value.target;
export const Challenge$Challenge$3 = (value) => value.target;

export class Verdict extends $CustomType {
  constructor(passed, message) {
    super();
    this.passed = passed;
    this.message = message;
  }
}
export const Verdict$Verdict = (passed, message) =>
  new Verdict(passed, message);
export const Verdict$isVerdict = (value) => value instanceof Verdict;
export const Verdict$Verdict$passed = (value) => value.passed;
export const Verdict$Verdict$0 = (value) => value.passed;
export const Verdict$Verdict$message = (value) => value.message;
export const Verdict$Verdict$1 = (value) => value.message;

class Segment extends $CustomType {
  constructor(a, b, color) {
    super();
    this.a = a;
    this.b = b;
    this.color = color;
  }
}

const orange = 6;

const yellow = 1;

const white = 5;

const purple = 4;

const green = 2;

const blue = 3;

const red = 0;

const match_needed = 0.95;

const tolerance = 25.0;

function edge(x1, y1, x2, y2, color) {
  let a = new Point($int.to_float(x1), $int.to_float(y1));
  let b = new Point($int.to_float(x2), $int.to_float(y2));
  return new Path(new ColorLine(a, b, color), 0.0, 0.0, 3.0);
}

function close(points, first, color) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let $ = points.tail;
    if ($ instanceof $Empty) {
      let last = points.head;
      return listPrepend(
        edge(last[0], last[1], first[0], first[1], color),
        $List$Empty$const,
      );
    } else {
      let a = points.head;
      let b = $.head;
      let rest = $.tail;
      return listPrepend(
        edge(a[0], a[1], b[0], b[1], color),
        close(listPrepend(b, rest), first, color),
      );
    }
  }
}

function polygon(points, color) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let first = points.head;
    return close(points, first, color);
  }
}

export function all() {
  return listPrepend(
    new Challenge(
      "Red line",
      "Draw a red horizontal line from (-200, 0) to (200, 0).",
      listPrepend(red, $List$Empty$const),
      listPrepend(edge(-200, 0, 200, 0, red), $List$Empty$const),
    ),
    listPrepend(
      new Challenge(
        "Blue square",
        "Draw a blue square, 300 wide, centered on (0, 0): its corners are (±150, ±150).",
        listPrepend(blue, $List$Empty$const),
        polygon(
          listPrepend(
            [-150, -150],
            listPrepend(
              [150, -150],
              listPrepend(
                [150, 150],
                listPrepend([-150, 150], $List$Empty$const),
              ),
            ),
          ),
          blue,
        ),
      ),
      listPrepend(
        new Challenge(
          "Green triangle",
          "Draw a green triangle with corners (0, -170), (170, 130), and (-170, 130).",
          listPrepend(green, $List$Empty$const),
          polygon(
            listPrepend(
              [0, -170],
              listPrepend(
                [170, 130],
                listPrepend([-170, 130], $List$Empty$const),
              ),
            ),
            green,
          ),
        ),
        listPrepend(
          new Challenge(
            "Purple fan",
            "Draw 5 purple lines that all start at (0, 200) and end at (-200, -200), (-100, -200), (0, -200), (100, -200), and (200, -200).",
            listPrepend(purple, $List$Empty$const),
            listPrepend(
              edge(0, 200, -200, -200, purple),
              listPrepend(
                edge(0, 200, -100, -200, purple),
                listPrepend(
                  edge(0, 200, 0, -200, purple),
                  listPrepend(
                    edge(0, 200, 100, -200, purple),
                    listPrepend(
                      edge(0, 200, 200, -200, purple),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
          listPrepend(
            new Challenge(
              "Crossed square",
              "Draw a white square, 300 wide, centered on (0, 0), and cross it with two yellow lines from corner to opposite corner.",
              listPrepend(white, listPrepend(yellow, $List$Empty$const)),
              $list.append(
                polygon(
                  listPrepend(
                    [-150, -150],
                    listPrepend(
                      [150, -150],
                      listPrepend(
                        [150, 150],
                        listPrepend([-150, 150], $List$Empty$const),
                      ),
                    ),
                  ),
                  white,
                ),
                listPrepend(
                  edge(-150, -150, 150, 150, yellow),
                  listPrepend(
                    edge(-150, 150, 150, -150, yellow),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              new Challenge(
                "Orange star",
                "Draw an orange five-pointed star in one stroke: (0, -200), (118, 162), (-190, -62), (190, -62), (-118, 162), and back to the start.",
                listPrepend(orange, $List$Empty$const),
                polygon(
                  listPrepend(
                    [0, -200],
                    listPrepend(
                      [118, 162],
                      listPrepend(
                        [-190, -62],
                        listPrepend(
                          [190, -62],
                          listPrepend([-118, 162], $List$Empty$const),
                        ),
                      ),
                    ),
                  ),
                  orange,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * How many challenges there are.
 */
export function count() {
  return $list.length(all());
}

/**
 * The challenge at index (counting from 0), if there is one.
 */
export function get(index) {
  let $ = $list.drop(all(), index);
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let challenge = $.head;
    return new Ok(challenge);
  }
}

function segments(paths) {
  return $list.map(
    paths,
    (path) => {
      let $ = path.shape;
      if ($ instanceof Line) {
        let a = $.start;
        let b = $.end;
        return new Segment(a, b, -1);
      } else {
        let a = $.start;
        let b = $.end;
        let color = $.color;
        return new Segment(a, b, color);
      }
    },
  );
}

/**
 * The target as faint, thick lines to draw underneath the user's drawing.
 */
export function ghost(challenge) {
  return $list.map(
    segments(challenge.target),
    (seg) => {
      return new RenderPath(
        listPrepend(seg.a, listPrepend(seg.b, $List$Empty$const)),
        10.0,
        "rgba(255, 255, 255, 0.14)",
        0.0,
        0.0,
      );
    },
  );
}

function percent(fraction) {
  return $int.to_string($float.round(fraction * 100.0)) + "%";
}

function squared_distance(p, a, b) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let length_squared = (dx * dx) + (dy * dy);
  let _block;
  let $ = length_squared === 0.0;
  if ($) {
    _block = 0.0;
  } else {
    _block = divideFloat(
      (((p.x - a.x) * dx) + ((p.y - a.y) * dy)),
      length_squared
    );
  }
  let along = _block;
  let t = $float.min(1.0, $float.max(0.0, along));
  let cx = a.x + (t * dx);
  let cy = a.y + (t * dy);
  return ((p.x - cx) * (p.x - cx)) + ((p.y - cy) * (p.y - cy));
}

function near(sample, against, match_color) {
  return $list.any(
    against,
    (seg) => {
      return (!match_color || (seg.color === sample[1])) && (squared_distance(
        sample[0],
        seg.a,
        seg.b,
      ) <= (tolerance * tolerance));
    },
  );
}

function fraction(points, against, match_color) {
  if (points instanceof $Empty) {
    return 1.0;
  } else {
    let hits = $list.filter(
      points,
      (sample) => { return near(sample, against, match_color); },
    );
    return divideFloat(
      $int.to_float($list.length(hits)),
      $int.to_float($list.length(points))
    );
  }
}

function samples(segs) {
  return $list.flat_map(
    segs,
    (seg) => {
      return $list.map(
        toList([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
        (i) => {
          let t = $int.to_float(i) / 10.0;
          let x = seg.a.x + (t * (seg.b.x - seg.a.x));
          let y = seg.a.y + (t * (seg.b.y - seg.a.y));
          return [new Point(x, y), seg.color];
        },
      );
    },
  );
}

/**
 * Compare what the user drew with the challenge's target.
 */
export function check(challenge, drawn) {
  let target = segments(challenge.target);
  let mine = segments(drawn);
  if (mine instanceof $Empty) {
    return new Verdict(false, "Nothing drawn yet. Return some Paths from draw.");
  } else {
    let target_samples = samples(target);
    let my_samples = samples(mine);
    let covered = fraction(target_samples, mine, false);
    let clean = fraction(my_samples, target, false);
    let covered_color = fraction(target_samples, mine, true);
    let clean_color = fraction(my_samples, target, true);
    let $ = (covered_color >= match_needed) && (clean_color >= match_needed);
    if ($) {
      return new Verdict(true, "Matched! Nice work.");
    } else {
      let $1 = (covered >= match_needed) && (clean >= match_needed);
      if ($1) {
        return new Verdict(
          false,
          ("The shape is right, but a color is wrong. Expected: " + $string.join(
            $list.map(challenge.colors, $shape.color_name),
            ", ",
          )) + ". Use ColorLine(start, end, color); a plain Line has no color.",
        );
      } else {
        let $2 = covered < match_needed;
        if ($2) {
          return new Verdict(
            false,
            ("Not quite: only " + percent(covered)) + " of the target is covered. Something is missing or in the wrong place.",
          );
        } else {
          return new Verdict(
            false,
            ("Not quite: " + percent(1.0 - clean)) + " of your drawing is off the target. You drew extra or misplaced lines.",
          );
        }
      }
    }
  }
}
