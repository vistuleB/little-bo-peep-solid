# Illustration review

## Chapter 3, batch 1

See the [size log](SVG_CLEANUP.md). Scratchpad sizes refer to the serialized SVG layer on disk. Bounds use canvas coordinates in pixels, with the origin at the upper left. They cover the artwork before clipping and exclude stroke thickness.

### Questions and observations

- [svg_ch3_0.5625_cloud.svg](images/svg_ch3_0.5625_cloud.svg) — The hidden artwork spans about 1,900 px on a 501 px canvas. It accounts for most of the source file.
- [svg_ch3_ch_empty_circle.svg](images/svg_ch3_ch_empty_circle.svg) — The cropped graph deliberately extends outside the frame. Kept the visible curve intact and parked the offscreen labels and point with the old graph. The large translucent white surround dims everything outside the highlighted point.
- [svg_ch3_ch_factory_function.svg](images/svg_ch3_ch_factory_function.svg) — Each outer lower dot had separate fill and outline paths. Combined them in the repeated segment definition here and in the companion nonfunction. The distinction between open and closed upper ends is intentional.
- [svg_ch3_ch_affine_linear_cloud.svg](images/svg_ch3_ch_affine_linear_cloud.svg) — The two photographs now use the same frame. The original axis strokes, slopes and captions remain separate.
- [svg_ch3_ch_quadratic_linear_constant_cloud.svg](images/svg_ch3_ch_quadratic_linear_constant_cloud.svg) — The minus sign in (−a₂)x² belongs inside the quadratic highlight, as explained in the text. Preserved it. The scratchpad reaches roughly 1,000 px left of the canvas.
- [svg_ch3_ch_a1_x1_cloud.svg](images/svg_ch3_ch_a1_x1_cloud.svg) — Spare objects extend almost 580 px below this 200 px canvas. The empty space on the right of both power clouds is preserved for margin placement.
- [svg_ch3_ch_a0_x0_cloud.svg](images/svg_ch3_ch_a0_x0_cloud.svg) — Parked an isolated dot of radius 0.01 px above the cloud. Its stroke made it visible as a tiny speck.
- [svg_ch3_ex_factory_roof_with_displacement_arrows.svg](images/svg_ch3_ex_factory_roof_with_displacement_arrows.svg) — Moved eight endpoint markers entirely outside the crop to the scratchpad. The remaining roof segments still clip to the graph.
- [svg_ch3_f_box_inverted.svg](images/svg_ch3_f_box_inverted.svg) — The pasted input and output patches reverse the original tube labels on purpose. The rough black borders are distinct strokes. Preserved both. Spare lettering and arrows extended beyond the lower right corner and above the canvas.
- [svg_ch3_ex_f_box_g_box.svg](images/svg_ch3_ex_f_box_g_box.svg) — Moved an off-canvas lettering fragment into the existing scratchpad.
- [svg_ch3_ex_f_circle_g_equals.svg](images/svg_ch3_ex_f_circle_g_equals.svg) — Two tiny dots in the tube and an unpainted diagonal are now in the scratchpad. Both copies of g share a glyph.
- [svg_ch3_3_3_grid_1.svg](images/svg_ch3_3_3_grid_1.svg) — Both 24 px grid icons grew by about 100 bytes after optimization. Kept their titles and descriptions because the difference between the two rises is part of the argument.
- [svg_ch3_ex_cosine_1000x.svg](images/svg_ch3_ex_cosine_1000x.svg) — All 24 red question marks use one definition. They stand in for the unknown graph in the exercise and are intentional.
- [svg_ch3_r_s_substitution_1_1.1em_cloud.svg](images/svg_ch3_r_s_substitution_1_1.1em_cloud.svg) — The scratchpad includes an earlier cloud and spare notation. Its bounds extend far above and below the 200 px canvas.
- [svg_first_victim_second_victim_1_1em.svg](images/svg_first_victim_second_victim_1_1em.svg) — The hidden layers preserve an alternate version of the two arrows and editable text. The visible labels are paths.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch3_0.5625_cloud.svg](images/svg_ch3_0.5625_cloud.svg) | 52,030 | -696…1208 | -246…369 |
| [svg_ch3_ch_empty_circle.svg](images/svg_ch3_ch_empty_circle.svg) | 32,446 | -755…654 | -1029…192 |
| [svg_ch3_ch_upper_semicircle.svg](images/svg_ch3_ch_upper_semicircle.svg) | 627 | 200…440 | -25…227 |
| [svg_ch3_ch_factory_function.svg](images/svg_ch3_ch_factory_function.svg) | 3,604 | 167…568 | -36…220 |
| [svg_ch3_factory_nonfunction.svg](images/svg_ch3_factory_nonfunction.svg) | 3,840 | 167…568 | -36…220 |
| [svg_ch3_ch_affine_linear_cloud.svg](images/svg_ch3_ch_affine_linear_cloud.svg) | 1,834 | -345…267 | -249…-10 |
| [svg_ch3_ch_quadratic_linear_constant_cloud.svg](images/svg_ch3_ch_quadratic_linear_constant_cloud.svg) | 14,261 | -1005…529 | -354…149 |
| [svg_ch3_ch_a1_x1_cloud.svg](images/svg_ch3_ch_a1_x1_cloud.svg) | 6,635 | -70…419 | -145…778 |
| [svg_ch3_ch_a0_x0_cloud.svg](images/svg_ch3_ch_a0_x0_cloud.svg) | 187 | 53…53 | 57…57 |
| [svg_ch3_ex_factory_roof_with_displacement_arrows.svg](images/svg_ch3_ex_factory_roof_with_displacement_arrows.svg) | 608 | -194…475 | 46…139 |
| [svg_ch3_f_box_inverted.svg](images/svg_ch3_f_box_inverted.svg) | 39,268 | 92…870 | -248…914 |
| [svg_ch3_ex_f_box_g_box.svg](images/svg_ch3_ex_f_box_g_box.svg) | 26,215 | 192…455 | -40…174 |
| [svg_ch3_ex_f_circle_g_equals.svg](images/svg_ch3_ex_f_circle_g_equals.svg) | 21,173 | 31…647 | -164…124 |
| [svg_ch3_r_s_substitution_1_1.1em_cloud.svg](images/svg_ch3_r_s_substitution_1_1.1em_cloud.svg) | 56,087 | -320…657 | -198…687 |
| [svg_first_victim_second_victim_1_1em.svg](images/svg_first_victim_second_victim_1_1em.svg) | 52,314 | -154…283 | -38…212 |

