(() => {
  "use strict";

  const modal = document.querySelector("#demo-modal");
  const content = document.querySelector("#modal-content");
  const title = document.querySelector("#modal-title");
  const closeButton = document.querySelector(".modal-close");
  if (!modal || !content || !title) return;

  const charts = new Map();
  let returnFocus = null;

  const projectTitles = {
    climate: "AI-Based Smart Climate Analytics for Precision Farming",
    loan: "Loan Approval Prediction",
    fraud: "Credit Card Fraud Detection",
    airbnb: "Airbnb Booking Analysis"
  };

  const templates = {
    climate: `
      <div class="demo-layout">
        <form class="demo-controls" id="climate-form">
          <h3>Field conditions</h3>
          <div class="demo-field"><div class="range-label-row"><label for="climate-rain">Rainfall (mm)</label><span class="range-value" data-output="climate-rain">720</span></div><input id="climate-rain" type="range" min="0" max="1800" value="720"></div>
          <div class="demo-field"><div class="range-label-row"><label for="climate-temp">Temperature (°C)</label><span class="range-value" data-output="climate-temp">27</span></div><input id="climate-temp" type="range" min="5" max="45" value="27"></div>
          <div class="demo-field"><div class="range-label-row"><label for="climate-humidity">Humidity (%)</label><span class="range-value" data-output="climate-humidity">62</span></div><input id="climate-humidity" type="range" min="10" max="100" value="62"></div>
          <div class="demo-field"><label for="climate-soil">Soil type</label><select id="climate-soil"><option value="loamy">Loamy</option><option value="clay">Clay</option><option value="sandy">Sandy</option><option value="black">Black soil</option></select></div>
          <div class="demo-field"><label for="climate-season">Season</label><select id="climate-season"><option value="kharif">Kharif (Jun–Oct)</option><option value="rabi">Rabi (Nov–Mar)</option><option value="summer">Summer (Apr–May)</option></select></div>
          <button class="button button-primary demo-run" type="submit">Analyze field conditions <span aria-hidden="true">↗</span></button>
        </form>
        <div class="demo-output-card" aria-live="polite">
          <h3>Field outlook</h3><div id="climate-summary"></div>
          <div class="chart-wrap"><canvas id="climate-chart" aria-label="Estimated yield and profit comparison"></canvas><div class="chart-fallback" hidden>Chart.js did not load. The recommendation and estimates are still available above.</div></div>
          <p class="demo-disclaimer">Illustrative client-side heuristic only — not an agronomic forecast. Crop, yield, risk, and profit estimates are not based on a validated model or live weather data.</p>
        </div>
      </div>`,
    loan: `
      <div class="demo-layout">
        <form class="demo-controls" id="loan-form">
          <h3>Applicant profile</h3>
          <div class="demo-field"><div class="range-label-row"><label for="loan-income">Applicant income (₹ / month)</label><span class="range-value" data-output="loan-income">60,000</span></div><input id="loan-income" type="range" min="10000" max="200000" step="5000" value="60000"></div>
          <div class="demo-field"><div class="range-label-row"><label for="loan-coincome">Co-applicant income (₹ / month)</label><span class="range-value" data-output="loan-coincome">20,000</span></div><input id="loan-coincome" type="range" min="0" max="150000" step="5000" value="20000"></div>
          <div class="demo-field"><div class="range-label-row"><label for="loan-amount">Loan amount (₹ thousands)</label><span class="range-value" data-output="loan-amount">150</span></div><input id="loan-amount" type="range" min="20" max="500" step="10" value="150"></div>
          <div class="demo-field"><label for="loan-credit">Credit history</label><select id="loan-credit"><option value="1">Good (1)</option><option value="0">Limited / poor (0)</option></select></div>
          <div class="demo-field"><label for="loan-employment">Employment status</label><select id="loan-employment"><option value="salaried">Salaried</option><option value="self-employed">Self-employed</option><option value="unemployed">Not currently employed</option></select></div>
          <div class="demo-field"><label for="loan-property">Property area</label><select id="loan-property"><option value="urban">Urban</option><option value="semiurban">Semi-urban</option><option value="rural">Rural</option></select></div>
          <button class="button button-primary demo-run" type="submit">Estimate outcome <span aria-hidden="true">↗</span></button>
        </form>
        <div class="demo-output-card" aria-live="polite">
          <h3>Model estimate</h3><div id="loan-summary"></div>
          <div class="chart-wrap"><canvas id="loan-chart" aria-label="Illustrative relative loan feature importance"></canvas><div class="chart-fallback" hidden>Chart.js did not load. The score is still available above.</div></div>
          <p class="demo-disclaimer">Educational scoring simulation, not a trained or validated model and not financial advice. Real lending decisions use regulated policies and additional applicant data.</p>
        </div>
      </div>`,
    fraud: `
      <div class="demo-layout">
        <div class="demo-controls">
          <h3>Choose a transaction</h3>
          <div class="choice-row" aria-label="Transaction presets">
            <button type="button" class="choice-chip" data-preset="retail" aria-pressed="true">Normal Local Groceries</button>
            <button type="button" class="choice-chip" data-preset="wire" aria-pressed="false">High-Value Overseas Midnight Wire</button>
            <button type="button" class="choice-chip" data-preset="micro" aria-pressed="false">Rapid Micro-Transactions</button>
          </div>
          <div class="demo-field"><div class="range-label-row"><label for="fraud-amount">Amount (₹)</label><span class="range-value" data-output="fraud-amount">1,800</span></div><input id="fraud-amount" type="range" min="100" max="250000" step="100" value="1800"></div>
          <div class="demo-field"><div class="range-label-row"><label for="fraud-time">Hour of day (0–23)</label><span class="range-value" data-output="fraud-time">14</span></div><input id="fraud-time" type="range" min="0" max="23" step="1" value="14"></div>
          <div class="demo-field"><div class="range-label-row"><label for="fraud-distance">Distance from usual location (km)</label><span class="range-value" data-output="fraud-distance">8</span></div><input id="fraud-distance" type="range" min="0" max="12000" step="10" value="8"></div>
          <div class="demo-field"><div class="range-label-row"><label for="fraud-frequency">Recent charge count (last hour)</label><span class="range-value" data-output="fraud-frequency">1</span></div><input id="fraud-frequency" type="range" min="1" max="30" step="1" value="1"></div>
          <button class="button button-primary demo-run" id="fraud-analyze" type="button">Analyze transaction <span aria-hidden="true">↗</span></button>
        </div>
        <div class="demo-output-card" aria-live="polite">
          <h3>Risk &amp; model snapshot</h3><div id="fraud-summary"></div>
          <div class="chart-wrap"><canvas id="fraud-chart" aria-label="Transaction anomaly factor breakdown"></canvas><div class="chart-fallback" hidden>Chart.js did not load. Risk and model comparison are still available above.</div></div>
          <p class="demo-disclaimer">Illustrative anomaly rules only, not a trained fraud model or assessment of a real payment. SMOTE and undersampling comparison values are examples, not measured model performance.</p>
        </div>
      </div>`,
    airbnb: `
      <div class="demo-layout">
        <div class="demo-controls">
          <h3>Dashboard filters</h3>
          <div class="demo-field"><label for="airbnb-neighborhood">Neighborhood</label><select id="airbnb-neighborhood"><option value="all">All neighborhoods</option><option value="brooklyn">Brooklyn</option><option value="manhattan">Manhattan</option><option value="queens">Queens</option><option value="bronx">The Bronx</option></select></div>
          <div class="demo-field"><label>Room type</label><div class="choice-row" id="airbnb-rooms"><button class="choice-chip" type="button" data-room="entire" aria-pressed="true">Entire home</button><button class="choice-chip" type="button" data-room="private" aria-pressed="true">Private room</button><button class="choice-chip" type="button" data-room="shared" aria-pressed="true">Shared</button></div></div>
          <p class="result-copy">Change neighborhood or room type to update the dashboard KPIs and monthly trends.</p>
          <p class="demo-disclaimer">Synthetic dashboard illustration for portfolio interaction only. Values do not represent live Airbnb listings or verified market statistics.</p>
        </div>
        <div class="demo-output-card" aria-live="polite">
          <h3>Booking snapshot</h3><div id="airbnb-summary"></div>
          <div class="chart-wrap"><canvas id="airbnb-chart" aria-label="Average price and seasonal occupancy by month"></canvas><div class="chart-fallback" hidden>Chart.js did not load. Dashboard KPIs are still available above.</div></div>
        </div>
      </div>`
  };

  function removeChart(id) {
    const chart = charts.get(id);
    if (chart) {
      chart.destroy();
      charts.delete(id);
    }
  }

  function makeChart(canvasId, config) {
    const canvas = document.getElementById(canvasId);
    if (!(canvas instanceof HTMLCanvasElement)) return;
    const fallback = canvas.parentElement.querySelector(".chart-fallback");
    if (!window.Chart) {
      if (fallback) fallback.hidden = false;
      return;
    }
    if (fallback) fallback.hidden = true;
    removeChart(canvasId);
    const defaults = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#475569", boxWidth: 10, font: { family: "DM Sans", size: 9 } } },
        tooltip: { titleFont: { family: "DM Sans" }, bodyFont: { family: "DM Sans" } }
      },
      scales: {
        x: { grid: { color: "rgba(148,163,184,.14)" }, ticks: { color: "#64748b", font: { family: "DM Sans", size: 9 } } },
        y: { grid: { color: "rgba(148,163,184,.14)" }, ticks: { color: "#64748b", font: { family: "DM Sans", size: 9 } } }
      }
    };
    charts.set(canvasId, new window.Chart(canvas, { ...config, options: { ...defaults, ...config.options } }));
  }

  function inr(value) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
  }

  function readNumber(id) {
    const input = document.getElementById(id);
    return input instanceof HTMLInputElement ? Number(input.value) : 0;
  }

  function readSelect(id) {
    const select = document.getElementById(id);
    return select instanceof HTMLSelectElement ? select.value : "";
  }

  function setRangeLabels() {
    content.querySelectorAll('input[type="range"]').forEach((input) => {
      const update = () => {
        const output = content.querySelector(`[data-output="${input.id}"]`);
        if (!output) return;
        const value = Number(input.value);
        output.textContent = ["loan-income", "loan-coincome", "fraud-amount"].includes(input.id)
          ? value.toLocaleString("en-IN")
          : String(value);
      };
      input.addEventListener("input", update);
      update();
    });
  }

  function climateAnalysis() {
    const rain = readNumber("climate-rain");
    const temp = readNumber("climate-temp");
    const humidity = readNumber("climate-humidity");
    const soil = readSelect("climate-soil");
    const season = readSelect("climate-season");

    let crop = "Maize";
    if (rain >= 900 && temp >= 22 && temp <= 34) crop = soil === "clay" ? "Paddy" : "Sugarcane";
    else if (rain < 420 && temp >= 24) crop = soil === "sandy" ? "Millet" : "Groundnut";
    else if (temp < 21 || season === "rabi") crop = "Wheat";
    else if (soil === "black") crop = "Cotton";

    const risk = Math.min(95, Math.max(8,
      Math.abs(rain - 700) / 28 +
      Math.abs(temp - 27) * 1.65 +
      Math.abs(humidity - 60) * 0.38 +
      (soil === "sandy" && rain > 800 ? 12 : 0) +
      (season === "summer" && temp > 34 ? 15 : 0)
    ));
    const disease = humidity > 77 ? "Fungal leaf blight" : temp > 34 ? "Heat stress" : rain < 350 ? "Moisture stress" : "No major flag";
    const period = humidity > 77 ? "Vegetative growth" : temp > 34 ? "Flowering" : rain < 350 ? "Early growth" : "Monitor weekly";
    const natural = risk > 55 ? "Mulch, improve drainage, and use neem-based preventive care." : "Use crop rotation and field scouting to limit pest pressure.";
    const chemical = disease === "No major flag" ? "Use targeted treatments only if scouting confirms a need." : "Seek local agronomy advice before any crop-specific treatment.";
    const yieldFactor = Math.max(.46, 1 - risk / 180);
    const baselineYield = Math.round((crop === "Paddy" ? 4.2 : crop === "Sugarcane" ? 72 : crop === "Cotton" ? 2.4 : 3.1) * 10) / 10;
    const yieldEstimate = Math.round(baselineYield * yieldFactor * 10) / 10;
    const saleRate = crop === "Sugarcane" ? 3200 : crop === "Cotton" ? 6800 : crop === "Groundnut" ? 6200 : 2400;
    const cost = crop === "Sugarcane" ? 95000 : 42000;
    const netProfit = Math.max(0, Math.round(yieldEstimate * saleRate * 10 - cost));
    const improvedYield = Math.round(baselineYield * Math.min(.98, yieldFactor + .17) * 10) / 10;
    const improvedProfit = Math.max(0, Math.round(improvedYield * saleRate * 10 - cost));
    const riskEl = risk >= 60 ? "is-risk" : "";
    const riskLevel = risk < 30 ? "Low" : risk < 60 ? "Moderate" : "High";

    document.querySelector("#climate-summary").innerHTML = `
      <div class="demo-result"><div><div class="result-label">Recommended crop</div><div class="result-value">${crop}</div></div><span class="result-badge ${riskEl}">Climate risk ${riskLevel} · ${Math.round(risk)} / 100</span></div>
      <div class="result-grid"><div class="result-tile"><small>Likely concern</small><strong>${disease}</strong></div><div class="result-tile"><small>Affected period</small><strong>${period}</strong></div><div class="result-tile"><small>Natural precaution</small><strong>${natural}</strong></div><div class="result-tile"><small>Chemical precaution</small><strong>${chemical}</strong></div></div>
      <div class="result-grid"><div class="result-tile"><small>Estimated yield</small><strong>${yieldEstimate} t/ha · ${crop}</strong></div><div class="result-tile"><small>Estimated net profit</small><strong>${inr(netProfit)} / ha</strong></div></div>`;

    makeChart("climate-chart", {
      type: "bar",
      data: {
        labels: ["Current conditions", "With risk mitigation"],
        datasets: [
          { label: "Estimated yield (t/ha)", data: [yieldEstimate, improvedYield], backgroundColor: ["rgba(56,189,248,.72)", "rgba(2,132,199,.72)"], borderRadius: 5, xAxisID: "x" },
          { label: "Estimated net profit (₹)", data: [netProfit, improvedProfit], backgroundColor: ["rgba(125,211,252,.5)", "rgba(14,165,233,.4)"], borderRadius: 5, xAxisID: "x1" }
        ]
      },
      options: {
        indexAxis: "y",
        scales: {
          x: { position: "bottom", grid: { color: "rgba(148,163,184,.14)" }, ticks: { color: "#64748b", font: { size: 8 } } },
          x1: { position: "top", grid: { drawOnChartArea: false }, ticks: { color: "#64748b", font: { size: 8 }, callback: (value) => `₹${Math.round(value / 1000)}k` } },
          y: { grid: { display: false }, ticks: { color: "#64748b", font: { size: 9 } } }
        }
      }
    });
  }

  function loanAnalysis() {
    const income = readNumber("loan-income");
    const coIncome = readNumber("loan-coincome");
    const amount = readNumber("loan-amount") * 1000;
    const credit = readSelect("loan-credit") === "1";
    const employment = readSelect("loan-employment");
    const property = readSelect("loan-property");
    const monthlyIncome = income + coIncome;
    const ratio = amount / Math.max(monthlyIncome * 12, 1);
    let score = 0.44 + (credit ? 0.26 : -0.22) + Math.min(monthlyIncome / 700000, 0.13) - Math.min(ratio * 0.24, 0.27);
    score += employment === "salaried" ? 0.1 : employment === "self-employed" ? 0.04 : -0.12;
    score += property === "urban" ? 0.04 : property === "semiurban" ? 0.02 : 0;
    const probability = Math.round(Math.max(3, Math.min(97, score * 100)));
    const approved = probability >= 55;
    const incomeInfluence = Math.min(90, Math.round(monthlyIncome / 1800));
    const burdenInfluence = Math.max(8, 100 - Math.round(ratio * 130));
    const employmentInfluence = employment === "salaried" ? 72 : employment === "self-employed" ? 55 : 28;
    const propertyInfluence = property === "urban" ? 68 : property === "semiurban" ? 60 : 52;
    document.querySelector("#loan-summary").innerHTML = `
      <div class="demo-result"><div><div class="result-label">Estimated approval probability</div><div class="result-value">${probability}%</div></div><span class="result-badge ${approved ? "" : "is-risk"}">${approved ? "Likely approved" : "Likely rejected"}</span></div>
      <div class="result-grid"><div class="result-tile"><small>Annual household income</small><strong>${inr(monthlyIncome * 12)}</strong></div><div class="result-tile"><small>Loan-to-income ratio</small><strong>${ratio.toFixed(2)}×</strong></div><div class="result-tile"><small>Property area</small><strong>${property === "semiurban" ? "Semi-urban" : property[0].toUpperCase() + property.slice(1)}</strong></div><div class="result-tile"><small>Scoring approach</small><strong>Weighted logistic-style simulation</strong></div></div>
      <p class="result-copy">In this simplified simulation, credit history and repayment burden carry the greatest weight. The estimate changes as you adjust applicant details.</p>`;
    makeChart("loan-chart", {
      type: "bar",
      data: {
        labels: ["Credit history", "Household income", "Loan burden", "Employment", "Property area"],
        datasets: [
          { label: "Logistic Regression", data: [credit ? 92 : 48, incomeInfluence, burdenInfluence, employmentInfluence, propertyInfluence], backgroundColor: "rgba(2,132,199,.82)", borderRadius: 4 },
          { label: "Decision Tree", data: [credit ? 80 : 54, Math.min(91, incomeInfluence + 8), Math.min(95, burdenInfluence + 5), employmentInfluence + 4, propertyInfluence - 3], backgroundColor: "rgba(129,140,248,.78)", borderRadius: 4 },
          { label: "Random Forest", data: [credit ? 88 : 51, Math.min(94, incomeInfluence + 5), burdenInfluence + 2, employmentInfluence + 7, propertyInfluence + 4], backgroundColor: "rgba(52,211,153,.78)", borderRadius: 4 }
        ]
      },
      options: { indexAxis: "y", scales: { x: { min: 0, max: 100 }, y: { grid: { display: false } } } }
    });
  }

  function fraudAnalysis() {
    const amountInput = document.querySelector("#fraud-amount");
    const hourInput = document.querySelector("#fraud-time");
    const distanceInput = document.querySelector("#fraud-distance");
    const frequencyInput = document.querySelector("#fraud-frequency");
    if (!(amountInput instanceof HTMLInputElement) || !(hourInput instanceof HTMLInputElement) || !(distanceInput instanceof HTMLInputElement) || !(frequencyInput instanceof HTMLInputElement)) return;
    const amount = Math.max(0, Number(amountInput.value) || 0);
    const hour = Math.min(23, Math.max(0, Number(hourInput.value) || 0));
    const distance = Math.max(0, Number(distanceInput.value) || 0);
    const frequency = Math.min(100, Math.max(1, Number(frequencyInput.value) || 1));
    const amountFactor = Math.min(100, amount / 1500);
    const timeFactor = hour < 5 ? 82 : hour > 22 ? 62 : 14;
    const distanceFactor = Math.min(100, distance / 65);
    const frequencyFactor = Math.min(100, Math.max(0, (frequency - 3) * 7));
    const risk = Math.round(Math.min(99, Math.max(2, amountFactor * .22 + timeFactor * .26 + distanceFactor * .2 + frequencyFactor * .32)));
    const highRisk = risk >= 52;
    document.querySelector("#fraud-summary").innerHTML = `
      <div class="demo-result"><div><div class="result-label">Illustrative fraud probability</div><div class="result-value">${risk}%</div></div><span class="result-badge ${highRisk ? "is-risk" : ""}">${highRisk ? "Review flagged" : "Lower risk"}</span></div>
      <div class="table-scroll"><table class="demo-metric-table"><thead><tr><th>Metric</th><th>SMOTE</th><th>Undersampling</th></tr></thead><tbody><tr><th>Precision</th><td>0.90</td><td>0.81</td></tr><tr><th>Recall</th><td>0.88</td><td>0.84</td></tr><tr><th>F1-score</th><td>0.89</td><td>0.82</td></tr><tr><th>ROC-AUC</th><td>0.95</td><td>0.91</td></tr></tbody></table></div>
      <p class="result-copy"><strong>Illustrative SMOTE vs. undersampling comparison:</strong> example values only, not measured model performance. The risk score is a hand-built heuristic, not a model prediction.</p>`;
    makeChart("fraud-chart", {
      type: "bar",
      data: { labels: ["Amount pattern", "Unusual transaction time", "Location distance", "Charge frequency"], datasets: [{ label: "Anomaly signal (relative)", data: [Math.round(amountFactor), timeFactor, Math.round(distanceFactor), Math.round(frequencyFactor)], backgroundColor: ["#bae6fd", "#7dd3fc", "#38bdf8", "#0284c7"], borderRadius: 5, barThickness: 16 }] },
      options: { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { min: 0, max: 100 }, y: { grid: { display: false } } } }
    });
  }

  const airbnbData = {
    brooklyn: { price: 142, occupancy: 72, listings: 4500 },
    manhattan: { price: 218, occupancy: 77, listings: 3900 },
    queens: { price: 119, occupancy: 68, listings: 1900 },
    bronx: { price: 105, occupancy: 64, listings: 580 }
  };

  function airbnbAnalysis() {
    const neighborhood = readSelect("airbnb-neighborhood");
    const selected = Array.from(document.querySelectorAll("#airbnb-rooms [data-room][aria-pressed='true']"))
      .map((button) => button.getAttribute("data-room"));
    const roomFactors = { entire: 1.42, private: .77, shared: .53 };
    const roomFactor = selected.length ? selected.reduce((sum, type) => sum + roomFactors[type], 0) / selected.length : 0;
    const base = neighborhood === "all" ? { price: 154, occupancy: 71, listings: 10880 } : airbnbData[neighborhood];
    const price = selected.length ? Math.round(base.price * roomFactor) : 0;
    const occupancy = selected.length ? Math.min(93, Math.round(base.occupancy * (roomFactor > 1.2 ? .98 : roomFactor < .7 ? .89 : 1))) : 0;
    const revenue = Math.round(price * (occupancy / 100) * 30);
    const listings = selected.length ? Math.round(base.listings * selected.length / 3) : 0;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const seasonal = [0.78, 0.75, 0.83, 0.91, 1.02, 1.12, 1.2, 1.17, 1.04, .98, .87, 1.08];
    const prices = seasonal.map((factor) => Math.round(price * factor));
    const seasonalOccupancy = seasonal.map((factor) => Math.min(98, Math.round(occupancy * factor)));
    document.querySelector("#airbnb-summary").innerHTML = `
      <div class="demo-kpis"><div class="demo-kpi"><small>AVG. NIGHTLY RATE</small><strong>${inr(price)}</strong></div><div class="demo-kpi"><small>OCCUPANCY RATE</small><strong>${occupancy}%</strong></div><div class="demo-kpi"><small>TOTAL LISTINGS</small><strong>${listings.toLocaleString("en-IN")}</strong></div><div class="demo-kpi"><small>MONTHLY REVENUE*</small><strong>${inr(revenue)}</strong></div></div>
      <p class="result-copy">${selected.length ? `${selected.length} room type${selected.length === 1 ? "" : "s"} · ${neighborhood === "all" ? "All neighborhoods" : neighborhood[0].toUpperCase() + neighborhood.slice(1)}` : "Select at least one room type to view estimates."}</p>`;
    makeChart("airbnb-chart", {
      type: "line",
      data: {
        labels: months,
        datasets: [
          { label: "Avg. nightly rate (₹)", data: prices, borderColor: "#0284c7", backgroundColor: "rgba(56,189,248,.12)", fill: true, tension: .35, pointRadius: 2, yAxisID: "y" },
          { label: "Occupancy (%)", data: seasonalOccupancy, borderColor: "#7c3aed", backgroundColor: "transparent", tension: .35, pointRadius: 2, yAxisID: "y1" }
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false } },
          y: { position: "left", beginAtZero: true, ticks: { callback: (value) => `₹${value}` } },
          y1: { position: "right", min: 0, max: 100, grid: { drawOnChartArea: false }, ticks: { callback: (value) => `${value}%` } }
        }
      }
    });
  }

  const initialize = {
    climate() {
      setRangeLabels();
      document.querySelector("#climate-form").addEventListener("submit", (event) => {
        event.preventDefault();
        climateAnalysis();
      });
      climateAnalysis();
    },
    loan() {
      setRangeLabels();
      document.querySelector("#loan-form").addEventListener("input", loanAnalysis);
      document.querySelector("#loan-form").addEventListener("change", loanAnalysis);
      document.querySelector("#loan-form").addEventListener("submit", (event) => event.preventDefault());
      loanAnalysis();
    },
    fraud() {
      setRangeLabels();
      const presets = {
        retail: { amount: 1800, hour: 14, distance: 8, frequency: 1 },
        wire: { amount: 180000, hour: 2, distance: 5400, frequency: 1 },
        micro: { amount: 90, hour: 1, distance: 2, frequency: 18 }
      };
      content.querySelectorAll("[data-preset]").forEach((button) => {
        button.addEventListener("click", () => {
          const sample = presets[button.dataset.preset];
          if (!sample) return;
          amountValue.value = String(sample.amount);
          hourValue.value = String(sample.hour);
          distanceValue.value = String(sample.distance);
          frequencyValue.value = String(sample.frequency);
          [amountValue, hourValue, distanceValue, frequencyValue].forEach((input) => {
            input.dispatchEvent(new Event("input", { bubbles: true }));
          });
          content.querySelectorAll("[data-preset]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
          fraudAnalysis();
        });
      });
      const amountValue = document.querySelector("#fraud-amount");
      const hourValue = document.querySelector("#fraud-time");
      const distanceValue = document.querySelector("#fraud-distance");
      const frequencyValue = document.querySelector("#fraud-frequency");
      [amountValue, hourValue, distanceValue, frequencyValue].forEach((input) => input.addEventListener("input", fraudAnalysis));
      document.querySelector("#fraud-analyze").addEventListener("click", fraudAnalysis);
      fraudAnalysis();
    },
    airbnb() {
      document.querySelector("#airbnb-neighborhood").addEventListener("change", airbnbAnalysis);
      content.querySelectorAll("#airbnb-rooms [data-room]").forEach((button) => {
        button.addEventListener("click", () => {
          const pressed = button.getAttribute("aria-pressed") === "true";
          button.setAttribute("aria-pressed", String(!pressed));
          airbnbAnalysis();
        });
      });
      airbnbAnalysis();
    }
  };

  const architectures = {
    climate: {
      summary: "Collect user-selected weather and soil conditions, derive risk signals, select a crop recommendation, and compare estimated yield and net-profit scenarios.",
      steps: ["Climate and soil inputs", "Feature checks and risk heuristic", "Crop and disease-period recommendation", "Illustrative yield/profit chart"],
      snippet: `function estimateField({ rainfall, temperature, humidity, soil, season }) {\n  const risk = scoreClimateConditions({ rainfall, temperature, humidity, soil, season });\n  const crop = recommendCrop({ rainfall, temperature, soil, season });\n  const yieldEstimate = baselineYield(crop) * (1 - risk / 180);\n  return { crop, risk, yieldEstimate };\n}`
    },
    loan: {
      summary: "Normalize applicant inputs, calculate a weighted logistic-style approval estimate, and compare illustrative relative feature importance across three algorithm families.",
      steps: ["Applicant income and loan inputs", "Credit, employment, and property-area features", "Weighted probability simulation", "Model comparison chart"],
      snippet: `function estimateApproval(applicant) {\n  const features = normalizeApplicantFeatures(applicant);\n  const score = logisticWeights.reduce(\n    (sum, weight, index) => sum + weight * features[index], 0\n  );\n  return { probability: sigmoid(score), features };\n}`
    },
    fraud: {
      summary: "Convert transaction amount, time, location distance, and frequency to anomaly signals. Show an educational resampling metric comparison without scoring a real transaction.",
      steps: ["Preset or custom transaction", "Relative anomaly feature scores", "Illustrative SMOTE / undersampling metrics", "Risk factor chart"],
      snippet: `function scoreTransaction({ amount, hour, distance, frequency }) {\n  const signals = normalizeSignals({ amount, hour, distance, frequency });\n  return weightedAnomalyScore(signals);\n}`
    },
    airbnb: {
      summary: "Apply neighborhood and room-type filters to synthetic listing data, calculate summary KPIs, and render monthly price and occupancy trends.",
      steps: ["Neighborhood / room filters", "Filtered synthetic listing set", "Rate, occupancy, and listing KPIs", "Seasonal Chart.js view"],
      snippet: `function filterListings(listings, neighborhood, roomTypes) {\n  return listings.filter((listing) =>\n    (neighborhood === "all" || listing.neighborhood === neighborhood) &&\n    roomTypes.includes(listing.roomType)\n  );\n}`
    }
  };

  function openArchitecture(project, trigger) {
    const architecture = architectures[project];
    if (!architecture) return;
    returnFocus = trigger;
    title.textContent = `${projectTitles[project]} · Architecture`;
    content.replaceChildren();

    const article = document.createElement("article");
    article.className = "architecture-content";
    const summary = document.createElement("p");
    summary.textContent = architecture.summary;
    const heading = document.createElement("h3");
    heading.textContent = "High-level flow";
    const list = document.createElement("ul");
    architecture.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      list.append(item);
    });
    const codeHeading = document.createElement("h3");
    codeHeading.textContent = "Illustrative code snippet";
    const codePanel = document.createElement("div");
    codePanel.className = "code-panel";
    const copy = document.createElement("button");
    copy.className = "copy-snippet";
    copy.type = "button";
    copy.textContent = "Copy snippet";
    const code = document.createElement("code");
    code.textContent = architecture.snippet;
    const pre = document.createElement("pre");
    pre.className = "code-snippet";
    pre.append(code);
    codePanel.append(copy, pre);
    const feedback = document.createElement("p");
    feedback.className = "copy-feedback";
    feedback.setAttribute("role", "status");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(architecture.snippet);
        feedback.textContent = "Snippet copied.";
      } catch {
        feedback.textContent = "Clipboard access unavailable. Select the snippet and copy it manually.";
      }
    });
    article.append(summary, heading, list, codeHeading, codePanel, feedback);
    content.append(article);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (closeButton) closeButton.focus();
  }

  function openDemo(demo) {
    if (!templates[demo]) return;
    returnFocus = document.activeElement;
    title.textContent = projectTitles[demo];
    content.innerHTML = templates[demo];
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (initialize[demo]) initialize[demo]();
    if (closeButton) closeButton.focus();
  }

  function closeDemo() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    charts.forEach((chart) => chart.destroy());
    charts.clear();
    content.replaceChildren();
    if (returnFocus instanceof HTMLElement) returnFocus.focus();
  }

  document.querySelectorAll(".launch-demo").forEach((button) => {
    button.addEventListener("click", () => openDemo(button.dataset.demo));
  });
  document.querySelectorAll(".architecture-button").forEach((button) => {
    button.addEventListener("click", () => openArchitecture(button.dataset.architecture, button));
  });
  function openHashDemo() {
    const demo = window.location.hash.slice(1);
    if (templates[demo]) {
      const trigger = document.querySelector(`.launch-demo[data-demo="${demo}"]`);
      openDemo(demo);
      if (trigger) returnFocus = trigger;
    }
  }
  window.addEventListener("hashchange", openHashDemo);
  openHashDemo();
  closeButton?.addEventListener("click", closeDemo);
  modal.querySelectorAll("[data-close-modal]").forEach((element) => element.addEventListener("click", closeDemo));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDemo();
    if (event.key === "Tab" && modal.classList.contains("is-open")) {
      const focusable = Array.from(modal.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])'))
        .filter((element) => !element.disabled && element.getClientRects().length);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
