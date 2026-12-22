# SVG cleanup log

## Checking for later edits

Run `python3 scripts/svg-cleanup.py` from the repository root. It reports changed or missing originals and exits with status 1 if it finds either. Add `--all` to list SVGs without a recorded cleanup. A change can be as small as Inkscape rewriting metadata.

After cleaning and reviewing a figure, run `python3 scripts/svg-cleanup.py --record images/1.svg` with the actual path or paths. Include [the updated hashes](svg-cleanup-sha256.json) with the figure changes. Ordinary edits and builds leave the baseline alone.

The initial SHA-256 hashes cover the 803 editable SVGs changed in `a0e31089` and `cf682e32`, including the early illustrations that predate the tables.

## Size comparisons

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

## Chapter 4, batch 2

Final 16 distinct SVGs in the exercises selected for Chapter 4. Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_slope_one_half_see_saw_with_units_second_derivative.svg](images/svg_ch4_slope_one_half_see_saw_with_units_second_derivative.svg) | 6,330 | 7,209 | 4,288 | 31.6% |
| [svg_ch4_missing_units_v4.svg](images/svg_ch4_missing_units_v4.svg) | 171,604 | 103,634 | 34,387 | 63.5% |
| [svg_ch4_missing_units_solution_v4.svg](images/svg_ch4_missing_units_solution_v4.svg) | 236,517 | 122,179 | 45,096 | 67.0% |
| [how_many_bumps_statement.svg](images/how_many_bumps_statement.svg) | 11,352 | 10,504 | 3,792 | 23.3% |
| [how_many_bumps_highlights_v2.svg](images/how_many_bumps_highlights_v2.svg) | 190,039 | 175,647 | 21,682 | 65.6% |
| [how_many_bumps_derivative_v2.svg](images/how_many_bumps_derivative_v2.svg) | 91,952 | 90,795 | 8,811 | 19.4% |
| [from_yaml__many_bumps_statement.svg](images/from_yaml__many_bumps_statement.svg) | 11,322 | 10,601 | 4,345 | 20.5% |
| [from_yaml__many_bumps_soln1.svg](images/from_yaml__many_bumps_soln1.svg) | 42,182 | 37,000 | 22,192 | 23.9% |
| [svg_ch4_ex_position_by_time_find_the_order.svg](images/svg_ch4_ex_position_by_time_find_the_order.svg) | 9,479 | 11,223 | 6,488 | 26.2% |
| [svg_ch4_ex_position_by_time_find_the_order_answer.svg](images/svg_ch4_ex_position_by_time_find_the_order_answer.svg) | 17,579 | 17,148 | 10,145 | 25.1% |
| [svg_ch4_ex_position_by_time_find_the_order_first_pair_v2.svg](images/svg_ch4_ex_position_by_time_find_the_order_first_pair_v2.svg) | 53,971 | 52,764 | 11,722 | 29.8% |
| [svg_ch4_ex_position_by_time_find_the_order_second_pair_v2.svg](images/svg_ch4_ex_position_by_time_find_the_order_second_pair_v2.svg) | 40,868 | 39,802 | 15,922 | 27.4% |
| [svg_ch4_narrow_and_less_narrow_bends.svg](images/svg_ch4_narrow_and_less_narrow_bends.svg) | 5,661 | 4,501 | 2,616 | 53.6% |
| [svg_ch4_narrow_and_less_narrow_bends_steepest.svg](images/svg_ch4_narrow_and_less_narrow_bends_steepest.svg) | 7,012 | 6,026 | 3,508 | 49.5% |
| [svg_ch4_narrow_and_less_narrow_bends_curviest.svg](images/svg_ch4_narrow_and_less_narrow_bends_curviest.svg) | 7,182 | 6,016 | 3,471 | 51.1% |
| [svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg](images/svg_ch4_ex_f_g_h_A_B_C_D_cloud.svg) | 67,907 | 68,598 | 6,308 | 15.5% |
| **Batch total** | 970,957 | 763,647 | 204,773 | 53.3% |

Previous SVGO total was 438,706 bytes.

## Chapter 4a, batch 1

First 40 distinct SVGs in Motion in Two Dimensions, through the exercise on four particles centered at (2, 4). Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_cosine_curves.svg](images/svg_ch4_cosine_curves.svg) | 12,155 | 11,521 | 7,026 | 28.8% |
| [svg_ch4_cosine_curves_blue_red_only_v2.svg](images/svg_ch4_cosine_curves_blue_red_only_v2.svg) | 637,707 | 583,731 | 89,049 | 51.3% |
| [svg_ch4_cosine_curves_cresting.svg](images/svg_ch4_cosine_curves_cresting.svg) | 164,436 | 149,867 | 16,585 | 32.7% |
| [svg_ch4_cosine_curves_two_dimensional_vel.svg](images/svg_ch4_cosine_curves_two_dimensional_vel.svg) | 73,232 | 64,740 | 19,415 | 8.8% |
| [svg_ch4_cosine_curves_tangent_velocity_cloud.svg](images/svg_ch4_cosine_curves_tangent_velocity_cloud.svg) | 417,782 | 391,549 | 79,716 | 4.5% |
| [svg_ch4_cosine_curves_unit_circle.svg](images/svg_ch4_cosine_curves_unit_circle.svg) | 67,999 | 59,062 | 21,960 | 39.7% |
| [svg_ch4_cosine_curves_unit_circle_position_vectors.svg](images/svg_ch4_cosine_curves_unit_circle_position_vectors.svg) | 57,530 | 53,231 | 8,382 | 42.5% |
| [svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg](images/svg_ch4_cosine_curves_unit_circle_velocity_vectors.svg) | 60,813 | 56,188 | 6,822 | 55.1% |
| [svg_ch4_cosine_curves_vector_illustration_cloud.svg](images/svg_ch4_cosine_curves_vector_illustration_cloud.svg) | 101,074 | 91,060 | 44,876 | 30.2% |
| [svg_ch4_cosine_curves_unit_circle_equality.svg](images/svg_ch4_cosine_curves_unit_circle_equality.svg) | 191,038 | 181,771 | 23,848 | 42.5% |
| [svg_ch4_cosine_curves_verified_v2.svg](images/svg_ch4_cosine_curves_verified_v2.svg) | 244,479 | 244,183 | 20,155 | 28.2% |
| [svg_ch4_cosine_curves_rolling_wheel.svg](images/svg_ch4_cosine_curves_rolling_wheel.svg) | 172,280 | 115,572 | 51,678 | 57.5% |
| [svg_ch4_ex_one_particle_at_1.svg](images/svg_ch4_ex_one_particle_at_1.svg) | 94,052 | 97,903 | 11,116 | -2.3% |
| [svg_ch4_ex_one_particle_interval_subdivision.svg](images/svg_ch4_ex_one_particle_interval_subdivision.svg) | 200,315 | 203,343 | 11,018 | -0.3% |
| [svg_ch4_one_particle_speed_equals_time_cloud.svg](images/svg_ch4_one_particle_speed_equals_time_cloud.svg) | 154,456 | 149,902 | 10,027 | 17.7% |
| [1d_blue_yellow_particles.svg](images/1d_blue_yellow_particles.svg) | 120,815 | 120,608 | 5,446 | 1.3% |
| [1d_blue_yellow_particles_with_velocities.svg](images/1d_blue_yellow_particles_with_velocities.svg) | 205,120 | 197,119 | 17,303 | 5.4% |
| [svg_ch4_three_one_dimensional_particles_blue_yellow_v2.svg](images/svg_ch4_three_one_dimensional_particles_blue_yellow_v2.svg) | 176,219 | 171,737 | 36,123 | 4.1% |
| [svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg](images/svg_ch4_three_one_dimensional_particles_red_and_blue_symmetry.svg) | 91,756 | 91,503 | 24,200 | 21.1% |
| [svg_ch4_circle_at_2_4.svg](images/svg_ch4_circle_at_2_4.svg) | 9,348 | 8,798 | 3,260 | 25.8% |
| [svg_ch4_circle_at_2_4_with_some_vectors_cloud.svg](images/svg_ch4_circle_at_2_4_with_some_vectors_cloud.svg) | 178,945 | 175,078 | 17,091 | 41.4% |
| [svg_ch4_circle_at_2_4_p1white_inline.svg](images/svg_ch4_circle_at_2_4_p1white_inline.svg) | 280 | 360 | 271 | -23.2% |
| [svg_ch4_circle_at_2_4_p2white_inline.svg](images/svg_ch4_circle_at_2_4_p2white_inline.svg) | 280 | 359 | 273 | -22.4% |
| [svg_ch4_circle_at_2_4_p3white_inline.svg](images/svg_ch4_circle_at_2_4_p3white_inline.svg) | 280 | 358 | 272 | -22.0% |
| [svg_ch4_circle_at_2_4_p4white_inline.svg](images/svg_ch4_circle_at_2_4_p4white_inline.svg) | 280 | 357 | 271 | -21.5% |
| [svg_ch4_circle_at_2_4_p1black_inline.svg](images/svg_ch4_circle_at_2_4_p1black_inline.svg) | 280 | 345 | 259 | -17.7% |
| [svg_ch4_circle_at_2_4_p2black_inline.svg](images/svg_ch4_circle_at_2_4_p2black_inline.svg) | 280 | 344 | 261 | -17.0% |
| [svg_ch4_circle_at_2_4_p3black_inline.svg](images/svg_ch4_circle_at_2_4_p3black_inline.svg) | 280 | 343 | 260 | -16.6% |
| [svg_ch4_circle_at_2_4_p4black_inline.svg](images/svg_ch4_circle_at_2_4_p4black_inline.svg) | 280 | 342 | 259 | -16.1% |
| [svg_ch4_circle_at_2_4_white_version.svg](images/svg_ch4_circle_at_2_4_white_version.svg) | 13,751 | 10,585 | 3,422 | 54.7% |
| [svg_ch4_circle_at_2_4_black_version.svg](images/svg_ch4_circle_at_2_4_black_version.svg) | 25,587 | 23,136 | 3,405 | 50.2% |
| [svg_ch4_ex_circle_at_2_4_position_equals_velocity_cloud.svg](images/svg_ch4_ex_circle_at_2_4_position_equals_velocity_cloud.svg) | 46,474 | 46,024 | 7,562 | 16.0% |
| [svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg](images/svg_ch4_circle_at_2_4_UNO_with_gradated_line.svg) | 286,585 | 278,690 | 8,169 | 58.1% |
| [svg_ch4_circle_at_2_4_UNO_flat_half_line.svg](images/svg_ch4_circle_at_2_4_UNO_flat_half_line.svg) | 50,205 | 41,320 | 15,156 | -5.2% |
| [svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg](images/svg_ch4_ex_circle_at_2_4_sqrt_20_cloud.svg) | 96,216 | 92,880 | 10,789 | 27.1% |
| [svg_ch4_circle_at_2_4_p1_inline.svg](images/svg_ch4_circle_at_2_4_p1_inline.svg) | 196 | 207 | 162 | -12.5% |
| [svg_ch4_circle_at_2_4_p2_inline.svg](images/svg_ch4_circle_at_2_4_p2_inline.svg) | 196 | 206 | 164 | -11.6% |
| [svg_ch4_circle_at_2_4_p3_inline.svg](images/svg_ch4_circle_at_2_4_p3_inline.svg) | 196 | 205 | 163 | -10.9% |
| [svg_ch4_circle_at_2_4_p4_inline.svg](images/svg_ch4_circle_at_2_4_p4_inline.svg) | 196 | 204 | 162 | -10.2% |
| [svg_ch4_circle_at_2_4_solution_curves.svg](images/svg_ch4_circle_at_2_4_solution_curves.svg) | 146,862 | 157,338 | 30,485 | -1.7% |
| **Batch total** | 4,100,255 | 3,872,069 | 606,861 | 33.2% |

Previous SVGO total was 908,165 bytes.

## Chapter 4a, batch 2

Remaining 35 distinct SVGs in Motion in Two Dimensions. Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_cosine_for_eta.svg](images/svg_ch4_cosine_for_eta.svg) | 8,692 | 11,399 | 6,770 | 20.9% |
| [svg_ch4_cosine_for_eta_with_yellow.svg](images/svg_ch4_cosine_for_eta_with_yellow.svg) | 150,960 | 150,884 | 7,838 | 41.1% |
| [svg_ch4_cosine_for_eta_11_noticed.svg](images/svg_ch4_cosine_for_eta_11_noticed.svg) | 313,356 | 304,512 | 9,715 | 54.0% |
| [svg_ch4_cosine_for_eta_counting_quarter_turns.svg](images/svg_ch4_cosine_for_eta_counting_quarter_turns.svg) | 318,320 | 306,124 | 59,421 | 35.5% |
| [svg_ch4_5_euler_position_vectors.svg](images/svg_ch4_5_euler_position_vectors.svg) | 56,767 | 44,401 | 6,599 | 62.2% |
| [svg_ch4_5_euler_velocity_vectors.svg](images/svg_ch4_5_euler_velocity_vectors.svg) | 40,637 | 20,652 | 13,722 | 61.5% |
| [svg_ch4_5_euler_after_1_10th.svg](images/svg_ch4_5_euler_after_1_10th.svg) | 54,058 | 29,774 | 19,439 | 59.9% |
| [svg_ch4_5_euler_after_2_10th.svg](images/svg_ch4_5_euler_after_2_10th.svg) | 82,361 | 63,355 | 28,148 | 44.2% |
| [svg_ch4_5_euler_after_10_10th.svg](images/svg_ch4_5_euler_after_10_10th.svg) | 131,859 | 74,854 | 41,365 | 55.2% |
| [svg_ch4_5_euler_after_5_10th.svg](images/svg_ch4_5_euler_after_5_10th.svg) | 132,912 | 79,973 | 42,260 | 55.6% |
| [svg_ch4_5_euler_after_4_10th.svg](images/svg_ch4_5_euler_after_4_10th.svg) | 114,739 | 61,203 | 42,331 | 55.2% |
| [svg_ch4_5_euler_after_4_10th_b.svg](images/svg_ch4_5_euler_after_4_10th_b.svg) | 494,898 | 431,292 | 62,875 | 50.2% |
| [svg_ch4_5_euler_after_100_100th_blur.svg](images/svg_ch4_5_euler_after_100_100th_blur.svg) | 89,683 | 41,437 | 29,217 | 66.7% |
| [svg_ch4_5_euler_after_100_100th_points.svg](images/svg_ch4_5_euler_after_100_100th_points.svg) | 65,346 | 44,741 | 31,281 | 44.9% |
| [svg_ch4_5_euler_after_100_100th_zoomed.svg](images/svg_ch4_5_euler_after_100_100th_zoomed.svg) | 108,506 | 81,867 | 55,243 | 47.2% |
| [svg_ch4_5_euler_spiral_figure.svg](images/svg_ch4_5_euler_spiral_figure.svg) | 120,616 | 88,074 | 36,034 | 47.7% |
| [svg_ch4_5_euler_final_graph.svg](images/svg_ch4_5_euler_final_graph.svg) | 30,386 | 29,413 | 11,248 | 42.5% |
| [svg_ch4_5_euler_one_dimensional.svg](images/svg_ch4_5_euler_one_dimensional.svg) | 69,164 | 74,714 | 5,359 | 91.9% |
| [svg_ch4_5_euler_hearts_left.svg](images/svg_ch4_5_euler_hearts_left.svg) | 74,369 | 73,428 | 2,822 | 38.0% |
| [svg_ch4_5_euler_hearts_right.svg](images/svg_ch4_5_euler_hearts_right.svg) | 55,081 | 52,592 | 2,939 | 40.2% |
| [svg_ch4_17_position_vectors.svg](images/svg_ch4_17_position_vectors.svg) | 69,871 | 62,520 | 17,816 | 35.2% |
| [svg_ch4_17_velocity_vector_1.svg](images/svg_ch4_17_velocity_vector_1.svg) | 63,136 | 60,197 | 18,086 | 34.6% |
| [svg_ch4_17_velocity_vector_1_cloud.svg](images/svg_ch4_17_velocity_vector_1_cloud.svg) | 70,849 | 64,534 | 22,914 | 30.5% |
| [svg_ch4_17_paths.svg](images/svg_ch4_17_paths.svg) | 130,369 | 127,439 | 44,169 | 16.1% |
| [svg_ch4_17_actual_functions.svg](images/svg_ch4_17_actual_functions.svg) | 36,438 | 42,299 | 28,127 | 18.3% |
| [svg_ch4_17_particle1_inline.svg](images/svg_ch4_17_particle1_inline.svg) | 587 | 645 | 481 | -15.6% |
| [svg_ch4_17_particle5_inline.svg](images/svg_ch4_17_particle5_inline.svg) | 781 | 840 | 581 | -12.8% |
| [svg_ch4_17_actual_functions_with_highlights.svg](images/svg_ch4_17_actual_functions_with_highlights.svg) | 36,480 | 42,254 | 28,341 | 17.8% |
| [svg_ch4_17_particle9_inline.svg](images/svg_ch4_17_particle9_inline.svg) | 979 | 1,039 | 696 | -10.7% |
| [svg_ch4_17_particle13_inline.svg](images/svg_ch4_17_particle13_inline.svg) | 1,531 | 1,593 | 1,020 | -7.3% |
| [svg_ch4_17_particle17_inline.svg](images/svg_ch4_17_particle17_inline.svg) | 911 | 966 | 659 | -10.4% |
| [svg_ch4_17_particle4_inline.svg](images/svg_ch4_17_particle4_inline.svg) | 633 | 691 | 485 | -15.5% |
| [svg_ch4_17_particle14_inline.svg](images/svg_ch4_17_particle14_inline.svg) | 961 | 1,017 | 682 | -10.2% |
| [svg_ch4_17_other_start.svg](images/svg_ch4_17_other_start.svg) | 30,543 | 28,425 | 17,235 | 38.2% |
| [svg_ch4_17_other_start_paths.svg](images/svg_ch4_17_other_start_paths.svg) | 53,970 | 51,826 | 24,848 | 20.4% |
| **Batch total** | 3,010,749 | 2,550,974 | 720,766 | 47.8% |

