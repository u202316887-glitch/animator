//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $challenge from "./challenge.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, code_open, error, shape_slider, speed_tenths, menu_version, challenge_on, challenge_index, show_ghost, result, passed) {
    super();
    this.library = library;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed_tenths = speed_tenths;
    this.menu_version = menu_version;
    this.challenge_on = challenge_on;
    this.challenge_index = challenge_index;
    this.show_ghost = show_ghost;
    this.result = result;
    this.passed = passed;
  }
}
export const Model$Model = (library, code_open, error, shape_slider, speed_tenths, menu_version, challenge_on, challenge_index, show_ghost, result, passed) =>
  new Model(library,
  code_open,
  error,
  shape_slider,
  speed_tenths,
  menu_version,
  challenge_on,
  challenge_index,
  show_ghost,
  result,
  passed);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed_tenths = (value) => value.speed_tenths;
export const Model$Model$4 = (value) => value.speed_tenths;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$5 = (value) => value.menu_version;
export const Model$Model$challenge_on = (value) => value.challenge_on;
export const Model$Model$6 = (value) => value.challenge_on;
export const Model$Model$challenge_index = (value) => value.challenge_index;
export const Model$Model$7 = (value) => value.challenge_index;
export const Model$Model$show_ghost = (value) => value.show_ghost;
export const Model$Model$8 = (value) => value.show_ghost;
export const Model$Model$result = (value) => value.result;
export const Model$Model$9 = (value) => value.result;
export const Model$Model$passed = (value) => value.passed;
export const Model$Model$10 = (value) => value.passed;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class ToggleChallenge extends $CustomType {}
export const Msg$ToggleChallenge$const = new ToggleChallenge();
export const Msg$ToggleChallenge = () => Msg$ToggleChallenge$const;
export const Msg$isToggleChallenge = (value) =>
  value instanceof ToggleChallenge;

export class NextChallenge extends $CustomType {}
export const Msg$NextChallenge$const = new NextChallenge();
export const Msg$NextChallenge = () => Msg$NextChallenge$const;
export const Msg$isNextChallenge = (value) => value instanceof NextChallenge;

export class CheckChallenge extends $CustomType {}
export const Msg$CheckChallenge$const = new CheckChallenge();
export const Msg$CheckChallenge = () => Msg$CheckChallenge$const;
export const Msg$isCheckChallenge = (value) => value instanceof CheckChallenge;

export class ToggleGhost extends $CustomType {}
export const Msg$ToggleGhost$const = new ToggleGhost();
export const Msg$ToggleGhost = () => Msg$ToggleGhost$const;
export const Msg$isToggleGhost = (value) => value instanceof ToggleGhost;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const path_colors = /* @__PURE__ */ listPrepend(
  "#ff6b6b",
  listPrepend(
    "#ffd166",
    listPrepend(
      "#06d6a0",
      listPrepend("#4cc9f0", listPrepend("#c77dff", $List$Empty$const)),
    ),
  ),
);

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://u202316887-glitch.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let library = $data.load();
  let source = $data.current_source(library);
  return [
    new Model(library, true, "", 10, 10, 0, false, 0, true, "", false),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function draw(paths, ghost, restart) {
  return $effect.from(
    (_) => {
      let render_paths = $list.index_map(
        paths,
        (path, i) => {
          let _block;
          let _pipe = path_colors;
          let _pipe$1 = $list.drop(
            _pipe,
            remainderInt(i, $list.length(path_colors)),
          );
          let _pipe$2 = $list.first(_pipe$1);
          _block = $result.unwrap(_pipe$2, "#ffffff");
          let color = _block;
          return $render.render_path(path, color);
        },
      );
      if (restart) {
        $render.reset_clock();
      } else {
        undefined;
      }
      return $render.set_drawing($list.append(ghost, render_paths));
    },
  );
}

function ghost_paths(model) {
  let $ = model.challenge_on && model.show_ghost;
  if ($) {
    let $1 = $challenge.get(model.challenge_index);
    if ($1 instanceof Ok) {
      let c = $1[0];
      return $challenge.ghost(c);
    } else {
      return $List$Empty$const;
    }
  } else {
    return $List$Empty$const;
  }
}

function redraw(model, restart) {
  let source = $data.current_source(model.library);
  let $ = run_source(model.shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.library,
        model.code_open,
        "",
        model.shape_slider,
        model.speed_tenths,
        model.menu_version,
        model.challenge_on,
        model.challenge_index,
        model.show_ghost,
        model.result,
        model.passed,
      ),
      draw(paths, ghost_paths(model), restart),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed_tenths,
        model.menu_version,
        model.challenge_on,
        model.challenge_index,
        model.show_ghost,
        model.result,
        model.passed,
      ),
      $effect.none(),
    ];
  }
}

