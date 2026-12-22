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

## Chapter 4, batch 2

### Questions and observations

- [svg_ch4_missing_units_v4.svg](images/svg_ch4_missing_units_v4.svg) — Removed the duplicate set of axes in the top left panel. Each strip now has a layer with three named groups. Both versions retain the two taller vertical axes in row k. The artwork spells kilowatts “kw” throughout row j. Should that become “kW” in both figures?
- [svg_ch4_missing_units_solution_v4.svg](images/svg_ch4_missing_units_solution_v4.svg) — Moved a stray magenta line at the far right of row f into the scratchpad. Removed the duplicate axes as in the question. The unit labels and axes use shared definitions.
- [how_many_bumps_highlights_v2.svg](images/how_many_bumps_highlights_v2.svg) — Two pairs of dashed highlights have slightly different stroke weights and dash lengths. Kept both. Alternate labels, arrows and graph drafts account for most of this file.
- [how_many_bumps_derivative_v2.svg](images/how_many_bumps_derivative_v2.svg) — Kept the alternate labels and full-strength curve in the scratchpad.
- [from_yaml__many_bumps_soln1.svg](images/from_yaml__many_bumps_soln1.svg) — The six maxima and five minima are numbered separately. Matching highlights and number discs share definitions.
- [svg_ch4_ex_position_by_time_find_the_order.svg](images/svg_ch4_ex_position_by_time_find_the_order.svg) — The S curve has different gaps for tick labels. The bowl and peak share their grid here and in the answer.
- [svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg](images/svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg) — Most of this file is spare artwork beyond the thought bubble. The four visible ovals share one definition.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_missing_units_v4.svg](images/svg_ch4_missing_units_v4.svg) | 56,344 | -1016…1762 | -682…1560 |
| [svg_ch4_missing_units_solution_v4.svg](images/svg_ch4_missing_units_solution_v4.svg) | 56,232 | -1016…1762 | -682…1560 |
| [how_many_bumps_statement.svg](images/how_many_bumps_statement.svg) | 3,268 | 10…370 | 35…225 |
| [how_many_bumps_highlights_v2.svg](images/how_many_bumps_highlights_v2.svg) | 140,120 | 18…400 | -236…326 |
| [how_many_bumps_derivative_v2.svg](images/how_many_bumps_derivative_v2.svg) | 74,931 | -220…407 | -146…421 |
| [from_yaml__many_bumps_statement.svg](images/from_yaml__many_bumps_statement.svg) | 2,505 | 10…710 | 26…194 |
| [from_yaml__many_bumps_soln1.svg](images/from_yaml__many_bumps_soln1.svg) | 3,607 | -394…577 | 268…504 |
| [svg_ch4_ex_position_by_time_find_the_order_first_pair_v2.svg](images/svg_ch4_ex_position_by_time_find_the_order_first_pair_v2.svg) | 33,911 | 69…1039 | -212…209 |
| [svg_ch4_ex_position_by_time_find_the_order_second_pair_v2.svg](images/svg_ch4_ex_position_by_time_find_the_order_second_pair_v2.svg) | 15,564 | -284…983 | 6…373 |
| [svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg](images/svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg) | 58,744 | -445…1113 | -148…906 |

## Chapter 4a, batch 1

### Questions and observations

- [svg_ch4_cosine_curves.svg](images/svg_ch4_cosine_curves.svg) — Moved four color swatches above the graph to the scratchpad.
- [svg_ch4_cosine_curves_blue_red_only_v2.svg](images/svg_ch4_cosine_curves_blue_red_only_v2.svg) — The hidden earlier version and spare artwork occupy roughly 400 KB. The visible handwritten estimates, including the question marks, are unchanged.
- [svg_ch4_cosine_curves_two_dimensional_vel.svg](images/svg_ch4_cosine_curves_two_dimensional_vel.svg) — Removed dangling glyph references from the hidden draft. Their target shapes were missing from the original SVG.
- [svg_ch4_cosine_curves_tangent_velocity_cloud.svg](images/svg_ch4_cosine_curves_tangent_velocity_cloud.svg) — The hidden draft also had broken glyph references. Removed those references and kept the available artwork.
- [svg_ch4_cosine_curves_unit_circle.svg](images/svg_ch4_cosine_curves_unit_circle.svg) — This figure and the three related unit-circle diagrams each traced the full circumference twice. Replaced each pair with one circle at the original stroke width.
- [svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg](images/svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg) — Kept the dimension marks at 1% opacity under the stronger marks. They are offset slightly. Are these vestiges of an earlier placement?
- [svg_ch4_cosine_curves_rolling_wheel.svg](images/svg_ch4_cosine_curves_rolling_wheel.svg) — The 13 frames now share one drawing. This aligns the positive 1 label in frame 6, previously offset by 1.52 px. All four colors now use a 3.2 px radius across all 13 frames.
- [svg_ch4_ex_one_particle_interval_subdivision.svg](images/svg_ch4_ex_one_particle_interval_subdivision.svg) — Much of the file is spare material. The visible labels and alternating bars are preserved.
- [svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg](images/svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg) — Removed hidden blue curve path42, which extended about 18,065 px above the canvas.
- [svg_ch4_circle_at_2_4_p1white_inline.svg](images/svg_ch4_circle_at_2_4_p1white_inline.svg) — All twelve inline particles keep their original 20 by 20 viewBox and no fixed dimensions. Titles and descriptions increase the size of these small files.
- [svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg](images/svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg) — The scratchpad accounts for about 265 KB. The visible ray shares whole, half and tenth tick definitions.
- [svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg](images/svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg) — The repeated equals signs, radicals and final digit 5 share definitions. Each radical and its bar form a group.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_cosine_curves.svg](images/svg_ch4_cosine_curves.svg) | 448 | 623…791 | -102…-6 |
| [svg_ch4_cosine_curves_blue_red_only_v2.svg](images/svg_ch4_cosine_curves_blue_red_only_v2.svg) | 408,888 | -423…1501 | -454…742 |
| [svg_ch4_cosine_curves_cresting.svg](images/svg_ch4_cosine_curves_cresting.svg) | 115,920 | -432…1330 | -163…617 |
| [svg_ch4_cosine_curves_two_dimensional_vel.svg](images/svg_ch4_cosine_curves_two_dimensional_vel.svg) | 36,954 | -198…506 | -173…374 |
| [svg_ch4_cosine_curves_tangent_velocity_cloud.svg](images/svg_ch4_cosine_curves_tangent_velocity_cloud.svg) | 252,290 | -899…1574 | -918…1366 |
| [svg_ch4_cosine_curves_unit_circle.svg](images/svg_ch4_cosine_curves_unit_circle.svg) | 25,305 | -353…1321 | -496…1413 |
| [svg_ch4_cosine_curves_unit_circle_position_vectors.svg](images/svg_ch4_cosine_curves_unit_circle_position_vectors.svg) | 39,723 | -353…532 | -496…470 |
| [svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg](images/svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg) | 43,262 | -353…1000 | -496…470 |
| [svg_ch4_cosine_curves_vector_illustration_cloud.svg](images/svg_ch4_cosine_curves_vector_illustration_cloud.svg) | 21,663 | -274…955 | -362…1367 |
| [svg_ch4_cosine_curves_unit_circle_equality.svg](images/svg_ch4_cosine_curves_unit_circle_equality.svg) | 144,950 | -293…1531 | -496…1287 |
| [svg_ch4_cosine_curves_verified_v2.svg](images/svg_ch4_cosine_curves_verified_v2.svg) | 209,680 | 285…1736 | -454…742 |
| [svg_ch4_cosine_curves_rolling_wheel.svg](images/svg_ch4_cosine_curves_rolling_wheel.svg) | 24,194 | -72…1144 | -68…544 |
| [svg_ch4_ex_one_particle_at_1.svg](images/svg_ch4_ex_one_particle_at_1.svg) | 79,425 | -269…1154 | -453…578 |
| [svg_ch4_ex_one_particle_interval_subdivision.svg](images/svg_ch4_ex_one_particle_interval_subdivision.svg) | 184,323 | -269…1154 | -219…578 |
| [svg_ch4_one_particle_speed_equals_time_cloud.svg](images/svg_ch4_one_particle_speed_equals_time_cloud.svg) | 133,768 | -214…674 | -306…718 |
| [1d_blue_yellow_particles.svg](images/1d_blue_yellow_particles.svg) | 110,835 | -71…305 | -120…153 |
| [1d_blue_yellow_particles_with_velocities.svg](images/1d_blue_yellow_particles_with_velocities.svg) | 165,350 | -212…312 | -88…213 |
| [svg_ch4_three_one_dimensional_particles_blue_yellow_v2.svg](images/svg_ch4_three_one_dimensional_particles_blue_yellow_v2.svg) | 107,883 | -315…875 | -200…537 |
| [svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg](images/svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg) | 51,198 | -824…1330 | Not remeasured |
| [svg_ch4_circle_at_2_4.svg](images/svg_ch4_circle_at_2_4.svg) | 3,581 | -57…461 | -227…314 |
| [svg_ch4_circle_at_2_4_with_some_vectors_cloud.svg](images/svg_ch4_circle_at_2_4_with_some_vectors_cloud.svg) | 147,969 | -665…1455 | -625…944 |
| [svg_ch4_circle_at_2_4_white_version.svg](images/svg_ch4_circle_at_2_4_white_version.svg) | 4,152 | -296…261 | -148…252 |
| [svg_ch4_circle_at_2_4_black_version.svg](images/svg_ch4_circle_at_2_4_black_version.svg) | 16,939 | 223…820 | -148…164 |
| [svg_ch4_ex_circle_at_2_4_position_equals_velocity_cloud.svg](images/svg_ch4_ex_circle_at_2_4_position_equals_velocity_cloud.svg) | 34,059 | -136…517 | -180…268 |
| [svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg](images/svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg) | 265,087 | -899…744 | -174…613 |
| [svg_ch4_circle_at_2_4_UNO_flat_half_line.svg](images/svg_ch4_circle_at_2_4_UNO_flat_half_line.svg) | 17,511 | 247…551 | -123…25 |
| [svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg](images/svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg) | 74,502 | -257…583 | -132…748 |
| [svg_ch4_circle_at_2_4_solution_curves.svg](images/svg_ch4_circle_at_2_4_solution_curves.svg) | 103,936 | -306…1000 | 40…736 |

## Chapter 4a, batch 2

### Questions and observations

- [svg_ch4_cosine_for_eta_with_yellow.svg](images/svg_ch4_cosine_for_eta_with_yellow.svg) — The yellow band and red curve are on separate layers. Earlier drafts remain in the scratchpad.
- [svg_ch4_cosine_for_eta_11_noticed.svg](images/svg_ch4_cosine_for_eta_11_noticed.svg) — Nine paths in the pointing marks were painted twice. Kept one copy of each. The hidden alternatives include several versions of the annotation near eleven.
- [svg_ch4_cosine_for_eta_counting_quarter_turns.svg](images/svg_ch4_cosine_for_eta_counting_quarter_turns.svg) — Preserved the handwritten quarter-turn counts and their colored backgrounds. The scratchpad contains earlier labels and pointers.
- [svg_ch4_5_euler_position_vectors.svg](images/svg_ch4_5_euler_position_vectors.svg) — Replaced two superimposed sets of arcs with one unit circle here and in eleven other diagrams. Removed a duplicate green disk here and in the velocity diagram.
- [svg_ch4_5_euler_after_10_10th.svg](images/svg_ch4_5_euler_after_10_10th.svg) — The same dashed blue position was painted twice in four versions of this diagram. Each now has one copy. The five 72-degree labels reuse their digit and degree outlines.
- [svg_ch4_5_euler_after_4_10th_b.svg](images/svg_ch4_5_euler_after_4_10th_b.svg) — Largest scratchpad in this batch, about 335 KB. It extends well to the right of the page.
- [svg_ch4_5_euler_after_100_100th_blur.svg](images/svg_ch4_5_euler_after_100_100th_blur.svg) — The 505 dashed outlines now use five shared circle definitions. The two related point diagrams also reuse markers by color and size.
- [svg_ch4_5_euler_after_100_100th_zoomed.svg](images/svg_ch4_5_euler_after_100_100th_zoomed.svg) — The magnified blue positions show hundredths and the orange positions show tenths. The six black ellipsis dots retain their individual transforms.
- [svg_ch4_5_euler_spiral_figure.svg](images/svg_ch4_5_euler_spiral_figure.svg) — The hidden artwork extends more than 1,300 units beyond the page origin. Kept the five visible spirals at their original precision.
- [svg_ch4_5_euler_one_dimensional.svg](images/svg_ch4_5_euler_one_dimensional.svg) — Parked the spare number lines and other off-page artwork in the scratchpad. The optimized drawing fell from 66,302 to 5,359 bytes.
- [svg_ch4_17_position_vectors.svg](images/svg_ch4_17_position_vectors.svg) — Particle 9 had a second disk and a live text label over the outlined numeral. Kept the outlined version to match the other sixteen particles.
- [svg_ch4_17_paths.svg](images/svg_ch4_17_paths.svg) — Preserved the mask over the spiral paths. Each numbered disk is grouped with its numeral.
- [svg_ch4_17_actual_functions.svg](images/svg_ch4_17_actual_functions.svg) — The numbered disks in both wave plots retain live Baskerville text. The seven inline symbols retain their outlined numerals and 0.9em height.
- [svg_ch4_17_other_start_paths.svg](images/svg_ch4_17_other_start_paths.svg) — The red and blue overpainting is intentional. Particle 14 and particle 1 each reuse their respective path for the highlight.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_cosine_for_eta_with_yellow.svg](images/svg_ch4_cosine_for_eta_with_yellow.svg) | 133,750 | 377…1209 | -228…69 |
| [svg_ch4_cosine_for_eta_11_noticed.svg](images/svg_ch4_cosine_for_eta_11_noticed.svg) | 287,970 | -236…1427 | -467…540 |
| [svg_ch4_cosine_for_eta_counting_quarter_turns.svg](images/svg_ch4_cosine_for_eta_counting_quarter_turns.svg) | 197,480 | -236…1427 | -467…540 |
| [svg_ch4_5_euler_position_vectors.svg](images/svg_ch4_5_euler_position_vectors.svg) | 32,986 | -353…391 | -192…370 |
| [svg_ch4_5_euler_after_1_10th.svg](images/svg_ch4_5_euler_after_1_10th.svg) | 427 | -954…191 | -320…320 |
| [svg_ch4_5_euler_after_2_10th.svg](images/svg_ch4_5_euler_after_2_10th.svg) | 19,317 | 229…757 | -2…562 |
| [svg_ch4_5_euler_after_10_10th.svg](images/svg_ch4_5_euler_after_10_10th.svg) | 16,292 | 18…742 | 251…681 |
| [svg_ch4_5_euler_after_5_10th.svg](images/svg_ch4_5_euler_after_5_10th.svg) | 19,923 | -944…751 | -360…681 |
| [svg_ch4_5_euler_after_4_10th.svg](images/svg_ch4_5_euler_after_4_10th.svg) | 1,146 | -944…619 | -360…280 |
| [svg_ch4_5_euler_after_4_10th_b.svg](images/svg_ch4_5_euler_after_4_10th_b.svg) | 335,360 | -320…2215 | -267…681 |
| [svg_ch4_5_euler_after_100_100th_blur.svg](images/svg_ch4_5_euler_after_100_100th_blur.svg) | 427 | -944…201 | -360…280 |
| [svg_ch4_5_euler_after_100_100th_zoomed.svg](images/svg_ch4_5_euler_after_100_100th_zoomed.svg) | 4,519 | 298…318 | -279…-254 |
| [svg_ch4_5_euler_spiral_figure.svg](images/svg_ch4_5_euler_spiral_figure.svg) | 36,024 | -1343…1455 | -1208…770 |
| [svg_ch4_5_euler_final_graph.svg](images/svg_ch4_5_euler_final_graph.svg) | 9,107 | 427…851 | -31…267 |
| [svg_ch4_5_euler_one_dimensional.svg](images/svg_ch4_5_euler_one_dimensional.svg) | 67,685 | -272…1151 | -455…575 |
| [svg_ch4_5_euler_hearts_left.svg](images/svg_ch4_5_euler_hearts_left.svg) | 66,670 | -178…862 | -572…761 |
| [svg_ch4_5_euler_hearts_right.svg](images/svg_ch4_5_euler_hearts_right.svg) | 46,812 | -285…693 | -172…504 |
| [svg_ch4_17_position_vectors.svg](images/svg_ch4_17_position_vectors.svg) | 34,649 | -353…1321 | -496…1413 |
| [svg_ch4_17_velocity_vector_1.svg](images/svg_ch4_17_velocity_vector_1.svg) | 32,246 | -353…532 | -192…370 |
| [svg_ch4_17_velocity_vector_1_cloud.svg](images/svg_ch4_17_velocity_vector_1_cloud.svg) | 28,821 | -484…1022 | -71…887 |
| [svg_ch4_17_paths.svg](images/svg_ch4_17_paths.svg) | 65,128 | -266…959 | -642…453 |
| [svg_ch4_17_other_start.svg](images/svg_ch4_17_other_start.svg) | 180 | 485…487 | 206…208 |
| [svg_ch4_17_other_start_paths.svg](images/svg_ch4_17_other_start_paths.svg) | 15,388 | 257…600 | 924…1073 |

