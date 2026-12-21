# SVG cleanup log

Sizes are bytes. Savings compare the new SVGO output with the previous SVGO output, using the same local SVGO defaults for both. The five columns show the editable files and the resulting delivery size. See [review notes](SVG_REVIEW.md) for scratchpads and questions.

## Chapter 3, batch 1

This batch starts after the six figures already cleaned, follows chapter and exercise order, and skips JPEGs and duplicate references.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch3_0.5625_cloud.svg](images/svg_ch3_0.5625_cloud.svg) | 68,374 | 63,776 | 6,187 | 50.9% |
| [svg_ch3_ch_wiggle_graph.svg](images/svg_ch3_ch_wiggle_graph.svg) | 9,603 | 9,900 | 7,685 | 19.5% |
| [svg_ch3_ch_circle.svg](images/svg_ch3_ch_circle.svg) | 10,776 | 12,356 | 8,450 | 19.9% |
| [svg_ch3_ch_crossing_circle_cloud.svg](images/svg_ch3_ch_crossing_circle_cloud.svg) | 30,702 | 23,348 | 14,281 | 28.0% |
| [svg_ch3_ch_empty_circle.svg](images/svg_ch3_ch_empty_circle.svg) | 49,297 | 47,546 | 11,823 | -1.9% |
| [svg_ch3_ch_upper_semicircle.svg](images/svg_ch3_ch_upper_semicircle.svg) | 9,159 | 9,731 | 5,820 | -1.4% |
| [svg_ch3_ch_factory_function.svg](images/svg_ch3_ch_factory_function.svg) | 20,024 | 13,659 | 6,660 | 47.2% |
| [svg_ch3_factory_nonfunction.svg](images/svg_ch3_factory_nonfunction.svg) | 20,239 | 13,908 | 6,672 | 43.0% |
| [svg_ch3_zero_to_the_x.svg](images/svg_ch3_zero_to_the_x.svg) | 8,936 | 8,412 | 6,693 | 24.3% |
| [svg_ch3_ch_affine_linear_cloud.svg](images/svg_ch3_ch_affine_linear_cloud.svg) | 71,428 | 48,477 | 24,061 | 60.6% |
| [svg_ch3_ch_quadratic_linear_constant_cloud.svg](images/svg_ch3_ch_quadratic_linear_constant_cloud.svg) | 89,296 | 91,173 | 41,036 | 32.3% |
| [svg_ch3_ch_a1_x1_cloud.svg](images/svg_ch3_ch_a1_x1_cloud.svg) | 13,727 | 14,142 | 4,121 | 11.0% |
| [svg_ch3_ch_a0_x0_cloud.svg](images/svg_ch3_ch_a0_x0_cloud.svg) | 6,722 | 7,000 | 3,707 | 17.7% |
| [svg_ch3_ex_factory_roof_graph.svg](images/svg_ch3_ex_factory_roof_graph.svg) | 6,692 | 7,058 | 4,989 | 24.9% |
| [svg_ch3_ex_factory_roof_floor_graph.svg](images/svg_ch3_ex_factory_roof_floor_graph.svg) | 8,530 | 8,560 | 6,284 | 26.0% |
| [svg_ch3_ex_factory_roof_with_displacement_arrows.svg](images/svg_ch3_ex_factory_roof_with_displacement_arrows.svg) | 17,483 | 16,271 | 9,414 | 35.5% |
| [svg_ch3_ex_factory_roof_stretched.svg](images/svg_ch3_ex_factory_roof_stretched.svg) | 7,264 | 7,257 | 5,172 | 28.3% |
| [svg_ch3_ex_factory_roof_stretched_solution.svg](images/svg_ch3_ex_factory_roof_stretched_solution.svg) | 75,390 | 66,648 | 32,745 | 56.1% |
| [svg_ch3_f_box_inverted.svg](images/svg_ch3_f_box_inverted.svg) | 84,473 | 88,754 | 27,967 | 65.1% |
| [svg_ch3_ex_f_box_g_box.svg](images/svg_ch3_ex_f_box_g_box.svg) | 58,538 | 45,909 | 10,064 | 50.3% |
| [svg_ch3_ex_f_circle_g_equals.svg](images/svg_ch3_ex_f_circle_g_equals.svg) | 42,148 | 34,525 | 7,534 | 48.0% |
| [svg_ch3_ex_three_factories.svg](images/svg_ch3_ex_three_factories.svg) | 17,864 | 16,479 | 10,965 | 38.4% |
| [svg_ch3_ex_three_factories_sol1.svg](images/svg_ch3_ex_three_factories_sol1.svg) | 7,666 | 7,747 | 5,410 | 28.9% |
| [svg_ch3_ex_three_factories_sol2.svg](images/svg_ch3_ex_three_factories_sol2.svg) | 74,892 | 66,993 | 32,240 | 56.5% |
| [svg_ch3_3_3_grid_1.svg](images/svg_ch3_3_3_grid_1.svg) | 1,510 | 1,179 | 586 | -19.1% |
| [svg_ch3_3_3_grid_2.svg](images/svg_ch3_3_3_grid_2.svg) | 1,510 | 1,176 | 584 | -20.7% |
| [svg_ch3_cosine.svg](images/svg_ch3_cosine.svg) | 7,506 | 9,677 | 7,363 | -1.4% |
| [svg_ch3_ex_cosine_1000x.svg](images/svg_ch3_ex_cosine_1000x.svg) | 85,387 | 64,589 | 34,028 | 59.6% |
| [svg_ch3_r_s_substitution_1_1.1em_cloud.svg](images/svg_ch3_r_s_substitution_1_1.1em_cloud.svg) | 84,072 | 78,362 | 11,156 | 42.7% |
| [svg_first_victim_second_victim_1_1em.svg](images/svg_first_victim_second_victim_1_1em.svg) | 97,059 | 93,298 | 24,689 | 11.5% |
| **Batch total** | 1,086,267 | 977,910 | 378,386 | 45.9% |