Previous SVGO total was 1,381,671 bytes.

## Bootcamps 1 and 2

All 15 distinct SVGs in Sets and Powers of 10, including the exercises. Savings use the same SVGO settings on both versions.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_bt1_bt_empty_set_cloud.svg](images/svg_bt1_bt_empty_set_cloud.svg) | 19,809 | 17,738 | 3,561 | 81.8% |
| [svg_base_exponent.svg](images/svg_base_exponent.svg) | 13,331 | 15,257 | 6,558 | 49.3% |
| [svg_bt2_bt_alert_cloud.svg](images/svg_bt2_bt_alert_cloud.svg) | 14,110 | 13,841 | 1,939 | 86.1% |
| [svg_bt2_bt_10_to_the_minus_0_cloud.svg](images/svg_bt2_bt_10_to_the_minus_0_cloud.svg) | 35,051 | 28,317 | 6,163 | 82.0% |
| [svg_bt2_bt_ten_to_the_3_times_ten_to_the_6_cloud.svg](images/svg_bt2_bt_ten_to_the_3_times_ten_to_the_6_cloud.svg) | 7,780 | 5,999 | 4,377 | 41.8% |
| [svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg](images/svg_bt2_bt_ten_to_the_3_times_ten_to_the_9_cloud.svg) | 23,721 | 25,786 | 4,781 | 79.2% |
| [svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg](images/svg_bt2_bt_ten_to_the_6_times_ten_to_the_6_cloud.svg) | 8,654 | 6,106 | 4,244 | 48.2% |
| [svg_one_blue_one_image_equation.svg](images/svg_one_blue_one_image_equation.svg) | 4,498 | 4,034 | 1,279 | 71.0% |
| [svg_two_blue_one_image_equation.svg](images/svg_two_blue_one_image_equation.svg) | 5,865 | 4,887 | 1,907 | 66.8% |
| [svg_bt2_bt_ten_to_the_minus_5_cloud.svg](images/svg_bt2_bt_ten_to_the_minus_5_cloud.svg) | 41,492 | 40,655 | 6,126 | 85.1% |
| [svg_0.125_twelve_5.svg](images/svg_0.125_twelve_5.svg) | 4,871 | 4,219 | 2,726 | 44.0% |
| [svg_06_and_0025.svg](images/svg_06_and_0025.svg) | 8,537 | 6,307 | 4,167 | 51.2% |
| [svg_start_end_proof.svg](images/svg_start_end_proof.svg) | 22,747 | 9,374 | 6,511 | 69.9% |
| [svg_laws_exp.svg](images/svg_laws_exp.svg) | 62,223 | 58,879 | 49,750 | 16.7% |
| [svg_bt2_ex_equation_addition_cloud.svg](images/svg_bt2_ex_equation_addition_cloud.svg) | 46,862 | 45,223 | 5,404 | 88.4% |
| **Batch total** | 319,551 | 286,622 | 109,493 | 64.9% |

Previous SVGO total was 312,251 bytes.

## Trigonometry I, batch 1

First 35 distinct SVGs in chapter order, excluding commented references.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ch_cosine.svg](images/svg_ch5_ch_cosine.svg) | 8,338 | 9,306 | 8,212 | -2.0% |
| [svg_ch5_ch_cosine_and_sine.svg](images/svg_ch5_ch_cosine_and_sine.svg) | 67,778 | 27,342 | 12,647 | 19.7% |
| [svg_ch5_ch_cosine_and_sine_@0.5_v2.svg](images/svg_ch5_ch_cosine_and_sine_@0.5_v2.svg) | 91,307 | 77,433 | 20,072 | 23.7% |
| [svg_ch5_ch_unit_circle_@0.5_smaller_v2.svg](images/svg_ch5_ch_unit_circle_@0.5_smaller_v2.svg) | 188,874 | 169,676 | 20,592 | 24.4% |
| [svg_ch5_ch_cosine_and_sine_@-3_v2.svg](images/svg_ch5_ch_cosine_and_sine_@-3_v2.svg) | 103,480 | 57,150 | 20,294 | 28.2% |
| [svg_ch5_ch_unit_circle_@-3_smaller.svg](images/svg_ch5_ch_unit_circle_@-3_smaller.svg) | 102,302 | 88,954 | 19,112 | 39.8% |
| [svg_ch5_ch_cosine_and_sine_@minus_eta_v2.svg](images/svg_ch5_ch_cosine_and_sine_@minus_eta_v2.svg) | 129,126 | 76,964 | 18,418 | 29.5% |
| [svg_ch5_ch_unit_circle_with_new_definition.svg](images/svg_ch5_ch_unit_circle_with_new_definition.svg) | 268,389 | 215,600 | 79,800 | -24.5% |
| [svg_ch5_ch_unit_circle_with_sin_and_cos_particles.svg](images/svg_ch5_ch_unit_circle_with_sin_and_cos_particles.svg) | 279,839 | 237,333 | 51,365 | -79.1% |
| [svg_ch5_ch_unit_circle_with_sincos_particle.svg](images/svg_ch5_ch_unit_circle_with_sincos_particle.svg) | 275,127 | 195,696 | 47,009 | -92.8% |
| [svg_ch5_ch_unit_circle_with_four_particles.svg](images/svg_ch5_ch_unit_circle_with_four_particles.svg) | 423,552 | 275,326 | 88,869 | -57.5% |
| [svg_ch5_ch_four_curves.svg](images/svg_ch5_ch_four_curves.svg) | 128,323 | 58,447 | 18,306 | 25.9% |
| [svg_ch5_ch_identity_explanations.svg](images/svg_ch5_ch_identity_explanations.svg) | 986,378 | 506,242 | 163,133 | 36.1% |
| [svg_ch5_ch_identity_explanations_more.svg](images/svg_ch5_ch_identity_explanations_more.svg) | 1,130,940 | 593,418 | 78,369 | 7.4% |
| [svg_ch5_ch_radian_definition.svg](images/svg_ch5_ch_radian_definition.svg) | 18,069 | 12,755 | 6,584 | 9.2% |
| [svg_ch5_ch_radian_definition_radius_1.svg](images/svg_ch5_ch_radian_definition_radius_1.svg) | 38,658 | 29,316 | 9,843 | 10.3% |
| [svg_ch5_ch_radian_definition_90_degrees_is.svg](images/svg_ch5_ch_radian_definition_90_degrees_is.svg) | 53,491 | 32,099 | 13,005 | 11.2% |
| [svg_ch5_ch_radian_definition_90_imprint.svg](images/svg_ch5_ch_radian_definition_90_imprint.svg) | 11,337 | 8,739 | 3,061 | 19.3% |
| [svg_ch5_ch_radian_definition_45_imprint.svg](images/svg_ch5_ch_radian_definition_45_imprint.svg) | 17,604 | 15,051 | 5,036 | 1.0% |
| [svg_ch5_ch_x_displacement_and_x_radians.svg](images/svg_ch5_ch_x_displacement_and_x_radians.svg) | 81,807 | 71,151 | 18,470 | 3.2% |
| [svg_ch5_ch_x_displacement_and_x_radians_displacement_definition.svg](images/svg_ch5_ch_x_displacement_and_x_radians_displacement_definition.svg) | 57,098 | 47,508 | 9,950 | 25.9% |
| [svg_ch_ch_x_displacement_and_x_radians_radian_definition.svg](images/svg_ch_ch_x_displacement_and_x_radians_radian_definition.svg) | 57,091 | 47,470 | 9,661 | 26.3% |
| [svg_ch5_ch_etaOver2_example_displacement_version.svg](images/svg_ch5_ch_etaOver2_example_displacement_version.svg) | 85,142 | 36,993 | 15,858 | -1.6% |
| [svg_ch5_ch_etaOver2_example_angle_version.svg](images/svg_ch5_ch_etaOver2_example_angle_version.svg) | 85,396 | 36,847 | 15,725 | -1.9% |
| [svg_ch5_ch_radian_definition_consequence.svg](images/svg_ch5_ch_radian_definition_consequence.svg) | 24,228 | 17,648 | 8,782 | 11.2% |
| [svg_ch5_ch_that_family.svg](images/svg_ch5_ch_that_family.svg) | 338,608 | 162,359 | 124,413 | 45.1% |
| [svg_ch5_ch_main_angles_first.svg](images/svg_ch5_ch_main_angles_first.svg) | 383,817 | 113,338 | 26,793 | 55.5% |
| [svg_ch5_ch_main_angles_two_equilateral_triangles.svg](images/svg_ch5_ch_main_angles_two_equilateral_triangles.svg) | 328,811 | 98,880 | 16,385 | 11.5% |
| [svg_ch5_ch_main_angles_second.svg](images/svg_ch5_ch_main_angles_second.svg) | 611,965 | 175,285 | 41,334 | 51.8% |
| [svg_ch5_ch_main_angles_third.svg](images/svg_ch5_ch_main_angles_third.svg) | 595,521 | 184,013 | 43,488 | 48.9% |
| [svg_ch5_ch_scaling_circle_1.svg](images/svg_ch5_ch_scaling_circle_1.svg) | 10,067 | 9,176 | 4,822 | 16.2% |
| [svg_ch5_ch_scaling_circle_r.svg](images/svg_ch5_ch_scaling_circle_r.svg) | 26,893 | 23,514 | 7,510 | 47.4% |
| [svg_ch5_ch_triangle_sequence_1.svg](images/svg_ch5_ch_triangle_sequence_1.svg) | 62,638 | 32,738 | 12,412 | 38.7% |
| [svg_ch5_ch_triangle_sequence_2.svg](images/svg_ch5_ch_triangle_sequence_2.svg) | 49,787 | 30,584 | 6,596 | 37.3% |
| [svg_ch5_ch_triangle_sequence_rebranded.svg](images/svg_ch5_ch_triangle_sequence_rebranded.svg) | 124,065 | 77,197 | 24,219 | 28.4% |
| **Batch total** | 7,245,846 | 3,851,548 | 1,070,145 | 23.1% |

Previous SVGO total was 1,390,927 bytes.

## Trigonometry I, batch 2

Figures 36–70, including the final six chapter illustrations and the first 29 exercise illustrations in assigned order.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ch_relationships_of_note.svg](images/svg_ch5_ch_relationships_of_note.svg) | 2,578,904 | 130,246 | 36,539 | -8.2% |
| [svg_ch5_ch_relationships_of_note_triangle_version.svg](images/svg_ch5_ch_relationships_of_note_triangle_version.svg) | 1,082,177 | 124,947 | 34,646 | -25.4% |
| [svg_ch5_ch_example_multiplications_1.svg](images/svg_ch5_ch_example_multiplications_1.svg) | 32,070 | 23,297 | 5,392 | 7.7% |
| [svg_ch5_ch_example_multiplications_2.svg](images/svg_ch5_ch_example_multiplications_2.svg) | 84,745 | 57,014 | 13,527 | -66.5% |
| [svg_ch5_ch_missing_arrows_veiled.svg](images/svg_ch5_ch_missing_arrows_veiled.svg) | 80,852 | 71,462 | 16,447 | 3.3% |
| [svg_ch5_ch_missing_arrows_unveiled.svg](images/svg_ch5_ch_missing_arrows_unveiled.svg) | 79,260 | 70,090 | 21,508 | -2.7% |
| [svg_ch5_ex_0_2_radians_guess.svg](images/svg_ch5_ex_0_2_radians_guess.svg) | 3,826 | 3,492 | 1,851 | -8.6% |
| [svg_ch5_ex_0_2_radians_guess_answer.svg](images/svg_ch5_ex_0_2_radians_guess_answer.svg) | 9,114 | 7,142 | 1,988 | 0.7% |
| [svg_ch5_ex_0_2_radians_guess_joke_v1.svg](images/svg_ch5_ex_0_2_radians_guess_joke_v1.svg) | 7,038 | 6,622 | 3,721 | 4.5% |
| [svg_ch5_ex_P_in_terms_of_ADEphi_v2.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_v2.svg) | 53,192 | 52,530 | 14,296 | -1.0% |
| [svg_ch5_ex_P_in_terms_of_ADEphi_DeltaX_v2_cloud.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_DeltaX_v2_cloud.svg) | 12,329 | 11,757 | 10,245 | -0.5% |
| [svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg](images/svg_ch5_ex_P_in_terms_of_ADEphi_DeltaY_v2_cloud.svg) | 79,187 | 77,208 | 9,613 | -0.5% |
| [svg_ch5_ex_big_snail.svg](images/svg_ch5_ex_big_snail.svg) | 30,698 | 26,432 | 15,364 | 33.5% |
| [svg_ch5_ex_big_snail_quad.svg](images/svg_ch5_ex_big_snail_quad.svg) | 37,845 | 36,253 | 11,145 | 0.5% |
| [svg_ch5_ex_big_snail_quad_four_parts.svg](images/svg_ch5_ex_big_snail_quad_four_parts.svg) | 37,344 | 35,566 | 9,331 | 0.7% |
| [svg_ch5_ex_big_snail_quad_purple_angle_1.svg](images/svg_ch5_ex_big_snail_quad_purple_angle_1.svg) | 68,131 | 59,206 | 26,605 | 7.0% |
| [svg_ch5_ex_big_snail_quad_purple_angle_2.svg](images/svg_ch5_ex_big_snail_quad_purple_angle_2.svg) | 69,955 | 61,184 | 28,705 | 6.5% |
| [svg_ch5_ex_11_over_7_longhand_eloise.svg](images/svg_ch5_ex_11_over_7_longhand_eloise.svg) | 94,253 | 56,130 | 26,990 | 39.7% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_1.svg) | 115,631 | 88,371 | 33,197 | 10.3% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_2a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_2a.svg) | 71,638 | 45,650 | 17,301 | 14.7% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_2b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_2b.svg) | 69,877 | 44,080 | 17,290 | 14.4% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_3a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_3a.svg) | 71,276 | 45,427 | 18,458 | 13.8% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_3b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_3b.svg) | 70,889 | 44,702 | 17,705 | 15.7% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_4.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_4.svg) | 76,704 | 49,758 | 19,942 | 16.0% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_5.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_5.svg) | 83,999 | 47,861 | 19,258 | 37.9% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_6a.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_6a.svg) | 74,793 | 47,378 | 20,004 | 18.8% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_6b.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_6b.svg) | 74,945 | 47,856 | 20,215 | 18.4% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_7.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_7.svg) | 79,788 | 51,516 | 23,370 | 21.2% |
| [svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg](images/svg_ch5_ex_11_over_7_longhand_eloise_start_8.svg) | 86,373 | 51,120 | 22,713 | 37.4% |
| [svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg](images/svg_ch5_ex_22_and_33_and_44_over_7_combined_longhands.svg) | 185,439 | 91,577 | 59,691 | 55.1% |
| [svg_ch5_ex_big_division.svg](images/svg_ch5_ex_big_division.svg) | 184,682 | 82,790 | 33,980 | 63.7% |
| [svg_ch5_ex_big_division_inside_1.svg](images/svg_ch5_ex_big_division_inside_1.svg) | 104,022 | 69,822 | 25,524 | 20.6% |
| [svg_ch5_ex_big_division_inside_2.svg](images/svg_ch5_ex_big_division_inside_2.svg) | 105,188 | 71,075 | 26,590 | 20.8% |
| [svg_ch5_ex_big_division_inside_3.svg](images/svg_ch5_ex_big_division_inside_3.svg) | 44,099 | 32,430 | 25,330 | 26.2% |
| [svg_ch5_ex_big_division_inside_4.svg](images/svg_ch5_ex_big_division_inside_4.svg) | 46,612 | 34,289 | 25,430 | 27.3% |
| **Batch total** | 5,986,875 | 1,856,280 | 713,911 | 25.2% |