## Bootcamps 1 and 2

### Questions and observations

- [svg_bt1_bt_empty_set_cloud.svg](images/svg_bt1_bt_empty_set_cloud.svg) — The two empty-set symbols match the MathJax italic phi outline (U+1D719). The surrounding text uses `\varnothing`. Should the illustration use that symbol too? Preserved the original shapes.
- [svg_bt2_bt_10_to_the_minus_0_cloud.svg](images/svg_bt2_bt_10_to_the_minus_0_cloud.svg) — Moved a thin stray arc just outside the upper bubble to the scratchpad. Preserved the blank lower portion of the 530 × 380 canvas.
- [svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg](images/svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg) — An off-page copy of the equation was part of the same path as the visible equation. It is now separate in the scratchpad.
- [svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg](images/svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg) — Two tiny strokes on the small bubble are now in the scratchpad.
- [svg_bt2_bt_ten_to_the_minus_5_cloud.svg](images/svg_bt2_bt_ten_to_the_minus_5_cloud.svg) — The fourth arrow points upward and the 4 is upside down. Preserved the original orientation. The five arrow labels remain live text.
- [svg_start_end_proof.svg](images/svg_start_end_proof.svg) — Separated the four equation rows and the start and end arrows. The rows reuse MathJax glyphs.
- [svg_laws_exp.svg](images/svg_laws_exp.svg) — Consolidated 53 STIX glyph definitions into 15 distinct outlines. The 231 flowers already shared one drawing.
- [svg_bt2_ex_equation_addition_cloud.svg](images/svg_bt2_ex_equation_addition_cloud.svg) — Moved a miniature copy of the second equation near the opening parenthesis into the scratchpad along with the off-page bubble drafts.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_bt1_bt_empty_set_cloud.svg](images/svg_bt1_bt_empty_set_cloud.svg) | 12,304 | -300…602 | -247…772 |
| [svg_base_exponent.svg](images/svg_base_exponent.svg) | 5,350 | 90…531 | -143…-22 |
| [svg_bt2_bt_alert_cloud.svg](images/svg_bt2_bt_alert_cloud.svg) | 10,669 | -838…99 | -205…376 |
| [svg_bt2_bt_10_to_the_minus_0_cloud.svg](images/svg_bt2_bt_10_to_the_minus_0_cloud.svg) | 19,080 | -85…324 | -141…51 |
| [svg_bt2_bt_ten_to_the_3_times_ten_to_the_6_cloud.svg](images/svg_bt2_bt_ten_to_the_3_times_ten_to_the_6_cloud.svg) | 216 | 236…256 | 104…106 |
| [svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg](images/svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg) | 19,249 | -250…264 | -73…315 |
| [svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg](images/svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg) | 214 | 57…57 | 44…44 |
| [svg_one_blue_one_image_equation.svg](images/svg_one_blue_one_image_equation.svg) | 2,011 | 3…66 | -43…94 |
| [svg_two_blue_one_image_equation.svg](images/svg_two_blue_one_image_equation.svg) | 2,011 | 3…66 | -43…94 |
| [svg_bt2_bt_ten_to_the_minus_5_cloud.svg](images/svg_bt2_bt_ten_to_the_minus_5_cloud.svg) | 32,488 | -300…796 | -141…228 |
| [svg_bt2_ex_equation_addition_cloud.svg](images/svg_bt2_ex_equation_addition_cloud.svg) | 37,389 | -670…986 | -326…1047 |

## Trigonometry I, batch 1

### Questions and observations

- [svg_ch5_ch_cosine_and_sine_@-3_v2.svg](images/svg_ch5_ch_cosine_and_sine_@-3_v2.svg) and [svg_ch5_ch_unit_circle_@-3_smaller.svg](images/svg_ch5_ch_unit_circle_@-3_smaller.svg) — Both mark sin(−3) as approximately −0.2. The handwritten note gives −0.1411…, which rounds to −0.1 to one decimal place. Kept the rough graphical reading.
- [svg_ch5_ch_unit_circle_with_new_definition.svg](images/svg_ch5_ch_unit_circle_with_new_definition.svg) — The layer named “display:none” was visible and “body” was hidden. Kept the visible diagram and parked the alternate in the scratchpad.
- [svg_ch5_ch_identity_explanations.svg](images/svg_ch5_ch_identity_explanations.svg) and [svg_ch5_ch_identity_explanations_more.svg](images/svg_ch5_ch_identity_explanations_more.svg) — Shared the repeated grids and axes within each file. Preserved the “drawn off circ.” annotations and the alternate layouts. The second scratchpad is the largest of this batch.
- [svg_ch5_ch_radian_definition_90_degrees_is.svg](images/svg_ch5_ch_radian_definition_90_degrees_is.svg) — Two outlines are painted twice, once with a near-white stroke and once without it. Preserved the contrasting underlay and shared the paths.
- [svg_ch5_ch_main_angles_two_equilateral_triangles.svg](images/svg_ch5_ch_main_angles_two_equilateral_triangles.svg), [svg_ch5_ch_main_angles_second.svg](images/svg_ch5_ch_main_angles_second.svg), [svg_ch5_ch_main_angles_third.svg](images/svg_ch5_ch_main_angles_third.svg) — Hidden artwork extends to y = 2,004. Kept for review.
- [svg_ch5_ch_scaling_circle_r.svg](images/svg_ch5_ch_scaling_circle_r.svg) — Moved the off-page projection and lettering at the far left to the scratchpad.

Compared both source and default SVGO renders at 2× with resvg. Rounded freehand paths in the five graphs and circles from x = 1/2 through x = −η. Kept precision for font outlines and transformed geometry.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ch_cosine_and_sine.svg](images/svg_ch5_ch_cosine_and_sine.svg) | 10,017 | 395…865 | -142…289 |
| [svg_ch5_ch_cosine_and_sine_@0.5_v2.svg](images/svg_ch5_ch_cosine_and_sine_@0.5_v2.svg) | 48,372 | -77…837 | -93…514 |
| [svg_ch5_ch_unit_circle_@0.5_smaller_v2.svg](images/svg_ch5_ch_unit_circle_@0.5_smaller_v2.svg) | 135,050 | -444…981 | -273…522 |
| [svg_ch5_ch_cosine_and_sine_@-3_v2.svg](images/svg_ch5_ch_cosine_and_sine_@-3_v2.svg) | 27,019 | -344…865 | -142…514 |
| [svg_ch5_ch_unit_circle_@-3_smaller.svg](images/svg_ch5_ch_unit_circle_@-3_smaller.svg) | 52,406 | 77…981 | -127…408 |
| [svg_ch5_ch_cosine_and_sine_@minus_eta_v2.svg](images/svg_ch5_ch_cosine_and_sine_@minus_eta_v2.svg) | 50,099 | -344…811 | -142…514 |
| [svg_ch5_ch_unit_circle_with_new_definition.svg](images/svg_ch5_ch_unit_circle_with_new_definition.svg) | 104,063 | -306…1203 | -296…815 |
| [svg_ch5_ch_unit_circle_with_sin_and_cos_particles.svg](images/svg_ch5_ch_unit_circle_with_sin_and_cos_particles.svg) | 164,865 | -446…1063 | -296…815 |
| [svg_ch5_ch_unit_circle_with_sincos_particle.svg](images/svg_ch5_ch_unit_circle_with_sincos_particle.svg) | 129,532 | -446…1063 | -296…815 |
| [svg_ch5_ch_unit_circle_with_four_particles.svg](images/svg_ch5_ch_unit_circle_with_four_particles.svg) | 123,313 | -489…1073 | -362…881 |
| [svg_ch5_ch_four_curves.svg](images/svg_ch5_ch_four_curves.svg) | 30,761 | 435…1027 | -242…389 |
| [svg_ch5_ch_identity_explanations.svg](images/svg_ch5_ch_identity_explanations.svg) | 238,887 | -501…1940 | -458…1344 |
| [svg_ch5_ch_identity_explanations_more.svg](images/svg_ch5_ch_identity_explanations_more.svg) | 466,045 | -963…1940 | -978…1344 |
| [svg_ch5_ch_radian_definition_radius_1.svg](images/svg_ch5_ch_radian_definition_radius_1.svg) | 10,755 | 26…526 | -12…316 |
| [svg_ch5_ch_radian_definition_90_degrees_is.svg](images/svg_ch5_ch_radian_definition_90_degrees_is.svg) | 9,011 | 142…523 | -75…324 |
| [svg_ch5_ch_radian_definition_90_imprint.svg](images/svg_ch5_ch_radian_definition_90_imprint.svg) | 2,719 | 80…299 | -63…213 |
| [svg_ch5_ch_radian_definition_45_imprint.svg](images/svg_ch5_ch_radian_definition_45_imprint.svg) | 4,731 | 80…300 | -203…213 |
| [svg_ch5_ch_x_displacement_and_x_radians.svg](images/svg_ch5_ch_x_displacement_and_x_radians.svg) | 39,142 | -463…1060 | -70…623 |
| [svg_ch5_ch_x_displacement_and_x_radians_displacement_definition.svg](images/svg_ch5_ch_x_displacement_and_x_radians_displacement_definition.svg) | 30,840 | 210…1055 | -70…445 |
| [svg_ch_ch_x_displacement_and_x_radians_radian_definition.svg](images/svg_ch_ch_x_displacement_and_x_radians_radian_definition.svg) | 31,242 | 221…1055 | -140…573 |
| [svg_ch5_ch_etaOver2_example_displacement_version.svg](images/svg_ch5_ch_etaOver2_example_displacement_version.svg) | 11,793 | 107…755 | 85…460 |
| [svg_ch5_ch_etaOver2_example_angle_version.svg](images/svg_ch5_ch_etaOver2_example_angle_version.svg) | 11,922 | 107…755 | 66…460 |
| [svg_ch5_ch_main_angles_first.svg](images/svg_ch5_ch_main_angles_first.svg) | 71,865 | 52…637 | -519…1021 |
| [svg_ch5_ch_main_angles_two_equilateral_triangles.svg](images/svg_ch5_ch_main_angles_two_equilateral_triangles.svg) | 72,792 | -328…574 | 26…2004 |
| [svg_ch5_ch_main_angles_second.svg](images/svg_ch5_ch_main_angles_second.svg) | 110,670 | -53…870 | -54…2004 |
| [svg_ch5_ch_main_angles_third.svg](images/svg_ch5_ch_main_angles_third.svg) | 116,087 | -249…870 | -54…2004 |
| [svg_ch5_ch_scaling_circle_1.svg](images/svg_ch5_ch_scaling_circle_1.svg) | 524 | 212…324 | 98…173 |
| [svg_ch5_ch_scaling_circle_r.svg](images/svg_ch5_ch_scaling_circle_r.svg) | 9,675 | -494…334 | 62…173 |
| [svg_ch5_ch_triangle_sequence_1.svg](images/svg_ch5_ch_triangle_sequence_1.svg) | 13,564 | -287…421 | -229…750 |
| [svg_ch5_ch_triangle_sequence_2.svg](images/svg_ch5_ch_triangle_sequence_2.svg) | 19,190 | -268…322 | -190…506 |
| [svg_ch5_ch_triangle_sequence_rebranded.svg](images/svg_ch5_ch_triangle_sequence_rebranded.svg) | 37,217 | -440…661 | -177…356 |

## Trigonometry I, batch 2

### Questions and observations

- [svg_ch5_ch_relationships_of_note.svg](images/svg_ch5_ch_relationships_of_note.svg) and [svg_ch5_ch_relationships_of_note_triangle_version.svg](images/svg_ch5_ch_relationships_of_note_triangle_version.svg) — Kept the two visible flower borders. The hidden layouts contained 337 and 133 expanded flower copies respectively. Each file now uses a separate shared definition for its draft flowers. Removed duplicate IDs shared by the drafts and visible definitions.
- [svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg) — Alternate artwork extends to x = 1,142 on a 300-pixel canvas. Preserved the original freehand precision here and in the related horizontal and full-circle drawings.
- [svg_ch5_ex_big_snail_quad.svg](images/svg_ch5_ex_big_snail_quad.svg) through [svg_ch5_ex_big_snail_quad_purple_angle_2.svg](images/svg_ch5_ex_big_snail_quad_purple_angle_2.svg) — Construction material in the scratchpads reaches x = 1,180 on 400-pixel canvases.
- [svg_ch5_ex_11_over_7_longhand_eloise.svg](images/svg_ch5_ex_11_over_7_longhand_eloise.svg) through [svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg) — Repeated draft material above the page remains in the individual scratchpads. Two off-page circles in [svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg) were moved there too.
- [svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg](images/svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg) and [svg_ch5_ex_big_division.svg](images/svg_ch5_ex_big_division.svg) — Separated repeated numerals into shared outlines. The 6 and 9 have the same bounding dimensions but different counters. Checked both against the originals. The final remainder in the large division is 359 thousandths.

Compared both the editable and default SVGO versions with their predecessors at 2× using resvg. Kept extra precision on curves, dashes and small lettering where needed.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ch_relationships_of_note.svg](images/svg_ch5_ch_relationships_of_note.svg) | 60,049 | -664…1492 | -326…426 |
| [svg_ch5_ch_relationships_of_note_triangle_version.svg](images/svg_ch5_ch_relationships_of_note_triangle_version.svg) | 59,081 | -780…679 | -424…497 |
| [svg_ch5_ch_example_multiplications_1.svg](images/svg_ch5_ch_example_multiplications_1.svg) | 13,067 | -476…375 | -242…497 |
| [svg_ch5_ch_example_multiplications_2.svg](images/svg_ch5_ch_example_multiplications_2.svg) | 33,793 | -459…327 | -40…657 |
| [svg_ch5_ch_missing_arrows_veiled.svg](images/svg_ch5_ch_missing_arrows_veiled.svg) | 41,811 | -133…366 | -374…350 |
| [svg_ch5_ch_missing_arrows_unveiled.svg](images/svg_ch5_ch_missing_arrows_unveiled.svg) | 31,644 | 132…366 | -109…350 |
| [svg_ch5_ex_0_2_radians_guess.svg](images/svg_ch5_ex_0_2_radians_guess.svg) | 826 | -215…-71 | -76…168 |
| [svg_ch5_ex_0_2_radians_guess_answer.svg](images/svg_ch5_ex_0_2_radians_guess_answer.svg) | 4,286 | -329…342 | -166…318 |
| [svg_ch5_ex_P_in_terms_of_ADEphi_v2.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_v2.svg) | 32,833 | -82…333 | -348…399 |
| [svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg) | 61,832 | -241…1142 | -348…526 |
| [svg_ch5_ex_big_snail.svg](images/svg_ch5_ex_big_snail.svg) | 1,287 | -507…8 | 267…544 |
| [svg_ch5_ex_big_snail_quad.svg](images/svg_ch5_ex_big_snail_quad.svg) | 20,895 | -165…1180 | -169…404 |
| [svg_ch5_ex_big_snail_quad_four_parts.svg](images/svg_ch5_ex_big_snail_quad_four_parts.svg) | 22,015 | -286…1014 | -169…650 |
| [svg_ch5_ex_big_snail_quad_purple_angle_1.svg](images/svg_ch5_ex_big_snail_quad_purple_angle_1.svg) | 23,848 | -286…1180 | -169…466 |
| [svg_ch5_ex_big_snail_quad_purple_angle_2.svg](images/svg_ch5_ex_big_snail_quad_purple_angle_2.svg) | 23,705 | -286…1014 | -169…533 |
| [svg_ch5_ex_11_over_7_longhand_eloise.svg](images/svg_ch5_ex_11_over_7_longhand_eloise.svg) | 24,456 | 4…446 | -285…-99 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg) | 49,243 | -303…446 | -285…183 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_2a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_2a.svg) | 26,203 | 4…446 | -285…-16 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_2b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_2b.svg) | 24,456 | 4…446 | -285…-99 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_3a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_3a.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_3b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_3b.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_4.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_4.svg) | 26,552 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_5.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_5.svg) | 24,733 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_6a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_6a.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_6b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_6b.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_7.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_7.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg) | 24,602 | 4…446 | -285…-7 |
| [svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg](images/svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg) | 24,457 | 4…446 | -294…-108 |
| [svg_ch5_ex_big_division.svg](images/svg_ch5_ex_big_division.svg) | 37,679 | -174…853 | -295…737 |
| [svg_ch5_ex_big_division_inside_1.svg](images/svg_ch5_ex_big_division_inside_1.svg) | 37,537 | -174…853 | -295…21 |
| [svg_ch5_ex_big_division_inside_2.svg](images/svg_ch5_ex_big_division_inside_2.svg) | 37,537 | -174…853 | -295…21 |

