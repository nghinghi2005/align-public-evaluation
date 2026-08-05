# Align

> Public evaluation snapshot — SEA Quantathon, Team 9 Blochnium  
> Water-resource allocation · decision support · hybrid classical–quantum optimization

![Align project overview](assets/slides/01-project-overview.png)

## Why this repository exists

This repository documents the problem, prototype, evaluation design, and selected results of **Align**, a decision-support concept for multi-reservoir water allocation under uncertain hydroclimatic conditions.

It is intentionally a **public evaluation snapshot**, not the development repository. The implementation that generated the reported results, detailed optimization formulation, raw datasets, experiment notebooks, cloud payloads, credentials, and deployment configuration are withheld to protect the team's intellectual property and third-party data obligations. See [IP_NOTICE.md](IP_NOTICE.md) and [LICENSE](LICENSE).

The included browser demo is a presentation layer over the disclosed result summary. It does **not** run the proprietary solver and is not represented as reproducing the experiments.

## The problem

Reservoir operators and basin authorities must balance competing goals such as water supply, environmental flows, energy, fairness, physical constraints, and climate risk. As the number of reservoirs, sectors, time periods, scenarios, and allocation levels grows, the number of possible schedules grows combinatorially.

Align explores a governed workflow in which decision-makers can configure a shared basin model, compare eligible solvers, decode a candidate into an operational schedule, and apply classical validation before approval or export.

![Problem and impact context](assets/slides/02-problem-impact.png)

## What the team built

- An interactive decision-support prototype for basin configuration, scenario management, optimization, schedule decoding, validation, audit, and export.
- A common evaluation workflow for classical baselines and a hybrid classical–quantum approach.
- A 432-binary-variable full-policy study: 3 reservoirs × 3 sectors × 12 months × 4 allocation levels.
- A 12-qubit, 10-paired-seed QAOA warm-start ablation on an ideal simulator, with exact classical enumeration used as the small-instance benchmark.
- A block-coordinate quantum-ready extension in which small conditional subproblems represent slices of the larger policy model.

The prototype is research and decision-support software. It is **not** an autonomous dam-control system and must not be used for operational releases without domain review, calibration, independent validation, and the responsible authority's approval.

## Public result snapshot

| Study | Disclosed outcome | Evaluation context |
|---|---|---|
| End-to-end benchmark | Proposed hybrid surrogate: 93.7 MCM expected shortage, 0.994 Jain fairness, 1.00 scenario feasibility | Common 432-variable policy setting; compared with deterministic LP, guide-curve policy, and NSGA-II |
| Full-policy comparison | Warm-XY reduced reported shortage from 376.2 to 251.1 MCM (≈33%) and raised Jain fairness from 0.946 to 0.976 | 36 standard and 36 Warm-XY conditional block outputs on an ideal GPU simulator |
| Warm-start ablation | Across 10 paired seeds, warm-start won every run; 4.2× feasible-sample probability and ≈166× optimal-sample probability versus standard QAOA | 12 qubits, 1,024 shots per seed on Qiskit Aer; exact classical benchmark |

These figures are a selected snapshot of the team's hackathon experiments. They are not claims of quantum advantage, physical-quantum-hardware execution, production readiness, or generalization to every basin. Read the definitions and caveats in [docs/RESULTS.md](docs/RESULTS.md).

![End-to-end benchmark](assets/slides/05-benchmark.png)

## System concept

```mermaid
flowchart LR
    A["Basin, scenarios, priorities, constraints"] --> B["Shared problem definition"]
    B --> C["Classical baselines"]
    B --> D["Hybrid research pipeline — withheld"]
    C --> E["Comparable candidates and metrics"]
    D --> E
    E --> F["Decode and repair schedule"]
    F --> G["Classical safety and feasibility checks"]
    G --> H["Human review, approval, and export"]
```

The architecture keeps the quantum component inside a broader decision process: a candidate is never accepted merely because a quantum or hybrid routine produced it.

## Explore this snapshot

No third-party packages are required.

```bash
cd demo
python -m http.server 8080
```

Open `http://localhost:8080`. The demo displays the disclosed workflow and result cards from [data/results.json](data/results.json). It is deliberately read-only and contains no solver implementation.

For a five-minute reviewer path, use [docs/EVALUATION_GUIDE.md](docs/EVALUATION_GUIDE.md).

## Repository map

```text
.
├── README.md                  Project overview and disclosure boundary
├── IP_NOTICE.md               IP and access statement
├── LICENSE                    All-rights-reserved notice
├── SECURITY.md                Responsible reporting guidance
├── CITATION.cff               Citation metadata
├── assets/slides/             Curated, flattened presentation evidence
├── data/                      Public result summary only
├── demo/                      Static evidence viewer; no optimizer
└── docs/
    ├── EVALUATION_GUIDE.md    Suggested reviewer route
    ├── METHODOLOGY.md         High-level evaluation design
    ├── REFERENCES.md         Public research and context sources
    └── RESULTS.md             Claims, definitions, and limitations
```

## Public/private boundary

| Included here | Withheld from this repository |
|---|---|
| High-level problem and product description | Solver, QUBO, warm-start, decoding, repair, and orchestration source |
| Curated, flattened presentation images | Editable deck, speaker notes, embedded media, and internal research notes |
| Selected aggregate results and stated experiment settings | Raw outputs, payloads, notebooks, intermediate artifacts, and full statistical tables |
| Static, clearly labeled evidence viewer | Operational frontend/backend and deployment configuration |
| [Public references](docs/REFERENCES.md) | Credentials, cloud identifiers, private datasets, and partner information |

Qualified reviewers, partners, or investors may request a private technical review or controlled demonstration. Access, if granted, is subject to the team's approval and may require confidentiality and data-use terms.

## Responsible interpretation

- All reported quantum experiments in this snapshot used simulators, not physical quantum hardware.
- Exact classical enumeration is used only as a benchmark on the disclosed small instance.
- “Quantum-ready” describes formulation and workflow compatibility; it does not imply present-day quantum advantage.
- Reported metrics are tied to the stated experimental fixtures and should not be extrapolated to live operations.
- Human authority and independent safety validation remain mandatory.

## Team and event

Created by **Team 9 — Blochnium** for the **SEA Quantathon**, Environment & Energy track.

For evaluation, collaboration, investment, or a controlled technical review, please contact the team through the submission channel or the repository owner's GitHub profile.

Copyright © 2026 Team 9 — Blochnium. All rights reserved.
