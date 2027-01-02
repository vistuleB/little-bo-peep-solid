import gleam/list
import pipeline
import vxml.{Line, T, V}
import vxml/blame.{Ext}
import vxml_pipeline/core

const source = Ext([], "bt3.wly:415")

const section = Ext([], "section")

fn step(name: String) {
  let assert Ok(step) =
    pipeline.our_pipeline(True, False, False, False)
    |> list.find(fn(d) { d.name == name })
  step.transform
}

pub fn parenthesized_math_keeps_paragraph_test() {
  let paragraph =
    V(source, "p", [], [
      T(source, [Line(source, "(")]),
      V(source, "Math", [], [T(source, [Line(source, "$-1\\leq y\\leq 1$")])]),
      T(source, [Line(source, ".)")]),
    ])
  let wrap = step("wrap_adjacent_non_whitespace_text_with")
  let prune = step("delete_text_nodes_with_singleton_empty_line")
  let clean = step("unwrap_if_no_child_meets_condition")
  let assert Ok(#(wrapped, _)) = wrap(V(section, "Section", [], [paragraph]))
  let assert Ok(#(pruned, _)) = prune(wrapped)
  let assert Ok(#(
    V(_, "Section", _, [V(_, "p", _, [V(_, "NoBreak", _, _)])]),
    _,
  )) = clean(pruned)
}

pub fn section_rejects_unwrapped_inline_content_test() {
  let check = step("check_section_blocks")
  list.each(
    [
      T(source, [Line(source, "words")]),
      V(source, "NoBreak", [], []),
      V(source, "UnrecognizedInline", [], []),
    ],
    fn(child) {
      let assert Error(core.DesugaringError(blame, _)) =
        check(V(section, "Section", [], [child]))
      assert blame == source
    },
  )
}

pub fn section_allows_blocks_and_wrapped_math_test() {
  let check = step("check_section_blocks")
  let tree =
    V(section, "Section", [], [
      V(source, "Image", [], []),
      T(source, [Line(source, " ")]),
      V(source, "OuterP", [], [V(source, "NoBreak", [], [])]),
    ])
  let assert Ok(#(result, [])) = check(tree)
  assert result == tree
}

fn strike(tag: String, text: String) {
  let tree = V(source, tag, [], [T(source, [Line(source, text)])])
  list.fold(pipeline.strikethrough_pipeline(), tree, fn(node, d) {
    let assert Ok(#(result, _)) = d.transform(node)
    result
  })
  |> apply_step("unescape_delimiters__outside")
  |> apply_step("concatenate_text_nodes")
  |> apply_step("delete_text_nodes_with_singleton_empty_line")
}

fn apply_step(tree, name) {
  let transform = step(name)
  let assert Ok(#(result, _)) = transform(tree)
  result
}

pub fn strike_phrases_test() {
  let assert V(
    _,
    "p",
    _,
    [
      V(_, "del", _, [T(_, [Line(_, "point blank")])]),
      T(_, [Line(_, ", ")]),
      V(_, "del", _, [T(_, [Line(_, "x")])]),
      T(_, [Line(_, ".")]),
    ],
  ) = strike("p", "~~point blank~~, ~~x~~.")
  let paragraph = strike("p", "~~point~~")
  let assert V(_, "Section", _, [V(_, "p", _, [V(_, "del", _, _)])]) =
    apply_step(
      V(section, "Section", [], [paragraph]),
      "unwrap_if_no_child_meets_condition",
    )
}

pub fn strike_literal_test() {
  list.each(
    [
      "~~ point blank~~",
      "~~point blank ~~",
      "~~ point ~~",
      "~~unpaired",
      "~~~~",
    ],
    fn(text) {
      let assert V(_, "p", _, [T(_, [Line(_, actual)])]) = strike("p", text)
      assert actual == text
    },
  )
  let assert V(_, "p", _, [T(_, [Line(_, "~~literal~~")])]) =
    strike("p", "\\~~literal\\~~")
  list.each(["Math", "MathBlock"], fn(tag) {
    let assert V(_, _, _, [T(_, [Line(_, "~~x~~")])]) = strike(tag, "~~x~~")
  })
}