## Trigonometry I, batch 3

### Questions and observations

- [svg_ch5_ex_big_division_inside_4b.svg](images/svg_ch5_ex_big_division_inside_4b.svg) through [svg_ch5_ex_big_division_inside_8remainder.svg](images/svg_ch5_ex_big_division_inside_8remainder.svg) — Reused numeral outlines in the division by 777. Kept the colored overprints that show digits being brought down.
- [svg_ch5_ex_big_division_remainder_equation.svg](images/svg_ch5_ex_big_division_remainder_equation.svg) — The 31 flowers in the border share three outlines.
- [svg_ch5_ex_1_57_three_quarters_division.svg](images/svg_ch5_ex_1_57_three_quarters_division.svg) and [svg_ch5_ex_1_57_three_quarters_division_one_more.svg](images/svg_ch5_ex_1_57_three_quarters_division_one_more.svg) — Removed two duplicate strokes per drawing where the same horizontal lines had been painted twice.
- [e5_sec_powers_bounce.svg](images/e5_sec_powers_bounce.svg) through [e5_sec_powers_bounce_ratio_explanation_fraction_2.svg](images/e5_sec_powers_bounce_ratio_explanation_fraction_2.svg) — The secant drawings retain substantial draft material. The largest scratchpad is in [e5_sec_powers_snail.svg](images/e5_sec_powers_snail.svg). The two short ratio figures retain artwork extending down to y = 451.
- [svg_ch5_ex_four_compositions.svg](images/svg_ch5_ex_four_compositions.svg) — Grouped the four rows separately. Measured the whole scratchpad because individual instances of the transformed f symbol gave misleading bounds.

Compared the editable and optimized drawings with their predecessors at 2× using resvg. Small differences remain in lettering and stroke edges.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_big_division_inside_4b.svg](images/svg_ch5_ex_big_division_inside_4b.svg) | 26,800 | 667…853 | -1…126 |
| [svg_ch5_ex_big_division_inside_4remainder.svg](images/svg_ch5_ex_big_division_inside_4remainder.svg) | 758 | 221…265 | 405…430 |
| [svg_ch5_ex_big_division_inside_5b_v2.svg](images/svg_ch5_ex_big_division_inside_5b_v2.svg) | 51,419 | 33…853 | -295…91 |
| [svg_ch5_ex_big_division_inside_8b_v2.svg](images/svg_ch5_ex_big_division_inside_8b_v2.svg) | 424 | 160…165 | -10…-5 |
| [svg_ch5_ex_big_division_inside_8c.svg](images/svg_ch5_ex_big_division_inside_8c.svg) | 424 | 160…165 | -10…-5 |
| [svg_ch5_ex_1_57_three_quarters_division.svg](images/svg_ch5_ex_1_57_three_quarters_division.svg) | 33,025 | -110…477 | -283…351 |
| [svg_ch5_ex_1_57_three_quarters_division_one_more.svg](images/svg_ch5_ex_1_57_three_quarters_division_one_more.svg) | 36,590 | -110…477 | -283…433 |
| [e5_sec_powers_bounce.svg](images/e5_sec_powers_bounce.svg) | 181,164 | -308…940 | -447…634 |
| [e5_sec_powers_snail.svg](images/e5_sec_powers_snail.svg) | 225,356 | -621…1205 | -557…782 |
| [e5_sec_powers_inverted_towers.svg](images/e5_sec_powers_inverted_towers.svg) | 172,278 | -1103…532 | -443…640 |
| [e5_sec_powers_bounce_cameo.svg](images/e5_sec_powers_bounce_cameo.svg) | 186,354 | -308…940 | -447…634 |
| [e5_sec_powers_bounce_triptic.svg](images/e5_sec_powers_bounce_triptic.svg) | 157,757 | -308…940 | -447…634 |
| [e5_sec_powers_circles_two_labelings.svg](images/e5_sec_powers_circles_two_labelings.svg) | 174,227 | -687…1251 | -541…787 |
| [e5_sec_powers_bounce_ratio_explanation_fraction.svg](images/e5_sec_powers_bounce_ratio_explanation_fraction.svg) | 8,554 | -176…246 | 13…451 |
| [e5_sec_powers_bounce_ratio_explanation.svg](images/e5_sec_powers_bounce_ratio_explanation.svg) | 192,447 | -308…940 | -447…634 |
| [e5_sec_powers_bounce_ratio_explanation_fraction_2.svg](images/e5_sec_powers_bounce_ratio_explanation_fraction_2.svg) | 7,987 | -176…246 | 13…451 |
| [svg_ch5_ex_four_compositions.svg](images/svg_ch5_ex_four_compositions.svg) | 76,414 | -648…878 | -170…666 |
| [svg_ch5_ex_Bt_plus_C_OccamsRazor_combined_clockwise_version.svg](images/svg_ch5_ex_Bt_plus_C_OccamsRazor_combined_clockwise_version.svg) | 116,775 | -124…1071 | -588…959 |

## Trigonometry I, batch 4 and Trigonometry II, batch 1

### Questions and observations

- [svg_ch5_ex_Bt_plus_C_black_on_white.svg](images/svg_ch5_ex_Bt_plus_C_black_on_white.svg) — The black field, white circle and vertical line are the only visible shapes. Moved 17 off-page paths into the scratchpad. The filename suggests reversed colors, but the drawing matches the exercise.
- [e5_ABCD_roles_general_comp.svg](images/e5_ABCD_roles_general_comp.svg) through [e5_ABCD_roles_identity_comp_inside_out.svg](images/e5_ABCD_roles_identity_comp_inside_out.svg) — Each scratchpad contains roughly 136–150 KB of draft material. These related files share much of the same artwork. Check these first if pruning drafts.
- [svg_ch5_ex_four_graphs.svg](images/svg_ch5_ex_four_graphs.svg) and [svg_ch5_ex_four_graphs_labeled.svg](images/svg_ch5_ex_four_graphs_labeled.svg) — Named the panels using the answer diagram. The question still has no labels on the page.
- [svg_ch5_ch_snail_stack_1.svg](images/svg_ch5_ch_snail_stack_1.svg) — Start of Trigonometry II.
- [svg_ch5_ch_angle_sum_formulas_flowers.svg](images/svg_ch5_ch_angle_sum_formulas_flowers.svg) and [svg_ch5_ch_angle_sum_formulas_by_heart.svg](images/svg_ch5_ch_angle_sum_formulas_by_heart.svg) — Replaced 229 repeated draft flower groups with instances of three definitions across the two files. Also resolved duplicate IDs between original flowers and their copies.
- [svg_ch5_ch_abercrombie_to_the_left.svg](images/svg_ch5_ch_abercrombie_to_the_left.svg) and [svg_ch5_ch_abercrombie_with_P.svg](images/svg_ch5_ch_abercrombie_with_P.svg) — S deliberately lies to the left of A in the proof by contradiction. The latter file retains a large collection of earlier annotations.

Compared editable and optimized drawings against their predecessors at 2× with resvg. Small differences remain at edges.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_Bt_plus_C_black_on_white.svg](images/svg_ch5_ex_Bt_plus_C_black_on_white.svg) | 26,413 | 449…909 | 782…959 |
| [e5_ABCD_roles_general_comp.svg](images/e5_ABCD_roles_general_comp.svg) | 136,328 | -648…954 | -170…666 |
| [e5_ABCD_roles_identity_comp.svg](images/e5_ABCD_roles_identity_comp.svg) | 143,938 | -648…954 | -452…921 |
| [e5_ABCD_roles_identity_comp_C.svg](images/e5_ABCD_roles_identity_comp_C.svg) | 145,889 | -648…954 | -170…921 |
| [e5_ABCD_roles_identity_comp_B.svg](images/e5_ABCD_roles_identity_comp_B.svg) | 148,325 | -648…954 | -170…921 |
| [e5_ABCD_roles_identity_comp_A.svg](images/e5_ABCD_roles_identity_comp_A.svg) | 150,325 | -648…954 | -170…921 |
| [e5_ABCD_roles_identity_comp_D.svg](images/e5_ABCD_roles_identity_comp_D.svg) | 145,489 | -648…954 | -170…921 |
| [e5_ABCD_roles_identity_comp_inside_out.svg](images/e5_ABCD_roles_identity_comp_inside_out.svg) | 143,934 | -648…954 | -452…921 |
| [svg_ch5_ex_four_graphs.svg](images/svg_ch5_ex_four_graphs.svg) | 6,621 | 9…596 | -318…407 |
| [svg_ch5_ex_four_graphs_labeled.svg](images/svg_ch5_ex_four_graphs_labeled.svg) | 12,614 | -403…614 | -437…714 |
| [svg_ch5_ex_pythagorean_graphs_sin2.svg](images/svg_ch5_ex_pythagorean_graphs_sin2.svg) | 8,986 | -246…113 | -21…313 |
| [svg_ch5_ex_pythagorean_graphs_cos2.svg](images/svg_ch5_ex_pythagorean_graphs_cos2.svg) | 17,787 | -246…570 | -128…313 |
| [svg_ch5_ex_pythagorean_graphs_compounded.svg](images/svg_ch5_ex_pythagorean_graphs_compounded.svg) | 23,279 | -293…401 | -147…313 |
| [e5_more_closely_related_to_sin2x_or_left_2eta_cloud.svg](images/e5_more_closely_related_to_sin2x_or_left_2eta_cloud.svg) | 10,413 | 16…681 | -96…211 |
| [svg_ch5_ex_maximum_of_sin_plus_cos.svg](images/svg_ch5_ex_maximum_of_sin_plus_cos.svg) | 10,238 | 9…560 | -318…-8 |
| [e5_max_cosx_plus_sinx_sol1_v3_2.svg](images/e5_max_cosx_plus_sinx_sol1_v3_2.svg) | 30,563 | -6…1152 | -17…496 |
| [e5_max_cosx_plus_sinx_sol1_v3_3.svg](images/e5_max_cosx_plus_sinx_sol1_v3_3.svg) | 24,681 | -6…1152 | -17…496 |
| [e5_max_cosx_plus_sinx_sol1_without_lines.svg](images/e5_max_cosx_plus_sinx_sol1_without_lines.svg) | 13,936 | -6…1152 | 76…496 |
| [e5_max_cosx_plus_sinx_sol1_without_lines_more_examples.svg](images/e5_max_cosx_plus_sinx_sol1_without_lines_more_examples.svg) | 46,073 | -703…1152 | -142…496 |
| [e5_max_cosx_plus_sinx_sol1_eta_over_2.svg](images/e5_max_cosx_plus_sinx_sol1_eta_over_2.svg) | 22,203 | -6…1050 | 40…495 |
| [e5_cosx_plus_sinx_with_max_min_info.svg](images/e5_cosx_plus_sinx_with_max_min_info.svg) | 37,786 | -153…555 | -98…295 |
| [e5_cosx_plus_sinx_with_max_min_info_radian_version.svg](images/e5_cosx_plus_sinx_with_max_min_info_radian_version.svg) | 33,444 | -153…562 | -98…295 |
| [svg_ch5_ch_snail_stack_1.svg](images/svg_ch5_ch_snail_stack_1.svg) | 5,705 | -555…253 | -91…331 |
| [svg_ch5_ch_snail_stack_2.svg](images/svg_ch5_ch_snail_stack_2.svg) | 47,953 | -535…898 | -91…420 |
| [svg_ch5_ch_snail_stack_3.svg](images/svg_ch5_ch_snail_stack_3.svg) | 9,113 | -535…538 | -91…331 |
| [svg_ch5_ch_snail_stack_4.svg](images/svg_ch5_ch_snail_stack_4.svg) | 743 | 253…273 | 115…142 |
| [svg_ch5_ch_snail_stack_greater_eta.svg](images/svg_ch5_ch_snail_stack_greater_eta.svg) | 893 | 33…273 | -82…142 |
| [svg_ch5_ch_angle_sum_1.svg](images/svg_ch5_ch_angle_sum_1.svg) | 49,299 | -535…677 | -317…465 |
| [svg_ch5_ch_angle_sum_2.svg](images/svg_ch5_ch_angle_sum_2.svg) | 75,546 | -36…863 | -413…706 |
| [svg_ch5_ch_angle_sum_3.svg](images/svg_ch5_ch_angle_sum_3.svg) | 3,372 | -15…863 | -71…478 |
| [svg_ch5_ch_angle_sum_formulas_flowers.svg](images/svg_ch5_ch_angle_sum_formulas_flowers.svg) | 44,576 | -156…656 | -191…744 |
| [svg_ch5_ch_angle_sum_formulas_by_heart.svg](images/svg_ch5_ch_angle_sum_formulas_by_heart.svg) | 21,304 | -810…501 | -191…329 |
| [svg_ch5_ch_abercrombie_statement.svg](images/svg_ch5_ch_abercrombie_statement.svg) | 4,736 | 40…403 | 4…147 |
| [svg_ch5_ch_abercrombie_to_the_left.svg](images/svg_ch5_ch_abercrombie_to_the_left.svg) | 54,144 | 23…549 | 32…163 |
| [svg_ch5_ch_abercrombie_with_P.svg](images/svg_ch5_ch_abercrombie_with_P.svg) | 144,803 | -635…931 | -445…543 |

## Trigonometry II, batch 2

### Questions and observations

- [svg_ch5_ch_abercrombie_shadows.svg](images/svg_ch5_ch_abercrombie_shadows.svg) — Kept individual lettering styles so SVGO preserves the placement of all three shadow labels.
- [country_sphere_35_m45.svg](images/country_sphere_35_m45.svg) and [country_sphere_35_m45_sec_v3.svg](images/country_sphere_35_m45_sec_v3.svg) — Kept the original globe paths and geography layers. The first file has 441 KB of scratch material including the cylinder used in the companion diagram.
- [plate_caree_central_lambert_combination_with_use_saved.svg](images/plate_caree_central_lambert_combination_with_use_saved.svg) — The globe section was already shared. Named the three instances and retained the projection geometry. Drafts extend to about x = 4,301.
- [svg_ch5_ex_spherical_coordinates_statement.svg](images/svg_ch5_ex_spherical_coordinates_statement.svg) through [svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg](images/svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg) — Retained both conventions for φ. The first measures from the vertical, the second from the horizontal. Several drafts extend beyond x = 2,000.
- [svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg](images/svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg) — Moved an off-page PNG into the scratchpad. Its 79,231 bytes are unchanged. The original had 1,391 encoded line breaks in the base64 data, exceeding the local XML parser’s entity limit. The previous SVGO measurement uses the original with only those line breaks removed.