Previous SVGO total was 954,191 bytes.

## Trigonometry I, batch 3

Figures 71–105, all from the exercises in assigned order.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_big_division_inside_4b.svg](images/svg_ch5_ex_big_division_inside_4b.svg) | 88,762 | 60,718 | 27,919 | 33.8% |
| [svg_ch5_ex_big_division_inside_4remainder.svg](images/svg_ch5_ex_big_division_inside_4remainder.svg) | 53,174 | 31,638 | 25,634 | 37.9% |
| [svg_ch5_ex_big_division_inside_5b_v2.svg](images/svg_ch5_ex_big_division_inside_5b_v2.svg) | 125,980 | 81,892 | 25,387 | 39.7% |
| [svg_ch5_ex_big_division_inside_6b_v2.svg](images/svg_ch5_ex_big_division_inside_6b_v2.svg) | 55,200 | 31,505 | 26,029 | 40.0% |
| [svg_ch5_ex_big_division_inside_7b_v2.svg](images/svg_ch5_ex_big_division_inside_7b_v2.svg) | 57,862 | 31,804 | 26,209 | 43.0% |
| [svg_ch5_ex_big_division_inside_8b_v2.svg](images/svg_ch5_ex_big_division_inside_8b_v2.svg) | 60,095 | 32,518 | 26,418 | 45.1% |
| [svg_ch5_ex_big_division_inside_8c.svg](images/svg_ch5_ex_big_division_inside_8c.svg) | 69,871 | 37,107 | 30,303 | 47.0% |
| [svg_ch5_ex_big_division_inside_8remainder.svg](images/svg_ch5_ex_big_division_inside_8remainder.svg) | 63,980 | 33,317 | 27,584 | 48.3% |
| [svg_ch5_ex_big_division_big_subtraction_a.svg](images/svg_ch5_ex_big_division_big_subtraction_a.svg) | 21,015 | 12,401 | 8,707 | 45.9% |
| [svg_ch5_ex_big_division_odometer_1.svg](images/svg_ch5_ex_big_division_odometer_1.svg) | 39,611 | 41,027 | 39,431 | -0.7% |
| [svg_ch5_ex_big_division_big_subtraction_c.svg](images/svg_ch5_ex_big_division_big_subtraction_c.svg) | 21,698 | 13,340 | 9,552 | 45.9% |
| [svg_ch5_ex_big_division_big_subtraction_d.svg](images/svg_ch5_ex_big_division_big_subtraction_d.svg) | 22,765 | 14,475 | 10,055 | 45.1% |
| [svg_ch5_ex_big_division_big_subtraction_e.svg](images/svg_ch5_ex_big_division_big_subtraction_e.svg) | 24,303 | 16,194 | 11,722 | 41.8% |
| [svg_ch5_ex_big_division_big_subtraction_f.svg](images/svg_ch5_ex_big_division_big_subtraction_f.svg) | 24,117 | 16,109 | 11,613 | 41.9% |
| [svg_ch5_ex_big_division_big_subtraction_g.svg](images/svg_ch5_ex_big_division_big_subtraction_g.svg) | 25,311 | 16,282 | 11,694 | 44.7% |
| [svg_ch5_ex_big_division_big_subtraction_h.svg](images/svg_ch5_ex_big_division_big_subtraction_h.svg) | 32,967 | 21,998 | 16,142 | 43.4% |
| [svg_ch5_ex_big_division_big_subtraction_i.svg](images/svg_ch5_ex_big_division_big_subtraction_i.svg) | 32,504 | 21,601 | 15,769 | 43.8% |
| [svg_ch5_ex_big_division_big_subtraction_j.svg](images/svg_ch5_ex_big_division_big_subtraction_j.svg) | 33,698 | 21,796 | 15,881 | 45.7% |
| [svg_ch5_ex_big_division_big_subtraction_k.svg](images/svg_ch5_ex_big_division_big_subtraction_k.svg) | 33,674 | 21,699 | 15,903 | 45.6% |
| [svg_ch5_ex_big_division_big_subtraction_l.svg](images/svg_ch5_ex_big_division_big_subtraction_l.svg) | 34,379 | 22,006 | 15,983 | 46.6% |
| [svg_ch5_ex_big_division_big_subtraction_final.svg](images/svg_ch5_ex_big_division_big_subtraction_final.svg) | 43,979 | 25,846 | 18,595 | 52.6% |
| [svg_ch5_ex_big_division_remainder_equation.svg](images/svg_ch5_ex_big_division_remainder_equation.svg) | 94,450 | 12,972 | 11,399 | 87.9% |
| [svg_ch5_ex_1_57_three_quarters_division.svg](images/svg_ch5_ex_1_57_three_quarters_division.svg) | 126,640 | 62,256 | 19,459 | 37.8% |
| [svg_ch5_ex_1_57_three_quarters_division_one_more.svg](images/svg_ch5_ex_1_57_three_quarters_division_one_more.svg) | 138,585 | 66,034 | 19,397 | 28.1% |
| [e5_sec_powers_bounce.svg](images/e5_sec_powers_bounce.svg) | 298,298 | 227,826 | 31,451 | -28.3% |
| [e5_sec_powers_snail.svg](images/e5_sec_powers_snail.svg) | 310,345 | 256,464 | 23,227 | -12.8% |
| [e5_sec_powers_inverted_towers.svg](images/e5_sec_powers_inverted_towers.svg) | 248,981 | 207,585 | 26,849 | 13.4% |
| [e5_sec_powers_bounce_cameo.svg](images/e5_sec_powers_bounce_cameo.svg) | 329,870 | 258,350 | 46,361 | -17.1% |
| [e5_sec_powers_bounce_triptic.svg](images/e5_sec_powers_bounce_triptic.svg) | 412,127 | 271,034 | 73,485 | 21.4% |
| [e5_sec_powers_circles_two_labelings.svg](images/e5_sec_powers_circles_two_labelings.svg) | 449,613 | 233,917 | 38,270 | 64.3% |
| [e5_sec_powers_bounce_ratio_explanation_fraction.svg](images/e5_sec_powers_bounce_ratio_explanation_fraction.svg) | 15,228 | 15,740 | 3,724 | 58.4% |
| [e5_sec_powers_bounce_ratio_explanation.svg](images/e5_sec_powers_bounce_ratio_explanation.svg) | 324,224 | 244,613 | 35,260 | 9.8% |
| [e5_sec_powers_bounce_ratio_explanation_fraction_2.svg](images/e5_sec_powers_bounce_ratio_explanation_fraction_2.svg) | 35,313 | 22,305 | 7,955 | 73.7% |
| [svg_ch5_ex_four_compositions.svg](images/svg_ch5_ex_four_compositions.svg) | 156,681 | 136,938 | 37,842 | 2.3% |
| [svg_ch5_ex_Bt_plus_C_OccamsRazor_combined_clockwise_version.svg](images/svg_ch5_ex_Bt_plus_C_OccamsRazor_combined_clockwise_version.svg) | 364,268 | 244,332 | 120,049 | 0.3% |
| **Batch total** | 4,269,568 | 2,865,639 | 911,258 | 35.7% |

Previous SVGO total was 1,416,318 bytes.

## Trigonometry I, batch 4 and Trigonometry II, batch 1

Trigonometry I figures 106–127 (remaining assigned exercises), followed by Trigonometry II figures 1–13.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_Bt_plus_C_black_on_white.svg](images/svg_ch5_ex_Bt_plus_C_black_on_white.svg) | 33,395 | 27,448 | 681 | 97.9% |
| [e5_ABCD_roles_general_comp.svg](images/e5_ABCD_roles_general_comp.svg) | 190,847 | 152,980 | 11,162 | 84.1% |
| [e5_ABCD_roles_identity_comp.svg](images/e5_ABCD_roles_identity_comp.svg) | 237,950 | 172,666 | 17,693 | 81.5% |
| [e5_ABCD_roles_identity_comp_C.svg](images/e5_ABCD_roles_identity_comp_C.svg) | 238,796 | 173,933 | 17,076 | 82.1% |
| [e5_ABCD_roles_identity_comp_B.svg](images/e5_ABCD_roles_identity_comp_B.svg) | 238,643 | 174,570 | 15,947 | 83.2% |
| [e5_ABCD_roles_identity_comp_A.svg](images/e5_ABCD_roles_identity_comp_A.svg) | 238,174 | 175,053 | 15,026 | 84.1% |
| [e5_ABCD_roles_identity_comp_D.svg](images/e5_ABCD_roles_identity_comp_D.svg) | 238,474 | 168,614 | 14,361 | 0.3% |
| [e5_ABCD_roles_identity_comp_inside_out.svg](images/e5_ABCD_roles_identity_comp_inside_out.svg) | 240,074 | 174,503 | 19,131 | 80.3% |
| [svg_ch5_ex_four_graphs.svg](images/svg_ch5_ex_four_graphs.svg) | 68,365 | 36,828 | 18,446 | 16.9% |
| [svg_ch5_ex_four_graphs_labeled.svg](images/svg_ch5_ex_four_graphs_labeled.svg) | 137,378 | 48,060 | 22,780 | 42.5% |
| [svg_ch5_ex_pythagorean_graphs_sin2.svg](images/svg_ch5_ex_pythagorean_graphs_sin2.svg) | 29,927 | 27,089 | 13,112 | 54.2% |
| [svg_ch5_ex_pythagorean_graphs_cos2.svg](images/svg_ch5_ex_pythagorean_graphs_cos2.svg) | 41,622 | 36,878 | 13,951 | 64.9% |
| [svg_ch5_ex_pythagorean_graphs_compounded.svg](images/svg_ch5_ex_pythagorean_graphs_compounded.svg) | 57,491 | 49,855 | 19,250 | 64.6% |
| [e5_more_closely_related_to_sin2x_or_left_2eta_cloud.svg](images/e5_more_closely_related_to_sin2x_or_left_2eta_cloud.svg) | 66,365 | 25,227 | 9,165 | 32.1% |
| [svg_ch5_ex_maximum_of_sin_plus_cos.svg](images/svg_ch5_ex_maximum_of_sin_plus_cos.svg) | 68,663 | 30,519 | 14,659 | 27.8% |
| [e5_max_cosx_plus_sinx_sol1_v3_2.svg](images/e5_max_cosx_plus_sinx_sol1_v3_2.svg) | 103,700 | 56,603 | 16,523 | 15.4% |
| [e5_max_cosx_plus_sinx_sol1_v3_3.svg](images/e5_max_cosx_plus_sinx_sol1_v3_3.svg) | 103,537 | 56,473 | 19,603 | 19.9% |
| [e5_max_cosx_plus_sinx_sol1_without_lines.svg](images/e5_max_cosx_plus_sinx_sol1_without_lines.svg) | 40,651 | 30,643 | 10,534 | 14.2% |
| [e5_max_cosx_plus_sinx_sol1_without_lines_more_examples.svg](images/e5_max_cosx_plus_sinx_sol1_without_lines_more_examples.svg) | 185,577 | 115,827 | 39,436 | 59.8% |
| [e5_max_cosx_plus_sinx_sol1_eta_over_2.svg](images/e5_max_cosx_plus_sinx_sol1_eta_over_2.svg) | 78,649 | 55,367 | 22,732 | 45.1% |
| [e5_cosx_plus_sinx_with_max_min_info.svg](images/e5_cosx_plus_sinx_with_max_min_info.svg) | 105,533 | 64,772 | 18,159 | 61.2% |
| [e5_cosx_plus_sinx_with_max_min_info_radian_version.svg](images/e5_cosx_plus_sinx_with_max_min_info_radian_version.svg) | 105,397 | 61,790 | 18,949 | 51.7% |
| [svg_ch5_ch_snail_stack_1.svg](images/svg_ch5_ch_snail_stack_1.svg) | 21,174 | 12,230 | 3,008 | 60.0% |
| [svg_ch5_ch_snail_stack_2.svg](images/svg_ch5_ch_snail_stack_2.svg) | 146,939 | 113,723 | 36,446 | 51.8% |
| [svg_ch5_ch_snail_stack_3.svg](images/svg_ch5_ch_snail_stack_3.svg) | 49,891 | 33,365 | 16,130 | 7.9% |
| [svg_ch5_ch_snail_stack_4.svg](images/svg_ch5_ch_snail_stack_4.svg) | 13,126 | 8,343 | 3,804 | 16.6% |
| [svg_ch5_ch_snail_stack_greater_eta.svg](images/svg_ch5_ch_snail_stack_greater_eta.svg) | 13,763 | 8,933 | 4,140 | 20.0% |
| [svg_ch5_ch_angle_sum_1.svg](images/svg_ch5_ch_angle_sum_1.svg) | 282,321 | 98,916 | 27,639 | 38.6% |
| [svg_ch5_ch_angle_sum_2.svg](images/svg_ch5_ch_angle_sum_2.svg) | 369,708 | 174,104 | 56,891 | 38.0% |
| [svg_ch5_ch_angle_sum_3.svg](images/svg_ch5_ch_angle_sum_3.svg) | 166,587 | 113,592 | 63,191 | 34.7% |
| [svg_ch5_ch_angle_sum_formulas_flowers.svg](images/svg_ch5_ch_angle_sum_formulas_flowers.svg) | 1,535,940 | 106,284 | 35,978 | 28.5% |
| [svg_ch5_ch_angle_sum_formulas_by_heart.svg](images/svg_ch5_ch_angle_sum_formulas_by_heart.svg) | 643,219 | 58,974 | 23,445 | 28.4% |
| [svg_ch5_ch_abercrombie_statement.svg](images/svg_ch5_ch_abercrombie_statement.svg) | 16,482 | 11,581 | 3,080 | 31.4% |
| [svg_ch5_ch_abercrombie_to_the_left.svg](images/svg_ch5_ch_abercrombie_to_the_left.svg) | 122,555 | 73,557 | 10,273 | 44.0% |
| [svg_ch5_ch_abercrombie_with_P.svg](images/svg_ch5_ch_abercrombie_with_P.svg) | 199,493 | 179,237 | 18,473 | -0.7% |
| **Batch total** | 6,430,406 | 2,908,537 | 670,874 | 57.1% |

Previous SVGO total was 1,563,041 bytes.

## Trigonometry II, batch 2

