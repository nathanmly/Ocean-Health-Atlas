// ─── Application Controller ───────────────────────────────────────────────────

window.APP = (function () {
  let activeSolution = 'living-shorelines';
  let selectedCityId  = null;

  // ─── Init ────────────────────────────────────────────────────────────────────
  function init() {
    initMap();
    buildSolutionList();
    setSolution('living-shorelines', false);  // default solution, no fly animation
    bindUI();
  }

  // ─── Solution List ───────────────────────────────────────────────────────────
  function buildSolutionList() {
    const container = document.getElementById('solutionList');
    container.innerHTML = '';

    Object.values(SOLUTIONS).forEach(sol => {
      const item = document.createElement('div');
      item.className = 'solution-item';
      item.dataset.id = sol.id;
      item.innerHTML = `
        <div class="solution-item-text">
          <span class="solution-item-name">${sol.name}</span>
          <span class="solution-item-tagline">${sol.tagline}</span>
        </div>
        <div class="solution-item-score-dot"></div>
      `;
      item.addEventListener('click', () => setSolution(sol.id, true));
      container.appendChild(item);
    });
  }

  // ─── Set Active Solution ─────────────────────────────────────────────────────
  function setSolution(solutionId, animate) {
    activeSolution = solutionId;

    // Highlight active item in list
    document.querySelectorAll('.solution-item').forEach(el => {
      el.classList.toggle('active', el.dataset.id === solutionId);
    });

    // Update solution detail card
    renderSolutionCard(solutionId);

    // Update legend median label
    const median = computeMedianScore(solutionId);
    const medEl = document.getElementById('legendMedianLabel');
    if (medEl) medEl.textContent = `MEDIAN (${median})`;

    // Update map
    updateMapSolution(solutionId);

    // If a city is selected, refresh its panel with new solution data
    if (selectedCityId) {
      renderCityPanel(selectedCityId, solutionId, false);
    }
  }

  // ─── Solution Detail Card ─────────────────────────────────────────────────────
  function renderSolutionCard(solutionId) {
    const sol = SOLUTIONS[solutionId];
    const card = document.getElementById('solutionDetailCard');
    if (!card || !sol) return;

    card.innerHTML = `
      <div class="sdcard-title">${sol.name}</div>
      <p>${sol.description}</p>
      <div class="sdcard-pills">
        <span class="sdcard-pill green">${sol.pollutantReduction.split(',')[0]}</span>
        <span class="sdcard-pill amber">Maintenance: ${sol.maintenanceLevel}</span>
        <span class="sdcard-pill teal">${sol.typicalCost.split(';')[0]}</span>
      </div>
    `;
  }

  // ─── City Selection ───────────────────────────────────────────────────────────
  function selectCity(cityId) {
    selectedCityId = cityId;
    renderCityPanel(cityId, activeSolution, true);
    flyToCity(CITY_BY_ID[cityId]);
  }

  // ─── City Panel ───────────────────────────────────────────────────────────────
  function renderCityPanel(cityId, solutionId, openPanel) {
    const city = CITY_BY_ID[cityId];
    const sol  = SOLUTIONS[solutionId];
    if (!city || !sol) return;

    const score  = city.solutionScores[solutionId] || 0;
    const bucket = scoreBucket(score);
    const color  = bucketColor(bucket);
    const recSol = SOLUTIONS[city.recommendedSolution];
    const isRec  = solutionId === city.recommendedSolution;

    const formatPop = n => n >= 1000000
      ? (n / 1000000).toFixed(1) + 'M'
      : n.toLocaleString();

    const content = document.getElementById('panelContent');
    content.innerHTML = `
      <!-- City header -->
      <div class="panel-city-header">
        <div class="panel-city-name">${city.name}</div>
        <div class="panel-city-state">${city.state}</div>
        <div class="panel-city-pop">Population: ${formatPop(city.population)} · ${city.populationDensity.toLocaleString()} / mi²</div>

        <div class="panel-score-block">
          <div class="panel-score-num" style="color:${color}">${score}</div>
          <div class="panel-score-label">Suitability Score<br><span style="color:${color};font-weight:600">${bucketLabel(bucket)}</span></div>
        </div>

        <div class="panel-score-bar-wrap">
          <div class="panel-score-bar-track">
            <div class="panel-score-bar-fill" style="width:${score}%; background: linear-gradient(to right, ${color}80, ${color})"></div>
          </div>
          <div class="panel-score-markers">
            <span>0</span>
            <span style="color:${color}">▲ ${score}</span>
            <span>100</span>
          </div>
        </div>

        ${isRec
          ? `<div class="panel-recommended-badge">✦ Top recommended solution for ${city.name}</div>`
          : recSol
            ? `<div style="font-size:11px;color:var(--text-muted);margin-top:10px;">Top recommendation: <span style="color:var(--teal)">${recSol.name}</span></div>`
            : ''
        }
      </div>

      <!-- Environmental metrics -->
      <div class="panel-section">
        <div class="panel-section-title">ENVIRONMENTAL PROFILE</div>
        <div class="panel-metric-row">
          <span class="panel-metric-label">Annual Rainfall</span>
          <span class="panel-metric-value teal">${city.avgRainfall} in/yr</span>
        </div>
        <div class="panel-metric-row">
          <span class="panel-metric-label">Impervious Cover</span>
          <span class="panel-metric-value">${city.imperviousPct}%</span>
        </div>
        <div class="panel-metric-row">
          <span class="panel-metric-label">Coastal Vulnerability</span>
          <span class="panel-metric-value" style="color:${vulnColor(city.coastalVulnIndex)}">${city.coastalVulnIndex}/10</span>
        </div>
        <div class="panel-metric-row">
          <span class="panel-metric-label">Nutrient Load Index</span>
          <span class="panel-metric-value" style="color:${vulnColor(city.nutrientLoadIndex)}">${city.nutrientLoadIndex}/10</span>
        </div>
        <div class="panel-metric-row">
          <span class="panel-metric-label">Watershed Urbanization</span>
          <span class="panel-metric-value">${city.watershedUrbanPct}%</span>
        </div>
      </div>

      <!-- Pollution concerns -->
      <div class="panel-section">
        <div class="panel-section-title">CURRENT POLLUTION CONCERNS</div>
        <ul class="panel-list">
          ${city.pollutionConcerns.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>

      <!-- Major runoff sources -->
      <div class="panel-section">
        <div class="panel-section-title">MAJOR RUNOFF SOURCES</div>
        <ul class="panel-list">
          ${city.runoffSources.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>

      <!-- Selected solution performance -->
      <div class="panel-section">
        <div class="panel-section-title">SELECTED SOLUTION: ${sol.name.toUpperCase()}</div>
        <div class="panel-solution-info">
          <div class="panel-solution-name">${sol.name}</div>
          <div class="panel-solution-desc">${sol.description}</div>
          <div class="panel-solution-stats">
            <div class="pss-row">
              <span>Estimated cost</span>
              <span>${city.implementationCost[solutionId]}</span>
            </div>
            <div class="pss-row">
              <span>Expected reduction</span>
              <span>${city.pollutantReduction[solutionId]}</span>
            </div>
            <div class="pss-row">
              <span>Maintenance</span>
              <span>${sol.maintenanceLevel}</span>
            </div>
            <div class="pss-row">
              <span>Best for</span>
              <span style="font-size:10.5px;max-width:180px;text-align:right;line-height:1.3">${sol.bestFor}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Score explanation -->
      <div class="panel-section">
        <div class="panel-section-title">WHY THIS SCORE</div>
        <p class="panel-explanation">${city.scoreExplanation}</p>
      </div>

      <!-- All solution scores comparison -->
      <div class="panel-section">
        <div class="panel-section-title">ALL SOLUTIONS COMPARISON</div>
        ${Object.entries(city.solutionScores).map(([sid, sc]) => {
          const s = SOLUTIONS[sid];
          const bc = bucketColor(scoreBucket(sc));
          const isActive = sid === solutionId;
          return `
            <div style="
              display:flex; align-items:center; gap:8px;
              padding:5px 8px; margin-bottom:3px;
              border-radius:5px;
              background:${isActive ? 'rgba(45,212,191,0.08)' : 'transparent'};
              border:1px solid ${isActive ? 'rgba(45,212,191,0.2)' : 'transparent'};
              cursor:pointer;
            " onclick="APP.setSolutionPublic('${sid}')">
              <span style="font-size:12px;color:var(--text-secondary);flex:1">${s.name}</span>
              <div style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,0.08);overflow:hidden">
                <div style="width:${sc}%;height:100%;border-radius:2px;background:${bc}"></div>
              </div>
              <span style="font-size:12px;font-weight:700;color:${bc};min-width:24px;text-align:right">${sc}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (openPanel) {
      document.getElementById('cityPanel').classList.add('open');
    }
  }

  // ─── Close Panel ─────────────────────────────────────────────────────────────
  function closePanel() {
    document.getElementById('cityPanel').classList.remove('open');
    selectedCityId = null;
    setTimeout(() => {
      document.getElementById('panelContent').innerHTML = '';
    }, 400);
  }

  // ─── UI Bindings ─────────────────────────────────────────────────────────────
  function bindUI() {
    // Close panel
    document.getElementById('panelCloseBtn').addEventListener('click', closePanel);
    document.getElementById('panelBackLabel').addEventListener('click', closePanel);

    // Zoom to coastal US

    // Scroll-based nav highlight
    const navEl = document.getElementById('navHeader');
    window.addEventListener('scroll', () => {
      navEl.style.background = window.scrollY > 10
        ? 'rgba(6, 12, 28, 0.97)'
        : 'rgba(6, 12, 28, 0.92)';
    });
  }

  // ─── Helpers ─────────────────────────────────────────────────────────────────
  function vulnColor(index) {
    if (index >= 8.5) return 'var(--red)';
    if (index >= 7)   return 'var(--amber)';
    if (index >= 5)   return 'var(--text-primary)';
    return 'var(--green)';
  }

  function bucketLabel(bucket) {
    const map = {
      'excellent': 'Excellent Fit',
      'good':      'Good Fit',
      'moderate':  'Moderate Fit',
      'low':       'Low Benefit',
      'poor':      'Poor Fit'
    };
    return map[bucket] || bucket;
  }

  // Public method for inline onclick in panel
  function setSolutionPublic(solutionId) {
    setSolution(solutionId, false);
  }

  // ─── Public API ──────────────────────────────────────────────────────────────
  return {
    selectCity,
    setSolutionPublic,
    getActiveSolution: () => activeSolution
  };

})();