Compared the editable and optimized drawings with their predecessors at 2× using resvg. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ch_abercrombie_shadows.svg](images/svg_ch5_ch_abercrombie_shadows.svg) | 168,503 | -635…931 | -445…543 |
| [svg_ch5_ch_abercrombie_s1s2p1p2.svg](images/svg_ch5_ch_abercrombie_s1s2p1p2.svg) | 123,732 | -635…1313 | -445…543 |
| [svg_ch5_ch_abercrombie_to_the_left_second.svg](images/svg_ch5_ch_abercrombie_to_the_left_second.svg) | 48,984 | 32…430 | -144…543 |
| [svg_ch5_ch_abercrombie_to_the_left_third.svg](images/svg_ch5_ch_abercrombie_to_the_left_third.svg) | 50,809 | 32…430 | -144…543 |
| [svg_ch5_ch_fisher_first_ineq.svg](images/svg_ch5_ch_fisher_first_ineq.svg) | 35,232 | -44…863 | 66…988 |
| [svg_ch5_ch_fisher_second_ineq.svg](images/svg_ch5_ch_fisher_second_ineq.svg) | 29,546 | 223…863 | -53…478 |
| [country_sphere_35_m45.svg](images/country_sphere_35_m45.svg) | 441,269 | -1584…1898 | -695…692 |
| [country_sphere_35_m45_sec_v3.svg](images/country_sphere_35_m45_sec_v3.svg) | 111,846 | -1582…1899 | -582…805 |
| [plate_caree_central_lambert_combination_with_use_saved.svg](images/plate_caree_central_lambert_combination_with_use_saved.svg) | 285,621 | -442…4301 | -639…2543 |
| [svg_ch5_ex_cosine_10x_plus_x_over_4_equation.svg](images/svg_ch5_ex_cosine_10x_plus_x_over_4_equation.svg) | 9,292 | -995…632 | -308…320 |
| [svg_ch5_ex_cosine_10x_plus_x_over_4_4eta_cloud.svg](images/svg_ch5_ex_cosine_10x_plus_x_over_4_4eta_cloud.svg) | 111,404 | -304…607 | -171…471 |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_A_estimate.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_A_estimate.svg) | 4,723 | 910…1196 | 107…428 |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_inset.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_inset.svg) | 6,326 | -158…1090 | 317…859 |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_B_estimate.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_B_estimate.svg) | 47,585 | 88…1483 | -690…987 |
| [svg_ch5_ex_big_wave_purple.svg](images/svg_ch5_ex_big_wave_purple.svg) | 33,182 | 49…1090 | -578…771 |
| [svg_ch5_ex_big_wave_purple_blue_with_1_4.svg](images/svg_ch5_ex_big_wave_purple_blue_with_1_4.svg) | 33,182 | 49…1090 | -578…771 |
| [svg_ch5_ex_big_wave_purple_blue_with_height.svg](images/svg_ch5_ex_big_wave_purple_blue_with_height.svg) | 36,806 | 49…1090 | -578…771 |
| [svg_ch5_ex_big_wave_purple_blue_with_band.svg](images/svg_ch5_ex_big_wave_purple_blue_with_band.svg) | 37,707 | 49…1308 | -578…771 |
| [svg_ch5_ex_big_wave_purple_blue_period_measurement.svg](images/svg_ch5_ex_big_wave_purple_blue_period_measurement.svg) | 36,780 | 49…1090 | -578…771 |
| [svg_ch5_ex_big_wave_purple_small_scale_bump_count.svg](images/svg_ch5_ex_big_wave_purple_small_scale_bump_count.svg) | 630 | 811…813 | -28…-5 |
| [svg_ch5_ex_spherical_coordinates_statement.svg](images/svg_ch5_ex_spherical_coordinates_statement.svg) | 81,639 | -720…2198 | -438…560 |
| [e5_sperical_coordinates_180_cloud.svg](images/e5_sperical_coordinates_180_cloud.svg) | 1,641 | 46…173 | -75…-28 |
| [svg_ch5_ex_spherical_coordinates_Rsin_phi.svg](images/svg_ch5_ex_spherical_coordinates_Rsin_phi.svg) | 58,920 | -720…2198 | -438…560 |
| [svg_ch5_ex_spherical_coordinates_xy_plane.svg](images/svg_ch5_ex_spherical_coordinates_xy_plane.svg) | 10,044 | -197…534 | -250…466 |
| [svg_ch5_ex_spherical_coordinates_otherway_statement.svg](images/svg_ch5_ex_spherical_coordinates_otherway_statement.svg) | 117,842 | -720…2038 | -438…962 |
| [svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg](images/svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg) | 176,776 | -720…2038 | -1140…962 |

## Trigonometry II, batch 3

### Questions and observations

- [svg_ch5_ex_floorplan.svg](images/svg_ch5_ex_floorplan.svg) and [svg_ch5_ex_floorplan_soln1.svg](images/svg_ch5_ex_floorplan_soln1.svg) — Separated the top and side views, including their measurements.
- [svg_ch5_ex_floorplan_soln2.svg](images/svg_ch5_ex_floorplan_soln2.svg) — Hidden drafts extend up to y = −3,741.
- [_e5_cosine_rule_geometric_2_sol3.svg](images/_e5_cosine_rule_geometric_2_sol3.svg) — Formula drafts extend from x = −2,423 to x = 4,912.
- [_e5_cosine_rule_geometric_3_statement_v2.svg](images/_e5_cosine_rule_geometric_3_statement_v2.svg) through [_e5_cosine_rule_geometric_4_sol1.svg](images/_e5_cosine_rule_geometric_4_sol1.svg) — Grouped regions A through F separately in each drawing.
- [_e5_cosine_rule_via_jacks_two_cases.svg](images/_e5_cosine_rule_via_jacks_two_cases.svg), [_e5_cosine_rule_via_jacks_multiplying_cloud_.svg](images/_e5_cosine_rule_via_jacks_multiplying_cloud_.svg) and [_e5_cosine_rule_via_jacks_equation_adding_cloud.svg](images/_e5_cosine_rule_via_jacks_equation_adding_cloud.svg) — Removed 14 zero-width rectangles, six of them in hidden artwork.
- [e5_project_i_and_j_statement.svg](images/e5_project_i_and_j_statement.svg) and [e5_project_i_and_j_sol1.svg](images/e5_project_i_and_j_sol1.svg) — Each ruler uses three shared shapes for 73 ticks. The first drawing retains 200,837 bytes of hidden artwork.

Compared editable and optimized drawings with their predecessors at 2× using resvg. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_floorplan.svg](images/svg_ch5_ex_floorplan.svg) | 13,659 | -657…817 | -103…572 |
| [svg_ch5_ex_floorplan_soln1.svg](images/svg_ch5_ex_floorplan_soln1.svg) | 13,089 | -629…817 | -103…634 |
| [svg_ch5_ex_floorplan_soln2.svg](images/svg_ch5_ex_floorplan_soln2.svg) | 10,899 | -960…1448 | -3741…185 |
| [svg_ch5_ex_floorplan_computation_cloud.svg](images/svg_ch5_ex_floorplan_computation_cloud.svg) | 137,483 | 81…1490 | 25…1043 |
| [svg_ch5_ex_opening_door.svg](images/svg_ch5_ex_opening_door.svg) | 63,618 | -1127…1289 | -185…563 |
| [svg_ch5_ex_opening_door_soln0.svg](images/svg_ch5_ex_opening_door_soln0.svg) | 35,987 | -1676…1064 | -317…503 |
| [svg_ch5_ex_opening_door_soln1.svg](images/svg_ch5_ex_opening_door_soln1.svg) | 34,829 | -1676…1064 | -317…391 |
| [svg_ch5_ex_opening_door_overhead.svg](images/svg_ch5_ex_opening_door_overhead.svg) | 44,681 | -583…1009 | -300…991 |
| [e5_cosine_rule_geometric_1_statement.svg](images/e5_cosine_rule_geometric_1_statement.svg) | 459 | -154…673 | 68…689 |
| [e5_cosine_rule_geometric_1_sol1_v2.svg](images/e5_cosine_rule_geometric_1_sol1_v2.svg) | 13,537 | -154…811 | -163…893 |
| [e5_cosine_rule_geometric_1_sol34_combined.svg](images/e5_cosine_rule_geometric_1_sol34_combined.svg) | 40,456 | -154…1193 | -948…893 |
| [_e5_cosine_rule_geometric_2_sol1.svg](images/_e5_cosine_rule_geometric_2_sol1.svg) | 19,781 | -154…862 | -226…983 |
| [_e5_cosine_rule_geometric_2_sol2_v2.svg](images/_e5_cosine_rule_geometric_2_sol2_v2.svg) | 33,682 | -281…914 | -226…983 |
| [_e5_cosine_rule_geometric_2_sol3.svg](images/_e5_cosine_rule_geometric_2_sol3.svg) | 55,904 | -2423…4912 | -388…983 |
| [_e5_cosine_rule_geometric_3_statement_v2.svg](images/_e5_cosine_rule_geometric_3_statement_v2.svg) | 38,175 | -203…1542 | -741…1507 |
| [_e5_cosine_rule_geometric_3_sol1_v2.svg](images/_e5_cosine_rule_geometric_3_sol1_v2.svg) | 53,886 | -203…1542 | -741…1507 |
| [_e5_cosine_rule_geometric_4_statement_v2.svg](images/_e5_cosine_rule_geometric_4_statement_v2.svg) | 68,699 | -1247…1725 | -912…1536 |
| [_e5_cosine_rule_geometric_4_sol1.svg](images/_e5_cosine_rule_geometric_4_sol1.svg) | 81,228 | -1247…1725 | -912…764 |
| [_e5_cosine_rule_via_jacks_two_cases.svg](images/_e5_cosine_rule_via_jacks_two_cases.svg) | 27,824 | -912…1004 | -212…292 |
| [_e5_cosine_rule_via_jacks_multiplying_cloud_.svg](images/_e5_cosine_rule_via_jacks_multiplying_cloud_.svg) | 9,759 | -61…293 | -154…111 |
| [_e5_cosine_rule_via_jacks_equation_adding_cloud.svg](images/_e5_cosine_rule_via_jacks_equation_adding_cloud.svg) | 37,865 | -290…566 | -182…154 |
| [e5_polar_P1P2.svg](images/e5_polar_P1P2.svg) | 1,863 | 76…533 | 132…769 |
| [e5_polar_P1P2_a_minus_b_squared_left_cloud.svg](images/e5_polar_P1P2_a_minus_b_squared_left_cloud.svg) | 25,942 | -214…970 | -144…261 |
| [e5_polar_P1P2_rotated.svg](images/e5_polar_P1P2_rotated.svg) | 2,765 | 76…533 | -116…769 |
| [e5_sine_rule_statement.svg](images/e5_sine_rule_statement.svg) | 7,028 | 42…366 | -252…390 |
| [e5_sine_rule_sol1.svg](images/e5_sine_rule_sol1.svg) | 69,506 | 23…372 | 8…151 |
| [e5_sine_rule_sol2_new_ver.svg](images/e5_sine_rule_sol2_new_ver.svg) | 64,696 | -126…313 | -169…451 |
| [e5_sine_rule_sin_2b_cloud.svg](images/e5_sine_rule_sin_2b_cloud.svg) | 10,127 | -50…226 | -78…150 |
| [e5_sine_rule_sin_360_m_x_cloud.svg](images/e5_sine_rule_sin_360_m_x_cloud.svg) | 12,770 | -23…340 | -83…169 |
| [e5_project_i_and_j_statement.svg](images/e5_project_i_and_j_statement.svg) | 200,837 | -272…530 | -262…1556 |
| [e5_project_i_and_j_sol1.svg](images/e5_project_i_and_j_sol1.svg) | 8,114 | 50…530 | -1457…231 |

## Trigonometry II, batch 4

### Questions and observations

- [e5_project_i_and_j_sol3.svg](images/e5_project_i_and_j_sol3.svg) through [e5_unit_dot_product_sol8_v2.svg](images/e5_unit_dot_product_sol8_v2.svg) — Reused tick outlines for 2,628 ruler marks including drafts. Each set of 73 marks uses three shapes. Preserved separate sets for different scales and rotations. Some draft grids reach y = −1,457.
- [e5_project_i_and_j_note1_v2.svg](images/e5_project_i_and_j_note1_v2.svg) and [e5_project_i_and_j_note2_v2.svg](images/e5_project_i_and_j_note2_v2.svg) — The two sine and cosine charts retain 261,446 and 228,561 bytes of hidden artwork respectively.
- [e5_ruler_sphere_1_v2.svg](images/e5_ruler_sphere_1_v2.svg) through [e5_ruler_sphere_z_switched_combined.svg](images/e5_ruler_sphere_z_switched_combined.svg) — Kept the layered sphere construction, including sections of the axes in front of and behind the ruler. Renamed the vertical ruler layer in the paired drawing.
- [e5_more_closely_related_followup_cloud5.svg](images/e5_more_closely_related_followup_cloud5.svg) — Removed two zero-width rectangles.
- [e5_cosx_plus_sinx_as_geometric_cos_3.svg](images/e5_cosx_plus_sinx_as_geometric_cos_3.svg) and [e5_cosx_plus_sinx_as_geometric_cos_composition.svg](images/e5_cosx_plus_sinx_as_geometric_cos_composition.svg) — The tilted ruler and the small composition diagram retain substantial alternate layouts. The latter has a 153,071-byte scratchpad on a 395 × 95 canvas.
- [svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg](images/svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg) — The 207,876-byte scratchpad extends well beyond the 720 × 285 canvas.

Compared all editable and optimized drawings with their predecessors at 2× using resvg. Small edge differences remain, including on the hand-drawn tangent diagrams.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [e5_project_i_and_j_sol2.svg](images/e5_project_i_and_j_sol2.svg) | 103,662 | -306…1203 | -296…815 |
| [e5_project_i_and_j_sol3.svg](images/e5_project_i_and_j_sol3.svg) | 13,527 | -272…556 | -1457…510 |
| [e5_project_i_and_j_sol4.svg](images/e5_project_i_and_j_sol4.svg) | 22,032 | -272…1337 | -1457…692 |
| [e5_project_i_and_j_sol5_v2.svg](images/e5_project_i_and_j_sol5_v2.svg) | 162,687 | -272…681 | -1457…1556 |
| [e5_project_i_and_j_note1_v2.svg](images/e5_project_i_and_j_note1_v2.svg) | 261,446 | -611…1694 | -399…1449 |
| [e5_project_i_and_j_note2_v2.svg](images/e5_project_i_and_j_note2_v2.svg) | 228,561 | -611…1584 | -399…1449 |
| [e5_unit_dot_product_sol1_v2.svg](images/e5_unit_dot_product_sol1_v2.svg) | 48,055 | -272…1401 | -1457…692 |
| [e5_unit_dot_product_sol2.svg](images/e5_unit_dot_product_sol2.svg) | 63,369 | -272…1401 | -1457…692 |
| [e5_unit_dot_product_sol3_v2.svg](images/e5_unit_dot_product_sol3_v2.svg) | 36,044 | 50…1401 | -1457…388 |
| [e5_unit_dot_product_sol5_v2.svg](images/e5_unit_dot_product_sol5_v2.svg) | 35,368 | -272…1337 | -1457…692 |
| [e5_unit_dot_product_sol6_v2.svg](images/e5_unit_dot_product_sol6_v2.svg) | 14,405 | 50…1290 | -1457…380 |
| [e5_unit_dot_product_sol7_v2.svg](images/e5_unit_dot_product_sol7_v2.svg) | 2,179 | 50…401 | -1457…-1106 |
| [e5_unit_dot_product_sol8_v2.svg](images/e5_unit_dot_product_sol8_v2.svg) | 80,981 | -227…1427 | -1457…884 |
| [e5_ruler_sphere_1_v2.svg](images/e5_ruler_sphere_1_v2.svg) | 21,827 | -292…761 | -163…524 |
| [e5_ruler_sphere_decomp.svg](images/e5_ruler_sphere_decomp.svg) | 23,370 | -292…761 | -163…761 |
| [e5_ruler_sphere_decomp3.svg](images/e5_ruler_sphere_decomp3.svg) | 8,488 | -92…1216 | -611…1087 |
| [e5_ruler_sphere_z_scale.svg](images/e5_ruler_sphere_z_scale.svg) | 46,112 | -292…761 | -163…1626 |
| [e5_ruler_sphere_z_switched_combined.svg](images/e5_ruler_sphere_z_switched_combined.svg) | 7,814 | 301…797 | -174…862 |
| [e5_more_closely_related_followup_sol1.svg](images/e5_more_closely_related_followup_sol1.svg) | 24,089 | -590…782 | -168…648 |
| [e5_more_closely_related_followup_cloud1.svg](images/e5_more_closely_related_followup_cloud1.svg) | 74,675 | -590…1466 | -549…648 |
| [e5_more_closely_related_followup_cloud2.svg](images/e5_more_closely_related_followup_cloud2.svg) | 88,138 | -590…1466 | -549…648 |
| [e5_more_closely_related_followup_cloud4.svg](images/e5_more_closely_related_followup_cloud4.svg) | 2,767 | 80…424 | -62…-43 |
| [e5_more_closely_related_followup_cloud3.svg](images/e5_more_closely_related_followup_cloud3.svg) | 74,403 | -590…1466 | -549…648 |
| [e5_more_closely_related_followup_cloud5.svg](images/e5_more_closely_related_followup_cloud5.svg) | 4,124 | 204…445 | -290…-13 |
| [e5_more_closely_related_followup_sol3.svg](images/e5_more_closely_related_followup_sol3.svg) | 41,284 | -590…444 | -168…648 |
| [e5_cosx_plus_sinx_as_geometric_cos_1_v2.svg](images/e5_cosx_plus_sinx_as_geometric_cos_1_v2.svg) | 41,165 | -153…1152 | -209…672 |
| [e5_cosx_plus_sinx_as_geometric_cos_2.svg](images/e5_cosx_plus_sinx_as_geometric_cos_2.svg) | 357 | 479…479 | 123…139 |
| [e5_cosx_plus_sinx_as_geometric_cos_3.svg](images/e5_cosx_plus_sinx_as_geometric_cos_3.svg) | 229,477 | -564…1170 | -501…960 |
| [e5_cosx_plus_sinx_as_geometric_cos_composition.svg](images/e5_cosx_plus_sinx_as_geometric_cos_composition.svg) | 153,071 | -648…954 | -218…921 |
| [e5_cosx_plus_sinx_with_max_min_info_radian_version_without_arrows.svg](images/e5_cosx_plus_sinx_with_max_min_info_radian_version_without_arrows.svg) | 12,469 | -153…562 | -98…295 |
| [e5_greg_sandwich_tant_cloud.svg](images/e5_greg_sandwich_tant_cloud.svg) | 3,669 | -309…-41 | 54…136 |
| [e5_greg_sandwich.svg](images/e5_greg_sandwich.svg) | 12,935 | -44…863 | -70…988 |
| [svg_ch5_ex_tangent_angle_v2.svg](images/svg_ch5_ex_tangent_angle_v2.svg) | 62,208 | -294…694 | -348…450 |
| [svg_ch5_ex_tangent_angle_explanation_v2.svg](images/svg_ch5_ex_tangent_angle_explanation_v2.svg) | 65,161 | -241…597 | -348…493 |
| [svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg](images/svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg) | 207,876 | -861…809 | -841…1180 |

