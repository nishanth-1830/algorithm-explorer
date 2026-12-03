document.addEventListener("DOMContentLoaded", () => {
  // DOM References
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const toggleBriefBtn = document.getElementById("toggleBriefBtn");
  const problemBrief = document.getElementById("problemBrief");

  const capacityInput = document.getElementById("capacityInput");
  const capacitySlider = document.getElementById("capacitySlider");
  const itemsBody = document.getElementById("itemsBody");
  const itemCounterBadge = document.getElementById("itemCounterBadge");
  const addItemBtn = document.getElementById("addItemBtn");
  const loadSampleBtn = document.getElementById("loadSampleBtn");
  const loadGreedyTrapBtn = document.getElementById("loadGreedyTrapBtn");
  const loadDenseBtn = document.getElementById("loadDenseBtn");
  const clearItemsBtn = document.getElementById("clearItemsBtn");

  const form = document.getElementById("knapsackForm");
  const errorBox = document.getElementById("errorBox");
  const errorText = document.getElementById("errorText");

  const emptyState = document.getElementById("emptyState");
  const resultsContainer = document.getElementById("resultsContainer");
  const bestOptimalBanner = document.getElementById("bestOptimalBanner");
  const comparisonGrid = document.getElementById("comparisonGrid");
  const workChart = document.getElementById("workChart");
  const algoDetail = document.getElementById("algoDetail");
  const tabButtons = document.querySelectorAll(".tab-btn");

  const ALGO_KEYS = ["bruteForce", "backtracking", "greedy", "dynamicProgramming"];
  let latestRun = null;
  let activeAlgo = "bruteForce";

  // Presets
  const PRESETS = {
    sample: {
      capacity: 15,
      items: [
        { name: "Medical Kit", weight: 4, value: 40 },
        { name: "Water Filter", weight: 3, value: 25 },
        { name: "Satellite Radio", weight: 5, value: 50 },
        { name: "Emergency Rations", weight: 6, value: 45 },
        { name: "Solar Charger", weight: 2, value: 18 }
      ]
    },
    greedyTrap: {
      capacity: 10,
      items: [
        { name: "Heavy Generator", weight: 6, value: 60 },
        { name: "Thermal Tent A", weight: 5, value: 45 },
        { name: "Thermal Tent B", weight: 5, value: 45 },
        { name: "First Aid Pack", weight: 2, value: 12 }
      ]
    },
    dense: {
      capacity: 22,
      items: [
        { name: "Trauma Pack", weight: 3, value: 32 },
        { name: "Water Purifier", weight: 4, value: 38 },
        { name: "Battery Bank", weight: 5, value: 44 },
        { name: "Oxygen Tank", weight: 7, value: 60 },
        { name: "Thermal Blanket", weight: 2, value: 16 },
        { name: "VHF Radio", weight: 3, value: 29 },
        { name: "MRE Crate", weight: 6, value: 48 },
        { name: "Flare Kit", weight: 1, value: 11 },
        { name: "Portable Stove", weight: 4, value: 31 },
        { name: "Rescue Rope", weight: 5, value: 39 }
      ]
    }
  };

  // Theme Initialization
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cargoOptimaTheme", theme);
    if (theme === "light") {
      themeIconMoon.classList.remove("hidden");
      themeIconSun.classList.add("hidden");
    } else {
      themeIconSun.classList.remove("hidden");
      themeIconMoon.classList.add("hidden");
    }
  }

  applyTheme(localStorage.getItem("cargoOptimaTheme") || "dark");

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  toggleBriefBtn.addEventListener("click", () => {
    const isHidden = problemBrief.classList.toggle("hidden");
    toggleBriefBtn.textContent = isHidden ? "Show Brief" : "Hide Brief";
  });

  // Sync Capacity Slider & Input
  capacitySlider.addEventListener("input", () => {
    capacityInput.value = capacitySlider.value;
    capacityInput.classList.remove("input-invalid");
  });

  capacityInput.addEventListener("input", () => {
    const val = Number(capacityInput.value);
    if (Number.isInteger(val) && val >= 1 && val <= 100) {
      capacitySlider.value = val;
    } else if (val > 100) {
      capacitySlider.value = 100;
    }
    capacityInput.classList.remove("input-invalid");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateItemCounter() {
    const count = itemsBody.querySelectorAll("tr").length;
    itemCounterBadge.textContent = `${count} / 18 items`;
  }

  function createRow(name = "", weight = "", value = "") {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="text" class="item-name" placeholder="Item name" value="${escapeHtml(name)}" /></td>
      <td><input type="number" class="item-weight" min="1" max="500" step="1" placeholder="kg" value="${weight}" /></td>
      <td><input type="number" class="item-value" min="1" step="any" placeholder="val" value="${value}" /></td>
      <td>
        <button type="button" class="remove-btn" title="Remove item" aria-label="Remove item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </td>
    `;

    tr.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => inp.classList.remove("input-invalid"));
    });

    tr.querySelector(".remove-btn").addEventListener("click", () => {
      tr.remove();
      updateItemCounter();
    });

    itemsBody.appendChild(tr);
    updateItemCounter();
  }

  function loadPreset(presetKey) {
    const preset = PRESETS[presetKey];
    capacityInput.value = preset.capacity;
    capacitySlider.value = Math.min(100, preset.capacity);
    itemsBody.innerHTML = "";
    preset.items.forEach((item) => createRow(item.name, item.weight, item.value));
    hideError();
  }

  function showError(msg) {
    errorText.textContent = msg;
    errorBox.classList.remove("hidden");
  }

  function hideError() {
    errorText.textContent = "";
    errorBox.classList.add("hidden");
    document.querySelectorAll(".input-invalid").forEach((el) => el.classList.remove("input-invalid"));
  }

  function validateAndParse() {
    hideError();

    const capRaw = capacityInput.value.trim();
    const capacity = Number(capRaw);
    if (!capRaw || !Number.isInteger(capacity) || capacity < 1 || capacity > 500) {
      capacityInput.classList.add("input-invalid");
      return { error: "Drone capacity must be a whole number between 1 and 500 kg." };
    }

    const rows = Array.from(itemsBody.querySelectorAll("tr"));
    if (rows.length === 0) {
      return { error: "Manifest is empty. Please add at least 1 cargo item." };
    }
    if (rows.length > 18) {
      return { error: "Maximum 18 items allowed so Brute Force O(2^n) completes smoothly in the browser." };
    }

    const items = [];
    for (let i = 0; i < rows.length; i++) {
      const nameEl = rows[i].querySelector(".item-name");
      const weightEl = rows[i].querySelector(".item-weight");
      const valueEl = rows[i].querySelector(".item-value");

      const name = nameEl.value.trim();
      const weightRaw = weightEl.value.trim();
      const valueRaw = valueEl.value.trim();
      const weight = Number(weightRaw);
      const value = Number(valueRaw);

      if (!name) {
        nameEl.classList.add("input-invalid");
        return { error: `Row ${i + 1}: Please enter an item name.` };
      }
      if (!weightRaw || !Number.isInteger(weight) || weight < 1 || weight > 500) {
        weightEl.classList.add("input-invalid");
        return { error: `Row ${i + 1} ("${name}"): Weight must be a whole number between 1 and 500 kg.` };
      }
      if (!valueRaw || !Number.isFinite(value) || value <= 0) {
        valueEl.classList.add("input-invalid");
        return { error: `Row ${i + 1} ("${name}"): Priority value must be a positive number.` };
      }

      items.push({ name, weight, value });
    }

    return { capacity, items };
  }

  function setActiveAlgo(algoKey) {
    activeAlgo = algoKey;
    tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.algo === algoKey));
    document.querySelectorAll(".comp-card").forEach((c) => c.classList.toggle("active", c.dataset.algo === algoKey));
    renderDetailPanel(algoKey);
  }

  function renderComparisonSection() {
    const { results } = latestRun;
    const optimalVal = results.dynamicProgramming.totalValue;
    bestOptimalBanner.textContent = `True Optimum: ${optimalVal}`;

    // 1. Comparison Cards
    comparisonGrid.innerHTML = ALGO_KEYS.map((key) => {
      const r = results[key];
      const matchesOptimal = r.totalValue === optimalVal;
      const badge = r.isOptimal
        ? `<span class="badge-mini badge-opt">Optimal</span>`
        : matchesOptimal
        ? `<span class="badge-mini badge-opt">Matched Optimal</span>`
        : `<span class="badge-mini badge-sub">Suboptimal (-${Number((optimalVal - r.totalValue).toFixed(2))})</span>`;

      return `
        <button type="button" class="comp-card ${key === activeAlgo ? "active" : ""}" data-algo="${key}">
          <div class="comp-title">${escapeHtml(r.shortName)}</div>
          <div class="comp-val">${r.totalValue}</div>
          <div class="comp-meta">${escapeHtml(r.timeComplexity)} • ${r.runtimeMs} ms</div>
          ${badge}
        </button>
      `;
    }).join("");

    comparisonGrid.querySelectorAll(".comp-card").forEach((card) => {
      card.addEventListener("click", () => setActiveAlgo(card.dataset.algo));
    });

    // 2. Logarithmic Visual Work Comparison Chart
    const logCounts = ALGO_KEYS.map((k) => Math.log10(Math.max(1, results[k].workCount) + 1));
    const maxLog = Math.max(...logCounts, 1);

    workChart.innerHTML = ALGO_KEYS.map((key, idx) => {
      const r = results[key];
      const pct = Math.max(8, Math.round((logCounts[idx] / maxLog) * 100));
      return `
        <div class="work-row">
          <span>${escapeHtml(r.shortName)}</span>
          <div class="work-bar-track">
            <div class="work-bar-fill" style="width: ${pct}%"></div>
          </div>
          <span class="work-ops">${r.workCount.toLocaleString()} ops</span>
        </div>
      `;
    }).join("");
  }

  function renderAlgorithmExtra(res) {
    const { items, capacity, results } = latestRun;

    // Backtracking pruning savings insight
    if (res.key === "backtracking") {
      const bfCalls = results.bruteForce.workCount;
      const savedPct = bfCalls > 0 ? Math.max(0, Math.round(((bfCalls - res.workCount) / bfCalls) * 100)) : 0;
      return `
        <div class="util-box">
          <div class="util-top">
            <span>Search Space Reduced vs. Brute Force</span>
            <span>${savedPct}% fewer recursive calls (${res.workCount.toLocaleString()} vs ${bfCalls.toLocaleString()})</span>
          </div>
          <div class="util-track">
            <div class="util-fill" style="width: ${savedPct}%"></div>
          </div>
        </div>
      `;
    }

    // Greedy Efficiency Ranking Table
    if (res.key === "greedy" && res.rankedDecision) {
      const rowsHtml = res.rankedDecision
        .map(
          (item) => `
          <tr>
            <td style="text-align:left;">${escapeHtml(item.name)}</td>
            <td>${item.weight} kg</td>
            <td>${item.value}</td>
            <td>${item.ratio.toFixed(2)}</td>
            <td class="${item.decision === "PICKED" ? "rank-picked" : "rank-skipped"}">${item.decision}</td>
          </tr>
        `
        )
        .join("");

      return `
        <div class="detail-section">
          <h4>Greedy Efficiency Ranking (Value / Weight)</h4>
          <div class="matrix-scroll">
            <table class="rank-table">
              <thead>
                <tr>
                  <th style="text-align:left;">Item</th>
                  <th>Weight</th>
                  <th>Value</th>
                  <th>Ratio</th>
                  <th>Decision</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Dynamic Programming Subproblem Table (when dimensions fit comfortably)
    if (res.key === "dynamicProgramming") {
      if (!res.dpMatrix) {
        return `
          <div class="util-box">
            <div class="util-top" style="margin-bottom:0;">
              <span>DP Matrix Preview</span>
              <span style="color:var(--text-muted);">Hidden for W &gt; 25 or n &gt; 12 (${items.length + 1} × ${capacity + 1} cells computed)</span>
            </div>
          </div>
        `;
      }

      const headers = Array.from({ length: capacity + 1 }, (_, w) => `<th>${w}</th>`).join("");
      const bodyRows = res.dpMatrix
        .map((row, i) => {
          const rowLabel = i === 0 ? "0 items" : `${escapeHtml(items[i - 1].name)} (${items[i - 1].weight}kg)`;
          const cells = row
            .map((val, w) => {
              const cls = res.pathCells.has(`${i},${w}`) ? "dp-cell-answer" : "";
              return `<td class="${cls}">${Number(val.toFixed(2))}</td>`;
            })
            .join("");
          return `<tr><th style="text-align:left;white-space:nowrap;">${rowLabel}</th>${cells}</tr>`;
        })
        .join("");

      return `
        <div class="detail-section">
          <h4>DP Subproblem Table (Highlighted = Optimal Backtrack Path)</h4>
          <div class="matrix-scroll">
            <table class="dp-table">
              <thead><tr><th style="text-align:left;">Item \\ Cap</th>${headers}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    return "";
  }

  function renderDetailPanel(algoKey) {
    if (!latestRun) return;
    const res = latestRun.results[algoKey];
    const { capacity } = latestRun;
    const utilPct = Math.min(100, Math.round((res.totalWeight / capacity) * 100));

    const statusBadge = res.isOptimal
      ? `<span class="badge-mini badge-opt">Guaranteed Optimal Solution</span>`
      : `<span class="badge-mini badge-sub">Fast Heuristic (May Not Be Optimal for 0/1)</span>`;

    const packedChips =
      res.selectedItems.length > 0
        ? res.selectedItems
            .map((i) => `<span class="item-chip">${escapeHtml(i.name)}<small>${i.weight}kg • v:${i.value}</small></span>`)
            .join("")
        : `<span style="color:var(--text-muted);font-size:0.85rem;">No items fit within ${capacity} kg capacity.</span>`;

    const stepsHtml = res.explanation
      .map(
        (step, idx) => `
        <div class="step-card">
          <span class="step-idx">0${idx + 1}</span>
          <span>${escapeHtml(step)}</span>
        </div>
      `
      )
      .join("");

    algoDetail.innerHTML = `
      <div class="detail-header">
        <div>
          <h3>${escapeHtml(res.name)}</h3>
          <span style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(res.operationsLabel)} • Runtime: ${res.runtimeMs} ms</span>
        </div>
        ${statusBadge}
      </div>

      <div class="metrics-row">
        <div class="metric-tile">
          <span>Total Value</span>
          <strong>${res.totalValue}</strong>
        </div>
        <div class="metric-tile">
          <span>Weight Packed</span>
          <strong>${res.totalWeight} / ${capacity} kg</strong>
        </div>
        <div class="metric-tile">
          <span>Time Complexity</span>
          <strong>${escapeHtml(res.timeComplexity)}</strong>
        </div>
        <div class="metric-tile">
          <span>Space Complexity</span>
          <strong>${escapeHtml(res.spaceComplexity)}</strong>
        </div>
      </div>

      <div class="util-box">
        <div class="util-top">
          <span>Packed Cargo &amp; Capacity Utilization</span>
          <span>${utilPct}% used</span>
        </div>
        <div class="util-track">
          <div class="util-fill" style="width: ${utilPct}%"></div>
        </div>
        <div class="packed-chips">${packedChips}</div>
      </div>

      ${renderAlgorithmExtra(res)}

      <div class="detail-section">
        <h4>How This Approach Works (Step by Step)</h4>
        <div class="steps-cards">${stepsHtml}</div>
      </div>

      <div class="detail-section" style="margin-bottom:0;">
        <div class="trace-header">
          <h4 style="margin-bottom:0;">Execution Trace</h4>
          <button type="button" id="copyTraceBtn" class="btn btn-ghost btn-sm">Copy Trace</button>
        </div>
        <pre class="trace-console" id="traceConsole">${escapeHtml(res.trace)}</pre>
      </div>
    `;

    const copyBtn = document.getElementById("copyTraceBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(res.trace).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => (copyBtn.textContent = "Copy Trace"), 1400);
        });
      });
    }
  }

  // Event Wiring
  addItemBtn.addEventListener("click", () => {
    if (itemsBody.querySelectorAll("tr").length >= 18) {
      showError("Maximum 18 items allowed so Brute Force O(2^n) stays responsive.");
      return;
    }
    hideError();
    createRow();
  });

  loadSampleBtn.addEventListener("click", () => loadPreset("sample"));
  loadGreedyTrapBtn.addEventListener("click", () => loadPreset("greedyTrap"));
  loadDenseBtn.addEventListener("click", () => loadPreset("dense"));
  clearItemsBtn.addEventListener("click", () => {
    itemsBody.innerHTML = "";
    updateItemCounter();
    hideError();
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => setActiveAlgo(btn.dataset.algo));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const parsed = validateAndParse();
    if (parsed.error) {
      showError(parsed.error);
      return;
    }

    const { capacity, items } = parsed;
    latestRun = {
      capacity,
      items,
      results: {
        bruteForce: window.KnapsackAlgorithms.bruteForce(items, capacity),
        backtracking: window.KnapsackAlgorithms.backtracking(items, capacity),
        greedy: window.KnapsackAlgorithms.greedy(items, capacity),
        dynamicProgramming: window.KnapsackAlgorithms.dynamicProgramming(items, capacity)
      }
    };

    emptyState.classList.add("hidden");
    resultsContainer.classList.remove("hidden");
    renderComparisonSection();
    setActiveAlgo(activeAlgo);
  });

  // Load default dataset and auto-run once so the page looks alive immediately
  loadPreset("sample");
  form.dispatchEvent(new Event("submit"));
});