Figures 14–48, ending with the second spherical coordinate convention.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ch_abercrombie_shadows.svg](images/svg_ch5_ch_abercrombie_shadows.svg) | 216,812 | 206,453 | 17,245 | -4.9% |
| [svg_ch5_ch_abercrombie_s1s2p1p2.svg](images/svg_ch5_ch_abercrombie_s1s2p1p2.svg) | 210,518 | 136,725 | 6,522 | 93.8% |
| [svg_ch5_ch_abercrombie_to_the_left_second.svg](images/svg_ch5_ch_abercrombie_to_the_left_second.svg) | 120,833 | 70,155 | 11,345 | 3.6% |
| [svg_ch5_ch_abercrombie_to_the_left_third.svg](images/svg_ch5_ch_abercrombie_to_the_left_third.svg) | 120,798 | 70,145 | 10,266 | 3.5% |
| [svg_ch5_ch_fisher_first_ineq.svg](images/svg_ch5_ch_fisher_first_ineq.svg) | 93,738 | 52,891 | 10,826 | -18.1% |
| [svg_ch5_ch_fisher_second_ineq.svg](images/svg_ch5_ch_fisher_second_ineq.svg) | 92,393 | 68,112 | 22,659 | 16.5% |
| [country_sphere_35_m45.svg](images/country_sphere_35_m45.svg) | 731,709 | 693,180 | 158,779 | 19.2% |
| [country_sphere_35_m45_sec_v3.svg](images/country_sphere_35_m45_sec_v3.svg) | 731,798 | 692,348 | 306,807 | 15.8% |
| [plate_caree_central_lambert_combination_with_use_saved.svg](images/plate_caree_central_lambert_combination_with_use_saved.svg) | 996,580 | 933,299 | 396,408 | 25.0% |
| [e5_cosine_10x_plus_x_over_4.svg](images/e5_cosine_10x_plus_x_over_4.svg) | 18,931 | 18,755 | 10,403 | -4.3% |
| [svg_ch5_ex_cosine_10x_plus_x_over_4_equation.svg](images/svg_ch5_ex_cosine_10x_plus_x_over_4_equation.svg) | 54,320 | 35,086 | 20,326 | 35.8% |
| [svg_ch5_ex_cosine_10x_plus_x_over_4_4eta_cloud.svg](images/svg_ch5_ex_cosine_10x_plus_x_over_4_4eta_cloud.svg) | 136,186 | 134,682 | 16,029 | -1.0% |
| [e5_cosine_10x_plus_x_over_4_bump_count.svg](images/e5_cosine_10x_plus_x_over_4_bump_count.svg) | 45,822 | 43,908 | 27,423 | 14.4% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic.svg) | 16,962 | 17,307 | 13,533 | 11.5% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_parabola.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_parabola.svg) | 33,704 | 34,051 | 28,385 | 7.7% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_C_estimate.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_C_estimate.svg) | 37,423 | 37,345 | 31,453 | 8.6% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_A_estimate.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_A_estimate.svg) | 97,364 | 92,839 | 50,618 | 28.7% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_inset.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_with_inset.svg) | 53,765 | 51,486 | 32,825 | 13.7% |
| [svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_B_estimate.svg](images/svg_ch5_ex_cosine_minus_cos_20x_plus_quadratic_B_estimate.svg) | 218,408 | 190,038 | 95,609 | 19.0% |
| [svg_ch5_ex_big_wave.svg](images/svg_ch5_ex_big_wave.svg) | 16,054 | 16,963 | 14,312 | -1.1% |
| [svg_ch5_ex_big_wave_purple.svg](images/svg_ch5_ex_big_wave_purple.svg) | 68,100 | 65,249 | 22,267 | 9.8% |
| [svg_ch5_ex_big_wave_purple_blue_with_1_4.svg](images/svg_ch5_ex_big_wave_purple_blue_with_1_4.svg) | 79,852 | 75,287 | 30,374 | 18.6% |
| [svg_ch5_ex_big_wave_purple_blue_with_height.svg](images/svg_ch5_ex_big_wave_purple_blue_with_height.svg) | 85,448 | 82,082 | 29,582 | 19.0% |
| [svg_ch5_ex_big_wave_purple_blue_with_band.svg](images/svg_ch5_ex_big_wave_purple_blue_with_band.svg) | 106,159 | 100,285 | 40,012 | 26.5% |
| [svg_ch5_ex_big_wave_purple_sinusoid_only.svg](images/svg_ch5_ex_big_wave_purple_sinusoid_only.svg) | 18,856 | 18,928 | 14,590 | 19.4% |
| [svg_ch5_ex_big_wave_minus_sin_x.svg](images/svg_ch5_ex_big_wave_minus_sin_x.svg) | 10,749 | 11,061 | 8,563 | 18.0% |
| [svg_ch5_ex_big_wave_minus_2sin_x.svg](images/svg_ch5_ex_big_wave_minus_2sin_x.svg) | 10,789 | 11,145 | 8,629 | 17.6% |
| [svg_ch5_ex_big_wave_purple_blue_period_measurement.svg](images/svg_ch5_ex_big_wave_purple_blue_period_measurement.svg) | 108,274 | 103,361 | 40,301 | 25.2% |
| [svg_ch5_ex_big_wave_purple_small_scale_bump_count.svg](images/svg_ch5_ex_big_wave_purple_small_scale_bump_count.svg) | 83,904 | 78,308 | 51,726 | 21.0% |
| [svg_ch5_ex_spherical_coordinates_statement.svg](images/svg_ch5_ex_spherical_coordinates_statement.svg) | 216,269 | 126,355 | 24,942 | -82.1% |
| [e5_sperical_coordinates_180_cloud.svg](images/e5_sperical_coordinates_180_cloud.svg) | 11,704 | 7,209 | 3,380 | 57.4% |
| [svg_ch5_ex_spherical_coordinates_Rsin_phi.svg](images/svg_ch5_ex_spherical_coordinates_Rsin_phi.svg) | 216,025 | 120,654 | 36,033 | 31.4% |
| [svg_ch5_ex_spherical_coordinates_xy_plane.svg](images/svg_ch5_ex_spherical_coordinates_xy_plane.svg) | 105,217 | 37,944 | 15,483 | 44.0% |
| [svg_ch5_ex_spherical_coordinates_otherway_statement.svg](images/svg_ch5_ex_spherical_coordinates_otherway_statement.svg) | 206,649 | 150,120 | 17,961 | -24.9% |
| [svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg](images/svg_ch5_ex_spherical_coordinates_otherway_Rcos_phi.svg) | 314,690 | 235,504 | 34,366 | 83.4% |
| **Batch total** | 5,686,803 | 4,819,260 | 1,659,982 | 28.3% |

Previous SVGO total was 2,315,338 bytes.

## Trigonometry II, batch 3

Figures 49–83, from the shed blueprints to the first two ruler diagrams.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_floorplan.svg](images/svg_ch5_ex_floorplan.svg) | 50,961 | 46,494 | 30,853 | 12.4% |
| [svg_ch5_ex_floorplan_soln1.svg](images/svg_ch5_ex_floorplan_soln1.svg) | 54,349 | 49,035 | 33,538 | 10.2% |
| [svg_ch5_ex_floorplan_soln2.svg](images/svg_ch5_ex_floorplan_soln2.svg) | 39,810 | 36,590 | 24,331 | 35.9% |
| [svg_ch5_ex_floorplan_computation_cloud.svg](images/svg_ch5_ex_floorplan_computation_cloud.svg) | 254,016 | 244,440 | 74,442 | 2.2% |
| [svg_ch5_ex_opening_door.svg](images/svg_ch5_ex_opening_door.svg) | 89,778 | 80,428 | 14,655 | 5.7% |
| [svg_ch5_ex_opening_door_soln0.svg](images/svg_ch5_ex_opening_door_soln0.svg) | 60,430 | 53,569 | 15,058 | 48.0% |
| [svg_ch5_ex_opening_door_soln1.svg](images/svg_ch5_ex_opening_door_soln1.svg) | 106,854 | 97,744 | 59,281 | 20.3% |
| [svg_ch5_ex_opening_door_overhead.svg](images/svg_ch5_ex_opening_door_overhead.svg) | 140,709 | 134,295 | 61,640 | 2.4% |
| [e5_cosine_rule_geometric_1_statement.svg](images/e5_cosine_rule_geometric_1_statement.svg) | 28,314 | 16,370 | 6,767 | 63.5% |
| [e5_cosine_rule_geometric_1_sol1_v2.svg](images/e5_cosine_rule_geometric_1_sol1_v2.svg) | 98,589 | 35,956 | 12,413 | 59.2% |
| [e5_cosine_rule_geometric_1_sol34_combined.svg](images/e5_cosine_rule_geometric_1_sol34_combined.svg) | 304,381 | 132,250 | 50,551 | 57.0% |
| [_e5_cosine_rule_geometric_2_sol1.svg](images/_e5_cosine_rule_geometric_2_sol1.svg) | 110,574 | 38,861 | 10,790 | 44.1% |
| [_e5_cosine_rule_geometric_2_sol2_v2.svg](images/_e5_cosine_rule_geometric_2_sol2_v2.svg) | 162,367 | 70,740 | 22,579 | 44.7% |
| [_e5_cosine_rule_geometric_2_sol3.svg](images/_e5_cosine_rule_geometric_2_sol3.svg) | 415,797 | 172,911 | 75,086 | 43.0% |
| [_e5_cosine_rule_geometric_3_statement_v2.svg](images/_e5_cosine_rule_geometric_3_statement_v2.svg) | 222,874 | 98,536 | 35,471 | 42.5% |
| [_e5_cosine_rule_geometric_3_sol1_v2.svg](images/_e5_cosine_rule_geometric_3_sol1_v2.svg) | 333,137 | 145,383 | 53,248 | 56.7% |
| [_e5_cosine_rule_geometric_4_statement_v2.svg](images/_e5_cosine_rule_geometric_4_statement_v2.svg) | 303,608 | 139,722 | 40,679 | 36.6% |
| [_e5_cosine_rule_geometric_4_sol1.svg](images/_e5_cosine_rule_geometric_4_sol1.svg) | 431,228 | 178,622 | 60,168 | 46.5% |
| [_e5_cosine_rule_via_jacks_two_cases.svg](images/_e5_cosine_rule_via_jacks_two_cases.svg) | 178,141 | 72,604 | 24,245 | 49.4% |
| [_e5_cosine_rule_via_jacks_JACK_logo_.svg](images/_e5_cosine_rule_via_jacks_JACK_logo_.svg) | 7,352 | 7,157 | 3,112 | 1.2% |
| [_e5_cosine_rule_via_jacks_multiplying_cloud_.svg](images/_e5_cosine_rule_via_jacks_multiplying_cloud_.svg) | 88,276 | 32,860 | 12,549 | 48.9% |
| [_e5_cosine_rule_via_jacks_equation_adding_cloud.svg](images/_e5_cosine_rule_via_jacks_equation_adding_cloud.svg) | 179,007 | 61,036 | 14,624 | 47.4% |
| [e5_polar_P1P2.svg](images/e5_polar_P1P2.svg) | 18,474 | 12,304 | 5,883 | 54.7% |
| [e5_polar_P1P2_a_minus_b_squared_left_cloud.svg](images/e5_polar_P1P2_a_minus_b_squared_left_cloud.svg) | 66,472 | 33,779 | 5,074 | 89.0% |
| [e5_polar_P1P2_rotated.svg](images/e5_polar_P1P2_rotated.svg) | 22,563 | 12,837 | 6,296 | 63.3% |
| [e5_cosine_rule_statement.svg](images/e5_cosine_rule_statement.svg) | 8,335 | 5,656 | 3,261 | -8.4% |
| [e5_sine_rule_statement.svg](images/e5_sine_rule_statement.svg) | 19,252 | 16,415 | 4,474 | 46.5% |
| [e5_sine_rule_sol1.svg](images/e5_sine_rule_sol1.svg) | 90,654 | 86,868 | 8,773 | 1.1% |
| [e5_sine_rule_sol2_new_ver.svg](images/e5_sine_rule_sol2_new_ver.svg) | 94,834 | 87,905 | 12,252 | 23.8% |
| [e5_sine_rule_sin_2b_cloud.svg](images/e5_sine_rule_sin_2b_cloud.svg) | 41,968 | 19,559 | 5,791 | 80.8% |
| [e5_sine_rule_generic.svg](images/e5_sine_rule_generic.svg) | 10,931 | 10,642 | 4,698 | -2.8% |
| [e5_sine_rule_generic_exterior.svg](images/e5_sine_rule_generic_exterior.svg) | 11,355 | 11,103 | 5,051 | -3.3% |
| [e5_sine_rule_sin_360_m_x_cloud.svg](images/e5_sine_rule_sin_360_m_x_cloud.svg) | 76,205 | 32,795 | 10,807 | 31.1% |
| [e5_project_i_and_j_statement.svg](images/e5_project_i_and_j_statement.svg) | 329,684 | 230,593 | 20,927 | 53.0% |
| [e5_project_i_and_j_sol1.svg](images/e5_project_i_and_j_sol1.svg) | 68,452 | 37,848 | 20,723 | 59.0% |
| **Batch total** | 4,519,731 | 2,543,907 | 850,090 | 41.6% |

Previous SVGO total was 1,455,088 bytes.

## Trigonometry II, batch 4

Figures 84–118, from clockwise circle instructions to tangent angles in three quadrants.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [e5_project_i_and_j_sol2.svg](images/e5_project_i_and_j_sol2.svg) | 284,948 | 207,271 | 84,873 | -15.7% |
| [e5_project_i_and_j_sol3.svg](images/e5_project_i_and_j_sol3.svg) | 111,775 | 47,267 | 22,325 | 53.7% |
| [e5_project_i_and_j_sol4.svg](images/e5_project_i_and_j_sol4.svg) | 191,801 | 80,438 | 39,376 | 72.2% |
| [e5_project_i_and_j_sol5_v2.svg](images/e5_project_i_and_j_sol5_v2.svg) | 438,901 | 239,625 | 44,470 | 65.9% |
| [e5_project_i_and_j_note1_v2.svg](images/e5_project_i_and_j_note1_v2.svg) | 1,113,537 | 556,967 | 186,858 | 24.3% |
| [e5_project_i_and_j_note2_v2.svg](images/e5_project_i_and_j_note2_v2.svg) | 1,003,929 | 494,001 | 161,592 | 34.5% |
| [e5_unit_dot_product_sol1_v2.svg](images/e5_unit_dot_product_sol1_v2.svg) | 201,689 | 93,041 | 26,638 | 74.4% |
| [e5_unit_dot_product_sol2.svg](images/e5_unit_dot_product_sol2.svg) | 223,075 | 95,037 | 16,375 | 86.3% |
| [e5_unit_dot_product_sol3_v2.svg](images/e5_unit_dot_product_sol3_v2.svg) | 172,230 | 85,233 | 29,471 | 76.3% |
| [e5_unit_dot_product_sol5_v2.svg](images/e5_unit_dot_product_sol5_v2.svg) | 159,403 | 73,349 | 20,955 | 38.3% |
| [e5_unit_dot_product_sol6_v2.svg](images/e5_unit_dot_product_sol6_v2.svg) | 132,289 | 60,716 | 29,263 | 69.9% |
| [e5_unit_dot_product_sol7_v2.svg](images/e5_unit_dot_product_sol7_v2.svg) | 85,373 | 44,389 | 28,482 | 54.3% |
| [e5_unit_dot_product_sol8_v2.svg](images/e5_unit_dot_product_sol8_v2.svg) | 377,857 | 183,478 | 58,461 | 46.7% |
| [e5_ruler_sphere_1_v2.svg](images/e5_ruler_sphere_1_v2.svg) | 91,356 | 69,686 | 30,095 | 22.7% |
| [e5_ruler_sphere_decomp.svg](images/e5_ruler_sphere_decomp.svg) | 122,353 | 94,900 | 47,208 | 21.7% |
| [e5_ruler_sphere_decomp3.svg](images/e5_ruler_sphere_decomp3.svg) | 128,325 | 97,179 | 56,873 | 18.9% |
| [e5_ruler_sphere_z_scale.svg](images/e5_ruler_sphere_z_scale.svg) | 146,994 | 118,703 | 44,521 | 36.7% |
| [e5_ruler_sphere_z_switched_combined.svg](images/e5_ruler_sphere_z_switched_combined.svg) | 121,891 | 85,503 | 49,314 | 21.7% |
| [e5_more_closely_related_followup_sol1.svg](images/e5_more_closely_related_followup_sol1.svg) | 193,551 | 91,098 | 42,126 | 16.5% |
| [e5_more_closely_related_followup_cloud1.svg](images/e5_more_closely_related_followup_cloud1.svg) | 274,137 | 138,121 | 38,343 | 2.6% |
| [e5_more_closely_related_followup_cloud2.svg](images/e5_more_closely_related_followup_cloud2.svg) | 275,755 | 164,617 | 39,363 | 79.8% |
| [e5_more_closely_related_followup_cloud4.svg](images/e5_more_closely_related_followup_cloud4.svg) | 35,931 | 13,879 | 6,504 | 79.3% |
| [e5_more_closely_related_followup_cloud3.svg](images/e5_more_closely_related_followup_cloud3.svg) | 277,521 | 141,551 | 40,177 | 1.9% |
| [e5_more_closely_related_followup_cloud5.svg](images/e5_more_closely_related_followup_cloud5.svg) | 45,244 | 17,682 | 7,614 | 40.0% |
| [e5_more_closely_related_followup_sol3.svg](images/e5_more_closely_related_followup_sol3.svg) | 223,071 | 125,789 | 45,345 | 67.6% |
| [e5_cosx_plus_sinx_as_geometric_cos_1_v2.svg](images/e5_cosx_plus_sinx_as_geometric_cos_1_v2.svg) | 318,080 | 140,790 | 47,609 | 74.2% |
| [e5_cosx_plus_sinx_as_geometric_cos_2.svg](images/e5_cosx_plus_sinx_as_geometric_cos_2.svg) | 218,100 | 127,783 | 88,725 | 39.6% |
| [e5_cosx_plus_sinx_as_geometric_cos_3.svg](images/e5_cosx_plus_sinx_as_geometric_cos_3.svg) | 814,487 | 386,971 | 80,636 | 23.1% |
| [e5_cosx_plus_sinx_as_geometric_cos_composition.svg](images/e5_cosx_plus_sinx_as_geometric_cos_composition.svg) | 253,366 | 179,444 | 15,773 | 45.4% |
| [e5_cosx_plus_sinx_with_max_min_info_radian_version_without_arrows.svg](images/e5_cosx_plus_sinx_with_max_min_info_radian_version_without_arrows.svg) | 103,707 | 47,270 | 23,648 | 38.2% |
| [e5_greg_sandwich_tant_cloud.svg](images/e5_greg_sandwich_tant_cloud.svg) | 25,354 | 14,133 | 5,241 | 73.1% |
| [e5_greg_sandwich.svg](images/e5_greg_sandwich.svg) | 120,105 | 74,412 | 34,129 | -18.1% |
| [svg_ch5_ex_tangent_angle_v2.svg](images/svg_ch5_ex_tangent_angle_v2.svg) | 126,895 | 95,909 | 28,966 | 0.3% |
| [svg_ch5_ex_tangent_angle_explanation_v2.svg](images/svg_ch5_ex_tangent_angle_explanation_v2.svg) | 141,559 | 109,494 | 35,405 | -0.6% |
| [svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg](images/svg_ch5_ex_tangent_angle_explanation_other_quadrants_machine_version.svg) | 337,514 | 243,134 | 19,848 | 81.9% |
| **Batch total** | 8,892,103 | 4,838,860 | 1,576,602 | 48.8% |