## Trigonometry II, batch 5

### Questions and observations

- [svg_ch5_ex_tangent_angle_verbalization_explanation.svg](images/svg_ch5_ex_tangent_angle_verbalization_explanation.svg) and [svg_ch5_ex_horizontal_projection_sphere_statement.svg](images/svg_ch5_ex_horizontal_projection_sphere_statement.svg) — Retained 132,551 and 209,880 bytes of drafts respectively. The latter includes a full sphere and cylinder construction.
- [svg_ch5_ex_horizontal_projection_sphere_orange_1.svg](images/svg_ch5_ex_horizontal_projection_sphere_orange_1.svg) and [svg_ch5_ex_horizontal_projection_sphere_orange_9.svg](images/svg_ch5_ex_horizontal_projection_sphere_orange_9.svg) — Grouped the cylinder grid and letters in front of and behind the sphere. Kept four decimal places for the projected curves and lettering. Each warped letter retains its own outline.
- [svg_ch5_ex_vector_sum_vectors.svg](images/svg_ch5_ex_vector_sum_vectors.svg) — Split the path containing labels for both vectors so each vector and its measurements move together.
- [svg_ch5_ex_vector_sum_previous_example.svg](images/svg_ch5_ex_vector_sum_previous_example.svg) — Grouped the corrected u = (x₀, y₀) callout and the other two callouts separately. Preserved alternate lettering in the scratchpad.
- [svg_ch5_ex_spiral_sphere.svg](images/svg_ch5_ex_spiral_sphere.svg) — Two earlier sets of direction arrows remain in the scratchpad.
- [svg_ch5_ex_butterfly_fig.svg](images/svg_ch5_ex_butterfly_fig.svg) and [svg_ch5_ex_butterfly_fig_with_csc.svg](images/svg_ch5_ex_butterfly_fig_with_csc.svg) — The three butterflies in each drawing share one definition. The first drawing still contains drafts reaching x = 3,383 and y = −1,288 on a 500 × 270 canvas.

Compared all editable and optimized drawings with their predecessors at 2× using resvg. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_tangent_angle_verbalization_explanation.svg](images/svg_ch5_ex_tangent_angle_verbalization_explanation.svg) | 132,551 | -420…809 | -841…1180 |
| [svg_ch5_ex_horizontal_projection_sphere_statement.svg](images/svg_ch5_ex_horizontal_projection_sphere_statement.svg) | 209,880 | -95…529 | 107…851 |
| [svg_ch5_ex_horizontal_projection_sphere_cos_explanation.svg](images/svg_ch5_ex_horizontal_projection_sphere_cos_explanation.svg) | 19,873 | -59…530 | -310…357 |
| [svg_ch5_ex_horizontal_projection_sphere_orange_9.svg](images/svg_ch5_ex_horizontal_projection_sphere_orange_9.svg) | 930 | 123…330 | -71…-32 |
| [svg_ch5_ex_pez_sphere_statement.svg](images/svg_ch5_ex_pez_sphere_statement.svg) | 2,169 | -317…252 | -18…309 |
| [svg_ch5_ex_pez_sphere_cloud.svg](images/svg_ch5_ex_pez_sphere_cloud.svg) | 12,404 | -317…1559 | -443…329 |
| [svg_ch5_ex_sphere_area.svg](images/svg_ch5_ex_sphere_area.svg) | 9,755 | -550…-99 | 7…275 |
| [svg_ch5_ex_sphere_volume_idea.svg](images/svg_ch5_ex_sphere_volume_idea.svg) | 573 | -85…-6 | -35…100 |
| [svg_ch5_ex_vector_sum_101_cloud.svg](images/svg_ch5_ex_vector_sum_101_cloud.svg) | 61,451 | -309…730 | -239…473 |
| [svg_ch5_ex_vector_sum_vectors.svg](images/svg_ch5_ex_vector_sum_vectors.svg) | 17,696 | -213…604 | -87…221 |
| [svg_ch5_ex_vector_sum_ux_plus_vx.svg](images/svg_ch5_ex_vector_sum_ux_plus_vx.svg) | 20,250 | -218…308 | -87…294 |
| [svg_ch5_ex_vector_sum_uy_plus_vy.svg](images/svg_ch5_ex_vector_sum_uy_plus_vy.svg) | 17,121 | -218…308 | -87…190 |
| [svg_ch5_ex_vector_sum_u_concat_v.svg](images/svg_ch5_ex_vector_sum_u_concat_v.svg) | 26,287 | -680…679 | -87…190 |
| [svg_ch5_ex_vector_sum_u_plus_v.svg](images/svg_ch5_ex_vector_sum_u_plus_v.svg) | 27,533 | -680…679 | -87…190 |
| [svg_ch5_ex_vector_sum_previous_example.svg](images/svg_ch5_ex_vector_sum_previous_example.svg) | 149,232 | -273…871 | -348…702 |
| [svg_ch5_ex_angle_sum_180_followup.svg](images/svg_ch5_ex_angle_sum_180_followup.svg) | 354 | 75…288 | -282…139 |
| [svg_ch5_ex_angle_sum_180_followup_explanation.svg](images/svg_ch5_ex_angle_sum_180_followup_explanation.svg) | 1,635 | -22…582 | -131…750 |
| [svg_ch5_ex_angle_sum_180_followup_explanation_2.svg](images/svg_ch5_ex_angle_sum_180_followup_explanation_2.svg) | 41,040 | -263…741 | -317…750 |
| [svg_ch5_ex_tan_sq_AB_ratio.svg](images/svg_ch5_ex_tan_sq_AB_ratio.svg) | 2,932 | -82…-43 | -6…9 |
| [svg_ch5_ex_tan_sq_AB_ratio_height_C.svg](images/svg_ch5_ex_tan_sq_AB_ratio_height_C.svg) | 4,390 | -127…-3 | -157…117 |
| [svg_ch5_ex_tan_sq_AB_ratio_left_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_left_part.svg) | 34,727 | -235…486 | -282…315 |
| [svg_ch5_ex_tan_sq_AB_ratio_right_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_right_part.svg) | 10,800 | -235…537 | -282…326 |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A.svg) | 4,657 | -235…-3 | -157…217 |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_with_D.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_with_D.svg) | 5,539 | -235…231 | -282…217 |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_left_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_left_part.svg) | 12,798 | -235…486 | -157…337 |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_right_part_shrunk.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_right_part_shrunk.svg) | 11,911 | -202…507 | -174…493 |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_with_Aprime.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_with_Aprime.svg) | 12,612 | -235…251 | -157…266 |
| [svg_ch5_ex_spiral_sphere.svg](images/svg_ch5_ex_spiral_sphere.svg) | 89,257 | 120…498 | 10…391 |
| [svg_ch5_ex_butterfly_fig.svg](images/svg_ch5_ex_butterfly_fig.svg) | 54,189 | -47…3383 | -1288…1117 |
| [svg_ch5_ex_butterfly_fig_with_csc.svg](images/svg_ch5_ex_butterfly_fig_with_csc.svg) | 1,017 | 258…395 | -97…408 |
| [svg_ch5_ex_theta_tangent.svg](images/svg_ch5_ex_theta_tangent.svg) | 9,441 | -506…501 | -293…222 |
| [svg_ch5_ex_theta_tangent_Q1.svg](images/svg_ch5_ex_theta_tangent_Q1.svg) | 5,677 | -431…501 | -205…409 |
| [svg_ch5_ex_theta_tangent_Q1_first_solve.svg](images/svg_ch5_ex_theta_tangent_Q1_first_solve.svg) | 13,309 | -431…501 | -205…409 |

## Trigonometry II, batch 6 and Product Rule, batch 1

### Questions and observations

- [e5_tan_cot_unit_circle_2.svg](images/e5_tan_cot_unit_circle_2.svg) through [e5_tan_cot_unit_circle_4.svg](images/e5_tan_cot_unit_circle_4.svg) — Kept alternate tangent and cotangent constructions in the scratchpads. The largest occupies 79,779 bytes and reaches x = 1,342 on a 660-pixel canvas.
- [e5_x_square_x_cube_construction_1.svg](images/e5_x_square_x_cube_construction_1.svg) through [e5_sqrt_AB_solution2_4.svg](images/e5_sqrt_AB_solution2_4.svg) — The repeated powers and geometric mean labels use shared MathJax glyphs. The labels for A and B use the Latin names even though their outlines also match Greek capitals.
- [e5_x_square_x_cube_construction_16_v6.svg](images/e5_x_square_x_cube_construction_16_v6.svg) — Draft constructions span x = −664 to 659 and y = −290 to 610 on a 485 × 252 canvas.
- [_e5_verbal_to_arithmetic_note1.svg](images/_e5_verbal_to_arithmetic_note1.svg) through [_e5_verbal_to_arithmetic_note3.svg](images/_e5_verbal_to_arithmetic_note3.svg) — Preserved the reversal of both arrows when h is negative. The positive-step diagram has draft material reaching x = 1,147 and y = −627.

Removed 292 empty paths across the batch. Checked XML and local references. Compared the editable and optimized renderings with their predecessors at 2× using resvg. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_theta_tangent_Q1_second_solve.svg](images/svg_ch5_ex_theta_tangent_Q1_second_solve.svg) | 8,785 | -431…501 | -205…409 |
| [svg_ch5_ex_theta_tangent_Q1_with_answer.svg](images/svg_ch5_ex_theta_tangent_Q1_with_answer.svg) | 22,695 | -506…661 | -293…409 |
| [svg_ch5_ex_theta_tangent_all_quadrants.svg](images/svg_ch5_ex_theta_tangent_all_quadrants.svg) | 44,669 | -36…517 | -216…351 |
| [e5_tan_cot_unit_circle_1.svg](images/e5_tan_cot_unit_circle_1.svg) | 13,755 | -273…715 | -134…463 |
| [e5_tan_cot_unit_circle_2.svg](images/e5_tan_cot_unit_circle_2.svg) | 65,817 | -273…1319 | -329…472 |
| [e5_tan_cot_unit_circle_3.svg](images/e5_tan_cot_unit_circle_3.svg) | 66,796 | -273…1342 | -329…472 |
| [e5_tan_cot_unit_circle_4.svg](images/e5_tan_cot_unit_circle_4.svg) | 79,779 | -273…1342 | -329…472 |
| [e5_x_square_x_cube_construction_1.svg](images/e5_x_square_x_cube_construction_1.svg) | 9,674 | -219…456 | -259…487 |
| [e5_x_square_x_cube_construction_2_38deg.svg](images/e5_x_square_x_cube_construction_2_38deg.svg) | 11,875 | -219…456 | -259…487 |
| [e5_x_square_x_cube_construction_3.svg](images/e5_x_square_x_cube_construction_3.svg) | 16,597 | -219…456 | -259…487 |
| [e5_x_square_x_cube_construction_4.svg](images/e5_x_square_x_cube_construction_4.svg) | 13,657 | -563…456 | -259…487 |
| [e5_x_square_x_cube_construction_5.svg](images/e5_x_square_x_cube_construction_5.svg) | 18,184 | -471…456 | -259…487 |
| [e5_x_square_x_cube_construction_7.svg](images/e5_x_square_x_cube_construction_7.svg) | 6,609 | 44…201 | -73…332 |
| [e5_x_square_x_cube_construction_8.svg](images/e5_x_square_x_cube_construction_8.svg) | 5,431 | -207…267 | -73…610 |
| [e5_x_square_x_cube_construction_9.svg](images/e5_x_square_x_cube_construction_9.svg) | 6,695 | -207…267 | -86…610 |
| [e5_x_square_x_cube_construction_10.svg](images/e5_x_square_x_cube_construction_10.svg) | 16,812 | -207…267 | -40…610 |
| [e5_x_square_x_cube_construction_11.svg](images/e5_x_square_x_cube_construction_11.svg) | 23,850 | -207…565 | -40…610 |
| [e5_x_square_x_cube_construction_13.svg](images/e5_x_square_x_cube_construction_13.svg) | 4,320 | 47…565 | 164…610 |
| [e5_x_square_x_cube_construction_14.svg](images/e5_x_square_x_cube_construction_14.svg) | 13,651 | -220…565 | -119…610 |
| [e5_x_square_x_cube_construction_15.svg](images/e5_x_square_x_cube_construction_15.svg) | 26,577 | -220…670 | -155…610 |
| [e5_x_square_x_cube_construction_16_v6.svg](images/e5_x_square_x_cube_construction_16_v6.svg) | 39,708 | -664…659 | -290…610 |
| [e5_sqrt_AB_construction_1_v2.svg](images/e5_sqrt_AB_construction_1_v2.svg) | 6,687 | -134…341 | -134…103 |
| [e5_sqrt_AB_construction_2.svg](images/e5_sqrt_AB_construction_2.svg) | 9,062 | -220…353 | -134…103 |
| [e5_sqrt_AB_construction_3_v2.svg](images/e5_sqrt_AB_construction_3_v2.svg) | 994 | 575…730 | 247…342 |
| [e5_sqrt_AB_construction_5.svg](images/e5_sqrt_AB_construction_5.svg) | 1,534 | -203…730 | 51…342 |
| [e5_sqrt_AB_construction_6.svg](images/e5_sqrt_AB_construction_6.svg) | 438 | -203…730 | 51…342 |
| [e5_sqrt_AB_construction_7.svg](images/e5_sqrt_AB_construction_7.svg) | 7,278 | -203…730 | -138…342 |
| [e5_sqrt_AB_solution2_0.svg](images/e5_sqrt_AB_solution2_0.svg) | 1,586 | -235…395 | -220…94 |
| [e5_sqrt_AB_solution2_1.svg](images/e5_sqrt_AB_solution2_1.svg) | 4,098 | -235…395 | -220…191 |
| [e5_sqrt_AB_solution2_2.svg](images/e5_sqrt_AB_solution2_2.svg) | 1,575 | -235…395 | -220…94 |
| [e5_sqrt_AB_solution2_3.svg](images/e5_sqrt_AB_solution2_3.svg) | 3,581 | -235…395 | -220…203 |
| [e5_sqrt_AB_solution2_4.svg](images/e5_sqrt_AB_solution2_4.svg) | 8,322 | -235…395 | -220…286 |
| [_e5_verbal_to_arithmetic_note1.svg](images/_e5_verbal_to_arithmetic_note1.svg) | 5,750 | 134…438 | 143…393 |
| [svg_ch4_newton_quotient_finished.svg](images/svg_ch4_newton_quotient_finished.svg) | 14,732 | 10…1147 | -627…65 |

## Product Rule, batch 2 and Chapter 6

### Questions and observations