## Chapter 3, batch 2

### Questions and observations

- [svg_inner_outer_1_1em.svg](images/svg_inner_outer_1_1em.svg) — The scratchpad retains four alternate lettering treatments and the two labels that sat to the left of the canvas.
- [svg_ch3_ex_associativity_cloud.svg](images/svg_ch3_ex_associativity_cloud.svg) — The spare artwork spans roughly 2,100 × 1,981 px on a 550 × 200 px canvas. A pinprick below the bubble was also moved here.
- [svg_ch3_truth_be_said.svg](images/svg_ch3_truth_be_said.svg) — Largest cleanup candidate. The scratchpad contains two embedded PNGs (360 × 360 and 800 × 600) and accounts for about 93% of this file. Kept both for author review. Neither is in the optimized SVG.
- [svg_ch3_composition_icon_fence.svg](images/svg_ch3_composition_icon_fence.svg) — Five pickets now use one profile. The three inline icons retain their original viewBoxes and CSS sizing. Their descriptions add a few bytes.
- [svg_ch3_truth_be_said_right_first.svg](images/svg_ch3_truth_be_said_right_first.svg) — The six stages have separate layers in reading order. Three off-page color swatches and a stray segment below the frame are in the scratchpad. The large hidden draft includes “under construction” lettering.
- [svg_ch3_truth_be_said_left_first.svg](images/svg_ch3_truth_be_said_left_first.svg) — The second six-panel diagram has a similar hidden draft. The dashed oval in step 4 has a slightly different dash spacing, preserved to keep its pattern aligned.
- [svg_ch3_ex_x0_y0_step0.svg](images/svg_ch3_ex_x0_y0_step0.svg) — All four steps had a spare red curve above the canvas. It is now in each scratchpad. The hand-drawn axes, guides and lettering remain distinct.
- [svg_ch3_ex_x0_y0_step3.svg](images/svg_ch3_ex_x0_y0_step3.svg) — The magenta rectangle and two stray paths far below and left of the page are in the scratchpad. The short red extension at the upper left stays above the dashed guide.
- [svg_ch3_connection_x_6_again.svg](images/svg_ch3_connection_x_6_again.svg) — Two small black dots along the connector are separate circles with radii below 0.04 px. Moved them to the scratchpad along with a third off the page.
- [svg_ch3_connection_x_6_again_in_computation.svg](images/svg_ch3_connection_x_6_again_in_computation.svg) — The same two dots reappeared in the worked version. Both are now in the scratchpad.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_inner_outer_1_1em.svg](images/svg_inner_outer_1_1em.svg) | 46,681 | -143…284 | -53…209 |
| [svg_ch3_ex_associativity_cloud.svg](images/svg_ch3_ex_associativity_cloud.svg) | 25,125 | -421…1681 | -217…1764 |
| [svg_ch3_truth_be_said.svg](images/svg_ch3_truth_be_said.svg) | 302,961 | -520…1101 | -208…594 |
| [svg_ch3_truth_be_said_right_first.svg](images/svg_ch3_truth_be_said_right_first.svg) | 175,730 | 257…1419 | -367…1437 |
| [svg_ch3_truth_be_said_left_first.svg](images/svg_ch3_truth_be_said_left_first.svg) | 170,869 | 257…1419 | -367…1437 |
| [svg_ch3_ex_x0_y0_step0.svg](images/svg_ch3_ex_x0_y0_step0.svg) | 6,079 | 37…450 | -269…415 |
| [svg_ch3_ex_x0_y0_step1.svg](images/svg_ch3_ex_x0_y0_step1.svg) | 325 | -39…340 | -269…161 |
| [svg_ch3_ex_x0_y0_step2.svg](images/svg_ch3_ex_x0_y0_step2.svg) | 239 | 37…340 | -269…-147 |
| [svg_ch3_ex_x0_y0_step3.svg](images/svg_ch3_ex_x0_y0_step3.svg) | 3,524 | -328…340 | -269…1289 |
| [svg_ch3_connection_x_6_again.svg](images/svg_ch3_connection_x_6_again.svg) | 400 | -94…49 | -35…34 |
| [svg_ch3_connection_x_6_again_in_computation.svg](images/svg_ch3_connection_x_6_again_in_computation.svg) | 301 | 27…49 | 34…35 |
| [svg_ch3_connection_f_x_h.svg](images/svg_ch3_connection_f_x_h.svg) | 204 | 45…46 | -85…-85 |