Previous SVGO total was 3,077,120 bytes.

## Trigonometry II, batch 5

Figures 119–153, from the tangent angle explanation to the first intercept calculation.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_tangent_angle_verbalization_explanation.svg](images/svg_ch5_ex_tangent_angle_verbalization_explanation.svg) | 258,132 | 211,721 | 44,485 | -18.6% |
| [svg_ch5_ex_horizontal_projection_sphere_statement.svg](images/svg_ch5_ex_horizontal_projection_sphere_statement.svg) | 378,243 | 234,481 | 19,054 | 11.8% |
| [svg_ch5_ex_horizontal_projection_sphere_cos_explanation.svg](images/svg_ch5_ex_horizontal_projection_sphere_cos_explanation.svg) | 30,370 | 30,122 | 8,244 | -3.0% |
| [svg_ch5_ex_horizontal_projection_sphere_orange_1.svg](images/svg_ch5_ex_horizontal_projection_sphere_orange_1.svg) | 330,525 | 242,870 | 177,089 | 2.3% |
| [svg_ch5_ex_horizontal_projection_sphere_orange_9.svg](images/svg_ch5_ex_horizontal_projection_sphere_orange_9.svg) | 379,758 | 280,427 | 204,659 | 2.2% |
| [svg_ch5_ex_pez_sphere_statement.svg](images/svg_ch5_ex_pez_sphere_statement.svg) | 26,480 | 14,774 | 8,027 | 43.1% |
| [svg_ch5_ex_pez_sphere_cloud.svg](images/svg_ch5_ex_pez_sphere_cloud.svg) | 37,257 | 29,153 | 13,566 | 1.7% |
| [svg_ch5_ex_sphere_area.svg](images/svg_ch5_ex_sphere_area.svg) | 28,556 | 23,985 | 10,174 | 13.9% |
| [svg_ch5_ex_sphere_volume_idea.svg](images/svg_ch5_ex_sphere_volume_idea.svg) | 6,284 | 5,925 | 3,919 | 8.3% |
| [svg_ch5_ex_vector_sum_101_cloud.svg](images/svg_ch5_ex_vector_sum_101_cloud.svg) | 86,626 | 76,497 | 10,629 | 0.9% |
| [svg_ch5_ex_vector_sum_vectors.svg](images/svg_ch5_ex_vector_sum_vectors.svg) | 38,274 | 37,401 | 17,535 | -0.1% |
| [svg_ch5_ex_vector_sum_ux_plus_vx.svg](images/svg_ch5_ex_vector_sum_ux_plus_vx.svg) | 48,749 | 34,358 | 10,133 | 28.3% |
| [svg_ch5_ex_vector_sum_uy_plus_vy.svg](images/svg_ch5_ex_vector_sum_uy_plus_vy.svg) | 37,846 | 29,905 | 9,724 | 30.2% |
| [svg_ch5_ex_vector_sum_u_concat_v.svg](images/svg_ch5_ex_vector_sum_u_concat_v.svg) | 71,980 | 55,899 | 21,792 | 37.8% |
| [svg_ch5_ex_vector_sum_u_plus_v.svg](images/svg_ch5_ex_vector_sum_u_plus_v.svg) | 77,608 | 61,290 | 24,608 | 28.1% |
| [svg_ch5_ex_vector_sum_previous_example.svg](images/svg_ch5_ex_vector_sum_previous_example.svg) | 335,264 | 200,165 | 32,793 | 23.9% |
| [svg_ch5_ex_angle_sum_180.svg](images/svg_ch5_ex_angle_sum_180.svg) | 2,616 | 2,580 | 1,695 | -3.3% |
| [svg_ch5_ex_angle_sum_180_followup.svg](images/svg_ch5_ex_angle_sum_180_followup.svg) | 2,374 | 3,072 | 2,200 | 4.6% |
| [svg_ch5_ex_angle_sum_180_followup_explanation.svg](images/svg_ch5_ex_angle_sum_180_followup_explanation.svg) | 29,523 | 29,938 | 27,092 | 6.0% |
| [svg_ch5_ex_angle_sum_180_followup_explanation_2.svg](images/svg_ch5_ex_angle_sum_180_followup_explanation_2.svg) | 66,004 | 63,880 | 15,439 | -0.3% |
| [svg_ch5_ex_tan_sq_AB_ratio.svg](images/svg_ch5_ex_tan_sq_AB_ratio.svg) | 7,471 | 7,676 | 3,391 | 41.2% |
| [svg_ch5_ex_tan_sq_AB_ratio_height_C.svg](images/svg_ch5_ex_tan_sq_AB_ratio_height_C.svg) | 10,712 | 10,574 | 4,665 | 0.3% |
| [svg_ch5_ex_tan_sq_AB_ratio_left_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_left_part.svg) | 66,136 | 64,373 | 17,135 | 2.6% |
| [svg_ch5_ex_tan_sq_AB_ratio_right_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_right_part.svg) | 37,201 | 35,561 | 16,695 | 3.2% |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A.svg) | 10,094 | 9,948 | 3,888 | -0.4% |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_with_D.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_with_D.svg) | 12,308 | 12,033 | 4,994 | 13.5% |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_left_part.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_left_part.svg) | 44,057 | 30,757 | 15,795 | 2.1% |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_right_part_shrunk.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_right_part_shrunk.svg) | 33,469 | 31,401 | 16,234 | 3.0% |
| [svg_ch5_ex_tan_sq_AB_ratio_big_A_with_Aprime.svg](images/svg_ch5_ex_tan_sq_AB_ratio_big_A_with_Aprime.svg) | 24,209 | 23,691 | 7,430 | -3.7% |
| [svg_ch5_ex_spiral_sphere.svg](images/svg_ch5_ex_spiral_sphere.svg) | 223,679 | 196,911 | 63,792 | 11.0% |
| [svg_ch5_ex_butterfly_fig.svg](images/svg_ch5_ex_butterfly_fig.svg) | 216,416 | 100,456 | 38,595 | 72.2% |
| [svg_ch5_ex_butterfly_fig_with_csc.svg](images/svg_ch5_ex_butterfly_fig_with_csc.svg) | 106,573 | 38,531 | 28,330 | 55.4% |
| [svg_ch5_ex_theta_tangent.svg](images/svg_ch5_ex_theta_tangent.svg) | 24,235 | 20,815 | 5,918 | 0.5% |
| [svg_ch5_ex_theta_tangent_Q1.svg](images/svg_ch5_ex_theta_tangent_Q1.svg) | 16,115 | 13,886 | 3,683 | 38.2% |
| [svg_ch5_ex_theta_tangent_Q1_first_solve.svg](images/svg_ch5_ex_theta_tangent_Q1_first_solve.svg) | 69,909 | 50,740 | 23,649 | 34.7% |
| **Batch total** | 3,175,053 | 2,315,796 | 917,051 | 19.2% |

Previous SVGO total was 1,135,607 bytes.

## Trigonometry II, batch 6 and Product Rule, batch 1

Trigonometry II figures 154–185 and the first three Product Rule exercise figures in assigned order.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_theta_tangent_Q1_second_solve.svg](images/svg_ch5_ex_theta_tangent_Q1_second_solve.svg) | 76,912 | 56,245 | 29,031 | 34.9% |
| [svg_ch5_ex_theta_tangent_Q1_with_answer.svg](images/svg_ch5_ex_theta_tangent_Q1_with_answer.svg) | 57,696 | 43,922 | 13,076 | 17.4% |
| [svg_ch5_ex_theta_tangent_all_quadrants.svg](images/svg_ch5_ex_theta_tangent_all_quadrants.svg) | 193,658 | 123,190 | 51,012 | -20.7% |
| [e5_tan_cot_unit_circle_1.svg](images/e5_tan_cot_unit_circle_1.svg) | 80,830 | 43,264 | 17,850 | 60.6% |
| [e5_tan_cot_unit_circle_2.svg](images/e5_tan_cot_unit_circle_2.svg) | 209,385 | 133,895 | 41,616 | 28.1% |
| [e5_tan_cot_unit_circle_3.svg](images/e5_tan_cot_unit_circle_3.svg) | 205,968 | 131,656 | 40,913 | 27.9% |
| [e5_tan_cot_unit_circle_4.svg](images/e5_tan_cot_unit_circle_4.svg) | 220,734 | 149,288 | 41,998 | 14.9% |
| [e5_x_square_x_cube_construction_1.svg](images/e5_x_square_x_cube_construction_1.svg) | 31,829 | 24,472 | 8,679 | 49.9% |
| [e5_x_square_x_cube_construction_2_38deg.svg](images/e5_x_square_x_cube_construction_2_38deg.svg) | 34,932 | 27,283 | 9,146 | 49.3% |
| [e5_x_square_x_cube_construction_3.svg](images/e5_x_square_x_cube_construction_3.svg) | 50,761 | 34,930 | 11,287 | 54.6% |
| [e5_x_square_x_cube_construction_4.svg](images/e5_x_square_x_cube_construction_4.svg) | 87,405 | 47,641 | 19,152 | 60.9% |
| [e5_x_square_x_cube_construction_5.svg](images/e5_x_square_x_cube_construction_5.svg) | 93,939 | 52,210 | 17,497 | 60.8% |
| [e5_x_square_x_cube_construction_7.svg](images/e5_x_square_x_cube_construction_7.svg) | 32,187 | 25,058 | 9,805 | 38.3% |
| [e5_x_square_x_cube_construction_8.svg](images/e5_x_square_x_cube_construction_8.svg) | 63,007 | 32,084 | 14,655 | 65.1% |
| [e5_x_square_x_cube_construction_9.svg](images/e5_x_square_x_cube_construction_9.svg) | 66,256 | 34,202 | 15,235 | 64.7% |
| [e5_x_square_x_cube_construction_10.svg](images/e5_x_square_x_cube_construction_10.svg) | 74,989 | 42,652 | 12,034 | 63.3% |
| [e5_x_square_x_cube_construction_11.svg](images/e5_x_square_x_cube_construction_11.svg) | 91,465 | 58,602 | 17,224 | 59.3% |
| [e5_x_square_x_cube_construction_13.svg](images/e5_x_square_x_cube_construction_13.svg) | 22,879 | 18,018 | 7,560 | 26.5% |
| [e5_x_square_x_cube_construction_14.svg](images/e5_x_square_x_cube_construction_14.svg) | 53,634 | 33,910 | 11,422 | 66.9% |
| [e5_x_square_x_cube_construction_15.svg](images/e5_x_square_x_cube_construction_15.svg) | 120,930 | 60,069 | 16,590 | 77.8% |
| [e5_x_square_x_cube_construction_16_v6.svg](images/e5_x_square_x_cube_construction_16_v6.svg) | 164,838 | 81,613 | 18,897 | 80.0% |
| [e5_sqrt_AB_construction_1_v2.svg](images/e5_sqrt_AB_construction_1_v2.svg) | 31,954 | 18,917 | 7,350 | 45.9% |
| [e5_sqrt_AB_construction_2.svg](images/e5_sqrt_AB_construction_2.svg) | 36,088 | 21,258 | 6,996 | -30.0% |
| [e5_sqrt_AB_construction_3_v2.svg](images/e5_sqrt_AB_construction_3_v2.svg) | 21,767 | 16,750 | 8,878 | 21.2% |
| [e5_sqrt_AB_construction_5.svg](images/e5_sqrt_AB_construction_5.svg) | 19,237 | 12,688 | 5,656 | 39.5% |
| [e5_sqrt_AB_construction_6.svg](images/e5_sqrt_AB_construction_6.svg) | 10,035 | 7,917 | 3,331 | 14.9% |
| [e5_sqrt_AB_construction_7.svg](images/e5_sqrt_AB_construction_7.svg) | 28,274 | 19,243 | 6,710 | 44.5% |
| [e5_sqrt_AB_solution2_0.svg](images/e5_sqrt_AB_solution2_0.svg) | 14,137 | 9,790 | 3,543 | 33.8% |
| [e5_sqrt_AB_solution2_1.svg](images/e5_sqrt_AB_solution2_1.svg) | 15,670 | 12,492 | 3,855 | 6.6% |
| [e5_sqrt_AB_solution2_2.svg](images/e5_sqrt_AB_solution2_2.svg) | 13,237 | 10,375 | 4,524 | 6.0% |
| [e5_sqrt_AB_solution2_3.svg](images/e5_sqrt_AB_solution2_3.svg) | 18,864 | 15,222 | 6,043 | 6.3% |
| [e5_sqrt_AB_solution2_4.svg](images/e5_sqrt_AB_solution2_4.svg) | 30,985 | 25,293 | 8,681 | 8.5% |
| [_e5_verbal_to_arithmetic_note1.svg](images/_e5_verbal_to_arithmetic_note1.svg) | 26,528 | 19,971 | 8,776 | 8.4% |
| [svg_ch4_newton_quotient_finished.svg](images/svg_ch4_newton_quotient_finished.svg) | 61,217 | 39,722 | 18,312 | 21.3% |
| [_e5_verbal_to_arithmetic_note3.svg](images/_e5_verbal_to_arithmetic_note3.svg) | 38,206 | 26,458 | 17,013 | 31.2% |
| **Batch total** | 2,400,433 | 1,510,300 | 534,347 | 46.5% |

Previous SVGO total was 999,640 bytes.

## Product Rule, batch 2 and Chapter 6