Previous SVGO total was 699,628 bytes.

## Chapter 3, batch 2

Final 20 distinct SVGs in the chapter and its selected exercises. Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_inner_outer_1_1em.svg](images/svg_inner_outer_1_1em.svg) | 69,077 | 67,267 | 12,324 | 30.2% |
| [svg_ch3_ex_associativity_cloud.svg](images/svg_ch3_ex_associativity_cloud.svg) | 37,189 | 38,721 | 8,435 | 12.9% |
| [svg_ch3_truth_be_said.svg](images/svg_ch3_truth_be_said.svg) | 327,114 | 327,034 | 16,400 | 21.1% |
| [svg_ch3_composition_icon_clubs.svg](images/svg_ch3_composition_icon_clubs.svg) | 1,018 | 969 | 524 | -3.1% |
| [svg_ch3_composition_icon_die_3.svg](images/svg_ch3_composition_icon_die_3.svg) | 1,449 | 871 | 509 | -2.4% |
| [svg_ch3_composition_icon_fence.svg](images/svg_ch3_composition_icon_fence.svg) | 841 | 998 | 546 | -45.2% |
| [svg_ch3_truth_be_said_right_first.svg](images/svg_ch3_truth_be_said_right_first.svg) | 494,086 | 430,148 | 162,064 | 26.4% |
| [svg_ch3_truth_be_said_left_first.svg](images/svg_ch3_truth_be_said_left_first.svg) | 472,046 | 405,392 | 149,718 | 33.3% |
| [svg_ch3_ex_x0_y0_step0.svg](images/svg_ch3_ex_x0_y0_step0.svg) | 58,523 | 46,073 | 16,522 | 49.2% |
| [svg_ch3_ex_x0_y0_step1.svg](images/svg_ch3_ex_x0_y0_step1.svg) | 42,215 | 40,236 | 16,459 | 50.7% |
| [svg_ch3_ex_x0_y0_step2.svg](images/svg_ch3_ex_x0_y0_step2.svg) | 60,625 | 59,499 | 23,917 | 50.7% |
| [svg_ch3_ex_x0_y0_step3.svg](images/svg_ch3_ex_x0_y0_step3.svg) | 69,807 | 67,736 | 26,903 | 51.4% |
| [svg_ch3_connection_x_6.svg](images/svg_ch3_connection_x_6.svg) | 3,447 | 3,977 | 2,867 | 16.4% |
| [svg_ch3_connection_x_6_in_computation.svg](images/svg_ch3_connection_x_6_in_computation.svg) | 4,185 | 4,836 | 3,555 | 14.7% |
| [svg_ch3_connection_x_6_again.svg](images/svg_ch3_connection_x_6_again.svg) | 5,375 | 5,355 | 3,269 | 19.4% |
| [svg_ch3_connection_x_6_again_in_computation.svg](images/svg_ch3_connection_x_6_again_in_computation.svg) | 4,939 | 5,964 | 4,184 | 15.2% |
| [svg_ch3_connection_x_y_6_8.svg](images/svg_ch3_connection_x_y_6_8.svg) | 5,334 | 5,570 | 4,288 | 19.3% |
| [svg_ch3_connection_x_y_6_8_in_computation.svg](images/svg_ch3_connection_x_y_6_8_in_computation.svg) | 6,635 | 7,308 | 5,496 | 16.9% |
| [svg_ch3_connection_f_x_h.svg](images/svg_ch3_connection_f_x_h.svg) | 21,577 | 22,964 | 14,150 | 33.4% |
| [svg_ch3_connection_f_x_h_in_computation.svg](images/svg_ch3_connection_f_x_h_in_computation.svg) | 22,595 | 24,895 | 15,294 | 31.4% |
| **Batch total** | 1,708,077 | 1,565,813 | 487,424 | 33.8% |

