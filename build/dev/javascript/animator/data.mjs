//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const library_key = "animator-library";

const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "";
  } else {
    let name = drawings.head[0];
    return name;
  }
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The saved library, or the examples if nothing usable is saved.
 */
export function load() {
  let fresh = new Library($examples.all, first_name($examples.all));
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = $json.parse(text, library_decoder());
    if ($1 instanceof Ok) {
      if ($1[0].drawings instanceof $Empty) {
        return fresh;
      } else {
        let library = $1[0];
        let $2 = $list.key_find(library.drawings, library.current);
        if ($2 instanceof Ok) {
          return library;
        } else {
          return new Library(library.drawings, first_name(library.drawings));
        }
      }
    } else {
      return fresh;
    }
  } else {
    return fresh;
  }
}

/**
 * Save the whole library under one key. JSON keeps quotes, backslashes, line
 * breaks and non-English letters exactly as typed.
 */
export function save(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(drawing[0])],
                  listPrepend(
                    ["source", $json.string(drawing[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(library_key, _capture); })(_pipe$1);
}

/**
 * The open drawing's source.
 */
export function current_source(library) {
  let _pipe = $list.key_find(library.drawings, library.current);
  return $result.unwrap(_pipe, "");
}

/**
 * Replace the open drawing's source.
 */
export function set_source(library, source) {
  return new Library(
    $list.map(
      library.drawings,
      (drawing) => {
        let $ = drawing[0] === library.current;
        if ($) {
          return [drawing[0], source];
        } else {
          return drawing;
        }
      },
    ),
    library.current,
  );
}

/**
 * Open the drawing called name, adding an empty one if there isn't one.
 */
export function open_drawing(library, name) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend([name, new_drawing_source], $List$Empty$const),
      ),
      name,
    );
  }
}