The remaining seven Product Rule exercise drawings and 28 Chapter 6 figures, including exercises.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [product_reciprocal_sine_secants.svg](images/product_reciprocal_sine_secants.svg) | 11,518 | 11,021 | 7,634 | -3.9% |
| [svg_ch4_scaling_figure.svg](images/svg_ch4_scaling_figure.svg) | 146,689 | 114,900 | 43,023 | 21.6% |
| [svg_ch4_big_product_parchment_cloud.svg](images/svg_ch4_big_product_parchment_cloud.svg) | 53,808 | 48,946 | 25,417 | -0.6% |
| [svg_ch4_big_product_fraction_outline.svg](images/svg_ch4_big_product_fraction_outline.svg) | 94,486 | 94,358 | 28,381 | -0.5% |
| [svg_ch4_big_product_prefix_outline.svg](images/svg_ch4_big_product_prefix_outline.svg) | 105,217 | 105,034 | 28,507 | -0.7% |
| [svg_ch4_big_product_suffix_outline.svg](images/svg_ch4_big_product_suffix_outline.svg) | 94,705 | 94,429 | 28,572 | -1.0% |
| [svg_ch4_big_product_final_answer.svg](images/svg_ch4_big_product_final_answer.svg) | 749,727 | 391,637 | 229,152 | 54.3% |
| [c6_radian_dimensionless_ratio_cloud_v2.svg](images/c6_radian_dimensionless_ratio_cloud_v2.svg) | 149,171 | 114,707 | 13,286 | 66.1% |
| [c6_true_counterclockwiseness_1.svg](images/c6_true_counterclockwiseness_1.svg) | 123,949 | 87,216 | 26,996 | 63.4% |
| [c6_true_counterclockwiseness_2.svg](images/c6_true_counterclockwiseness_2.svg) | 144,550 | 107,834 | 26,899 | 68.7% |
| [c6_SVG_cloud.svg](images/c6_SVG_cloud.svg) | 8,544 | 7,888 | 5,756 | -3.6% |
| [c6_equal_inputs_v2.svg](images/c6_equal_inputs_v2.svg) | 55,572 | 24,175 | 4,668 | 36.4% |
| [c6_flowers_here_bob_v2.svg](reader/public/tmp-images/c6_flowers_here_bob_v2.svg) | 2,207,152 | 321,247 | 114,666 | 26.2% |
| [c6_flowers_here_two_more_v3.svg](reader/public/tmp-images/c6_flowers_here_two_more_v3.svg) | 1,254,462 | 188,308 | 53,415 | 6.0% |
| [c6_differentiation_operator_intro_v2.svg](images/c6_differentiation_operator_intro_v2.svg) | 45,944 | 34,406 | 11,754 | -13.1% |
| [c6_addition_operator_standalone_v2.svg](images/c6_addition_operator_standalone_v2.svg) | 52,506 | 37,103 | 15,656 | 54.6% |
| [c6_operators_acting_on_signatures_v2.svg](images/c6_operators_acting_on_signatures_v2.svg) | 332,624 | 208,134 | 54,585 | 21.5% |
| [c6_all_those_x1x2_graphs.svg](images/c6_all_those_x1x2_graphs.svg) | 394,438 | 131,372 | 27,331 | 43.5% |
| [c6_fg_prime_signature_cloud_v2.svg](images/c6_fg_prime_signature_cloud_v2.svg) | 80,519 | 50,320 | 10,290 | 79.0% |
| [c6_f_prime_g_prime_signature_cloud_v2.svg](images/c6_f_prime_g_prime_signature_cloud_v2.svg) | 80,540 | 45,736 | 12,981 | 26.4% |
| [c6_x1x2_3600_cloud.svg](images/c6_x1x2_3600_cloud.svg) | 223,332 | 104,760 | 40,770 | 44.5% |
| [c6_chain_rule_units_cloud.svg](images/c6_chain_rule_units_cloud.svg) | 8,073 | 6,408 | 3,941 | -16.3% |
| [c6_solo_RAT.svg](images/c6_solo_RAT.svg) | 454,037 | 428,887 | 313,023 | -0.1% |
| [c6_explained_rat_equation.svg](images/c6_explained_rat_equation.svg) | 185,086 | 130,500 | 44,778 | 62.5% |
| [c6_chain_rule_reminder_cloud.svg](images/c6_chain_rule_reminder_cloud.svg) | 16,068 | 8,400 | 4,802 | 56.2% |
| [c6_sin_of_sin_graph.svg](images/c6_sin_of_sin_graph.svg) | 78,115 | 50,029 | 14,367 | 44.6% |
| [c6_windshield_wiper.svg](images/c6_windshield_wiper.svg) | 86,327 | 36,795 | 14,641 | 77.1% |
| [c6_dimensionless_plane_1_v1.svg](images/c6_dimensionless_plane_1_v1.svg) | 178,423 | 137,023 | 29,994 | 0.3% |
| [e6_bottom_radian_cloud.svg](images/e6_bottom_radian_cloud.svg) | 51,527 | 38,389 | 5,216 | 68.8% |
| [e6_f_inverse_distinct.svg](images/e6_f_inverse_distinct.svg) | 101,583 | 62,013 | 14,352 | 38.6% |
| [e6_f_inverse_reversed.svg](images/e6_f_inverse_reversed.svg) | 96,641 | 54,891 | 14,901 | 38.9% |
| [e6_v_over_c_cancellation_cloud.svg](images/e6_v_over_c_cancellation_cloud.svg) | 16,574 | 11,188 | 3,410 | 63.6% |
| [e6_f_g_f_composition.svg](images/e6_f_g_f_composition.svg) | 52,657 | 25,188 | 8,220 | -7.6% |
| [e6_f_inverse_g_f_composition.svg](images/e6_f_inverse_g_f_composition.svg) | 80,385 | 43,172 | 8,965 | 63.0% |
| [e6_some_quotient.svg](images/e6_some_quotient.svg) | 73,987 | 54,417 | 9,326 | 68.5% |
| **Batch total** | 7,888,936 | 3,410,831 | 1,299,675 | 38.2% |

Previous SVGO total was 2,101,931 bytes.

## Trigonometry II and Product Rule — additional exercises

Thirty Trigonometry II and five Product Rule figures found by checking assigned exercises against the log.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [_e5_max_cosx_sinx_one_over_x_graph.svg](images/_e5_max_cosx_sinx_one_over_x_graph.svg) | 115,009 | 81,377 | 56,991 | 37.7% |
| [svg_ch5_ex_max_xy_xy_isosets.svg](images/svg_ch5_ex_max_xy_xy_isosets.svg) | 250,213 | 239,833 | 97,563 | 2.7% |
| [svg_ch5_ex_max_xy_rainbow.svg](images/svg_ch5_ex_max_xy_rainbow.svg) | 304,372 | 278,296 | 58,310 | 18.9% |
| [svg_ch5_ex_max_xy_fixed_distance_v2.svg](images/svg_ch5_ex_max_xy_fixed_distance_v2.svg) | 422,295 | 366,546 | 71,849 | 34.1% |
| [svg_ch5_ex_max_xy_angles_v2.svg](images/svg_ch5_ex_max_xy_angles_v2.svg) | 378,517 | 320,471 | 81,524 | 21.6% |
| [svg_ch5_ex_max_xy_graph_v2.svg](images/svg_ch5_ex_max_xy_graph_v2.svg) | 108,089 | 62,851 | 25,565 | 54.4% |
| [svg_ch5_ex_max_xy_graph_degrees.svg](images/svg_ch5_ex_max_xy_graph_degrees.svg) | 138,333 | 69,697 | 23,284 | 59.5% |
| [svg_ch5_ex_gas_sphere.svg](images/svg_ch5_ex_gas_sphere.svg) | 250,629 | 229,315 | 127,691 | 24.6% |
| [svg_ch5_ex_gas_sphere_butterfly.svg](images/svg_ch5_ex_gas_sphere_butterfly.svg) | 311,845 | 184,913 | 65,610 | -40.0% |
| [svg_ch5_ex_gas_sphere_profile.svg](images/svg_ch5_ex_gas_sphere_profile.svg) | 235,371 | 212,604 | 112,742 | 25.9% |
| [svg_ch5_ex_gas_sphere_profile_2.svg](images/svg_ch5_ex_gas_sphere_profile_2.svg) | 253,387 | 224,266 | 111,011 | 25.2% |
| [svg_ch5_ex_gas_sphere_green_2_1_45.svg](images/svg_ch5_ex_gas_sphere_green_2_1_45.svg) | 312,443 | 259,722 | 137,185 | 23.5% |
| [svg_ch5_ex_gas_sphere_triangle_out_flat.svg](images/svg_ch5_ex_gas_sphere_triangle_out_flat.svg) | 30,394 | 16,814 | 8,496 | 47.0% |
| [e5_line_with_0_1_and_A.svg](images/e5_line_with_0_1_and_A.svg) | 9,279 | 8,584 | 2,139 | 42.8% |
| [e5_line_with_0_1_and_A_and_secant.svg](images/e5_line_with_0_1_and_A_and_secant.svg) | 64,842 | 38,431 | 12,710 | 10.8% |
| [e5_line_with_0_1_and_A_and_cos.svg](images/e5_line_with_0_1_and_A_and_cos.svg) | 70,489 | 38,787 | 12,576 | -0.4% |
| [e5_line_with_0_1_and_A_Agt1_step1.svg](images/e5_line_with_0_1_and_A_Agt1_step1.svg) | 36,231 | 33,187 | 16,094 | -0.1% |
| [e5_line_with_0_1_and_A_Agt1_step2.svg](images/e5_line_with_0_1_and_A_Agt1_step2.svg) | 9,728 | 8,696 | 4,270 | -5.2% |
| [e5_line_with_0_1_and_A_Agt1_step3.svg](images/e5_line_with_0_1_and_A_Agt1_step3.svg) | 10,627 | 9,588 | 4,552 | -5.4% |
| [e5_line_with_0_1_and_A_Agt1_step4.svg](images/e5_line_with_0_1_and_A_Agt1_step4.svg) | 13,275 | 11,234 | 5,569 | 7.7% |
| [e5_line_with_0_1_and_A_Agt1_step4_with_triangle.svg](images/e5_line_with_0_1_and_A_Agt1_step4_with_triangle.svg) | 13,501 | 11,441 | 5,748 | 7.3% |
| [e5_line_with_0_1_and_A_Alt1_step1_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step1_v3.svg) | 16,869 | 12,753 | 4,381 | 23.6% |
| [e5_line_with_0_1_and_A_Alt1_step2_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step2_v3.svg) | 18,426 | 14,221 | 4,979 | 21.3% |
| [e5_line_with_0_1_and_A_Alt1_step4_v3.svg](images/e5_line_with_0_1_and_A_Alt1_step4_v3.svg) | 19,089 | 14,785 | 4,296 | 25.2% |
| [e5_line_with_0_1_and_A_Alt1_step5_v3_smaller.svg](images/e5_line_with_0_1_and_A_Alt1_step5_v3_smaller.svg) | 28,923 | 22,193 | 6,817 | 34.5% |
| [e5_line_with_0_1_and_A_tancot_without_A.svg](images/e5_line_with_0_1_and_A_tancot_without_A.svg) | 111,534 | 52,883 | 14,743 | -30.9% |
| [e5_line_with_0_1_and_A_tancot_idea.svg](images/e5_line_with_0_1_and_A_tancot_idea.svg) | 120,614 | 63,407 | 21,569 | 49.1% |
| [e5_line_with_0_1_and_A_tancot_idea_symmetric.svg](images/e5_line_with_0_1_and_A_tancot_idea_symmetric.svg) | 145,500 | 75,582 | 25,206 | 55.6% |
| [e5_line_with_0_1_and_A_tancot_idea_symmetric_slope_explained.svg](images/e5_line_with_0_1_and_A_tancot_idea_symmetric_slope_explained.svg) | 220,145 | 110,512 | 43,002 | 56.7% |
| [e5_line_with_0_1_and_A_tancot_idea_slope_explained.svg](images/e5_line_with_0_1_and_A_tancot_idea_slope_explained.svg) | 185,276 | 104,187 | 45,095 | 42.6% |
| [svg_ch4_newton_quotient_unfinished.svg](images/svg_ch4_newton_quotient_unfinished.svg) | 43,106 | 26,761 | 10,481 | 10.0% |
| [svg_ch4_RATS_timeline.svg](images/svg_ch4_RATS_timeline.svg) | 14,518 | 12,115 | 4,891 | -3.2% |
| [svg_ch4_RATS_timeline_with_A_B.svg](images/svg_ch4_RATS_timeline_with_A_B.svg) | 47,020 | 39,810 | 15,295 | -1.1% |
| [svg_ch4_RATS_rats.svg](images/svg_ch4_RATS_rats.svg) | 323,848 | 324,449 | 313,526 | 0.1% |
| [svg_ch4_RATS_corridor_cloud.svg](images/svg_ch4_RATS_corridor_cloud.svg) | 2,233,051 | 2,163,028 | 67,252 | 0.3% |
| **Batch total** | 6,866,788 | 5,743,339 | 1,623,012 | 22.7% |

Previous SVGO total was 2,098,615 bytes.

## Product Rule, inverse functions and unused Chapter 4 exercises

Five product rule diagrams, one inverse graph and the first 29 unprocessed figures in the exercise graveyard, through the inline marker for move 5.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_RATS_equation.svg](images/svg_ch4_RATS_equation.svg) | 154,911 | 90,034 | 51,669 | 3.7% |
| [svg_ch4_RATS_equation_over_Dt.svg](images/svg_ch4_RATS_equation_over_Dt.svg) | 158,116 | 102,598 | 52,254 | 3.9% |
| [svg_ch4_RATS_first_term_lhs_cloud.svg](images/svg_ch4_RATS_first_term_lhs_cloud.svg) | 166,852 | 118,891 | 58,215 | 3.5% |
| [svg_ch4_RATS_first_term_cloud.svg](images/svg_ch4_RATS_first_term_cloud.svg) | 166,711 | 118,943 | 58,283 | 3.4% |
| [svg_ch4_RATS_second_term_cloud.svg](images/svg_ch4_RATS_second_term_cloud.svg) | 69,355 | 63,511 | 57,770 | 4.3% |
| [e6_f_inverse_upright.svg](reader/public/tmp-images/e6_f_inverse_upright.svg) | 119,382 | 61,229 | 11,605 | 73.3% |
| [svg_ch4_sketch_the_middle_a.svg](images/svg_ch4_sketch_the_middle_a.svg) | 34,872 | 32,877 | 16,018 | 53.9% |
| [svg_ch4_sketch_the_middle_a_sol1.svg](images/svg_ch4_sketch_the_middle_a_sol1.svg) | 126,410 | 115,593 | 27,063 | 76.7% |
| [svg_ch4_sketch_the_middle_a_sol2.svg](images/svg_ch4_sketch_the_middle_a_sol2.svg) | 255,059 | 200,444 | 38,078 | 84.8% |
| [svg_ch4_sketch_the_middle_a_sol3.svg](images/svg_ch4_sketch_the_middle_a_sol3.svg) | 107,236 | 95,434 | 29,325 | 71.6% |
| [svg_ch4_sketch_the_middle_a_sol4.svg](images/svg_ch4_sketch_the_middle_a_sol4.svg) | 148,332 | 142,294 | 42,578 | 70.6% |
| [svg_ch4_sketch_the_middle_a_sol5.svg](images/svg_ch4_sketch_the_middle_a_sol5.svg) | 59,360 | 93,949 | 10,177 | 82.4% |
| [svg_ch4_sketch_the_middle_b.svg](images/svg_ch4_sketch_the_middle_b.svg) | 31,266 | 32,821 | 14,918 | 51.9% |
| [svg_ch4_sketch_the_middle_b_sol1.svg](images/svg_ch4_sketch_the_middle_b_sol1.svg) | 164,532 | 159,950 | 22,224 | 86.1% |
| [svg_ch4_sketch_the_middle_b_sol2.svg](images/svg_ch4_sketch_the_middle_b_sol2.svg) | 110,365 | 110,471 | 17,866 | 83.4% |
| [svg_ch4_sketch_the_middle_b_sol3.svg](images/svg_ch4_sketch_the_middle_b_sol3.svg) | 120,720 | 112,026 | 35,799 | 69.8% |
| [svg_ch4_sketch_the_middle_b_sol4.svg](images/svg_ch4_sketch_the_middle_b_sol4.svg) | 138,915 | 137,668 | 28,803 | 78.7% |
| [svg_ch4_sketch_the_middle_b_cloud.svg](images/svg_ch4_sketch_the_middle_b_cloud.svg) | 65,693 | 65,881 | 35,940 | 44.3% |
| [svg_ch4_sketch_the_middle_b_sol5.svg](images/svg_ch4_sketch_the_middle_b_sol5.svg) | 199,292 | 187,145 | 26,797 | 86.2% |
| [svg_ch4_sketch_the_middle_b_sol6.svg](images/svg_ch4_sketch_the_middle_b_sol6.svg) | 144,708 | 141,496 | 37,211 | 73.6% |
| [svg_ch4_sketch_the_middle_b_sol7.svg](images/svg_ch4_sketch_the_middle_b_sol7.svg) | 104,473 | 105,034 | 30,707 | 69.8% |
| [svg_ch4_sketch_the_middle_b_sol8.svg](images/svg_ch4_sketch_the_middle_b_sol8.svg) | 155,148 | 154,168 | 48,172 | 68.1% |
| [svg_ch4_sketch_the_middle_b_sol9.svg](images/svg_ch4_sketch_the_middle_b_sol9.svg) | 138,984 | 138,208 | 25,602 | 81.1% |
| [svg_ch4_sketch_the_middle_b_sol10.svg](images/svg_ch4_sketch_the_middle_b_sol10.svg) | 98,249 | 98,619 | 33,245 | 65.2% |
| [svg_ch4_sketch_the_middle_b_sol11.svg](images/svg_ch4_sketch_the_middle_b_sol11.svg) | 190,492 | 188,868 | 71,414 | 61.4% |
| [svg_ch4_sketch_the_middle_b_sol12.svg](images/svg_ch4_sketch_the_middle_b_sol12.svg) | 59,360 | 57,667 | 11,269 | 80.5% |
| [svg_ch4_pacman1_hor0.svg](images/svg_ch4_pacman1_hor0.svg) | 24,406 | 24,067 | 14,755 | 39.0% |
| [svg_ch4_pacman1_x_prime_t_scloud.svg](images/svg_ch4_pacman1_x_prime_t_scloud.svg) | 48,580 | 48,423 | 32,533 | 32.2% |
| [svg_ch4_pacman1_ver0.svg](images/svg_ch4_pacman1_ver0.svg) | 15,786 | 15,912 | 12,533 | 20.1% |
| [svg_ch4_pacman1_maze.svg](images/svg_ch4_pacman1_maze.svg) | 111,138 | 96,746 | 39,466 | 64.2% |
| [svg_ch4_pacman1_hor1.svg](images/svg_ch4_pacman1_hor1.svg) | 50,949 | 46,474 | 23,187 | 54.2% |
| [svg_ch4_pacman1_ver1.svg](images/svg_ch4_pacman1_ver1.svg) | 48,143 | 43,453 | 23,827 | 50.2% |
| [svg_ch4_pacman1_hor2.svg](images/svg_ch4_pacman1_hor2.svg) | 100,578 | 87,259 | 33,101 | 66.9% |
| [svg_ch4_pacman1_ver2.svg](images/svg_ch4_pacman1_ver2.svg) | 62,282 | 56,431 | 33,147 | 46.4% |
| [svg_ch4_pacman1_pellet5_inline.svg](images/svg_ch4_pacman1_pellet5_inline.svg) | 1,085 | 1,399 | 770 | -15.6% |
| **Batch total** | 3,751,740 | 3,345,983 | 1,106,321 | 65.2% |