- [svg_ch4_big_product_final_answer.svg](images/svg_ch4_big_product_final_answer.svg) — Ten flower variants now have shared definitions. The earlier artwork still takes 147,077 bytes in the scratchpad.
- [c6_flowers_here_bob_v2.svg](reader/public/tmp-images/c6_flowers_here_bob_v2.svg) and [c6_flowers_here_two_more_v3.svg](reader/public/tmp-images/c6_flowers_here_two_more_v3.svg) — Kept the draft borders with 197 and 92 placements respectively, using one draft flower definition per file. These two sources live under reader/public/tmp-images.
- [c6_all_those_x1x2_graphs.svg](images/c6_all_those_x1x2_graphs.svg) — Retained the faint grid numbers in their original groups. Bounds reported for the symbol instances were misleading.
- [c6_solo_RAT.svg](images/c6_solo_RAT.svg) — Corrected the accessibility label from R-A-T-S to the visible R-A-T. Preserved the detailed rat contour.
- [c6_sin_of_sin_graph.svg](images/c6_sin_of_sin_graph.svg) — The filename mentions sine, but the graph and chapter agree on cos(cos x). Left the filename unchanged.
- [e6_bottom_radian_cloud.svg](images/e6_bottom_radian_cloud.svg) and [e6_some_quotient.svg](images/e6_some_quotient.svg) — Drafts extend roughly 1,850 px left of the page.

Compared all 35 editable and optimized drawings with their predecessors at 2× using resvg. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_scaling_figure.svg](images/svg_ch4_scaling_figure.svg) | 65,917 | -472…672 | -287…440 |
| [svg_ch4_big_product_parchment_cloud.svg](images/svg_ch4_big_product_parchment_cloud.svg) | 14,479 | -573…1732 | -1403…217 |
| [svg_ch4_big_product_fraction_outline.svg](images/svg_ch4_big_product_fraction_outline.svg) | 63,462 | -652…746 | -331…422 |
| [svg_ch4_big_product_prefix_outline.svg](images/svg_ch4_big_product_prefix_outline.svg) | 63,429 | -652…746 | -331…268 |
| [svg_ch4_big_product_suffix_outline.svg](images/svg_ch4_big_product_suffix_outline.svg) | 63,329 | 45…746 | -331…-94 |
| [svg_ch4_big_product_final_answer.svg](images/svg_ch4_big_product_final_answer.svg) | 147,077 | -1253…1169 | -241…268 |
| [c6_radian_dimensionless_ratio_cloud_v2.svg](images/c6_radian_dimensionless_ratio_cloud_v2.svg) | 90,796 | -870…1159 | -201…769 |
| [c6_true_counterclockwiseness_1.svg](images/c6_true_counterclockwiseness_1.svg) | 50,985 | -120…622 | -329…325 |
| [c6_true_counterclockwiseness_2.svg](images/c6_true_counterclockwiseness_2.svg) | 72,173 | -120…798 | -329…325 |
| [c6_equal_inputs_v2.svg](images/c6_equal_inputs_v2.svg) | 13,706 | 50…604 | -217…130 |
| [c6_flowers_here_bob_v2.svg](reader/public/tmp-images/c6_flowers_here_bob_v2.svg) | 118,294 | -791…1175 | -272…1326 |
| [c6_flowers_here_two_more_v3.svg](reader/public/tmp-images/c6_flowers_here_two_more_v3.svg) | 82,624 | -894…1875 | -736…607 |
| [c6_differentiation_operator_intro_v2.svg](images/c6_differentiation_operator_intro_v2.svg) | 16,152 | -628…698 | -322…678 |
| [c6_addition_operator_standalone_v2.svg](images/c6_addition_operator_standalone_v2.svg) | 14,082 | -628…639 | -322…678 |
| [c6_operators_acting_on_signatures_v2.svg](images/c6_operators_acting_on_signatures_v2.svg) | 104,883 | -1037…1312 | -455…802 |
| [c6_all_those_x1x2_graphs.svg](images/c6_all_those_x1x2_graphs.svg) | 66,818 | -910…1052 | 178…1068 |
| [c6_fg_prime_signature_cloud_v2.svg](images/c6_fg_prime_signature_cloud_v2.svg) | 29,984 | -1002…1424 | -327…874 |
| [c6_f_prime_g_prime_signature_cloud_v2.svg](images/c6_f_prime_g_prime_signature_cloud_v2.svg) | 21,429 | -394…1114 | -314…834 |
| [c6_x1x2_3600_cloud.svg](images/c6_x1x2_3600_cloud.svg) | 39,432 | -858…878 | -261…586 |
| [c6_explained_rat_equation.svg](images/c6_explained_rat_equation.svg) | 66,046 | -702…849 | 13…147 |
| [c6_chain_rule_reminder_cloud.svg](images/c6_chain_rule_reminder_cloud.svg) | 820 | 199…281 | 326…336 |
| [c6_sin_of_sin_graph.svg](images/c6_sin_of_sin_graph.svg) | 24,088 | 12…857 | -42…262 |
| [c6_windshield_wiper.svg](images/c6_windshield_wiper.svg) | 10,215 | -284…626 | 40…535 |
| [c6_dimensionless_plane_1_v1.svg](images/c6_dimensionless_plane_1_v1.svg) | 87,344 | -78…1248 | -352…1087 |
| [e6_bottom_radian_cloud.svg](images/e6_bottom_radian_cloud.svg) | 29,020 | -1853…688 | -1047…1662 |
| [e6_f_inverse_distinct.svg](images/e6_f_inverse_distinct.svg) | 34,309 | -395…533 | -259…783 |
| [e6_f_inverse_reversed.svg](images/e6_f_inverse_reversed.svg) | 25,818 | -603…731 | -259…783 |
| [e6_v_over_c_cancellation_cloud.svg](images/e6_v_over_c_cancellation_cloud.svg) | 4,981 | -395…290 | -292…349 |
| [e6_f_g_f_composition.svg](images/e6_f_g_f_composition.svg) | 10,380 | -395…803 | -259…785 |
| [e6_f_inverse_g_f_composition.svg](images/e6_f_inverse_g_f_composition.svg) | 24,355 | -395…803 | -400…785 |
| [e6_some_quotient.svg](images/e6_some_quotient.svg) | 36,591 | -1853…954 | -1047…1662 |

## Trigonometry II and Product Rule — additional exercises

### Questions and observations

- **Large scratchpad** in [svg_ch4_RATS_corridor_cloud.svg](images/svg_ch4_RATS_corridor_cloud.svg) — 2,086,732 bytes, including 13 embedded PNGs. All 13 are preserved in the editable source. None remain in default SVGO output. This is the first place to look if reducing source size.
- [svg_ch5_ex_max_xy_rainbow.svg](images/svg_ch5_ex_max_xy_rainbow.svg), [svg_ch5_ex_max_xy_fixed_distance_v2.svg](images/svg_ch5_ex_max_xy_fixed_distance_v2.svg) and [svg_ch5_ex_max_xy_angles_v2.svg](images/svg_ch5_ex_max_xy_angles_v2.svg) — Alternate heatmap and angle constructions occupy 202,890, 272,660 and 183,317 bytes respectively.
- [svg_ch5_ex_gas_sphere_butterfly.svg](images/svg_ch5_ex_gas_sphere_butterfly.svg) — The butterfly construction material extends to x = 3,383 on a 460-pixel canvas.
- [svg_ch4_RATS_rats.svg](images/svg_ch4_RATS_rats.svg) — This sign reads R-A-T-S, unlike Chapter 6’s R-A-T. Both match the surrounding text. Kept the small off-page shape in the scratchpad.

Compared all 35 editable and optimized drawings with their predecessors at 2× using resvg. Kept extra precision on the dashed constant-product curves. Small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [_e5_max_cosx_sinx_one_over_x_graph.svg](images/_e5_max_cosx_sinx_one_over_x_graph.svg) | 4,675 | -209…434 | -90…307 |
| [svg_ch5_ex_max_xy_xy_isosets.svg](images/svg_ch5_ex_max_xy_xy_isosets.svg) | 78,097 | -1300…765 | -131…1191 |
| [svg_ch5_ex_max_xy_rainbow.svg](images/svg_ch5_ex_max_xy_rainbow.svg) | 202,890 | -604…964 | -135…973 |
| [svg_ch5_ex_max_xy_fixed_distance_v2.svg](images/svg_ch5_ex_max_xy_fixed_distance_v2.svg) | 272,660 | -599…969 | -251…973 |
| [svg_ch5_ex_max_xy_angles_v2.svg](images/svg_ch5_ex_max_xy_angles_v2.svg) | 183,317 | -367…1001 | -122…664 |
| [svg_ch5_ex_max_xy_graph_v2.svg](images/svg_ch5_ex_max_xy_graph_v2.svg) | 22,773 | -360…630 | -50…220 |
| [svg_ch5_ex_max_xy_graph_degrees.svg](images/svg_ch5_ex_max_xy_graph_degrees.svg) | 30,185 | -360…630 | -50…220 |
| [svg_ch5_ex_gas_sphere.svg](images/svg_ch5_ex_gas_sphere.svg) | 2,769 | 271…370 | -151…357 |
| [svg_ch5_ex_gas_sphere_butterfly.svg](images/svg_ch5_ex_gas_sphere_butterfly.svg) | 105,842 | -662…3383 | -1288…1206 |
| [svg_ch5_ex_gas_sphere_profile.svg](images/svg_ch5_ex_gas_sphere_profile.svg) | 6,232 | 445…1031 | 421…531 |
| [svg_ch5_ex_gas_sphere_profile_2.svg](images/svg_ch5_ex_gas_sphere_profile_2.svg) | 20,767 | 402…805 | -168…461 |
| [svg_ch5_ex_gas_sphere_green_2_1_45.svg](images/svg_ch5_ex_gas_sphere_green_2_1_45.svg) | 18,565 | -56…547 | -19…381 |
| [svg_ch5_ex_gas_sphere_triangle_out_flat.svg](images/svg_ch5_ex_gas_sphere_triangle_out_flat.svg) | 3,411 | 58…334 | -270…494 |
| [e5_line_with_0_1_and_A.svg](images/e5_line_with_0_1_and_A.svg) | 3,121 | 59…376 | 90…104 |
| [e5_line_with_0_1_and_A_and_secant.svg](images/e5_line_with_0_1_and_A_and_secant.svg) | 17,799 | -100…637 | -182…443 |
| [e5_line_with_0_1_and_A_and_cos.svg](images/e5_line_with_0_1_and_A_and_cos.svg) | 17,988 | -107…637 | -182…507 |
| [e5_line_with_0_1_and_A_Agt1_step1.svg](images/e5_line_with_0_1_and_A_Agt1_step1.svg) | 2,726 | -93…542 | -11…283 |
| [e5_line_with_0_1_and_A_Alt1_step1_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step1_v3.svg) | 3,156 | 17…681 | -45…201 |
| [e5_line_with_0_1_and_A_Alt1_step2_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step2_v3.svg) | 3,155 | 17…681 | -11…201 |
| [e5_line_with_0_1_and_A_Alt1_step4_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step4_v3.svg) | 5,159 | 66…681 | -62…201 |
| [e5_line_with_0_1_and_A_Alt1_step5_v3_smaller.svg](images/e5_line_with_0_1_and_A_Alt1_step5_v3_smaller.svg) | 8,012 | -130…681 | -184…227 |
| [e5_line_with_0_1_and_A_tancot_without_A.svg](images/e5_line_with_0_1_and_A_tancot_without_A.svg) | 26,808 | -687…1377 | -182…507 |
| [e5_line_with_0_1_and_A_tancot_idea.svg](images/e5_line_with_0_1_and_A_tancot_idea.svg) | 27,408 | -687…1377 | -182…507 |
| [e5_line_with_0_1_and_A_tancot_idea_symmetric.svg](images/e5_line_with_0_1_and_A_tancot_idea_symmetric.svg) | 30,726 | -687…1377 | -239…507 |
| [e5_line_with_0_1_and_A_tancot_idea_symmetric_slope_explained.svg](images/e5_line_with_0_1_and_A_tancot_idea_symmetric_slope_explained.svg) | 44,323 | -687…1377 | -239…679 |
| [e5_line_with_0_1_and_A_tancot_idea_slope_explained.svg](images/e5_line_with_0_1_and_A_tancot_idea_slope_explained.svg) | 35,533 | -687…1377 | -182…507 |
| [svg_ch4_newton_quotient_unfinished.svg](images/svg_ch4_newton_quotient_unfinished.svg) | 12,562 | 10…1096 | -627…65 |
| [svg_ch4_RATS_timeline.svg](images/svg_ch4_RATS_timeline.svg) | 6,141 | 43…363 | -95…-53 |
| [svg_ch4_RATS_timeline_with_A_B.svg](images/svg_ch4_RATS_timeline_with_A_B.svg) | 21,688 | -177…702 | -214…147 |
| [svg_ch4_RATS_rats.svg](images/svg_ch4_RATS_rats.svg) | 601 | 516…569 | 309…360 |
| [svg_ch4_RATS_corridor_cloud.svg](images/svg_ch4_RATS_corridor_cloud.svg) | 2,086,732 | -2320…5086 | -2303…3978 |

## Product Rule, inverse functions and unused Chapter 4 exercises

### Questions and observations

- **Restored** [the rising g′ graph](images/svg_ch4_sketch_the_middle_a_sol5.svg) from `b732bcdda`. Commit `2c109a517` had replaced it with a copy of [the descending h′ graph](images/svg_ch4_sketch_the_middle_b_sol12.svg). Both reference graphs retain their original canvas sizes. The restored file has a different set of drafts in its scratchpad.
- [Joining the pieces of h′](images/svg_ch4_sketch_the_middle_b_sol9.svg) — Moved the stray arrow and neighboring marginal marks off the left edge into the hidden scratchpad. The 2× comparison found changes only at the two clipped marks.
- [svg_ch4_sketch_the_middle_a_sol3.svg](images/svg_ch4_sketch_the_middle_a_sol3.svg), [svg_ch4_sketch_the_middle_a_sol4.svg](images/svg_ch4_sketch_the_middle_a_sol4.svg), [svg_ch4_sketch_the_middle_b_sol3.svg](images/svg_ch4_sketch_the_middle_b_sol3.svg) and [svg_ch4_sketch_the_middle_b_sol12.svg](images/svg_ch4_sketch_the_middle_b_sol12.svg) — Removed 66 empty use elements pointing to missing glyph definitions. The four drawings render identically before and after cleanup.
- [svg_ch4_sketch_the_middle_b_sol5.svg](images/svg_ch4_sketch_the_middle_b_sol5.svg) — The scratchpad spans more than 11,500 horizontal units on a 600-pixel canvas. [svg_ch4_sketch_the_middle_a_sol2.svg](images/svg_ch4_sketch_the_middle_a_sol2.svg) and [svg_ch4_sketch_the_middle_b_sol1.svg](images/svg_ch4_sketch_the_middle_b_sol1.svg) also have large collections of off-page sketches.
- [svg_ch4_pacman1_maze.svg](images/svg_ch4_pacman1_maze.svg) — Shared two pellet definitions across 241 small and four large pellets. Kept the separate inline marker [svg_ch4_pacman1_pellet5_inline.svg](images/svg_ch4_pacman1_pellet5_inline.svg) sized by its viewBox so it can scale with the text.
- [e6_f_inverse_upright.svg](reader/public/tmp-images/e6_f_inverse_upright.svg) — Normalized the canvas to 440 by 350, preserving the inverse and its reflection. This source lives under reader/public/tmp-images.

