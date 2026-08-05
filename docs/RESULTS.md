# Results, evidence, and limitations

All values below are copied from the team's final presentation evidence and represented in machine-readable form in [results.json](../data/results.json) and [results.csv](../data/results.csv). The private raw outputs and generating implementation are not part of this public snapshot.

## 1. End-to-end 432-variable benchmark

![Benchmark comparison](../assets/slides/05-benchmark.png)

| Method | Expected shortage (MCM) | Jain fairness | Scenario feasibility |
|---|---:|---:|---:|
| Deterministic LP | 45.0 | 0.988 | 0.70 |
| Rule curve | 1,432.8 | 0.484 | 1.00 |
| NSGA-II | 640.8 | 0.943 | 1.00 |
| Proposed hybrid surrogate | 93.7 | 0.994 | 1.00 |

**Interpretation:** In the reported fixture, the proposed hybrid surrogate was fully feasible and had the highest reported fairness, with less shortage than the rule-curve and NSGA-II comparators. The deterministic LP reported lower shortage but only `0.70` scenario feasibility, so shortage alone is not a valid ranking criterion.

**Limit:** This table is a multi-metric research comparison, not proof that one method dominates every other method or basin.

## 2. Full-policy conditional-block comparison

![Warm-XY full-policy result](../assets/slides/06-full-policy-results.png)

| Metric | Standard | Warm-XY | Reported change |
|---|---:|---:|---:|
| Shortage (MCM) | 376.2 | 251.1 | −33.3% |
| Jain fairness | 0.946 | 0.976 | +0.030 |

**Interpretation:** Warm-XY reduced reported shortage by approximately one third and increased fairness in this conditional-block experiment.

**Setting:** 36 standard and 36 Warm-XY block outputs covering a 432-variable policy on an ideal GPU simulator.

**Limit:** This was not a 432-qubit run, not physical quantum hardware, and not a demonstration of quantum advantage. It is a block-coordinate extension in which smaller conditional subproblems contribute to a larger incumbent policy.

## 3. Ten-seed warm-start ablation

![Warm-start ablation evidence](../assets/slides/07-warm-start-evidence.png)

| Metric | Standard QAOA | Warm-start | Ratio |
|---|---:|---:|---:|
| Feasible-sample probability | 9.3% | 39.3% | 4.2× |
| Optimal-sample probability | 0.02% | 3.32% | ≈166× |

**Interpretation:** Warm-start outperformed standard QAOA on both disclosed sampling metrics in every one of 10 paired seeds.

**Setting:** 12 qubits, 1,024 shots per seed, ideal CPU simulation with Qiskit Aer, and exact classical enumeration as the benchmark.

**Limit:** The ratios are sensitive to the small baseline probabilities and apply only to this 12-qubit fixture. They do not imply comparable improvement on physical hardware or larger basin models.

## Product evidence

![Align product demonstration](../assets/slides/08-product-demo.png)

The hackathon prototype connected role-oriented basin configuration, optimization, schedule decoding, validation, and export screens. Product screenshots demonstrate interface scope; they do not establish operational certification or current hosted availability.

## Claims deliberately not made

- No claim of quantum advantage or quantum supremacy.
- No claim of execution on physical quantum hardware.
- No claim that a 432-qubit circuit was executed.
- No claim that simulator speedups are quantum speedups.
- No claim of autonomous, safe, or legally approved reservoir control.
- No claim that selected aggregate results replace independent reproducibility review.