Previous SVGO total was 3,176,917 bytes. The previous size for the g′ reference includes the duplicate h′ drawing that was in its place before restoration.

## Unused Chapter 4 exercises, batch 2

The next 35 illustrations from the two maze exercises, through the lower right turn.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_pacman1_velocity_times_amt_time_cloud.svg](images/svg_ch4_pacman1_velocity_times_amt_time_cloud.svg) | 47,469 | 46,951 | 13,937 | 70.0% |
| [svg_ch4_pacman1_pellet1_inline.svg](images/svg_ch4_pacman1_pellet1_inline.svg) | 902 | 1,182 | 583 | -11.7% |
| [svg_ch4_pacman1_cells_per_second_times_seconds_cloud.svg](images/svg_ch4_pacman1_cells_per_second_times_seconds_cloud.svg) | 23,052 | 21,507 | 8,533 | 62.5% |
| [svg_ch4_pacman1_pellet2_inline.svg](images/svg_ch4_pacman1_pellet2_inline.svg) | 987 | 1,266 | 670 | -9.8% |
| [svg_ch4_pacman1_pellet3_inline.svg](images/svg_ch4_pacman1_pellet3_inline.svg) | 1,133 | 1,411 | 779 | -8.2% |
| [svg_ch4_pacman1_pellet4_inline.svg](images/svg_ch4_pacman1_pellet4_inline.svg) | 1,276 | 1,554 | 830 | -7.7% |
| [svg_ch4_pacman1_pellet6_inline.svg](images/svg_ch4_pacman1_pellet6_inline.svg) | 772 | 1,053 | 572 | -12.2% |
| [svg_ch4_pacman1_initial_displacements_before_rounding.svg](images/svg_ch4_pacman1_initial_displacements_before_rounding.svg) | 43,989 | 36,589 | 25,523 | 40.7% |
| [svg_ch4_pacman1_initial_motions.svg](images/svg_ch4_pacman1_initial_motions.svg) | 45,392 | 38,814 | 26,071 | 41.4% |
| [svg_ch4_pacman1_maze_two_possibilities.svg](images/svg_ch4_pacman1_maze_two_possibilities.svg) | 215,690 | 163,058 | 82,586 | 61.3% |
| [svg_ch4_pacman1_hor3.svg](images/svg_ch4_pacman1_hor3.svg) | 46,560 | 43,484 | 32,349 | 29.9% |
| [svg_ch4_pacman1_ver3.svg](images/svg_ch4_pacman1_ver3.svg) | 39,513 | 37,436 | 30,043 | 23.7% |
| [svg_ch4_pacman1_pellet7_inline.svg](images/svg_ch4_pacman1_pellet7_inline.svg) | 845 | 1,123 | 572 | -11.5% |
| [svg_ch4_pacman1_maze_would_collide.svg](images/svg_ch4_pacman1_maze_would_collide.svg) | 97,308 | 82,549 | 36,061 | 62.6% |
| [svg_ch4_pacman1_maze_bring_around.svg](images/svg_ch4_pacman1_maze_bring_around.svg) | 95,347 | 81,313 | 34,641 | 63.4% |
| [svg_ch4_pacman1_pellet8_inline.svg](images/svg_ch4_pacman1_pellet8_inline.svg) | 944 | 1,223 | 676 | -9.7% |
| [svg_ch4_pacman1_pellet9_inline.svg](images/svg_ch4_pacman1_pellet9_inline.svg) | 778 | 1,056 | 579 | -11.3% |
| [svg_ch4_pacman1_maze_final_solution.svg](images/svg_ch4_pacman1_maze_final_solution.svg) | 100,761 | 86,291 | 39,364 | 60.6% |
| [svg_ch4_pacman2_maze.svg](images/svg_ch4_pacman2_maze.svg) | 47,108 | 36,232 | 27,239 | 21.8% |
| [svg_ch4_pacman2_frankenstein.svg](images/svg_ch4_pacman2_frankenstein.svg) | 38,087 | 38,132 | 18,374 | 51.7% |
| [svg_ch4_pacman2_frankenstein_at_23_7.svg](images/svg_ch4_pacman2_frankenstein_at_23_7.svg) | 33,069 | 32,843 | 21,554 | 34.4% |
| [svg_ch4_pacman2_4_point_8_cloud.svg](images/svg_ch4_pacman2_4_point_8_cloud.svg) | 122,699 | 115,342 | 38,112 | 68.3% |
| [svg_ch4_pacman2_frankenstein_at_26.svg](images/svg_ch4_pacman2_frankenstein_at_26.svg) | 41,193 | 40,395 | 23,996 | 41.3% |
| [svg_ch4_pacman2_frankenstein_at_27_and_30.svg](images/svg_ch4_pacman2_frankenstein_at_27_and_30.svg) | 52,516 | 51,235 | 31,859 | 39.0% |
| [svg_ch4_pacman2_frankenstein_at_31.svg](images/svg_ch4_pacman2_frankenstein_at_31.svg) | 53,330 | 51,997 | 26,040 | 50.9% |
| [svg_ch4_pacman2_frankenstein_first_big_purple.svg](images/svg_ch4_pacman2_frankenstein_first_big_purple.svg) | 62,327 | 60,774 | 24,831 | 59.8% |
| [svg_ch4_pacman2_frankenstein_first_big_purple_annotations.svg](images/svg_ch4_pacman2_frankenstein_first_big_purple_annotations.svg) | 90,092 | 87,821 | 34,352 | 61.5% |
| [svg_ch4_pacman2_upper_left_highlight.svg](images/svg_ch4_pacman2_upper_left_highlight.svg) | 109,353 | 95,316 | 63,289 | 24.5% |
| [svg_ch4_pacman2_frankenstein_second_big_purple.svg](images/svg_ch4_pacman2_frankenstein_second_big_purple.svg) | 126,060 | 118,827 | 44,809 | 64.1% |
| [svg_ch4_pacman2_upper_right_highlight.svg](images/svg_ch4_pacman2_upper_right_highlight.svg) | 111,345 | 98,886 | 63,002 | 32.4% |
| [svg_ch4_pacman2_frankenstein_first_warning_purple.svg](images/svg_ch4_pacman2_frankenstein_first_warning_purple.svg) | 81,679 | 75,931 | 25,220 | 68.8% |
| [svg_ch4_pacman2_frankenstein_second_warning_purple.svg](images/svg_ch4_pacman2_frankenstein_second_warning_purple.svg) | 84,915 | 77,769 | 26,803 | 68.1% |
| [svg_ch4_pacman2_corrected_highlights.svg](images/svg_ch4_pacman2_corrected_highlights.svg) | 143,112 | 128,383 | 54,535 | 54.5% |
| [svg_ch4_pacman2_frankenstein_third_big_purple.svg](images/svg_ch4_pacman2_frankenstein_third_big_purple.svg) | 51,922 | 47,278 | 34,473 | 33.0% |
| [svg_ch4_pacman2_continued_highlights.svg](images/svg_ch4_pacman2_continued_highlights.svg) | 206,598 | 167,622 | 59,549 | 66.6% |
| **Batch total** | 2,218,123 | 1,972,643 | 952,406 | 54.5% |

Previous SVGO total was 2,091,031 bytes.

## Remaining Chapter 4 and 5 exercise figures