Compared editable and optimized versions against their predecessors at 2× using resvg. Compared g′ against the recovered original. Apart from the two clipped marks, only small edge differences remain.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_RATS_equation.svg](images/svg_ch4_RATS_equation.svg) | 29,585 | -871…1431 | -268…132 |
| [svg_ch4_RATS_equation_over_Dt.svg](images/svg_ch4_RATS_equation_over_Dt.svg) | 38,992 | -673…1417 | -281…238 |
| [svg_ch4_RATS_first_term_lhs_cloud.svg](images/svg_ch4_RATS_first_term_lhs_cloud.svg) | 53,075 | -871…2262 | -483…724 |
| [svg_ch4_RATS_first_term_cloud.svg](images/svg_ch4_RATS_first_term_cloud.svg) | 53,075 | -871…2262 | -483…724 |
| [svg_ch4_RATS_second_term_cloud.svg](images/svg_ch4_RATS_second_term_cloud.svg) | 346 | 968…1001 | -50…-14 |
| [e6_f_inverse_upright.svg](reader/public/tmp-images/e6_f_inverse_upright.svg) | 38,480 | -603…767 | -259…783 |
| [svg_ch4_sketch_the_middle_a.svg](images/svg_ch4_sketch_the_middle_a.svg) | 14,893 | -4676…-494 | 443…836 |
| [svg_ch4_sketch_the_middle_a_sol1.svg](images/svg_ch4_sketch_the_middle_a_sol1.svg) | 82,040 | -115…1522 | -108…301 |
| [svg_ch4_sketch_the_middle_a_sol2.svg](images/svg_ch4_sketch_the_middle_a_sol2.svg) | 137,908 | -3595…5681 | -2136…4915 |
| [svg_ch4_sketch_the_middle_a_sol3.svg](images/svg_ch4_sketch_the_middle_a_sol3.svg) | 63,932 | -132…1524 | -215…648 |
| [svg_ch4_sketch_the_middle_a_sol4.svg](images/svg_ch4_sketch_the_middle_a_sol4.svg) | 96,324 | -3595…5681 | -2136…4915 |
| [svg_ch4_sketch_the_middle_a_sol5.svg](images/svg_ch4_sketch_the_middle_a_sol5.svg) | 75,099 | -2553…1160 | -1729…612 |
| [svg_ch4_sketch_the_middle_b.svg](images/svg_ch4_sketch_the_middle_b.svg) | 15,534 | -6998…4593 | -3089…4759 |
| [svg_ch4_sketch_the_middle_b_sol1.svg](images/svg_ch4_sketch_the_middle_b_sol1.svg) | 134,783 | -3880…5502 | -2270…4782 |
| [svg_ch4_sketch_the_middle_b_sol2.svg](images/svg_ch4_sketch_the_middle_b_sol2.svg) | 90,279 | -2651…874 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_sol3.svg](images/svg_ch4_sketch_the_middle_b_sol3.svg) | 74,431 | -127…835 | -214…436 |
| [svg_ch4_sketch_the_middle_b_sol4.svg](images/svg_ch4_sketch_the_middle_b_sol4.svg) | 106,159 | -2651…870 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_cloud.svg](images/svg_ch4_sketch_the_middle_b_cloud.svg) | 28,710 | -517…456 | 63…892 |
| [svg_ch4_sketch_the_middle_b_sol5.svg](images/svg_ch4_sketch_the_middle_b_sol5.svg) | 154,247 | -6001…5502 | -2369…5420 |
| [svg_ch4_sketch_the_middle_b_sol6.svg](images/svg_ch4_sketch_the_middle_b_sol6.svg) | 101,412 | -2651…870 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_sol7.svg](images/svg_ch4_sketch_the_middle_b_sol7.svg) | 71,097 | -1915…870 | -1297…459 |
| [svg_ch4_sketch_the_middle_b_sol8.svg](images/svg_ch4_sketch_the_middle_b_sol8.svg) | 102,020 | -2651…874 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_sol9.svg](images/svg_ch4_sketch_the_middle_b_sol9.svg) | 109,227 | -2651…884 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_sol10.svg](images/svg_ch4_sketch_the_middle_b_sol10.svg) | 62,510 | -1915…930 | -1297…501 |
| [svg_ch4_sketch_the_middle_b_sol11.svg](images/svg_ch4_sketch_the_middle_b_sol11.svg) | 113,176 | -2651…870 | -1297…822 |
| [svg_ch4_sketch_the_middle_b_sol12.svg](images/svg_ch4_sketch_the_middle_b_sol12.svg) | 44,134 | -2651…870 | -1297…822 |
| [svg_ch4_pacman1_hor0.svg](images/svg_ch4_pacman1_hor0.svg) | 5,722 | -558…406 | -155…-61 |
| [svg_ch4_pacman1_x_prime_t_scloud.svg](images/svg_ch4_pacman1_x_prime_t_scloud.svg) | 15,066 | -650…1704 | -439…1170 |
| [svg_ch4_pacman1_maze.svg](images/svg_ch4_pacman1_maze.svg) | 50,902 | 168…1250 | -311…848 |
| [svg_ch4_pacman1_hor1.svg](images/svg_ch4_pacman1_hor1.svg) | 17,236 | -1044…438 | 50…684 |
| [svg_ch4_pacman1_ver1.svg](images/svg_ch4_pacman1_ver1.svg) | 14,367 | -411…1042 | -139…654 |
| [svg_ch4_pacman1_hor2.svg](images/svg_ch4_pacman1_hor2.svg) | 44,548 | -1044…1068 | -54…752 |
| [svg_ch4_pacman1_ver2.svg](images/svg_ch4_pacman1_ver2.svg) | 16,110 | -411…1042 | -139…691 |

## Unused Chapter 4 exercises, batch 2

### Questions and observations

- [svg_ch4_pacman2_maze.svg](images/svg_ch4_pacman2_maze.svg) — Removed eight pellets painted twice at y = 325. The plain maze has 369 distinct pellet positions. The four annotated versions, beginning with [svg_ch4_pacman2_upper_left_highlight.svg](images/svg_ch4_pacman2_upper_left_highlight.svg), have 376. The seven additional pellets run through the middle at y = 385, x = 305 to 425 in the annotated drawings. Is that intentional? Kept each version as drawn.
- [svg_ch4_pacman1_initial_motions.svg](images/svg_ch4_pacman1_initial_motions.svg) — The first displacement stays fractional because the starting position is unknown.
- [svg_ch4_pacman2_frankenstein_first_big_purple.svg](images/svg_ch4_pacman2_frankenstein_first_big_purple.svg) — The two-second span is labeled correctly. The surrounding text deliberately uses three seconds before revisiting the subtraction.
- [svg_ch4_pacman1_maze_two_possibilities.svg](images/svg_ch4_pacman1_maze_two_possibilities.svg) — The scratchpad extends to x = 4663. [svg_ch4_pacman2_continued_highlights.svg](images/svg_ch4_pacman2_continued_highlights.svg) has the largest scratchpad by size, about 94 kB.

Compared editable and optimized versions with their predecessors using resvg at 2× and the eight inline markers at 32×. Differences are confined to edges and small shifts in lettering after optimization, including “DOWNWARD” in [svg_ch4_pacman2_frankenstein_third_big_purple.svg](images/svg_ch4_pacman2_frankenstein_third_big_purple.svg).

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_pacman1_velocity_times_amt_time_cloud.svg](images/svg_ch4_pacman1_velocity_times_amt_time_cloud.svg) | 31,808 | -220…1418 | -206…545 |
| [svg_ch4_pacman1_cells_per_second_times_seconds_cloud.svg](images/svg_ch4_pacman1_cells_per_second_times_seconds_cloud.svg) | 12,192 | -118…433 | -86…252 |
| [svg_ch4_pacman1_initial_displacements_before_rounding.svg](images/svg_ch4_pacman1_initial_displacements_before_rounding.svg) | 8,868 | -234…147 | -107…556 |
| [svg_ch4_pacman1_initial_motions.svg](images/svg_ch4_pacman1_initial_motions.svg) | 10,752 | -229…244 | -105…557 |
| [svg_ch4_pacman1_maze_two_possibilities.svg](images/svg_ch4_pacman1_maze_two_possibilities.svg) | 70,271 | -1147…4663 | -179…1481 |
| [svg_ch4_pacman1_hor3.svg](images/svg_ch4_pacman1_hor3.svg) | 4,674 | -553…736 | -148…605 |
| [svg_ch4_pacman1_ver3.svg](images/svg_ch4_pacman1_ver3.svg) | 2,003 | -95…735 | 50…631 |
| [svg_ch4_pacman1_maze_would_collide.svg](images/svg_ch4_pacman1_maze_would_collide.svg) | 39,892 | 38…1193 | -179…1481 |
| [svg_ch4_pacman1_maze_bring_around.svg](images/svg_ch4_pacman1_maze_bring_around.svg) | 40,724 | 132…1233 | -179…1481 |
| [svg_ch4_pacman1_maze_final_solution.svg](images/svg_ch4_pacman1_maze_final_solution.svg) | 40,722 | 132…1193 | -179…1481 |
| [svg_ch4_pacman2_maze.svg](images/svg_ch4_pacman2_maze.svg) | 639 | 188…752 | -154…-112 |
| [svg_ch4_pacman2_frankenstein.svg](images/svg_ch4_pacman2_frankenstein.svg) | 16,816 | -881…2348 | -446…1035 |
| [svg_ch4_pacman2_frankenstein_at_23_7.svg](images/svg_ch4_pacman2_frankenstein_at_23_7.svg) | 7,152 | -162…233 | -34…334 |
| [svg_ch4_pacman2_4_point_8_cloud.svg](images/svg_ch4_pacman2_4_point_8_cloud.svg) | 73,735 | -843…1022 | -249…999 |
| [svg_ch4_pacman2_frankenstein_at_26.svg](images/svg_ch4_pacman2_frankenstein_at_26.svg) | 11,538 | -134…541 | -44…397 |
| [svg_ch4_pacman2_frankenstein_at_27_and_30.svg](images/svg_ch4_pacman2_frankenstein_at_27_and_30.svg) | 12,875 | -134…1059 | -44…397 |
| [svg_ch4_pacman2_frankenstein_at_31.svg](images/svg_ch4_pacman2_frankenstein_at_31.svg) | 20,956 | -134…1059 | -44…644 |
| [svg_ch4_pacman2_frankenstein_first_big_purple.svg](images/svg_ch4_pacman2_frankenstein_first_big_purple.svg) | 31,545 | -220…1059 | -44…728 |
| [svg_ch4_pacman2_frankenstein_first_big_purple_annotations.svg](images/svg_ch4_pacman2_frankenstein_first_big_purple_annotations.svg) | 44,602 | -302…1059 | -105…728 |
| [svg_ch4_pacman2_upper_left_highlight.svg](images/svg_ch4_pacman2_upper_left_highlight.svg) | 13,956 | -344…860 | -154…872 |
| [svg_ch4_pacman2_frankenstein_second_big_purple.svg](images/svg_ch4_pacman2_frankenstein_second_big_purple.svg) | 67,052 | -425…1059 | -186…728 |
| [svg_ch4_pacman2_upper_right_highlight.svg](images/svg_ch4_pacman2_upper_right_highlight.svg) | 24,197 | -223…1626 | -154…894 |
| [svg_ch4_pacman2_frankenstein_first_warning_purple.svg](images/svg_ch4_pacman2_frankenstein_first_warning_purple.svg) | 46,372 | -425…1059 | -186…652 |
| [svg_ch4_pacman2_frankenstein_second_warning_purple.svg](images/svg_ch4_pacman2_frankenstein_second_warning_purple.svg) | 46,372 | -425…1059 | -186…652 |
| [svg_ch4_pacman2_corrected_highlights.svg](images/svg_ch4_pacman2_corrected_highlights.svg) | 59,442 | -484…1626 | -263…894 |
| [svg_ch4_pacman2_frankenstein_third_big_purple.svg](images/svg_ch4_pacman2_frankenstein_third_big_purple.svg) | 7,654 | -31…1059 | 382…634 |
| [svg_ch4_pacman2_continued_highlights.svg](images/svg_ch4_pacman2_continued_highlights.svg) | 93,681 | -484…1626 | -376…1255 |

## Remaining Chapter 4 and 5 exercise figures

### Questions and observations

