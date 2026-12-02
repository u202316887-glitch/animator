//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.
import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── The library ───────────────────────────────────────────────────────────────

const library_key = "animator-library"

const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n"

/// Every drawing's name and source, in menu order, and the name of the open one.
pub type Library {
  Library(drawings: List(#(String, String)), current: String)
}

fn first_name(drawings: List(#(String, String))) -> String {
  case drawings {
    [#(name, _), ..] -> name
    [] -> ""
  }
}

/// The saved library, or the examples if nothing usable is saved.
pub fn load() -> Library {
  let fresh = Library(examples.all, first_name(examples.all))
  case storage_get(library_key) {
    Error(Nil) -> fresh
    Ok(text) ->
      case json.parse(text, library_decoder()) {
        Error(_) -> fresh
        Ok(Library([], _)) -> fresh
        Ok(library) ->
          case list.key_find(library.drawings, library.current) {
            Ok(_) -> library
            Error(Nil) ->
              Library(..library, current: first_name(library.drawings))
          }
      }
  }
}

/// Save the whole library under one key. JSON keeps quotes, backslashes, line
/// breaks and non-English letters exactly as typed.
pub fn save(library: Library) -> Nil {
  json.object([
    #("current", json.string(library.current)),
    #(
      "drawings",
      json.array(library.drawings, fn(drawing) {
        json.object([
          #("name", json.string(drawing.0)),
          #("source", json.string(drawing.1)),
        ])
      }),
    ),
  ])
  |> json.to_string
  |> storage_set(library_key, _)
}

fn library_decoder() -> decode.Decoder(Library) {
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  decode.success(Library(drawings, current))
}

fn drawing_decoder() -> decode.Decoder(#(String, String)) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(#(name, source))
}

/// The open drawing's source.
pub fn current_source(library: Library) -> String {
  list.key_find(library.drawings, library.current) |> result.unwrap("")
}

/// Replace the open drawing's source.
pub fn set_source(library: Library, source: String) -> Library {
  Library(
    ..library,
    drawings: list.map(library.drawings, fn(drawing) {
      case drawing.0 == library.current {
        True -> #(drawing.0, source)
        False -> drawing
      }
    }),
  )
}

/// Open the drawing called name, adding an empty one if there isn't one.
pub fn open_drawing(library: Library, name: String) -> Library {
  case list.key_find(library.drawings, name) {
    Ok(_) -> Library(..library, current: name)
    Error(Nil) ->
      Library(
        drawings: list.append(library.drawings, [#(name, new_drawing_source)]),
        current: name,
      )
  }
}