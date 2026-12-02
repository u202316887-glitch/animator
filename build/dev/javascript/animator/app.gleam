//// Animator -- an application for program-generated drawings.

import builtins
import challenge
import drawing
import editor
import errors
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import shape.{type Path}
import gleam/list
import render
import gleam/float
import gleam/int
import data
import lustre/element/keyed

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://u202316887-glitch.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    library: data.Library,
    // Whether the code editor is shown.
    code_open: Bool,
    error: String,
    shape_slider: Int,
    speed_tenths: Int,
    menu_version: Int,
    // Challenge mode: whether it is on, which challenge (counting from 0), whether
    // the target's faint outline is shown, and the last Check's message.
    challenge_on: Bool,
    challenge_index: Int,
    show_ghost: Bool,
    result: String,
    passed: Bool,
  )
}

pub type Msg {
  SetCode(String)
  SelectDrawing(String)
  SetShape(String)
  SetSpeed(String)

  // Challenge mode
  ToggleChallenge
  NextChallenge
  CheckChallenge
  ToggleGhost

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let source = data.current_source(library)
  #(
    Model(
      library: library,
      code_open: True,
      error: "",
      shape_slider: 10,
      speed_tenths: 10,
      menu_version: 0,
      challenge_on: False,
      challenge_index: 0,
      show_ghost: True,
      result: "",
      passed: False,
    ),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

const path_colors = ["#ff6b6b", "#ffd166", "#06d6a0", "#4cc9f0", "#c77dff"]
fn draw(
  paths: List(Path),
  ghost: List(render.RenderPath),
  restart: Bool,
) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    let render_paths =
      list.index_map(paths, fn(path, i) {
        let color =
          path_colors
          |> list.drop(i % list.length(path_colors))
          |> list.first
          |> result.unwrap("#ffffff")
        render.render_path(path, color)
      })
    case restart {
      True -> render.reset_clock()
      False -> Nil
    }
    render.set_drawing(list.append(ghost, render_paths))
  })
}
fn redraw(model: Model, restart: Bool) -> #(Model, Effect(Msg)) {
  let source = data.current_source(model.library)
  case run_source(model.shape_slider, source) {
    Ok(paths) -> #(
      Model(..model, error: ""),
      draw(paths, ghost_paths(model), restart),
    )
    Error(msg) -> #(Model(..model, error: msg), effect.none())
  }
}

// The faint outline of the current challenge's target, when challenge mode is on
// and the outline is shown.
fn ghost_paths(model: Model) -> List(render.RenderPath) {
  case model.challenge_on && model.show_ghost {
    True ->
      case challenge.get(model.challenge_index) {
        Ok(c) -> challenge.ghost(c)
        Error(Nil) -> []
      }
    False -> []
  }
}

// Empty the canvas and restart the clock.
fn clear() -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    render.reset_clock()
    render.set_drawing([])
  })
}
// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // Every edit is saved right away, even if the code doesn't parse.
    SetCode(text) -> {
      let library = data.set_source(model.library, text)
      data.save(library)
      redraw(Model(..model, library: library, result: "", passed: False), True)
    }

    ToggleChallenge -> {
      let on = !model.challenge_on
      let model = Model(..model, challenge_on: on, result: "", passed: False)
      case on {
        True -> open_challenge(model, model.challenge_index)
        False -> redraw(model, False)
      }
    }

    NextChallenge -> open_challenge(model, model.challenge_index + 1)

    ToggleGhost -> redraw(Model(..model, show_ghost: !model.show_ghost), False)

    // Run the open drawing and compare it with the challenge's target.
    CheckChallenge ->
      case
        run_source(model.shape_slider, data.current_source(model.library)),
        challenge.get(model.challenge_index)
      {
        Ok(paths), Ok(c) -> {
          let verdict = challenge.check(c, paths)
          #(
            Model(..model, result: verdict.message, passed: verdict.passed),
            effect.none(),
          )
        }
        Error(_), _ -> #(
          Model(
            ..model,
            result: "Your code has an error. Fix it, then check again.",
            passed: False,
          ),
          effect.none(),
        )
        _, Error(Nil) -> #(model, effect.none())
      }

    // The "new drawing" option has the value "", which asks for a name.
    SelectDrawing(value) -> {
      let name = case value {
        "" -> data.prompt_drawing_name()
        _ -> value
      }
      case name {
        // Cancelled: bump menu_version so the menu snaps back to the open drawing.
        "" -> #(
          Model(..model, menu_version: model.menu_version + 1),
          effect.none(),
        )
        _ -> open(model, name)
      }
    }

    SetShape(value) ->
      case int.parse(value) {
        Ok(n) -> redraw(Model(..model, shape_slider: n), False)
        Error(Nil) -> #(model, effect.none())
      }

    SetSpeed(value) ->
      case int.parse(value) {
        Ok(tenths) -> #(
          Model(..model, speed_tenths: tenths),
          effect.from(fn(_dispatch) {
            render.set_speed(int.to_float(tenths) /. 10.0)
          }),
        )
        Error(Nil) -> #(model, effect.none())
      }
  }
}