// ─── Boot ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => APP && APP.selectCity || init());

function init() {
  APP.init ? APP.init() : void 0;
}

// Re-expose init since APP IIFE needs to call initMap etc.
(function reboot() {
  // Ensure the IIFE has access to init
  const origApp = window.APP;
  window.APP = Object.assign({}, origApp, {
    init: function () {
      initMap();
      buildSolutionListFn();
      setSolutionFn('living-shorelines', false);
      bindUIFn();
    }
  });

  // Inline the private functions at module scope so they stay accessible
  function buildSolutionListFn() {
    const container = document.getElementById('solutionList');
    container.innerHTML = '';
    Object.values(SOLUTIONS).forEach(sol => {
      const item = document.createElement('div');
      item.className = 'solution-item';
      item.dataset.id = sol.id;
      item.innerHTML = `
        <div class="solution-item-text">
          <span class="solution-item-name">${sol.name}</span>
          <span class="solution-item-tagline">${sol.tagline}</span>
        </div>
        <div class="solution-item-score-dot"></div>
      `;
      item.addEventListener('click', () => setSolutionFn(sol.id, true));
      container.appendChild(item);
    });
  }

  let _activeSolution = 'living-shorelines';
  let _selectedCityId = null;

  function setSolutionFn(solutionId, animate) {
    _activeSolution = solutionId;
    document.querySelectorAll('.solution-item').forEach(el => {
      el.classList.toggle('active', el.dataset.id === solutionId);
    });
    renderSolutionCardFn(solutionId);
    const median = computeMedianScore(solutionId);
    const medEl = document.getElementById('legendMedianLabel');
    if (medEl) medEl.textContent = `MEDIAN (${median})`;
    updateMapSolution(solutionId);
    if (_selectedCityId) renderCityPanelFn(_selectedCityId, solutionId, false);
  }

  function renderSolutionCardFn(solutionId) {
    const sol = SOLUTIONS[solutionId];
    const card = document.getElementById('solutionDetailCard');
    if (!card || !sol) return;
    card.innerHTML = `
      <div class="sdcard-title">${sol.name}</div>
      <p>${sol.description}</p>
      <div class="sdcard-pills">
        <span class="sdcard-pill green">${sol.pollutantReduction.split(',')[0]}</span>
        <span class="sdcard-pill amber">Maintenance: ${sol.maintenanceLevel}</span>
        <span class="sdcard-pill teal">${sol.typicalCost.split(';')[0]}</span>
      </div>
    `;
  }

  function selectCityFn(cityId) {
    _selectedCityId = cityId;
    renderCityPanelFn(cityId, _activeSolution, true);
    flyToCity(CITY_BY_ID[cityId]);
    if (window.highlightCityCounties) window.highlightCityCounties(cityId);
  }

  function renderCityPanelFn(cityId, solutionId, openPanel) {
    const city = CITY_BY_ID[cityId];
    const sol  = SOLUTIONS[solutionId];
    if (!city || !sol) return;

    const score  = city.solutionScores[solutionId] || 0;
    const bucket = scoreBucket(score);
    const color  = bucketColor(bucket);
    const recSol = SOLUTIONS[city.recommendedSolution];
    const isRec  = solutionId === city.recommendedSolution;

    const formatPop = n => n >= 1000000
      ? (n / 1000000).toFixed(1) + 'M'
      : n.toLocaleString();

    function vulnColor(index) {
      if (index >= 8.5) return 'var(--red)';
      if (index >= 7)   return 'var(--amber)';
      if (index >= 5)   return 'var(--text-primary)';
      return 'var(--green)';
    }

    function bucketLabel(b) {
      return { excellent:'Excellent Fit', good:'Good Fit', moderate:'Moderate Fit', low:'Low Benefit', poor:'Poor Fit' }[b] || b;
    }

    const content = document.getElementById('panelContent');
    content.innerHTML = `
      <div class="panel-city-header">
        <div class="panel-city-name">${city.name}</div>
        <div class="panel-city-state">${city.state}</div>
        <div class="panel-city-pop">Population: ${formatPop(city.population)} &nbsp;·&nbsp; ${city.populationDensity.toLocaleString()} per mi²</div>
        <div class="panel-score-block">
          <div class="panel-score-num" style="color:${color}">${score}</div>
          <div class="panel-score-label">Suitability Score<br><span style="color:${color};font-weight:600">${bucketLabel(bucket)}</span></div>
        </div>
        <div class="panel-score-bar-wrap">
          <div class="panel-score-bar-track">
            <div class="panel-score-bar-fill" style="width:${score}%;background:linear-gradient(to right,${color}80,${color})"></div>
          </div>
          <div class="panel-score-markers"><span>0</span><span style="color:${color}">▲ ${score}</span><span>100</span></div>
        </div>
        ${isRec
          ? `<div class="panel-recommended-badge">✦ Top recommended solution for ${city.name}</div>`
          : recSol
            ? `<div style="font-size:11px;color:var(--text-muted);margin-top:10px;">Top recommendation: <span style="color:var(--teal)">${recSol.name}</span></div>`
            : ''}
      </div>

      <div class="panel-section">
        <div class="panel-section-title">ENVIRONMENTAL PROFILE</div>
        <div class="panel-metric-row"><span class="panel-metric-label">Annual Rainfall</span><span class="panel-metric-value teal">${city.avgRainfall} in/yr</span></div>
        <div class="panel-metric-row"><span class="panel-metric-label">Impervious Cover</span><span class="panel-metric-value">${city.imperviousPct}%</span></div>
        <div class="panel-metric-row"><span class="panel-metric-label">Coastal Vulnerability</span><span class="panel-metric-value" style="color:${vulnColor(city.coastalVulnIndex)}">${city.coastalVulnIndex}/10</span></div>
        <div class="panel-metric-row"><span class="panel-metric-label">Nutrient Load Index</span><span class="panel-metric-value" style="color:${vulnColor(city.nutrientLoadIndex)}">${city.nutrientLoadIndex}/10</span></div>
        <div class="panel-metric-row"><span class="panel-metric-label">Watershed Urbanization</span><span class="panel-metric-value">${city.watershedUrbanPct}%</span></div>
      </div>

      <div class="panel-section">
        <div class="panel-section-title">CURRENT POLLUTION CONCERNS</div>
        <ul class="panel-list">${city.pollutionConcerns.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>

      <div class="panel-section">
        <div class="panel-section-title">MAJOR RUNOFF SOURCES</div>
        <ul class="panel-list">${city.runoffSources.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>

      <div class="panel-section">
        <div class="panel-section-title">SELECTED: ${sol.name.toUpperCase()}</div>
        <div class="panel-solution-info">
          <div class="panel-solution-name">${sol.name}</div>
          <div class="panel-solution-desc">${sol.description}</div>
          <div class="panel-solution-stats">
            <div class="pss-row"><span>Estimated cost</span><span>${city.implementationCost[solutionId]}</span></div>
            <div class="pss-row"><span>Expected reduction</span><span>${city.pollutantReduction[solutionId]}</span></div>
            <div class="pss-row"><span>Maintenance</span><span>${sol.maintenanceLevel}</span></div>
          </div>
        </div>
      </div>

      <div class="panel-section">
        <div class="panel-section-title">WHY THIS SCORE</div>
        <p class="panel-explanation">${city.scoreExplanation}</p>
      </div>

      <div class="panel-section">
        <div class="panel-section-title">ALL SOLUTIONS COMPARISON</div>
        ${Object.entries(city.solutionScores).map(([sid, sc]) => {
          const s = SOLUTIONS[sid];
          const bc = bucketColor(scoreBucket(sc));
          const isAct = sid === solutionId;
          return `<div style="display:flex;align-items:center;gap:8px;padding:5px 8px;margin-bottom:3px;border-radius:5px;background:${isAct?'rgba(45,212,191,0.08)':'transparent'};border:1px solid ${isAct?'rgba(45,212,191,0.2)':'transparent'};cursor:pointer" onclick="window.APP.setSolutionPublic('${sid}')">
            <span style="font-size:12px;width:16px">${s.icon}</span>
            <span style="font-size:12px;color:var(--text-secondary);flex:1">${s.name}</span>
            <div style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,0.08);overflow:hidden"><div style="width:${sc}%;height:100%;background:${bc}"></div></div>
            <span style="font-size:12px;font-weight:700;color:${bc};min-width:24px;text-align:right">${sc}</span>
          </div>`;
        }).join('')}
      </div>
    `;

    if (openPanel) {
      document.getElementById('cityPanel').classList.add('open');
    }
  }

  function closePanelFn() {
    document.getElementById('cityPanel').classList.remove('open');
    _selectedCityId = null;
    if (window.highlightCityCounties) window.highlightCityCounties(null);
    setTimeout(() => {
      const c = document.getElementById('panelContent');
      if (c) c.innerHTML = '';
    }, 400);
  }

  function bindUIFn() {
    document.getElementById('panelCloseBtn').addEventListener('click', closePanelFn);
    document.getElementById('panelBackLabel').addEventListener('click', closePanelFn);

    // Map nav link scrolls to exact top of page
    const navMapLink = document.getElementById('navMapLink');
    if (navMapLink) navMapLink.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const navEl = document.getElementById('navHeader');
    window.addEventListener('scroll', () => {
      navEl.style.background = window.scrollY > 10
        ? 'rgba(6,12,28,0.97)' : 'rgba(6,12,28,0.92)';
    });

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (sidebarToggle && sidebar) {
      sidebarToggle.addEventListener('click', () => {
        const isCollapsed = sidebar.classList.toggle('collapsed');
        sidebarToggle.classList.toggle('collapsed', isCollapsed);
        const openIcon   = sidebarToggle.querySelector('.toggle-icon-open');
        const closedIcon = sidebarToggle.querySelector('.toggle-icon-closed');
        if (openIcon)   openIcon.style.display   = isCollapsed ? 'none'  : '';
        if (closedIcon) closedIcon.style.display = isCollapsed ? ''      : 'none';
      });
    }

    // Landing modal
    const overlay = document.getElementById('landingOverlay');

    function enterMap() {
      if (!overlay) return;
      overlay.classList.add('fade-out');
      setTimeout(() => { overlay.style.display = 'none'; }, 320);
    }

    function openLandingModal() {
      if (!overlay) return;
      overlay.style.display = 'flex';
      requestAnimationFrame(() => overlay.classList.remove('fade-out'));
    }

    const enterBtn = document.getElementById('enterMapBtn');
    if (enterBtn) enterBtn.addEventListener('click', enterMap);

    const closeBtn = document.getElementById('landingClose');
    if (closeBtn) closeBtn.addEventListener('click', enterMap);

    const aboutLink = document.getElementById('lcAbout');
    if (aboutLink) aboutLink.addEventListener('click', enterMap);

    // Click backdrop to dismiss
    if (overlay) overlay.addEventListener('click', e => {
      if (e.target === overlay) enterMap();
    });

    // Nav "About" button reopens modal
    const openBtn = document.getElementById('openLanding');
    if (openBtn) openBtn.addEventListener('click', openLandingModal);

    // Modal always shows on page load
  }

  // Override APP public methods with working references
  window.APP = {
    selectCity:        selectCityFn,
    setSolutionPublic: (id) => setSolutionFn(id, false),
    getActiveSolution: () => _activeSolution,
    // Boot
    _boot: function() {
      initMap();
      buildSolutionListFn();
      setSolutionFn('living-shorelines', false);
      bindUIFn();
      loadWikiImages();
    }
  };
})();

function loadWikiImages() {
  document.querySelectorAll('img[data-wiki]').forEach(img => {
    const article = img.getAttribute('data-wiki');
    fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(article))
      .then(r => r.json())
      .then(data => {
        const wrap = img.closest('.sol-img-wrap');
        if (data.thumbnail && data.thumbnail.source) {
          img.src = data.thumbnail.source;
          img.onerror = () => { if (wrap) wrap.classList.add('img-failed'); };
        } else {
          if (wrap) wrap.classList.add('img-failed');
        }
      })
      .catch(() => {
        const wrap = img.closest('.sol-img-wrap');
        if (wrap) wrap.classList.add('img-failed');
      });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  window.APP._boot();
});