## Chapter 4, batch 1

### Questions and observations

- [svg_ch4_ch_explanation1.svg](images/svg_ch4_ch_explanation1.svg) — Spare marks more than 2,300 px left of the canvas. Reused the same numeral 3 and minus sign across the two graphs.
- [svg_ch4_ch_explanation2.svg](images/svg_ch4_ch_explanation2.svg) — Spare artwork extends roughly 2,000 px to either side of the origin.
- [svg_ch4_ch_one_sided_tangent.svg](images/svg_ch4_ch_one_sided_tangent.svg) — One small off-page shape was part of the same path as the visible thought bubbles. Separated it into the scratchpad.
- [derivative_sketching_method_1_step_0.svg](images/derivative_sketching_method_1_step_0.svg) — All four method 1 files retain other stages and viewport guides. These dominate the editable file sizes. The scratchpads overlap the visible art when enabled.
- [derivative_sketching_method_1_step_3.svg](images/derivative_sketching_method_1_step_3.svg) — Removed a second painting of the same short red segment near the left endpoint.
- [derivative_sketching_method_2_step_1.svg](images/derivative_sketching_method_2_step_1.svg) — Both method 2 files retain the alternate step and its viewport guides.
- [svg_ch4_3x_plus_one_and_second_cloud.svg](images/svg_ch4_3x_plus_one_and_second_cloud.svg) — Kept the overlapping outlines with different paint.
- [svg_ch4_bendiness.svg](images/svg_ch4_bendiness.svg) — The two hidden copies of a 1,024 × 521 PNG now share one embedded reference. Neither placement ships in the optimized SVG. Keep this reference for future tracing?
- [svg_ch4_ch_convex_concave.svg](images/svg_ch4_ch_convex_concave.svg) — Both airplanes use one drawing. Two nearly transparent corner swatches, spare text and the alternate drawing are parked.
- [svg_ch4_ch_inflection_point.svg](images/svg_ch4_ch_inflection_point.svg) — Kept the two distinct strokes around the inflection label.
- [svg_ch4_ch_position_by_time_der_der.svg](images/svg_ch4_ch_position_by_time_der_der.svg) — Two spare graphs parked outside the acceleration plot.
- [svg_ch4_ch_position_by_time_der_cloud.svg](images/svg_ch4_ch_position_by_time_der_cloud.svg) — Large collection of spare artwork extending thousands of pixels in both directions. Worth reviewing before deletion.
- [svg_ch4_ch_position_by_time_tangent_v2.svg](images/svg_ch4_ch_position_by_time_tangent_v2.svg) — Spare artwork extends nearly 3,000 px to the left.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_ch_explanation1.svg](images/svg_ch4_ch_explanation1.svg) | 1,881 | -2755…-2359 | 208…348 |
| [svg_ch4_ch_explanation2.svg](images/svg_ch4_ch_explanation2.svg) | 5,752 | -1962…2085 | -1245…1129 |
| [svg_ch4_ch_one_sided_tangent.svg](images/svg_ch4_ch_one_sided_tangent.svg) | 4,945 | -156…137 | -230…269 |
| [derivative_sketching_method_1_step_0.svg](images/derivative_sketching_method_1_step_0.svg) | 226,240 | -210…640 | -46…1394 |
| [derivative_sketching_method_1_step_1.svg](images/derivative_sketching_method_1_step_1.svg) | 107,291 | 0…850 | 0…1440 |
| [derivative_sketching_method_1_step_2.svg](images/derivative_sketching_method_1_step_2.svg) | 161,948 | 0…850 | -482…958 |
| [derivative_sketching_method_1_step_3.svg](images/derivative_sketching_method_1_step_3.svg) | 208,031 | 0…850 | -1030…410 |
| [svg_ch4_ch_curve_to_sketch_cloud_cleaned.svg](images/svg_ch4_ch_curve_to_sketch_cloud_cleaned.svg) | 37,610 | -870…1869 | -432…842 |
| [derivative_sketching_method_2_step_1.svg](images/derivative_sketching_method_2_step_1.svg) | 155,585 | 0…1250 | 0…800 |
| [derivative_sketching_method_2_step_2.svg](images/derivative_sketching_method_2_step_2.svg) | 197,715 | 0…1250 | -429…371 |
| [svg_ch4_ch_constant_derivative_cloud.svg](images/svg_ch4_ch_constant_derivative_cloud.svg) | 76,184 | -898…1181 | -493…1376 |
| [derivative_units1_cloud.svg](images/derivative_units1_cloud.svg) | 30,177 | -1317…923 | -739…604 |
| [derivative_units2_cloud.svg](images/derivative_units2_cloud.svg) | 31,336 | -795…1977 | -617…522 |
| [svg_ch4_bendiness.svg](images/svg_ch4_bendiness.svg) | 473,508 | -148…798 | -849…-41 |
| [svg_ch4_ch_convex_concave.svg](images/svg_ch4_ch_convex_concave.svg) | 91,481 | -36…550 | -286…361 |
| [svg_ch4_ch_position_by_time_der_der.svg](images/svg_ch4_ch_position_by_time_der_der.svg) | 18,269 | -621…433 | -435…201 |
| [svg_ch4_ch_position_by_time_der_cloud.svg](images/svg_ch4_ch_position_by_time_der_cloud.svg) | 177,902 | -1983…3222 | -981…2239 |
| [svg_ch4_ch_position_by_time_tangent_v2.svg](images/svg_ch4_ch_position_by_time_tangent_v2.svg) | 16,329 | -2966…401 | -671…805 |
| [svg_ch4_ch_units_cancellation_cloud.svg](images/svg_ch4_ch_units_cancellation_cloud.svg) | 2,544 | -106…750 | 262…407 |
