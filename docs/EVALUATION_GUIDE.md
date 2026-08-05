# Reviewer guide

This route is designed for a quick project evaluation without access to the private development repository.

## Five-minute review

1. **Purpose and disclosure boundary (1 minute)**  
   Read the opening sections of the root [README](../README.md), including “Why this repository exists” and “Public/private boundary.”

2. **Product workflow (1 minute)**  
   Review the workflow image below. Align connects basin configuration, solver comparison, schedule decoding, classical validation, and authority-controlled export.

   ![Align decision workflow](../assets/slides/04-workflow.png)

3. **Evidence (2 minutes)**  
   Review the three result sections in [RESULTS.md](RESULTS.md). Each states the experiment setting, result, and interpretation limit.

4. **Interactive snapshot (1 minute)**  
   From the repository root:

   ```bash
   cd demo
   python -m http.server 8080
   ```

   Then open `http://localhost:8080`. This is a static viewer, not the private optimizer.

## What can be validated publicly

- The team defined a coherent water-allocation problem and decision workflow.
- The disclosed experiment settings and aggregate results are consistent across the README, structured JSON, CSV, and flattened evidence images.
- Claims distinguish ideal simulation, classical exact benchmarking, quantum-ready formulation, and operational readiness.
- The repository contains no hidden dependency or network requirement for its static viewer.
- The private/public boundary is explicit rather than disguised as a reproducible open-source release.

## What requires controlled access

Independent reproduction of the optimizer, inspection of raw paired-seed outputs, source-level review, and validation against raw basin data require a private technical review approved by the team. Those artifacts are intentionally outside this public repository.

## Suggested diligence questions

- How were shortage, Jain fairness, scenario feasibility, and optimal-sample probability defined?
- Which constraints were treated as hard constraints, and how did classical validation reject or repair candidates?
- How does the 12-qubit ablation relate to the 432-variable full policy without claiming a 432-qubit experiment?
- Which comparisons are paired, and which are separate experiments that should not be compared directly?
- What domain validation, security work, and pilot design are required before live use?

The public [METHODOLOGY.md](METHODOLOGY.md) answers these at a high level. Detailed answers and artifacts may be provided in a controlled review.
