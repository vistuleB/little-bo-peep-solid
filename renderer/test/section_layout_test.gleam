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
