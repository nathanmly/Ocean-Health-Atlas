// ─── Scoring Engine ───────────────────────────────────────────────────────────

// Deterministic pseudo-random variation per county (avoids all counties looking identical)
function countyHash(fips) {
  let h = 0;
  for (let i = 0; i < fips.length; i++) {
    h = Math.imul(31, h) + fips.charCodeAt(i) | 0;
  }
  return Math.abs(h);
}

// Returns suitability score (0–100) for a given county FIPS + solution combination.
// Focal-city counties use the detailed city-specific scores.
// Other coastal counties use state baseline ± deterministic variation.
function getCountyScore(fips, solutionId) {
  const paddedFips = String(fips).padStart(5, '0');

  // Check if this county contains a focal city
  const city = CITY_BY_FIPS[paddedFips];
  if (city && city.solutionScores[solutionId] !== undefined) {
    return city.solutionScores[solutionId];
  }

  // Look up county
  const county = COASTAL_COUNTIES[paddedFips];
  if (!county) return null;

  // Use state baseline with ±12 deterministic variation
  const baseline = STATE_SOLUTION_BASELINES[county.state];
  if (!baseline) return null;

  const base = baseline[solutionId];
  const variation = (countyHash(paddedFips + solutionId) % 25) - 12;
  return Math.max(15, Math.min(98, base + variation));
}

// Color scale for the choropleth map.
// Low score → light cream/grey (less benefit from this solution)
// High score → deep navy-teal (high benefit / high suitability)
const SCORE_COLOR_STOPS = [
  { score: 0,   color: '#e8ede8' },
  { score: 25,  color: '#b8d4c8' },
  { score: 45,  color: '#7bbfbc' },
  { score: 60,  color: '#3d8fa8' },
  { score: 75,  color: '#1d5e7a' },
  { score: 88,  color: '#0d3655' },
  { score: 100, color: '#06182e' }
];

function scoreToColor(score) {
  if (score === null || score === undefined) return null;
  const s = Math.max(0, Math.min(100, score));

  for (let i = 1; i < SCORE_COLOR_STOPS.length; i++) {
    if (s <= SCORE_COLOR_STOPS[i].score) {
      const lo = SCORE_COLOR_STOPS[i - 1];
      const hi = SCORE_COLOR_STOPS[i];
      const t = (s - lo.score) / (hi.score - lo.score);
      return lerpColor(lo.color, hi.color, t);
    }
  }
  return SCORE_COLOR_STOPS[SCORE_COLOR_STOPS.length - 1].color;
}

function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `rgb(${r},${g},${bl})`;
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

// Compute the median score across all coastal counties for a given solution.
function computeMedianScore(solutionId) {
  const scores = [];
  for (const fips of Object.keys(COASTAL_COUNTIES)) {
    const s = getCountyScore(fips, solutionId);
    if (s !== null) scores.push(s);
  }
  scores.sort((a, b) => a - b);
  const mid = Math.floor(scores.length / 2);
  return scores.length % 2 === 0
    ? Math.round((scores[mid - 1] + scores[mid]) / 2)
    : scores[mid];
}

// Score bucket for city marker sizing / color label
function scoreBucket(score) {
  if (score >= 85) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 55) return 'moderate';
  if (score >= 40) return 'low';
  return 'poor';
}

function bucketColor(bucket) {
  const map = {
    'excellent': '#2dd4bf',
    'good':      '#60a5fa',
    'moderate':  '#fbbf24',
    'low':       '#f97316',
    'poor':      '#f87171'
  };
  return map[bucket] || '#8ba5be';
}
