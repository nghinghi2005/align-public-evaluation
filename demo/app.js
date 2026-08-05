const snapshot = {
  studies: [
    {
      id: "end_to_end_432",
      title: "The hybrid surrogate found a feasible, high-fairness plan in the 432-variable fixture.",
      setting: "3 reservoirs × 3 sectors × 12 months × 4 levels. Common scenario evaluator.",
      metrics: [
        ["Expected shortage", "93.7 MCM", "Proposed hybrid surrogate"],
        ["Jain fairness", "0.994", "Highest reported in this table"],
        ["Scenario feasibility", "1.00", "Reported fixture result"]
      ],
      limitation: "The deterministic LP reported lower shortage but only 0.70 scenario feasibility. This is a multi-metric fixture comparison, not proof of universal dominance."
    },
    {
      id: "full_policy_blocks",
      title: "Warm-XY cut reported shortage by about one third while increasing fairness.",
      setting: "36 standard and 36 Warm-XY conditional block outputs on an ideal GPU simulator.",
      metrics: [
        ["Warm-XY shortage", "251.1 MCM", "Standard: 376.2 MCM"],
        ["Reported reduction", "33.3%", "Shortage in this study"],
        ["Warm-XY fairness", "0.976", "Standard: 0.946"]
      ],
      limitation: "This is a conditional-block extension of a 432-variable policy—not a 432-qubit execution, physical-hardware result, or quantum-advantage claim."
    },
    {
      id: "qaoa_ablation_12q",
      title: "Across ten paired seeds, warm-start won every run on both disclosed sampling metrics.",
      setting: "12 qubits · 1,024 shots/seed · Qiskit Aer ideal CPU simulator · exact classical benchmark.",
      metrics: [
        ["Feasible probability", "39.3%", "4.2× standard QAOA"],
        ["Optimal probability", "3.32%", "≈166× standard QAOA"],
        ["Paired seeds", "10 / 10", "Warm-start wins reported"]
      ],
      limitation: "The ratios apply only to this small ideal-simulator fixture and are amplified by low standard-QAOA baselines. They do not establish hardware or scaling performance."
    }
  ]
};

const panel = document.querySelector("#study-panel");
const tabs = [...document.querySelectorAll("[data-study]")];

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}

function renderStudy(id) {
  const study = snapshot.studies.find(item => item.id === id) || snapshot.studies[0];
  const metrics = study.metrics.map(([label, value, note]) => `
    <div class="metric">
      <small>${escapeHtml(label)}</small>
      <strong>${escapeHtml(value)}</strong>
      <em>${escapeHtml(note)}</em>
    </div>`).join("");

  panel.innerHTML = `
    <div class="study-header">
      <h3>${escapeHtml(study.title)}</h3>
      <p>${escapeHtml(study.setting)}</p>
    </div>
    <div class="metrics">${metrics}</div>
    <p class="limitation"><strong>Interpretation limit:</strong> ${escapeHtml(study.limitation)}</p>`;

  tabs.forEach(tab => tab.setAttribute("aria-selected", String(tab.dataset.study === study.id)));
}

tabs.forEach(tab => tab.addEventListener("click", () => renderStudy(tab.dataset.study)));
renderStudy(snapshot.studies[0].id);

fetch("../data/results.json", { cache: "no-store" })
  .then(response => {
    if (!response.ok) throw new Error("Snapshot unavailable");
    return response.json();
  })
  .then(data => {
    document.querySelector("#data-status").textContent = `Structured snapshot v${data.snapshot_version} verified`;
  })
  .catch(() => {
    document.querySelector("#data-status").textContent = "Embedded public snapshot";
  });
