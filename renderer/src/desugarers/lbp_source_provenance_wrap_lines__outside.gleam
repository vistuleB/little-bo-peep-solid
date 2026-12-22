import gleam/list
import gleam/string.{inspect as ins}
import on
import vxml.{type Line, type VXML, Attr, Line, T, V}
import vxml/blame as bl
import vxml_pipeline/authoring
import vxml_pipeline/core.{
  type Desugarer, type DesugarerTransform, type TrafficLight, Continue, GoBack,
}
import vxml_pipeline/nodemaps_2_transform as n2t
import vxml_pipeline/testing

pub const name = "lbp_source_provenance_wrap_lines__outside"

// 🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️
// 🏖️🏖️ Desugarer 🏖️🏖️
// 🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️🏖️️️️️🏖️

/// Converts source lines into 3003 tooltip spans carrying
/// location information outside configured subtrees.
pub fn constructor(param: Param, outside: List(String)) -> Desugarer {
  authoring.desugarer_with_outside(
    name: name,
    param: param,
    outside: outside,
    prepare: Ok,
    transform: inner_param_to_transform,
  )
}

// Local path of the source document.
type Param =
  String

fn inner_param_to_transform(
  prefix: String,
  outside: List(String),
) -> DesugarerTransform {
  let nodemap: n2t.EarlyReturnOneToManyNoErrorNodemap = nodemap(_, prefix)
  nodemap
  |> n2t.early_return_one_to_many_no_error_nodemap_2_desugarer_transform_outside(
    outside,
  )
}

fn nodemap(vxml: VXML, prefix: String) -> #(List(VXML), TrafficLight) {
  case vxml {
    T(_, lines) -> #(
      case edit_lines(lines, prefix) {
        #(True, vxmls) -> vxmls
        _ -> [vxml]
      },
      GoBack,
    )
    _ -> #([vxml], Continue)
  }
}

const container_classname = "t-3003-c"

const tooltip_classname = "t-3003"

const b = bl.Des([], name, 77)

const newline_t = T(b, [Line(b, ""), Line(b, "")])

const container_attrs = [Attr(b, "class", container_classname)]

const tooltip_attrs = [Attr(b, "class", tooltip_classname)]

fn get_location(blame: bl.Blame, prefix: String) -> Result(String, Nil) {
  case blame {
    bl.Src(_, path, line_no, char_no, _) ->
      Ok(prefix <> path <> ":" <> ins(line_no) <> ":" <> ins(char_no))
    _ -> Error(Nil)
  }
}

fn wrap_with_tooltip(location: String, content: VXML) -> VXML {
  V(b, "span", container_attrs, [
    content,
    V(b, "span", tooltip_attrs, [
      T(b, [Line(b, location)]),
    ]),
  ])
}

fn line_to_tooltip_span(line: Line, prefix: String) -> #(Bool, VXML) {
  let t = T(line.blame, [Line(line.blame, line.content)])
  use <- on.eager_true_false(line.content == "", #(False, t))
  use location <- on.eager_error_ok(get_location(line.blame, prefix), #(
    False,
    t,
  ))
  #(True, wrap_with_tooltip(location, t))
}

fn edit_lines(lines: List(Line), prefix: String) -> #(Bool, List(VXML)) {
  let #(acc, vxmls) =
    list.map_fold(lines, False, fn(acc, line) {
      let #(wrapped, node) = line_to_tooltip_span(line, prefix)
      #(acc || wrapped, node)
    })
  case acc {
    True -> #(
      True,
      vxmls
        |> core.plain_concatenation_in_list
        |> list.intersperse(newline_t),
    )
    False -> #(False, [])
  }
}

// 🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊
// 🌊🌊🌊 tests 🌊🌊🌊🌊
// 🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊

fn assertive_tests_data() -> List(testing.AssertiveTestDataWithOutside(Param)) {
  [
    // note: 'tst.source' is the filename assigned by the
    // assertive test runner, which is why
    // '../path/to/content/tst.source' shows up in the expected
    // output
    testing.data_with_outside(
      param: "../path/to/content/",
      outside: ["TOC"],
      source: "
                <> OuterP
                  <>
                    'some text'
                    'more text'
                  <> i
                    <>
                      'more text'
                  <> TOC
                    <>
                      'excluded'
                ",
      expected: "
                <> OuterP
                  <> span
                    class=t-3003-c
                    <>
                      'some text'
                    <> span
                      class=t-3003
                      <>
                        '../path/to/content/tst.source:3:5'
                  <>
                    ''
                    ''
                  <> span
                    class=t-3003-c
                    <>
                      'more text'
                    <> span
                      class=t-3003
                      <>
                        '../path/to/content/tst.source:4:5'
                  <> i
                    <> span
                      class=t-3003-c
                      <>
                        'more text'
                      <> span
                        class=t-3003
                        <>
                          '../path/to/content/tst.source:7:7'
                  <> TOC
                    <>
                      'excluded'
                ",
    ),
  ]
}

pub fn assertive_tests() {
  testing.collection_with_outside(name, assertive_tests_data(), constructor)
}
