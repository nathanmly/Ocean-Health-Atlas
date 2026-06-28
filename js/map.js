// ─── Map Module ───────────────────────────────────────────────────────────────

let map = null;
let countyLayer = null;
let cityMarkers = [];
let currentSolution = 'living-shorelines';

// Called from app.js after DOM ready
function initMap() {
  map = L.map('map', {
    center: [37.5, -96],
    zoom: 4,
    zoomControl: true,
    minZoom: 3,
    maxZoom: 12,
    preferCanvas: false
  });

  // CartoDB dark matter tiles — no API key needed
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap contributors © CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Place zoom controls bottom-right
  map.zoomControl.setPosition('bottomright');

  // Load US counties TopoJSON and add choropleth
  loadCountyLayer();

  // Add city markers after a short delay (let tile load start first)
  setTimeout(addCityMarkers, 300);

  return map;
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
    .catch(err => {
      console.warn('Could not load county TopoJSON:', err);
    });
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

  return {
    fillColor: color,
    fillOpacity: 0.78,
    color: '#0d1b2e',
    weight: 0.5,
    opacity: 0.7
  };
}

function onEachCounty(feature, layer) {
  const fips = String(feature.id).padStart(5, '0');
  const coastal = COASTAL_COUNTIES[fips];
  if (!coastal) return;

  layer.on({
    mouseover: e => highlightCounty(e, fips),
    mouseout:  e => resetCounty(e, fips),
    click:     e => {
      const city = CITY_BY_FIPS[fips];
      if (city) window.APP && window.APP.selectCity(city.id);
    }
  });
}

function highlightCounty(e, fips) {
  const layer = e.target;
  const coastal = COASTAL_COUNTIES[fips];
  const score = getCountyScore(fips, currentSolution);
  const city = CITY_BY_FIPS[fips];

  layer.setStyle({
    weight: 1.5,
    color: '#2dd4bf',
    fillOpacity: 0.92
  });

  layer.bringToFront();

  // Show tooltip
  const name = city ? city.name + ', ' + city.state : coastal.name;
  const scoreLabel = score !== null ? `<div class="tooltip-score">${score}</div><div class="tooltip-sol">/ 100 suitability</div>` : '';
  layer.bindTooltip(
    `<div class="tooltip-city">${name}</div>${scoreLabel}`,
    { className: 'map-tooltip', sticky: true, offset: [10, 0] }
  ).openTooltip();
}

function resetCounty(e, fips) {
  if (countyLayer) {
    countyLayer.resetStyle(e.target);
  }
  e.target.closeTooltip();
}

// ─── City Markers ─────────────────────────────────────────────────────────────

function addCityMarkers() {
  // Clear existing
  cityMarkers.forEach(m => map.removeLayer(m));
  cityMarkers = [];

  CITIES.forEach(city => {
    const score = city.solutionScores[currentSolution] || 50;
    const marker = createCityMarker(city, score);
    marker.addTo(map);
    cityMarkers.push(marker);

    marker.on('click', () => {
      window.APP && window.APP.selectCity(city.id);
    });
  });
}

function createCityMarker(city, score) {
  const bucket = scoreBucket(score);
  const color  = bucketColor(bucket);
  const size   = markerSize(score);

  const iconHtml = `
    <div class="city-marker-icon" style="
      width:${size}px;
      height:${size}px;
      border-color:${color};
      color:${color};
      box-shadow: 0 0 0 ${Math.round(size*0.18)}px ${color}22, 0 4px 16px rgba(0,0,0,0.5);
      font-size:${Math.max(9, size - 14)}px;
    ">${score}</div>
  `;

  const icon = L.divIcon({
    html: iconHtml,
    className: '',
    iconSize:   [size, size],
    iconAnchor: [size/2, size/2]
  });

  return L.marker([city.lat, city.lng], { icon, zIndexOffset: 500 });
}

function markerSize(score) {
  return Math.round(28 + (score / 100) * 16);
}

// ─── Update Map for Solution ──────────────────────────────────────────────────

function updateMapSolution(solutionId) {
  currentSolution = solutionId;

  // Re-style counties
  if (countyLayer) {
    countyLayer.setStyle(feature => styleCounty(feature));
  }

  // Re-render city markers
  addCityMarkers();
}

// ─── Fit to coastal US ────────────────────────────────────────────────────────

function fitCoastalView() {
  map.flyTo([37.5, -96], 4, { duration: 1.2, easeLinearity: 0.4 });
}

// Fly to a specific city
function flyToCity(city) {
  map.flyTo([city.lat, city.lng], 9, { duration: 1.0, easeLinearity: 0.4 });
}