// Show challenge number index (counting from 0, wrapping around). Each challenge
// has its own drawing in the library, named challenge-1, challenge-2, and so on,
// so a user's attempt at one is still there when they come back to it.
fn open_challenge(model: Model, index: Int) -> #(Model, Effect(Msg)) {
  let index = int.absolute_value(index) % challenge.count()
  open(
    Model(..model, challenge_index: index, result: "", passed: False),
    "challenge-" <> int.to_string(index + 1),
  )
}

// Open (or create) a drawing: save which one is open, show its code in the
// editor, and draw it. If it doesn't run, the canvas stays empty and the error
// is shown.
fn open(model: Model, name: String) -> #(Model, Effect(Msg)) {
  let library = data.open_drawing(model.library, name)
  data.save(library)
  let #(model, draw_effect) =
    redraw(
      Model(..model, library: library, menu_version: model.menu_version + 1),
      True,
    )
  #(
    model,
    effect.batch([
      clear(),
      editor.mount(data.current_source(library), SetCode),
      draw_effect,
    ]),
  )
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_challenge(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_controls(model),
    view_error(model),
  ])
}

fn view_menu(model: Model) -> Element(Msg) {
  let options =
    list.map(model.library.drawings, fn(drawing) {
      html.option(
        [
          attr.value(drawing.0),
          attr.selected(drawing.0 == model.library.current),
        ],
        drawing.0,
      )
    })
  let new_option = html.option([attr.value("")], "+ New drawing…")
  // Changing the key rebuilds the <select>. Without that, cancelling the name
  // prompt would leave the menu showing "+ New drawing…", because nothing in the
  // model changed for Lustre to patch.
  keyed.div([attr.class("drawing-menu")], [
    #(
      int.to_string(model.menu_version),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          event.on_change(SelectDrawing),
        ],
        list.append(options, [new_option]),
      ),
    ),
  ])
}

// The challenge card: the prompt and its colors, with buttons to check the
// drawing, move on, and show or hide the target's outline. Hidden unless
// challenge mode is on.
fn view_challenge(model: Model) -> Element(Msg) {
  case model.challenge_on, challenge.get(model.challenge_index) {
    True, Ok(c) ->
      html.div([attr.class("challenge")], [
        html.div([attr.class("challenge-title")], [
          html.text(
            "Challenge "
            <> int.to_string(model.challenge_index + 1)
            <> " of "
            <> int.to_string(challenge.count())
            <> ": "
            <> c.title,
          ),
          html.span(
            [attr.class("swatches")],
            list.map(c.colors, fn(color) {
              html.span(
                [
                  attr.class("swatch"),
                  attr.style("background", shape.color_css(color)),
                  attr.attribute("title", shape.color_name(color)),
                ],
                [],
              )
            }),
          ),
        ]),
        html.p([attr.class("challenge-prompt")], [html.text(c.prompt)]),
        html.p([attr.class("challenge-hint")], [
          html.text(
            "(0, 0) is the center and y grows downward. Draw with ColorLine and a color name like red or blue.",
          ),
        ]),
        html.div([attr.class("challenge-buttons")], [
          html.button(
            [
              attr.attribute("data-test-id", "check-challenge"),
              event.on_click(CheckChallenge),
            ],
            [html.text("Check")],
          ),
          html.button([event.on_click(NextChallenge)], [html.text("Next →")]),
          html.label([attr.class("challenge-ghost")], [
            html.input([
              attr.type_("checkbox"),
              attr.checked(model.show_ghost),
              event.on_check(fn(_) { ToggleGhost }),
            ]),
            html.text(" Show outline"),
          ]),
        ]),
        case model.result {
          "" -> element.none()
          message ->
            html.p(
              [
                attr.class(case model.passed {
                  True -> "challenge-result passed"
                  False -> "challenge-result failed"
                }),
              ],
              [html.text(message)],
            )
        },
      ])
    _, _ -> element.none()
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    view_menu(model),
    html.button(
      [
        attr.class("mode-btn"),
        attr.attribute("data-test-id", "challenge-toggle"),
        event.on_click(ToggleChallenge),
      ],
      [
        html.text(case model.challenge_on {
          True -> "Challenge mode: on"
          False -> "Challenge mode: off"
        }),
      ],
    ),
    html.label([], [
      html.text("Shape: " <> int.to_string(model.shape_slider)),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "shape-slider"),
        attr.min("0"),
        attr.max("100"),
        attr.value(int.to_string(model.shape_slider)),
        event.on_input(SetShape),
      ]),
    ]),
    html.label([], [
      html.text(
        "Speed: "
        <> float.to_string(int.to_float(model.speed_tenths) /. 10.0)
        <> "x",
      ),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "speed-slider"),
        attr.min("-30"),
        attr.max("30"),
        attr.value(int.to_string(model.speed_tenths)),
        event.on_input(SetSpeed),
      ]),
    ]),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    "" -> element.none()
    message -> html.pre([attr.class("error")], [html.text(message)])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