- **Arithmetic typo** — [svg_ch5_ex_bomb_shelter_annotated.svg](images/svg_ch5_ex_bomb_shelter_annotated.svg) and [the solution](content/ch5/ch5^exercises/_blueprints_open_bomb_shelter_door_.wly#L69) both say 66 − 18 = 44. The difference is 48. All three angles on lines 81–89 check out using 48.
- **Resolved** — All five rises in [svg_ch4_one_long_line_with_rises_shown.svg](images/svg_ch4_one_long_line_with_rises_shown.svg) now show 1.6(c + a/2), matching the [solution](content/ch4/ch4^exercises/_from_second_derivative_.wly#L325).
- **Resolved** — Restored [svg_velocity_vector_radius_2_speed_3_centered.svg](images/svg_velocity_vector_radius_2_speed_3_centered.svg) from the original 480 × 370 drawing in GitLab’s `book-src/ch4figs`. The [velocity exercise](content/ch4/ch4^exercises/_circular_motion_2_3_velocity_vector_sketch_.wly#L27) now shows the velocity vector and the path of its tip. The [acceleration figure](images/svg_ch4_what_is_the_acceleration_vector_centered.svg) is unchanged.
- **Resolved** — Restored [svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg](images/svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg) from GitLab for [the left-right motion](content/ch4/ch4^exercises/_pacman_2_.wly#L293). Line 287 still shows the preceding reversal down and left.
- **Large drafts** — [svg_ch5_ex_x_plus_y_rainbow_v2.svg](images/svg_ch5_ex_x_plus_y_rainbow_v2.svg) and [svg_ch5_ex_x_plus_y_rainbow.svg](images/svg_ch5_ex_x_plus_y_rainbow.svg) contain the two largest scratchpads. The connector sketches in [svg_ch4_one_long_line_connector_curve_lower_bound_area.svg](images/svg_ch4_one_long_line_connector_curve_lower_bound_area.svg) extend over 3,300 units horizontally, and [svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg](images/svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg) extends past x = 2,700.

Compared the restored velocity figure with its GitLab source at 4×. The initial pass compared all 93 sources and default SVGO outputs to their previous versions with resvg at 2×. Retained extra path precision where rounding shifted the artwork. Small rendering differences include a slight shift of the hand-drawn 4 on the horizontal axis after optimization in [svg_velocity_vector_radius_2_speed_3_centered.svg](images/svg_velocity_vector_radius_2_speed_3_centered.svg), [svg_ch4_what_is_the_acceleration_vector_uncentered.svg](images/svg_ch4_what_is_the_acceleration_vector_uncentered.svg) and [svg_ch4_what_is_the_acceleration_vector_centered.svg](images/svg_ch4_what_is_the_acceleration_vector_centered.svg).

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch4_pacman2_frankenstein_back_in_purple.svg](images/svg_ch4_pacman2_frankenstein_back_in_purple.svg) | 59,542 | -31…1059 | -123…659 |
| [svg_ch4_pacman2_frankenstein_back_out_purple.svg](images/svg_ch4_pacman2_frankenstein_back_out_purple.svg) | 20,344 | -31…1059 | 382…659 |
| [svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg](images/svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg) | 32,949 | -31…1059 | 69…659 |
| [svg_velocity_vector_radius_2_speed_3_sketch_1.svg](images/svg_velocity_vector_radius_2_speed_3_sketch_1.svg) | 5,839 | 265…550 | -244…370 |
| [svg_velocity_vector_radius_2_speed_3_centered.svg](images/svg_velocity_vector_radius_2_speed_3_centered.svg) | 16,359 | -11…554 | -257…575 |
| [svg_ch4_what_is_the_acceleration_vector_uncentered.svg](images/svg_ch4_what_is_the_acceleration_vector_uncentered.svg) | 32,231 | -11…500 | -253…511 |
| [svg_ch4_what_is_the_acceleration_vector_centered.svg](images/svg_ch4_what_is_the_acceleration_vector_centered.svg) | 14,225 | -106…495 | -231…360 |
| [svg_ch4_velocity_vector_radius_3_speed_2_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_uncentered.svg) | 20,352 | -74…774 | -340…456 |
| [svg_ch4_velocity_vector_radius_3_speed_2_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_centered.svg) | 16,530 | -26…550 | -253…575 |
| [svg_ch4_velocity_vector_radius_3_speed_2_acceleration_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_acceleration_uncentered.svg) | 16,661 | -26…550 | -253…575 |
| [svg_ch4_velocity_vector_radius_3_speed_2_acceleration_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_acceleration_centered.svg) | 17,850 | -26…550 | -253…575 |
| [svg_ch4_velocity_vector_radius_3_speed_2_jerk_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_jerk_uncentered.svg) | 18,200 | -26…550 | -253…575 |
| [svg_ch4_velocity_vector_radius_3_speed_2_jerk_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_jerk_centered.svg) | 18,200 | -26…550 | -253…575 |
| [svg_ch4_velocity_vector_radius_3_speed_2_with_position.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_with_position.svg) | 23,618 | -26…595 | -253…742 |
| [svg_ch4_ex_general_circular_motion_uncentered.svg](images/svg_ch4_ex_general_circular_motion_uncentered.svg) | 61,572 | -487…633 | -81…742 |
| [svg_ch4_ex_general_circular_motion_centered.svg](images/svg_ch4_ex_general_circular_motion_centered.svg) | 75,781 | -487…633 | -81…742 |
| [svg_ch4_ex_four_particles_radius_3.svg](images/svg_ch4_ex_four_particles_radius_3.svg) | 11,066 | -239…1321 | -94…1415 |
| [svg_ch4_ex_four_particles_radius_3_four_minis.svg](images/svg_ch4_ex_four_particles_radius_3_four_minis.svg) | 14,922 | -383…1321 | -146…1415 |
| [svg_ch4_ex_cosine_recall.svg](images/svg_ch4_ex_cosine_recall.svg) | 3,242 | -86…1400 | -312…549 |
| [svg_ch4_ex_cosine_recall_cloud.svg](images/svg_ch4_ex_cosine_recall_cloud.svg) | 17,537 | 37…1170 | -381…686 |
| [svg_ch4_one_long_line.svg](images/svg_ch4_one_long_line.svg) | 2,393 | 599…809 | 327…461 |
| [svg_ch4_one_long_line_with_purple.svg](images/svg_ch4_one_long_line_with_purple.svg) | 32,271 | -228…1055 | -91…461 |
| [svg_ch4_one_long_line_positive_area.svg](images/svg_ch4_one_long_line_positive_area.svg) | 92,389 | -410…1018 | -559…950 |
| [svg_ch4_one_long_line_negative_area.svg](images/svg_ch4_one_long_line_negative_area.svg) | 138,284 | -410…1018 | -559…950 |
| [svg_ch4_one_long_line_a_is_about_1_cloud.svg](images/svg_ch4_one_long_line_a_is_about_1_cloud.svg) | 46,810 | -184…1796 | -462…669 |
| [svg_ch4_one_long_line_solution_sketch_1.svg](images/svg_ch4_one_long_line_solution_sketch_1.svg) | 50,305 | -946…556 | -480…1384 |
| [svg_ch4_one_long_line_c_is_approx_0_point_2_cloud.svg](images/svg_ch4_one_long_line_c_is_approx_0_point_2_cloud.svg) | 29,967 | -293…403 | -87…486 |
| [svg_ch4_one_long_line_solution_sketch_2.svg](images/svg_ch4_one_long_line_solution_sketch_2.svg) | 137,586 | -946…556 | -573…1384 |
| [svg_ch4_one_long_line_c_is_approx_minus_a_over_2_cloud.svg](images/svg_ch4_one_long_line_c_is_approx_minus_a_over_2_cloud.svg) | 34,643 | -293…403 | -87…486 |
| [svg_ch4_one_long_line_solution_sketch_3.svg](images/svg_ch4_one_long_line_solution_sketch_3.svg) | 132,337 | -946…556 | -367…1384 |
| [svg_ch4_one_long_line_what_are_the_rises_1.svg](images/svg_ch4_one_long_line_what_are_the_rises_1.svg) | 31,270 | -902…558 | -480…1384 |
| [svg_ch4_one_long_line_what_are_the_rises_2.svg](images/svg_ch4_one_long_line_what_are_the_rises_2.svg) | 30,790 | -902…558 | -480…1384 |
| [svg_ch4_one_long_line_connector_curve_lower_bound.svg](images/svg_ch4_one_long_line_connector_curve_lower_bound.svg) | 117,259 | -1336…2014 | -980…1753 |
| [svg_ch4_one_long_line_connector_curve_upper_bound.svg](images/svg_ch4_one_long_line_connector_curve_upper_bound.svg) | 130,356 | -1336…1695 | -980…1753 |
| [svg_ch4_one_long_line_what_are_the_rises_3.svg](images/svg_ch4_one_long_line_what_are_the_rises_3.svg) | 84,010 | -902…837 | -133…2002 |
| [svg_ch4_one_long_line_connector_curve_lower_bound_area.svg](images/svg_ch4_one_long_line_connector_curve_lower_bound_area.svg) | 172,749 | -1336…2014 | -980…1753 |
| [svg_ch4_one_long_line_connector_curve_upper_bound_area.svg](images/svg_ch4_one_long_line_connector_curve_upper_bound_area.svg) | 140,239 | -1336…1695 | -980…1753 |
| [svg_ch4_one_long_line_inequality_2.svg](images/svg_ch4_one_long_line_inequality_2.svg) | 332 | 270…684 | 788…1537 |
| [svg_ch4_one_long_line_inequality_3.svg](images/svg_ch4_one_long_line_inequality_3.svg) | 332 | 270…684 | 788…1537 |
| [svg_ch4_one_long_line_equality.svg](images/svg_ch4_one_long_line_equality.svg) | 9,188 | 683…3350 | 30…1537 |
| [svg_ch4_one_long_line_area_surgery.svg](images/svg_ch4_one_long_line_area_surgery.svg) | 104,422 | -643…4823 | -564…1537 |
| [svg_ch4_one_long_line_concave_connector.svg](images/svg_ch4_one_long_line_concave_connector.svg) | 88,675 | -902…837 | -133…2002 |
| [svg_ch4_one_long_line_with_rises_shown.svg](images/svg_ch4_one_long_line_with_rises_shown.svg) | 62,100 | -902…633 | -324…1384 |
| [svg_ch5_ex_cos_and_cos2_comparison.svg](images/svg_ch5_ex_cos_and_cos2_comparison.svg) | 12,195 | -403…1195 | -437…714 |
| [svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg](images/svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg) | 165,982 | -888…2725 | -271…680 |
| [svg_ch5_ex_cos_and_cos2_comparison_step1_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step1_cloud.svg) | 75,626 | -382…1180 | -594…321 |
| [svg_ch5_ex_cos_and_cos2_comparison_step2_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step2_cloud.svg) | 74,459 | -323…1180 | -594…321 |
| [svg_ch5_ex_cos_and_cos2_comparison_step3_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step3_cloud.svg) | 76,478 | -382…1180 | -594…321 |
| [svg_ch5_ex_cos_and_cos2_comparison_pythagorean_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_pythagorean_cloud.svg) | 27,153 | -323…689 | -138…238 |
| [svg_ch5_ex_cos_to_sin_plus_cos_reminder.svg](images/svg_ch5_ex_cos_to_sin_plus_cos_reminder.svg) | 2,130 | -153…367 | -42…281 |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison.svg) | 12,023 | -403…1195 | -437…714 |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison_sinxcosx_max.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison_sinxcosx_max.svg) | 13,976 | -569…581 | -318…714 |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison_zoomed_in.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison_zoomed_in.svg) | 52,374 | -1401…879 | -529…740 |
| [svg_ch5_ex_polar_discovery.svg](images/svg_ch5_ex_polar_discovery.svg) | 44,860 | -453…791 | -12…360 |
| [svg_ch5_ex_polar_discovery_1_1.svg](images/svg_ch5_ex_polar_discovery_1_1.svg) | 6,183 | 80…393 | -112…324 |
| [svg_ch5_ex_polar_discovery_cloud.svg](images/svg_ch5_ex_polar_discovery_cloud.svg) | 10,646 | 17…198 | -69…205 |
| [svg_ch5_ex_polar_discovery2_cloud.svg](images/svg_ch5_ex_polar_discovery2_cloud.svg) | 46,063 | -274…879 | -189…316 |
| [svg_ch5_ex_60_tangent.svg](images/svg_ch5_ex_60_tangent.svg) | 7,510 | -506…501 | -293…222 |
| [svg_ch5_ex_60_tangent_with_coordinates.svg](images/svg_ch5_ex_60_tangent_with_coordinates.svg) | 38,805 | -506…501 | -293…518 |
| [svg_ch5_ex_60_tangent_sec_cloud.svg](images/svg_ch5_ex_60_tangent_sec_cloud.svg) | 9,539 | -30…387 | -224…-39 |
| [svg_ch5_ex_60_tangent_csc_cloud.svg](images/svg_ch5_ex_60_tangent_csc_cloud.svg) | 9,078 | -195…568 | -135…403 |
| [bomb_shelter_door_tru_sizes.svg](images/bomb_shelter_door_tru_sizes.svg) | 2,611 | 612…730 | 251…273 |
| [svg_ch5_ex_bomb_shelter_door_alpha_x0y0.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_x0y0.svg) | 35,456 | -248…486 | -45…416 |
| [svg_ch5_ex_bomb_shelter_door_alpha_decomposed.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_decomposed.svg) | 40,275 | -248…486 | -45…416 |
| [svg_ch5_ex_bomb_shelter_door_alpha_cloud.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_cloud.svg) | 5,208 | -134…658 | -89…367 |
| [svg_ch5_ex_double_pre_processing.svg](images/svg_ch5_ex_double_pre_processing.svg) | 21,923 | 13…557 | 36…709 |
| [svg_ch5_ex_double_pre_processing_stops_1.svg](images/svg_ch5_ex_double_pre_processing_stops_1.svg) | 14,164 | -40…557 | 31…168 |
| [svg_ch5_ex_double_pre_processing_stops_2.svg](images/svg_ch5_ex_double_pre_processing_stops_2.svg) | 15,438 | -252…664 | 31…168 |
| [svg_ch5_ex_double_pre_processing_Bz_alone.svg](images/svg_ch5_ex_double_pre_processing_Bz_alone.svg) | 4,095 | 9…138 | 105…182 |
| [svg_ch5_ex_double_pre_processing_Au_alone.svg](images/svg_ch5_ex_double_pre_processing_Au_alone.svg) | 1,325 | 9…136 | -86…-10 |
| [svg_ch5_ex_double_pre_processing_Bz_mid.svg](images/svg_ch5_ex_double_pre_processing_Bz_mid.svg) | 24,441 | -87…456 | -72…195 |
| [svg_ch5_ex_double_pre_processing_Au_mid.svg](images/svg_ch5_ex_double_pre_processing_Au_mid.svg) | 24,359 | -87…456 | -99…58 |
| [svg_ch5_ex_double_POST_processing.svg](images/svg_ch5_ex_double_POST_processing.svg) | 21,923 | 13…557 | 36…709 |
| [svg_ch5_ex_double_POST_processing_stops_1.svg](images/svg_ch5_ex_double_POST_processing_stops_1.svg) | 13,861 | 22…549 | -301…-225 |
| [svg_ch5_ex_double_POST_processing_Bz_mid.svg](images/svg_ch5_ex_double_POST_processing_Bz_mid.svg) | 19,691 | -87…456 | -72…58 |
| [svg_ch5_ex_double_POST_processing_Au_mid.svg](images/svg_ch5_ex_double_POST_processing_Au_mid.svg) | 19,691 | -87…456 | -72…58 |
| [svg_ch5_ex_cos_Bx_plus_C_step_1.svg](images/svg_ch5_ex_cos_Bx_plus_C_step_1.svg) | 41,301 | -945…1569 | -386…395 |
| [svg_ch5_ex_cos_Bx_plus_C_step_2.svg](images/svg_ch5_ex_cos_Bx_plus_C_step_2.svg) | 40,219 | -1957…2811 | -926…497 |
| [e5_max_cosx_plus_sinx_x1_y1_x2_y2.svg](images/e5_max_cosx_plus_sinx_x1_y1_x2_y2.svg) | 15,246 | -261…410 | -507…645 |
| [svg_ch5_ex_x_plus_y_rainbow_v2.svg](images/svg_ch5_ex_x_plus_y_rainbow_v2.svg) | 220,975 | -604…964 | -135…973 |
| [svg_ch5_ex_x_plus_y_eta_over_2.svg](images/svg_ch5_ex_x_plus_y_eta_over_2.svg) | 14,179 | -346…547 | -177…371 |
| [svg_ch5_ex_x_plus_y_intersections_x0_y0_ver.svg](images/svg_ch5_ex_x_plus_y_intersections_x0_y0_ver.svg) | 12,826 | -261…410 | -507…645 |
| [svg_ch5_ex_x_plus_y_pythagoras.svg](images/svg_ch5_ex_x_plus_y_pythagoras.svg) | 21,418 | -346…547 | -177…371 |
| [svg_ch5_ex_x_plus_y_option1.svg](images/svg_ch5_ex_x_plus_y_option1.svg) | 30,939 | -648…990 | -507…762 |
| [svg_ch5_ex_x_plus_y_option2.svg](images/svg_ch5_ex_x_plus_y_option2.svg) | 30,402 | -648…990 | -903…366 |
| [svg_ch5_ex_x_plus_y_intersections.svg](images/svg_ch5_ex_x_plus_y_intersections.svg) | 10,510 | -261…410 | -507…645 |
| [svg_ch5_ex_x_plus_y_rainbow.svg](images/svg_ch5_ex_x_plus_y_rainbow.svg) | 173,108 | -604…964 | -135…973 |
| [svg_ch5_ex_maximum_of_sin_plus_cos_with_answer.svg](images/svg_ch5_ex_maximum_of_sin_plus_cos_with_answer.svg) | 6,128 | 9…560 | -318…281 |

## Chapter 5 — three unused exercises

- **Clipped lettering** — In [svg_ch5_ex_costan_powers_cot_48_big.svg](images/svg_ch5_ex_costan_powers_cot_48_big.svg), the bottom of a stray θ showed at the top edge near x = 341. Moved the glyph to the hidden scratchpad.
- **Wide drafts** — The two tangent spirals, both staircases and the cotangent spiral contain draft material extending from x = −3,169 to 3,357 on 500-pixel canvases. The largest scratchpad by file size belongs to [svg_ch5_ex_costan_powers_circles.svg](images/svg_ch5_ex_costan_powers_circles.svg).
- Compared all 18 editable SVGs and their default SVGO outputs with the originals at 3× using resvg. Apart from the clipped θ, differences were confined to small changes along edges. The exercise text and selection are unchanged.

### Hidden scratchpads

| File | Bytes | Horizontal extent | Vertical extent |
|---|---:|---:|---:|
| [svg_ch5_ex_horizontal_projection_sphere_sec_cloud.svg](images/svg_ch5_ex_horizontal_projection_sphere_sec_cloud.svg) | 43,667 | -519…1671 | -521…888 |
| [svg_ch5_ex_cos_01x.svg](images/svg_ch5_ex_cos_01x.svg) | 33,345 | -565…606 | -78…411 |
| [svg_ch5_ex_cos_01x_2.svg](images/svg_ch5_ex_cos_01x_2.svg) | 32,072 | -565…687 | -188…411 |
| [svg_ch5_ex_cos_01x_4.svg](images/svg_ch5_ex_cos_01x_4.svg) | 1,086 | 591…606 | 37…50 |
| [svg_ch5_ex_costan_powers_cos_bounce.svg](images/svg_ch5_ex_costan_powers_cos_bounce.svg) | 13,186 | -127…471 | 91…592 |
| [svg_ch5_ex_costan_powers_cos_snail.svg](images/svg_ch5_ex_costan_powers_cos_snail.svg) | 2,072 | -140…-39 | 199…245 |
| [svg_ch5_ex_costan_powers_cos_inverted_towers.svg](images/svg_ch5_ex_costan_powers_cos_inverted_towers.svg) | 21,794 | -1103…587 | -443…1137 |
| [svg_ch5_ex_costan_powers_circles.svg](images/svg_ch5_ex_costan_powers_circles.svg) | 53,114 | -687…1251 | -541…787 |
| [svg_ch5_ex_costan_powers_tan_48_big.svg](images/svg_ch5_ex_costan_powers_tan_48_big.svg) | 45,045 | -3169…3357 | -259…837 |
| [svg_ch5_ex_costan_powers_tan_48_big_other_spiral.svg](images/svg_ch5_ex_costan_powers_tan_48_big_other_spiral.svg) | 45,425 | -3169…3357 | -259…837 |
| [svg_ch5_ex_costan_powers_tan_48_wedge.svg](images/svg_ch5_ex_costan_powers_tan_48_wedge.svg) | 50,121 | -3169…3357 | -660…837 |
| [svg_ch5_ex_costan_powers_tan_48_other_wedge.svg](images/svg_ch5_ex_costan_powers_tan_48_other_wedge.svg) | 51,186 | -3169…3357 | -660…837 |
| [svg_ch5_ex_costan_powers_cos_snail_other_way.svg](images/svg_ch5_ex_costan_powers_cos_snail_other_way.svg) | 2,072 | -140…-39 | 199…245 |
| [svg_ch5_ex_costan_powers_cos_towers_other_way.svg](images/svg_ch5_ex_costan_powers_cos_towers_other_way.svg) | 22,396 | -1103…587 | -443…1137 |
| [svg_ch5_ex_costan_powers_cot_48_big.svg](images/svg_ch5_ex_costan_powers_cot_48_big.svg) | 52,697 | -3169…3357 | -123…1173 |
| [svg_ch5_ex_costan_powers_sin_snail.svg](images/svg_ch5_ex_costan_powers_sin_snail.svg) | 9,298 | -489…352 | -219…64 |
| [svg_ch5_ex_costan_powers_sin_snail_other_way.svg](images/svg_ch5_ex_costan_powers_sin_snail_other_way.svg) | 9,298 | -489…352 | -219…64 |