The final 93 figures in the exercise graveyard, from the last maze reversal through the maximum of sine plus cosine.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_pacman2_frankenstein_back_in_purple.svg](images/svg_ch4_pacman2_frankenstein_back_in_purple.svg) | 98,285 | 93,020 | 26,592 | 72.5% |
| [svg_ch4_pacman2_frankenstein_back_out_purple.svg](images/svg_ch4_pacman2_frankenstein_back_out_purple.svg) | 56,714 | 52,191 | 27,145 | 51.7% |
| [svg_velocity_vector_radius_2_speed_3_sketch_1.svg](images/svg_velocity_vector_radius_2_speed_3_sketch_1.svg) | 21,729 | 22,482 | 15,732 | 24.2% |
| [svg_velocity_vector_radius_2_speed_3_centered.svg](images/svg_velocity_vector_radius_2_speed_3_centered.svg) | 79,248 | 47,513 | 18,987 | 75.2% |
| [svg_ch4_what_is_the_acceleration_vector_uncentered.svg](images/svg_ch4_what_is_the_acceleration_vector_uncentered.svg) | 105,281 | 84,345 | 46,579 | 54.3% |
| [svg_ch4_what_is_the_acceleration_vector_centered.svg](images/svg_ch4_what_is_the_acceleration_vector_centered.svg) | 79,248 | 67,135 | 48,857 | 36.2% |
| [svg_ch4_velocity_vector_radius_3_speed_2_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_uncentered.svg) | 46,016 | 43,382 | 20,468 | 53.6% |
| [svg_ch4_velocity_vector_radius_3_speed_2_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_centered.svg) | 40,390 | 40,068 | 20,998 | 45.4% |
| [svg_ch4_velocity_vector_radius_3_speed_2_acceleration_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_acceleration_uncentered.svg) | 57,946 | 57,898 | 38,149 | 31.3% |
| [svg_ch4_velocity_vector_radius_3_speed_2_acceleration_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_acceleration_centered.svg) | 60,787 | 60,773 | 39,844 | 31.6% |
| [svg_ch4_velocity_vector_radius_3_speed_2_jerk_uncentered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_jerk_uncentered.svg) | 70,063 | 70,181 | 48,624 | 27.8% |
| [svg_ch4_velocity_vector_radius_3_speed_2_jerk_centered.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_jerk_centered.svg) | 72,436 | 72,391 | 50,567 | 27.3% |
| [svg_ch4_velocity_vector_radius_3_speed_2_with_position.svg](images/svg_ch4_velocity_vector_radius_3_speed_2_with_position.svg) | 98,589 | 92,898 | 62,820 | 33.9% |
| [svg_ch4_ex_general_circular_motion_uncentered.svg](images/svg_ch4_ex_general_circular_motion_uncentered.svg) | 148,377 | 133,024 | 63,939 | 55.5% |
| [svg_ch4_ex_general_circular_motion_centered.svg](images/svg_ch4_ex_general_circular_motion_centered.svg) | 192,021 | 160,497 | 76,621 | 58.8% |
| [svg_ch4_ex_four_particles_radius_3.svg](images/svg_ch4_ex_four_particles_radius_3.svg) | 42,726 | 33,803 | 17,946 | 57.5% |
| [svg_ch4_ex_four_particles_radius_3_four_minis.svg](images/svg_ch4_ex_four_particles_radius_3_four_minis.svg) | 125,080 | 62,768 | 39,539 | 68.1% |
| [svg_ch4_ex_1_over_L_times_L_over_T_simplification.svg](images/svg_ch4_ex_1_over_L_times_L_over_T_simplification.svg) | 3,196 | 3,718 | 3,327 | -4.4% |
| [svg_ch4_ex_cosine_recall.svg](images/svg_ch4_ex_cosine_recall.svg) | 13,032 | 14,159 | 7,732 | 39.3% |
| [svg_ch4_ex_cosine_recall_cloud.svg](images/svg_ch4_ex_cosine_recall_cloud.svg) | 40,491 | 38,853 | 16,239 | 59.2% |
| [svg_ch4_scaled_cosine_curves.svg](images/svg_ch4_scaled_cosine_curves.svg) | 7,954 | 8,518 | 7,240 | -2.9% |
| [svg_ch4_one_long_line.svg](images/svg_ch4_one_long_line.svg) | 19,229 | 18,453 | 12,755 | 27.8% |
| [svg_ch4_one_long_line_with_purple.svg](images/svg_ch4_one_long_line_with_purple.svg) | 63,353 | 57,442 | 19,698 | 68.0% |
| [svg_ch4_one_long_line_positive_area.svg](images/svg_ch4_one_long_line_positive_area.svg) | 283,797 | 172,378 | 62,895 | 75.7% |
| [svg_ch4_one_long_line_negative_area.svg](images/svg_ch4_one_long_line_negative_area.svg) | 363,392 | 225,121 | 67,303 | 79.6% |
| [svg_ch4_one_long_line_a_is_about_1_cloud.svg](images/svg_ch4_one_long_line_a_is_about_1_cloud.svg) | 90,261 | 71,900 | 18,785 | 77.7% |
| [svg_ch4_one_long_line_solution_sketch_1.svg](images/svg_ch4_one_long_line_solution_sketch_1.svg) | 201,998 | 134,207 | 76,400 | 60.4% |
| [svg_ch4_one_long_line_c_is_approx_0_point_2_cloud.svg](images/svg_ch4_one_long_line_c_is_approx_0_point_2_cloud.svg) | 34,230 | 34,667 | 4,312 | 87.0% |
| [svg_ch4_one_long_line_solution_sketch_2.svg](images/svg_ch4_one_long_line_solution_sketch_2.svg) | 352,262 | 239,796 | 88,203 | 74.0% |
| [svg_ch4_one_long_line_c_is_approx_minus_a_over_2_cloud.svg](images/svg_ch4_one_long_line_c_is_approx_minus_a_over_2_cloud.svg) | 39,963 | 39,613 | 4,422 | 88.6% |
| [svg_ch4_one_long_line_solution_sketch_3.svg](images/svg_ch4_one_long_line_solution_sketch_3.svg) | 365,671 | 232,225 | 85,668 | 75.6% |
| [svg_ch4_one_long_line_what_are_the_rises_1.svg](images/svg_ch4_one_long_line_what_are_the_rises_1.svg) | 101,473 | 99,105 | 58,478 | 38.2% |
| [svg_ch4_one_long_line_what_are_the_rises_2.svg](images/svg_ch4_one_long_line_what_are_the_rises_2.svg) | 106,159 | 102,391 | 61,832 | 37.7% |
| [svg_ch4_one_long_line_connector_curve_lower_bound.svg](images/svg_ch4_one_long_line_connector_curve_lower_bound.svg) | 193,079 | 162,848 | 38,399 | 79.4% |
| [svg_ch4_one_long_line_connector_curve_upper_bound.svg](images/svg_ch4_one_long_line_connector_curve_upper_bound.svg) | 220,780 | 190,040 | 50,916 | 76.0% |
| [svg_ch4_one_long_line_what_are_the_rises_3.svg](images/svg_ch4_one_long_line_what_are_the_rises_3.svg) | 183,445 | 176,141 | 81,059 | 53.5% |
| [svg_ch4_one_long_line_connector_curve_lower_bound_area.svg](images/svg_ch4_one_long_line_connector_curve_lower_bound_area.svg) | 270,494 | 240,041 | 56,242 | 78.6% |
| [svg_ch4_one_long_line_connector_curve_upper_bound_area.svg](images/svg_ch4_one_long_line_connector_curve_upper_bound_area.svg) | 263,343 | 226,221 | 74,667 | 70.6% |
| [svg_ch4_one_long_line_inequality_1.svg](images/svg_ch4_one_long_line_inequality_1.svg) | 31,001 | 28,223 | 26,706 | 9.2% |
| [svg_ch4_one_long_line_inequality_2.svg](images/svg_ch4_one_long_line_inequality_2.svg) | 31,810 | 29,651 | 27,770 | 8.1% |
| [svg_ch4_one_long_line_inequality_3.svg](images/svg_ch4_one_long_line_inequality_3.svg) | 32,776 | 30,659 | 28,732 | 7.8% |
| [svg_ch4_one_long_line_equality.svg](images/svg_ch4_one_long_line_equality.svg) | 32,098 | 31,351 | 20,229 | 33.8% |
| [svg_ch4_one_long_line_area_surgery.svg](images/svg_ch4_one_long_line_area_surgery.svg) | 181,167 | 165,870 | 51,666 | 70.3% |
| [svg_ch4_one_long_line_concave_connector.svg](images/svg_ch4_one_long_line_concave_connector.svg) | 169,771 | 165,471 | 66,285 | 58.7% |
| [svg_ch4_one_long_line_with_rises_shown.svg](images/svg_ch4_one_long_line_with_rises_shown.svg) | 160,019 | 161,802 | 87,035 | 42.7% |
| [e5_ab_inequality_relation_to_sine_cosine_cloud.svg](images/e5_ab_inequality_relation_to_sine_cosine_cloud.svg) | 31,783 | 13,216 | 8,714 | 69.8% |
| [e5_cosx_plus_sinx_algebraic_upper_bounding_cloud.svg](images/e5_cosx_plus_sinx_algebraic_upper_bounding_cloud.svg) | 10,175 | 7,172 | 4,794 | 43.3% |
| [svg_ch5_ex_cos_and_cos2_comparison.svg](images/svg_ch5_ex_cos_and_cos2_comparison.svg) | 113,693 | 39,043 | 16,924 | 15.0% |
| [svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg](images/svg_ch5_ex_cos_and_cos2_comparison_transformations_1.svg) | 352,846 | 298,985 | 102,496 | -15.3% |
| [svg_ch5_ex_cos_and_cos2_comparison_step1_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step1_cloud.svg) | 104,317 | 95,456 | 14,418 | 1.2% |
| [svg_ch5_ex_cos_and_cos2_comparison_step2_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step2_cloud.svg) | 103,183 | 94,337 | 14,447 | -0.0% |
| [svg_ch5_ex_cos_and_cos2_comparison_step3_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_step3_cloud.svg) | 104,267 | 95,436 | 13,770 | 1.1% |
| [svg_ch5_ex_cos_and_cos2_comparison_pythagorean_cloud.svg](images/svg_ch5_ex_cos_and_cos2_comparison_pythagorean_cloud.svg) | 46,665 | 43,559 | 11,099 | -0.4% |
| [svg_ch5_ex_cos_to_sin_plus_cos_reminder.svg](images/svg_ch5_ex_cos_to_sin_plus_cos_reminder.svg) | 39,293 | 26,468 | 17,317 | 19.5% |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison.svg) | 114,863 | 36,647 | 15,015 | 29.2% |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison_sinxcosx_max.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison_sinxcosx_max.svg) | 115,692 | 40,611 | 17,008 | 12.0% |
| [svg_ch5_ex_sinxcosx_and_cos2_comparison_zoomed_in.svg](images/svg_ch5_ex_sinxcosx_and_cos2_comparison_zoomed_in.svg) | 187,938 | 101,895 | 32,649 | 11.1% |
| [svg_ch5_ex_polar_discovery.svg](images/svg_ch5_ex_polar_discovery.svg) | 87,946 | 72,097 | 23,988 | -2.0% |
| [svg_ch5_ex_polar_discovery_1_1.svg](images/svg_ch5_ex_polar_discovery_1_1.svg) | 36,449 | 21,318 | 11,193 | 23.5% |
| [svg_ch5_ex_polar_discovery_cloud.svg](images/svg_ch5_ex_polar_discovery_cloud.svg) | 19,909 | 19,624 | 7,728 | -1.4% |
| [svg_ch5_ex_polar_discovery2_cloud.svg](images/svg_ch5_ex_polar_discovery2_cloud.svg) | 92,721 | 57,573 | 9,299 | 11.3% |
| [svg_ch5_ex_60_tangent.svg](images/svg_ch5_ex_60_tangent.svg) | 16,244 | 13,476 | 4,371 | 3.4% |
| [svg_ch5_ex_60_tangent_with_coordinates.svg](images/svg_ch5_ex_60_tangent_with_coordinates.svg) | 64,484 | 61,207 | 17,186 | 1.0% |
| [svg_ch5_ex_60_tangent_sec_cloud.svg](images/svg_ch5_ex_60_tangent_sec_cloud.svg) | 22,091 | 21,507 | 10,511 | -1.3% |
| [svg_ch5_ex_60_tangent_csc_cloud.svg](images/svg_ch5_ex_60_tangent_csc_cloud.svg) | 22,834 | 21,511 | 10,871 | -1.0% |
| [bomb_shelter_door_tru_sizes.svg](images/bomb_shelter_door_tru_sizes.svg) | 32,743 | 27,842 | 18,964 | -3.1% |
| [svg_ch5_ex_bomb_shelter_door_alpha_x0y0.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_x0y0.svg) | 49,334 | 48,627 | 11,179 | -1.2% |
| [svg_ch5_ex_bomb_shelter_door_alpha_decomposed.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_decomposed.svg) | 56,205 | 55,289 | 12,838 | -0.4% |
| [svg_ch5_ex_bomb_shelter_door_alpha_cloud.svg](images/svg_ch5_ex_bomb_shelter_door_alpha_cloud.svg) | 12,020 | 11,219 | 4,789 | -2.2% |
| [svg_ch5_ex_bomb_shelter_annotated.svg](images/svg_ch5_ex_bomb_shelter_annotated.svg) | 53,518 | 51,912 | 47,369 | -0.0% |
| [svg_ch5_ex_double_pre_processing.svg](images/svg_ch5_ex_double_pre_processing.svg) | 120,664 | 63,587 | 25,742 | 8.7% |
| [svg_ch5_ex_double_pre_processing_stops_1.svg](images/svg_ch5_ex_double_pre_processing_stops_1.svg) | 106,118 | 50,465 | 23,459 | 33.0% |
| [svg_ch5_ex_double_pre_processing_stops_2.svg](images/svg_ch5_ex_double_pre_processing_stops_2.svg) | 114,223 | 51,570 | 23,163 | 31.0% |
| [svg_ch5_ex_double_pre_processing_Bz_alone.svg](images/svg_ch5_ex_double_pre_processing_Bz_alone.svg) | 24,773 | 10,820 | 3,328 | 19.1% |
| [svg_ch5_ex_double_pre_processing_Au_alone.svg](images/svg_ch5_ex_double_pre_processing_Au_alone.svg) | 24,797 | 10,885 | 4,886 | -9.3% |
| [svg_ch5_ex_double_pre_processing_Bz_mid.svg](images/svg_ch5_ex_double_pre_processing_Bz_mid.svg) | 75,463 | 44,178 | 12,598 | -34.2% |
| [svg_ch5_ex_double_pre_processing_Au_mid.svg](images/svg_ch5_ex_double_pre_processing_Au_mid.svg) | 75,596 | 44,116 | 12,552 | -32.7% |
| [svg_ch5_ex_double_POST_processing.svg](images/svg_ch5_ex_double_POST_processing.svg) | 120,662 | 63,562 | 25,722 | 8.6% |
| [svg_ch5_ex_double_POST_processing_stops_1.svg](images/svg_ch5_ex_double_POST_processing_stops_1.svg) | 84,821 | 60,005 | 26,662 | 23.0% |
| [svg_ch5_ex_double_POST_processing_Bz_mid.svg](images/svg_ch5_ex_double_POST_processing_Bz_mid.svg) | 63,538 | 37,250 | 11,681 | -24.9% |
| [svg_ch5_ex_double_POST_processing_Au_mid.svg](images/svg_ch5_ex_double_POST_processing_Au_mid.svg) | 63,424 | 37,160 | 11,628 | -24.9% |
| [svg_ch5_ex_cos_Bx_plus_C_step_1.svg](images/svg_ch5_ex_cos_Bx_plus_C_step_1.svg) | 123,207 | 101,896 | 35,696 | 6.7% |
| [svg_ch5_ex_cos_Bx_plus_C_step_2.svg](images/svg_ch5_ex_cos_Bx_plus_C_step_2.svg) | 226,081 | 111,949 | 50,502 | 18.7% |
| [e5_max_cosx_plus_sinx_x1_y1_x2_y2.svg](images/e5_max_cosx_plus_sinx_x1_y1_x2_y2.svg) | 71,345 | 41,844 | 15,707 | 49.9% |
| [svg_ch5_ex_x_plus_y_rainbow_v2.svg](images/svg_ch5_ex_x_plus_y_rainbow_v2.svg) | 306,825 | 276,749 | 41,097 | 53.5% |
| [svg_ch5_ex_x_plus_y_eta_over_2.svg](images/svg_ch5_ex_x_plus_y_eta_over_2.svg) | 36,628 | 29,009 | 11,537 | 29.4% |
| [svg_ch5_ex_x_plus_y_intersections_x0_y0_ver.svg](images/svg_ch5_ex_x_plus_y_intersections_x0_y0_ver.svg) | 64,219 | 31,305 | 11,700 | 69.3% |
| [svg_ch5_ex_x_plus_y_pythagoras.svg](images/svg_ch5_ex_x_plus_y_pythagoras.svg) | 56,440 | 39,467 | 13,953 | 36.1% |
| [svg_ch5_ex_x_plus_y_option1.svg](images/svg_ch5_ex_x_plus_y_option1.svg) | 81,857 | 57,313 | 16,960 | 28.3% |
| [svg_ch5_ex_x_plus_y_option2.svg](images/svg_ch5_ex_x_plus_y_option2.svg) | 82,061 | 57,626 | 17,633 | 29.4% |
| [svg_ch5_ex_x_plus_y_intersections.svg](images/svg_ch5_ex_x_plus_y_intersections.svg) | 35,316 | 21,738 | 7,591 | 19.8% |
| [svg_ch5_ex_x_plus_y_rainbow.svg](images/svg_ch5_ex_x_plus_y_rainbow.svg) | 242,383 | 222,977 | 35,421 | 8.3% |
| [svg_ch5_ex_maximum_of_sin_plus_cos_with_answer.svg](images/svg_ch5_ex_maximum_of_sin_plus_cos_with_answer.svg) | 62,483 | 24,071 | 12,211 | -2.7% |
| **Batch total** | 9,405,317 | 7,160,802 | 2,778,768 | 54.6% |

Previous SVGO total was 6,117,316 bytes.

## Restored maze illustration

The original GitLab SVG optimized to 55,449 bytes. This figure is additional to the preceding batch.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg](images/svg_ch4_pacman2_frankenstein_left_and_right_again_purple.svg) | 99,009 | 70,959 | 26,570 | 52.1% |

## Chapter 5 — three unused exercises

One projection cloud, four cosine transformation diagrams and thirteen illustrations of trigonometric powers.

| Filename | Previous SVG | New SVG | New SVGO | Savings |
|---|---:|---:|---:|---:|
| [svg_ch5_ex_horizontal_projection_sphere_sec_cloud.svg](images/svg_ch5_ex_horizontal_projection_sphere_sec_cloud.svg) | 93,787 | 60,926 | 13,302 | 7.7% |
| [svg_ch5_ex_cos_01x.svg](images/svg_ch5_ex_cos_01x.svg) | 67,496 | 52,906 | 16,038 | 75.6% |
| [svg_ch5_ex_cos_01x_2.svg](images/svg_ch5_ex_cos_01x_2.svg) | 121,660 | 92,611 | 54,514 | 53.8% |
| [svg_ch5_ex_cos_01x_3.svg](images/svg_ch5_ex_cos_01x_3.svg) | 23,095 | 17,478 | 15,324 | 30.2% |
| [svg_ch5_ex_cos_01x_4.svg](images/svg_ch5_ex_cos_01x_4.svg) | 83,938 | 58,062 | 51,993 | 35.6% |
| [svg_ch5_ex_costan_powers_cos_bounce.svg](images/svg_ch5_ex_costan_powers_cos_bounce.svg) | 101,067 | 34,769 | 14,744 | 84.3% |
| [svg_ch5_ex_costan_powers_cos_snail.svg](images/svg_ch5_ex_costan_powers_cos_snail.svg) | 42,502 | 19,035 | 11,991 | 69.7% |
| [svg_ch5_ex_costan_powers_cos_inverted_towers.svg](images/svg_ch5_ex_costan_powers_cos_inverted_towers.svg) | 106,554 | 40,775 | 12,644 | 87.2% |
| [svg_ch5_ex_costan_powers_circles.svg](images/svg_ch5_ex_costan_powers_circles.svg) | 195,768 | 72,517 | 10,857 | 94.0% |
| [svg_ch5_ex_costan_powers_tan_48_big.svg](images/svg_ch5_ex_costan_powers_tan_48_big.svg) | 198,063 | 64,149 | 10,085 | 94.5% |
| [svg_ch5_ex_costan_powers_tan_48_big_other_spiral.svg](images/svg_ch5_ex_costan_powers_tan_48_big_other_spiral.svg) | 199,855 | 64,156 | 9,721 | 94.8% |
| [svg_ch5_ex_costan_powers_tan_48_wedge.svg](images/svg_ch5_ex_costan_powers_tan_48_wedge.svg) | 228,394 | 71,040 | 10,164 | 95.2% |
| [svg_ch5_ex_costan_powers_tan_48_other_wedge.svg](images/svg_ch5_ex_costan_powers_tan_48_other_wedge.svg) | 231,545 | 71,945 | 10,254 | 95.2% |
| [svg_ch5_ex_costan_powers_cos_snail_other_way.svg](images/svg_ch5_ex_costan_powers_cos_snail_other_way.svg) | 42,662 | 18,928 | 11,958 | 70.0% |
| [svg_ch5_ex_costan_powers_cos_towers_other_way.svg](images/svg_ch5_ex_costan_powers_cos_towers_other_way.svg) | 106,463 | 40,572 | 12,168 | 87.7% |
| [svg_ch5_ex_costan_powers_cot_48_big.svg](images/svg_ch5_ex_costan_powers_cot_48_big.svg) | 232,275 | 72,955 | 10,102 | 95.3% |
| [svg_ch5_ex_costan_powers_sin_snail.svg](images/svg_ch5_ex_costan_powers_sin_snail.svg) | 88,993 | 28,266 | 12,984 | 84.5% |
| [svg_ch5_ex_costan_powers_sin_snail_other_way.svg](images/svg_ch5_ex_costan_powers_sin_snail_other_way.svg) | 88,790 | 28,154 | 12,915 | 84.5% |
| **Batch total** | 2,252,907 | 909,244 | 301,758 | 85.2% |

Previous SVGO total was 2,034,800 bytes.
