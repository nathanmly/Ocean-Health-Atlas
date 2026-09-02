// ─── Map Module ───────────────────────────────────────────────────────────────

const CARTO_API_KEY = 'cb1_2rrl_1_1528a7215995bda204be25b5';

let map = null;
let countyLayer = null;
let currentSolution = 'living-shorelines';
let cityMarkers = [];
let selectedCityId = null;

function initMap() {
  map = L.map('map', {
    center: [37.5, -96],
    zoom: 4,
    zoomControl: false,
    minZoom: 3,
    maxZoom: 12,
    preferCanvas: false
  });

  L.tileLayer(`https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`, {
    attribution: '© OpenStreetMap contributors © CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // OA-style stacked controls (bottom-right)
  addMapControls();

  loadCountyLayer();
  setTimeout(addCityMarkers, 300);

  return map;
}

// ─── OA-Style Map Controls ────────────────────────────────────────────────────

function addMapControls() {
  const ctrl = document.createElement('div');
  ctrl.className = 'oa-map-controls';
  ctrl.innerHTML = `
    <button class="oa-map-btn" id="oaZoomIn" title="Zoom in">+</button>
    <button class="oa-map-btn" id="oaZoomOut" title="Zoom out">−</button>
    <button class="oa-map-btn" id="oaRecenter" title="Fit U.S. coast">
      <svg width="18" height="14" viewBox="0 0 22 16" fill="none">
        <path d="M1 8 L4 5 L7 7 L10 4 L14 5 L17 3 L20 5 L21 8 L19 11 L15 13 L11 14 L7 13 L4 12 L1 10 Z"
              fill="currentColor" opacity="0.85"/>
      </svg>
    </button>
  `;

  // Inject into the app-shell (not the map div itself, so it stays on top)
  document.getElementById('app-shell').appendChild(ctrl);

  document.getElementById('oaZoomIn').addEventListener('click',    () => map.zoomIn());
  document.getElementById('oaZoomOut').addEventListener('click',   () => map.zoomOut());
  document.getElementById('oaRecenter').addEventListener('click',  fitCoastalView);
}

// ─── County Choropleth ────────────────────────────────────────────────────────

function loadCountyLayer() {
  fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json')
    .then(r => r.json())
    .then(us => {
      const geojson = topojson.feature(us, us.objects.counties);
      countyLayer = L.geoJSON(geojson, {
        style: feature => styleCounty(feature),
        onEachFeature: onEachCounty
      }).addTo(map);
    })
    .catch(err => console.warn('Could not load county TopoJSON:', err));
}

function styleCounty(feature) {
  const fips = String(feature.id).padStart(5, '0');
  const isCoastal = !!COASTAL_COUNTIES[fips];

  if (!isCoastal) {
    return {
      fillColor: '#0a0f1e',
      fillOpacity: 0.55,
      color: '#111827',
      weight: 0.3,
      opacity: 0.4
    };
  }

  const score = getCountyScore(fips, currentSolution);
  const color = score !== null ? scoreToColor(score) : '#1a2a3a';

  const city = CITY_BY_FIPS[fips];
  const isSelected = city && city.id === selectedCityId;

  return {
    fillColor: color,
    fillOpacity: isSelected ? 0.88 : 0.78,
    color: isSelected ? '#2dd4bf' : '#0d1b2e',
    weight: isSelected ? 2.5 : 0.5,
    opacity: isSelected ? 1 : 0.7
  };
}

function onEachCounty(feature, layer) {
  const fips = String(feature.id).padStart(5, '0');
  const coastal = COASTAL_COUNTIES[fips];
  if (!coastal) return;

  layer.on({
    mouseover: e => highlightCounty(e, fips),
    mouseout:  e => resetCounty(e, fips),
    click:     () => {
      const city = CITY_BY_FIPS[fips];
      if (city) window.APP && window.APP.selectCity(city.id);
    }
  });
}

function highlightCounty(e, fips) {
  const layer   = e.target;
  const coastal = COASTAL_COUNTIES[fips];
  const score   = getCountyScore(fips, currentSolution);
  const city    = CITY_BY_FIPS[fips];

  layer.setStyle({ weight: 1.5, color: '#2dd4bf', fillOpacity: 0.92 });
  layer.bringToFront();

  const name = city ? city.name + ', ' + city.state : coastal.name;
  const scoreLabel = score !== null
    ? `<div class="tooltip-score">${score}</div><div class="tooltip-sol">/ 100 suitability</div>`
    : '';
  layer.bindTooltip(
    `<div class="tooltip-city">${name}</div>${scoreLabel}`,
    { className: 'map-tooltip', sticky: true, offset: [10, 0] }
  ).openTooltip();
}

function resetCounty(e) {
  if (countyLayer) countyLayer.resetStyle(e.target);
  e.target.closeTooltip();
}

// ─── City Markers ─────────────────────────────────────────────────────────────

function addCityMarkers() {
  cityMarkers.forEach(m => map.removeLayer(m));
  cityMarkers = [];

  CITIES.forEach(city => {
    const score  = city.solutionScores[currentSolution] || 50;
    const marker = createCityMarker(city, score);
    marker.addTo(map);
    cityMarkers.push(marker);
    marker.on('click', () => window.APP && window.APP.selectCity(city.id));
  });
}

function createCityMarker(city, score) {
  const bucket = scoreBucket(score);
  const color  = bucketColor(bucket);
  const size   = markerSize(score);

  const icon = L.divIcon({
    html: `<div class="city-marker-icon" style="
      width:${size}px;height:${size}px;
      border-color:${color};color:${color};
      box-shadow:0 0 0 ${Math.round(size*0.18)}px ${color}22,0 4px 16px rgba(0,0,0,0.5);
      font-size:${Math.max(9, size-14)}px;
    ">${score}</div>`,
    className: '',
    iconSize:   [size, size],
    iconAnchor: [size/2, size/2]
  });

  return L.marker([city.lat, city.lng], { icon, zIndexOffset: 500 });
}

function markerSize(score) {
  return Math.round(28 + (score / 100) * 16);
}

// ─── Solution Update ──────────────────────────────────────────────────────────

function updateMapSolution(solutionId) {
  currentSolution = solutionId;
  if (countyLayer) countyLayer.setStyle(feature => styleCounty(feature));
  addCityMarkers();
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function fitCoastalView() {
  map.flyTo([37.5, -96], 4, { duration: 1.2, easeLinearity: 0.4 });
}

function flyToCity(city) {
  map.flyTo([city.lat, city.lng], 9, { duration: 1.0, easeLinearity: 0.4 });
}

// ─── County Selection Highlight ───────────────────────────────────────────────

function highlightCityCounties(cityId) {
  selectedCityId = cityId;
  if (countyLayer) countyLayer.setStyle(feature => styleCounty(feature));
}

window.highlightCityCounties = highlightCityCounties;