Previous SVGO total was 736,036 bytes.

## Chapter 4, batch 1

First 30 distinct SVGs in reading order, skipping the five previously cleaned pairs of Polaroids. Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_ch_explanation1.svg](images/svg_ch4_ch_explanation1.svg) | 81,017 | 62,152 | 40,470 | 35.6% |
| [svg_ch4_ch_explanation2.svg](images/svg_ch4_ch_explanation2.svg) | 97,536 | 79,855 | 44,419 | 35.6% |
| [svg_ch4_ch_one_sided_tangent.svg](images/svg_ch4_ch_one_sided_tangent.svg) | 39,667 | 39,785 | 24,830 | 36.0% |
| [derivative_sketching_method_1_step_0.svg](images/derivative_sketching_method_1_step_0.svg) | 242,795 | 235,528 | 5,096 | 31.2% |
| [derivative_sketching_method_1_step_1.svg](images/derivative_sketching_method_1_step_1.svg) | 242,482 | 241,298 | 71,747 | 21.3% |
| [derivative_sketching_method_1_step_2.svg](images/derivative_sketching_method_1_step_2.svg) | 242,785 | 239,384 | 40,959 | 27.5% |
| [derivative_sketching_method_1_step_3.svg](images/derivative_sketching_method_1_step_3.svg) | 242,777 | 236,734 | 15,791 | 26.7% |
| [svg_ch4_ch_curve_to_sketch_cloud_cleaned.svg](images/svg_ch4_ch_curve_to_sketch_cloud_cleaned.svg) | 51,359 | 51,679 | 9,418 | 38.5% |
| [derivative_sketching_method_2_step_1.svg](images/derivative_sketching_method_2_step_1.svg) | 361,098 | 330,897 | 107,999 | 22.6% |
| [derivative_sketching_method_2_step_2.svg](images/derivative_sketching_method_2_step_2.svg) | 361,371 | 333,835 | 78,999 | 31.3% |
| [svg_ch4_ch_constant_derivative_cloud.svg](images/svg_ch4_ch_constant_derivative_cloud.svg) | 110,203 | 104,595 | 18,818 | 27.1% |
| [svg_ch4_ch_affine_derivative_cloud.svg](images/svg_ch4_ch_affine_derivative_cloud.svg) | 36,297 | 31,443 | 20,573 | 25.4% |
| [derivative_units1_cloud.svg](images/derivative_units1_cloud.svg) | 63,810 | 61,580 | 18,178 | 17.4% |
| [derivative_units2_cloud.svg](images/derivative_units2_cloud.svg) | 66,626 | 69,212 | 20,250 | 25.3% |
| [svg_ch4_3x_plus_one_and_second_cloud.svg](images/svg_ch4_3x_plus_one_and_second_cloud.svg) | 46,054 | 44,985 | 26,164 | 24.5% |
| [svg_ch4_bendiness.svg](images/svg_ch4_bendiness.svg) | 1,251,867 | 806,022 | 105,740 | 58.4% |
| [svg_ch4_ch_convex_concave.svg](images/svg_ch4_ch_convex_concave.svg) | 174,406 | 136,997 | 28,014 | 52.0% |
| [svg_ch4_ch_inflection_point.svg](images/svg_ch4_ch_inflection_point.svg) | 24,903 | 38,450 | 20,452 | 17.2% |
| [svg_ch4_ch_position_by_time.svg](images/svg_ch4_ch_position_by_time.svg) | 12,092 | 11,254 | 8,140 | 32.0% |
| [svg_ch4_ch_position_by_time_der.svg](images/svg_ch4_ch_position_by_time_der.svg) | 8,272 | 8,856 | 5,742 | 29.4% |
| [svg_ch4_ch_position_by_time_der_der.svg](images/svg_ch4_ch_position_by_time_der_der.svg) | 40,707 | 38,246 | 13,299 | 67.2% |
| [svg_ch4_ch_position_by_time_der_cloud.svg](images/svg_ch4_ch_position_by_time_der_cloud.svg) | 248,719 | 257,734 | 51,188 | 71.6% |
| [svg_ch4_ch_position_by_time_tangent_v2.svg](images/svg_ch4_ch_position_by_time_tangent_v2.svg) | 62,544 | 51,070 | 20,532 | 39.4% |
| [svg_ch4_ch_units_cancellation_cloud.svg](images/svg_ch4_ch_units_cancellation_cloud.svg) | 13,114 | 10,820 | 5,035 | 37.5% |
| [svg_ch4_slope_one_half_see_saw.svg](images/svg_ch4_slope_one_half_see_saw.svg) | 4,865 | 4,279 | 2,463 | 48.6% |
| [svg_ch4_slope_one_half_see_saw_derivative.svg](images/svg_ch4_slope_one_half_see_saw_derivative.svg) | 5,106 | 6,181 | 3,543 | 30.1% |
| [svg_ch4_one_over_x.svg](images/svg_ch4_one_over_x.svg) | 5,056 | 5,490 | 3,435 | 30.5% |
| [svg_ch4_slope_one_half_see_saw_second_derivative.svg](images/svg_ch4_slope_one_half_see_saw_second_derivative.svg) | 4,725 | 5,536 | 3,391 | 27.7% |
| [svg_ch4_slope_one_half_see_saw_with_units.svg](images/svg_ch4_slope_one_half_see_saw_with_units.svg) | 4,591 | 5,169 | 3,054 | 32.7% |
| [svg_ch4_slope_one_half_see_saw_with_units_derivative.svg](images/svg_ch4_slope_one_half_see_saw_with_units_derivative.svg) | 6,546 | 7,877 | 4,639 | 28.5% |
| **Batch total** | 4,153,390 | 3,556,943 | 822,378 | 41.5% |

Previous SVGO total was 1,404,730 bytes.