function clear() {
  return $effect.from(
    (_) => {
      $render.reset_clock();
      return $render.set_drawing($List$Empty$const);
    },
  );
}

function open(model, name) {
  let library = $data.open_drawing(model.library, name);
  $data.save(library);
  let $ = redraw(
    new Model(
      library,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed_tenths,
      model.menu_version + 1,
      model.challenge_on,
      model.challenge_index,
      model.show_ghost,
      model.result,
      model.passed,
    ),
    true,
  );
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        clear(),
        listPrepend(
          $editor.mount(
            $data.current_source(library),
            (var0) => { return new SetCode(var0); },
          ),
          listPrepend(draw_effect, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function open_challenge(model, index) {
  let index$1 = remainderInt($int.absolute_value(index), $challenge.count());
  return open(
    new Model(
      model.library,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed_tenths,
      model.menu_version,
      model.challenge_on,
      index$1,
      model.show_ghost,
      "",
      false,
    ),
    "challenge-" + $int.to_string(index$1 + 1),
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_source(model.library, text);
    $data.save(library);
    return redraw(
      new Model(
        library,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed_tenths,
        model.menu_version,
        model.challenge_on,
        model.challenge_index,
        model.show_ghost,
        "",
        false,
      ),
      true,
    );
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    let _block;
    if (value === "") {
      _block = $data.prompt_drawing_name();
    } else {
      _block = value;
    }
    let name = _block;
    if (name === "") {
      return [
        new Model(
          model.library,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_tenths,
          model.menu_version + 1,
          model.challenge_on,
          model.challenge_index,
          model.show_ghost,
          model.result,
          model.passed,
        ),
        $effect.none(),
      ];
    } else {
      return open(model, name);
    }
  } else if (msg instanceof SetShape) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return redraw(
        new Model(
          model.library,
          model.code_open,
          model.error,
          n,
          model.speed_tenths,
          model.menu_version,
          model.challenge_on,
          model.challenge_index,
          model.show_ghost,
          model.result,
          model.passed,
        ),
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let tenths = $[0];
      return [
        new Model(
          model.library,
          model.code_open,
          model.error,
          model.shape_slider,
          tenths,
          model.menu_version,
          model.challenge_on,
          model.challenge_index,
          model.show_ghost,
          model.result,
          model.passed,
        ),
        $effect.from(
          (_) => { return $render.set_speed($int.to_float(tenths) / 10.0); },
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ToggleChallenge) {
    let on = !model.challenge_on;
    let model$1 = new Model(
      model.library,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed_tenths,
      model.menu_version,
      on,
      model.challenge_index,
      model.show_ghost,
      "",
      false,
    );
    if (on) {
      return open_challenge(model$1, model$1.challenge_index);
    } else {
      return redraw(model$1, false);
    }
  } else if (msg instanceof NextChallenge) {
    return open_challenge(model, model.challenge_index + 1);
  } else if (msg instanceof CheckChallenge) {
    let $ = run_source(model.shape_slider, $data.current_source(model.library));
    let $1 = $challenge.get(model.challenge_index);
    if ($ instanceof Ok) {
      if ($1 instanceof Ok) {
        let paths = $[0];
        let c = $1[0];
        let verdict = $challenge.check(c, paths);
        return [
          new Model(
            model.library,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed_tenths,
            model.menu_version,
            model.challenge_on,
            model.challenge_index,
            model.show_ghost,
            verdict.message,
            verdict.passed,
          ),
          $effect.none(),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else {
      return [
        new Model(
          model.library,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_tenths,
          model.menu_version,
          model.challenge_on,
          model.challenge_index,
          model.show_ghost,
          "Your code has an error. Fix it, then check again.",
          false,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof ToggleGhost) {
    return redraw(
      new Model(
        model.library,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed_tenths,
        model.menu_version,
        model.challenge_on,
        model.challenge_index,
        !model.show_ghost,
        model.result,
        model.passed,
      ),
      false,
    );
  } else {
    return [
      new Model(
        model.library,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed_tenths,
        model.menu_version,
        model.challenge_on,
        model.challenge_index,
        model.show_ghost,
        model.result,
        model.passed,
      ),
      $effect.none(),
    ];
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.pre(
      listPrepend($attr.class$("error"), $List$Empty$const),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function view_menu(model) {
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      return $html.option(
        listPrepend(
          $attr.value(drawing[0]),
          listPrepend(
            $attr.selected(drawing[0] === model.library.current),
            $List$Empty$const,
          ),
        ),
        drawing[0],
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(""), $List$Empty$const),
    "+ New drawing…",
  );
  return $keyed.div(
    listPrepend($attr.class$("drawing-menu"), $List$Empty$const),
    listPrepend(
      [
        $int.to_string(model.menu_version),
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
          $list.append(options, listPrepend(new_option, $List$Empty$const)),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_menu(model),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("mode-btn"),
            listPrepend(
              $attr.attribute("data-test-id", "challenge-toggle"),
              listPrepend(
                $event.on_click(Msg$ToggleChallenge$const),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.text(
              (() => {
                let $ = model.challenge_on;
                if ($) {
                  return "Challenge mode: on";
                } else {
                  return "Challenge mode: off";
                }
              })(),
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("Shape: " + $int.to_string(model.shape_slider)),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "shape-slider"),
                      listPrepend(
                        $attr.min("0"),
                        listPrepend(
                          $attr.max("100"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShape(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text(
                  ("Speed: " + $float.to_string(
                    $int.to_float(model.speed_tenths) / 10.0,
                  )) + "x",
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.attribute("data-test-id", "speed-slider"),
                        listPrepend(
                          $attr.min("-30"),
                          listPrepend(
                            $attr.max("30"),
                            listPrepend(
                              $attr.value($int.to_string(model.speed_tenths)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_challenge(model) {
  let $ = model.challenge_on;
  let $1 = $challenge.get(model.challenge_index);
  if ($ && $1 instanceof Ok) {
    let c = $1[0];
    return $html.div(
      listPrepend($attr.class$("challenge"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("challenge-title"), $List$Empty$const),
          listPrepend(
            $html.text(
              (((("Challenge " + $int.to_string(model.challenge_index + 1)) + " of ") + $int.to_string(
                $challenge.count(),
              )) + ": ") + c.title,
            ),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("swatches"), $List$Empty$const),
                $list.map(
                  c.colors,
                  (color) => {
                    return $html.span(
                      listPrepend(
                        $attr.class$("swatch"),
                        listPrepend(
                          $attr.style("background", $shape.color_css(color)),
                          listPrepend(
                            $attr.attribute("title", $shape.color_name(color)),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    );
                  },
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.p(
            listPrepend($attr.class$("challenge-prompt"), $List$Empty$const),
            listPrepend($html.text(c.prompt), $List$Empty$const),
          ),
          listPrepend(
            $html.p(
              listPrepend($attr.class$("challenge-hint"), $List$Empty$const),
              listPrepend(
                $html.text(
                  "(0, 0) is the center and y grows downward. Draw with ColorLine and a color name like red or blue.",
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.div(
                listPrepend(
                  $attr.class$("challenge-buttons"),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.attribute("data-test-id", "check-challenge"),
                      listPrepend(
                        $event.on_click(Msg$CheckChallenge$const),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("Check"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $event.on_click(Msg$NextChallenge$const),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text("Next →"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.label(
                        listPrepend(
                          $attr.class$("challenge-ghost"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.input(
                            listPrepend(
                              $attr.type_("checkbox"),
                              listPrepend(
                                $attr.checked(model.show_ghost),
                                listPrepend(
                                  $event.on_check(
                                    (_) => { return Msg$ToggleGhost$const; },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                          listPrepend(
                            $html.text(" Show outline"),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              listPrepend(
                (() => {
                  let $2 = model.result;
                  if ($2 === "") {
                    return $element.none();
                  } else {
                    let message = $2;
                    return $html.p(
                      listPrepend(
                        $attr.class$(
                          (() => {
                            let $3 = model.passed;
                            if ($3) {
                              return "challenge-result passed";
                            } else {
                              return "challenge-result failed";
                            }
                          })(),
                        ),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text(message), $List$Empty$const),
                    );
                  }
                })(),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_challenge(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
          ),
          listPrepend(
            view_controls(model),
            listPrepend(view_error(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      492,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15257,
        end: 15306,
        pattern_start: 15268,
        pattern_end: 15273
      }
    )
  }
  return undefined;
}
