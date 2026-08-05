# Public methodology summary

This document describes the disclosed evaluation design without revealing the proprietary implementation or raw data.

## Decision setting

The full-policy experiment represents:

- 3 reservoirs;
- 3 demand sectors;
- 12 monthly periods; and
- 4 discrete allocation levels.

This produces **432 binary decision variables** (`3 × 3 × 12 × 4`). The model evaluates trade-offs among shortage, distributional fairness, environmental and physical feasibility, and policy priorities under multiple scenarios.

## Common evaluation principle

Classical baselines and the proposed hybrid approach were evaluated through a shared policy evaluator so that reported candidates use common scenario and metric definitions. The disclosed comparator set includes:

- deterministic linear programming;
- a guide-curve/rule-curve policy;
- NSGA-II; and
- the proposed hybrid surrogate.

The labels identify research configurations, not production-certified solvers.

## Hybrid workflow at a high level

1. Prepare and relax a constrained water-allocation instance classically.
2. Encode a discretized candidate-selection problem in a quantum-ready binary form.
3. Use a warm-started variational search on small disclosed instances or conditional blocks.
4. Decode a selected binary candidate into a release schedule.
5. Apply classical repair and validation for one-hot structure, mass balance, bounds, and other hard constraints.
6. Compare candidates using common outcome metrics and preserve human approval.

The detailed objective construction, coefficients, circuit design, warm-start mechanics, parameter-selection method, block update rule, and software implementation are withheld.

## Small-instance ablation

The disclosed mechanism study uses 12 qubits, 1,024 shots per seed, and 10 paired seeds on Qiskit Aer. Standard and warm-start configurations are evaluated against an exact classical benchmark on that small instance.

“Optimal-sample probability” means the observed probability mass assigned to benchmark-optimal bitstrings within this small experimental setting. It does not mean probability of finding the globally optimal live basin policy.

## Full-policy extension

The larger study does not claim a 432-qubit execution. Instead, it evaluates conditional blocks associated with a 432-variable policy while variables outside a block remain fixed to an incumbent. The reported full-policy comparison aggregates 36 standard and 36 Warm-XY block outputs on an ideal GPU simulator.

This is evidence of a scalable research architecture, not evidence of quantum advantage.

## Metric definitions

- **Expected shortage (MCM):** aggregate unmet demand in million cubic metres under the experiment's scenario weighting. Lower is better.
- **Jain fairness:** a normalized distributional-equality measure in the range `[0, 1]`. Higher is more equal, but it does not by itself establish justice or stakeholder acceptance.
- **Scenario feasibility:** the share of evaluated scenarios satisfying the experiment's stated feasibility gate. A value of `1.00` is specific to the tested fixture.
- **Feasible-sample probability:** sampled probability mass assigned to candidates satisfying the ablation's feasibility rules.
- **Optimal-sample probability:** sampled probability mass assigned to exact-benchmark-optimal candidates in the 12-qubit fixture.

## Validation boundary

The experiments are simulator studies and prototype evidence. Before operational use, the system would require, at minimum:

- independent hydrologist and reservoir-operator review;
- basin-specific calibration and historical replay;
- uncertainty, sensitivity, stress, and failure-mode analysis;
- legal and environmental rule verification;
- security, access-control, audit, and change-management review;
- shadow-mode operation beside the incumbent process; and
- explicit approval by the responsible authority.
