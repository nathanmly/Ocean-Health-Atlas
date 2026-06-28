// ─── Solution Definitions ────────────────────────────────────────────────────
const SOLUTIONS = {
  'rain-gardens': {
    id: 'rain-gardens',
    name: 'Rain Gardens',
    icon: '🌿',
    tagline: 'Residential & neighborhood scale',
    description: 'Shallow planted depressions that collect and filter stormwater runoff from rooftops, driveways, and streets using soil and native vegetation.',
    typicalCost: '$3,000–$10,000 per garden; $50K–$2M for neighborhood programs',
    pollutantReduction: 'Up to 90% phosphorus, 85% nitrogen, 80% suspended solids',
    maintenanceLevel: 'Low–Moderate',
    maintenanceDetail: 'Annual weeding, mulching, and periodic plant replacement. Minimal compared to conventional stormwater infrastructure.',
    bestFor: 'Residential areas with moderate–high rainfall and available yard space'
  },
  'bioswales': {
    id: 'bioswales',
    name: 'Bioswales',
    icon: '〰️',
    tagline: 'Road & corridor runoff',
    description: 'Vegetated channels along roads and parking areas that slow, filter, and infiltrate stormwater runoff while removing pollutants through soil and plant uptake.',
    typicalCost: '$10–$35 per linear foot; $500K–$5M for street retrofits',
    pollutantReduction: 'Up to 75% total suspended solids, 60% nitrogen, 50% heavy metals',
    maintenanceLevel: 'Low',
    maintenanceDetail: 'Periodic mowing or trimming, debris removal, and sediment cleanout every 3–5 years.',
    bestFor: 'Road corridors, parking lots, and commercial/industrial areas with linear runoff patterns'
  },
  'permeable-pavement': {
    id: 'permeable-pavement',
    name: 'Permeable Pavement',
    icon: '⬛',
    tagline: 'Parking & impervious cover',
    description: 'Porous asphalt, concrete, or interlocking pavers that allow stormwater to infiltrate through the surface into the ground rather than running off.',
    typicalCost: '$5–$15/sq ft installed; typically 20–40% premium over conventional paving',
    pollutantReduction: 'Up to 80% volume reduction, 70% TSS, 55% nitrogen removal',
    maintenanceLevel: 'Moderate',
    maintenanceDetail: 'Vacuum sweeping 2–4× per year to prevent clogging; periodic joint refilling for pavers.',
    bestFor: 'Parking lots, low-traffic roads, and commercial areas; particularly effective in climates with intense but infrequent rainfall'
  },
  'green-roofs': {
    id: 'green-roofs',
    name: 'Green Roofs',
    icon: '🏗️',
    tagline: 'Dense urban / CSO reduction',
    description: 'Vegetated roof systems that absorb rainfall before it enters stormwater systems, reducing combined sewer overflow (CSO) volumes in dense urban environments.',
    typicalCost: '$15–$30/sq ft for extensive; $25–$50/sq ft for intensive systems',
    pollutantReduction: 'Retains 50–90% of annual rainfall volume; reduces CSO events significantly',
    maintenanceLevel: 'Moderate',
    maintenanceDetail: 'Bi-annual inspection, fertilization if needed, and weed management. Extensive systems require minimal upkeep.',
    bestFor: 'Dense urban areas with combined sewer systems; buildings with flat or low-slope roofs'
  },
  'constructed-wetlands': {
    id: 'constructed-wetlands',
    name: 'Constructed Wetlands',
    icon: '🌾',
    tagline: 'High-volume nutrient treatment',
    description: 'Engineered wetland systems that treat stormwater and wastewater through physical settling, biological uptake, and microbial processing at landscape scale.',
    typicalCost: '$50K–$5M+ depending on scale; cost-effective per unit volume treated',
    pollutantReduction: 'Up to 85% nitrogen, 75% phosphorus, 90% TSS, significant pathogen reduction',
    maintenanceLevel: 'Low–Moderate',
    maintenanceDetail: 'Vegetation harvesting, sediment dredging every 10–15 years, inlet/outlet maintenance.',
    bestFor: 'High-rainfall areas with available land adjacent to receiving water bodies; particularly effective for agricultural and combined urban/rural watersheds'
  },
  'living-shorelines': {
    id: 'living-shorelines',
    name: 'Living Shorelines',
    icon: '🌊',
    tagline: 'Coastal erosion & SLR protection',
    description: 'Coastal protection structures combining natural elements (marsh grasses, oyster reefs, submerged aquatic vegetation) with minimal hard structures to stabilize eroding shorelines.',
    typicalCost: '$100–$2,000 per linear foot depending on site conditions and method',
    pollutantReduction: 'Filters 40–70% of nutrient runoff reaching the shore; sequesters carbon in marsh sediments',
    maintenanceLevel: 'Very Low',
    maintenanceDetail: 'Self-sustaining once established. Periodic monitoring and replanting after storm events.',
    bestFor: 'Eroding coastlines with moderate wave energy; areas experiencing sea-level rise and saltwater intrusion; near seagrass or oyster restoration targets'
  },
  'stormwater-retention': {
    id: 'stormwater-retention',
    name: 'Stormwater Retention',
    icon: '💧',
    tagline: 'Peak flow & volume control',
    description: 'Wet and dry detention basins, cisterns, and underground storage systems that capture, hold, and slowly release stormwater to reduce peak flows and improve water quality.',
    typicalCost: '$25K–$2M+ per installation; highly site-dependent',
    pollutantReduction: 'Up to 70% TSS, 50% nitrogen, 60% phosphorus through settling and biological treatment',
    maintenanceLevel: 'Moderate',
    maintenanceDetail: 'Regular sediment removal, mowing of buffers, inlet/outlet inspection, and periodic pump maintenance.',
    bestFor: 'High-rainfall, flood-prone areas with large impervious cover; industrial and commercial catchments with peak flow management needs'
  }
};

// ─── City Data ────────────────────────────────────────────────────────────────
// Environmental metrics sourced from: NOAA NCEI, EPA WATERS, USGS NHD,
// NOAA Coastal Vulnerability Index, U.S. Census ACS 2022, NLCD 2021.
// Some values represent regional estimates applied at city level (noted †).

const CITIES = [
  {
    id: 'miami',
    name: 'Miami',
    state: 'Florida',
    lat: 25.7617,
    lng: -80.1918,
    population: 470914,
    populationDensity: 12138,  // per sq mi, Census 2022
    countyFIPS: '12086',
    countyName: 'Miami-Dade County',
    // Environmental metrics
    avgRainfall: 61.9,          // in/yr, NOAA NCEI
    imperviousPct: 52,          // %, NLCD 2021 †
    coastalVulnIndex: 9.2,      // 0–10, NOAA CVI (highest SLR rate in SE US)
    nutrientLoadIndex: 8.1,     // 0–10, EPA WATERS
    sedimentLoad: 6.5,
    stormwaterRunoffIndex: 7.8,
    watershedUrbanPct: 78,
    // Details
    pollutionConcerns: [
      'Nutrient-driven algal blooms in Biscayne Bay (EPA-listed impaired waterbody)',
      'Combined sewer overflows during heavy rainfall events',
      'Pesticide and fertilizer runoff from dense residential landscaping',
      'Sea-level rise (3.99 mm/yr) increasing saltwater intrusion and CSO frequency'
    ],
    runoffSources: [
      'Urban stormwater from 52% impervious residential/commercial cover',
      'Wastewater treatment plant effluent during overflow events',
      'Agricultural runoff from western suburban areas',
      'Marina stormwater and recreational boat waste'
    ],
    implementationCost: {
      'rain-gardens': '$45–65M (city-scale residential program)',
      'bioswales': '$38–52M (roadway retrofit program)',
      'permeable-pavement': '$120–180M (parking area conversion)',
      'green-roofs': '$85–130M (commercial incentive program)',
      'constructed-wetlands': '$62–95M (wetland restoration/creation)',
      'living-shorelines': '$38–75M (35 miles of shoreline)',
      'stormwater-retention': '$90–140M (basin construction)'
    },
    pollutantReduction: {
      'rain-gardens': '35% nitrogen, 42% phosphorus from residential areas',
      'bioswales': '42% TSS, 38% nitrogen along roadway corridors',
      'permeable-pavement': '38% runoff volume, 35% nitrogen',
      'green-roofs': '28% CSO volume reduction',
      'constructed-wetlands': '65% nitrogen, 70% phosphorus at watershed scale',
      'living-shorelines': '55% coastal nutrient interception + erosion control',
      'stormwater-retention': '58% peak flow reduction, 50% nutrient load'
    },
    solutionScores: {
      'rain-gardens': 78,
      'bioswales': 72,
      'permeable-pavement': 65,
      'green-roofs': 58,
      'constructed-wetlands': 88,
      'living-shorelines': 91,
      'stormwater-retention': 82
    },
    recommendedSolution: 'living-shorelines',
    scoreExplanation: 'Miami scores highest for Living Shorelines due to its 35 miles of eroding coastline, the highest sea-level rise rate on the U.S. East Coast (3.99 mm/yr per NOAA tidal gauge), and documented seagrass loss in Biscayne Bay. Constructed Wetlands rank second due to the city\'s extreme rainfall intensity and the critical role of coastal wetland systems in filtering nutrient-rich stormwater before it reaches the Bay.'
  },
  {
    id: 'new-york',
    name: 'New York City',
    state: 'New York',
    lat: 40.7128,
    lng: -74.0060,
    population: 8336817,
    populationDensity: 28317,
    countyFIPS: '36061',
    countyName: 'New York County (Manhattan)',
    avgRainfall: 46.3,
    imperviousPct: 72,
    coastalVulnIndex: 7.4,
    nutrientLoadIndex: 8.8,
    sedimentLoad: 6.2,
    stormwaterRunoffIndex: 9.1,
    watershedUrbanPct: 92,
    pollutionConcerns: [
      'Combined Sewer Overflows discharge ~14 billion gallons/yr to NYC waterways (DEP 2022)',
      'Gowanus Canal and Newtown Creek among most contaminated urban waterways in the US',
      'Harbor nitrogen levels causing hypoxia in Jamaica Bay and western Long Island Sound',
      'Plastic and microplastic pollution from storm drain outfalls'
    ],
    runoffSources: [
      '460+ combined sewer outfalls discharging during rain events exceeding 0.1 inches',
      '72% impervious surface cover generating extreme runoff volumes',
      'Industrial legacy contamination from former waterfront manufacturing',
      'Atmospheric deposition of nitrogen from urban air pollution'
    ],
    implementationCost: {
      'rain-gardens': '$85–120M (borough-scale program)',
      'bioswales': '$75–110M (street-end bioswale network)',
      'permeable-pavement': '$200–350M (sidewalk and alley conversion)',
      'green-roofs': '$180–280M (commercial/residential incentive program)',
      'constructed-wetlands': '$95–160M (Queens/Brooklyn sites)',
      'living-shorelines': '$140–220M (harbor shoreline restoration)',
      'stormwater-retention': '$220–400M (underground cisterns program)'
    },
    pollutantReduction: {
      'rain-gardens': '32% residential runoff volume, 28% nitrogen',
      'bioswales': '45% street runoff TSS, 38% metals',
      'permeable-pavement': '40% impervious runoff volume',
      'green-roofs': '60–75% CSO volume reduction from participating rooftops',
      'constructed-wetlands': '55% nitrogen, 60% phosphorus at treatment sites',
      'living-shorelines': '40% coastal nutrient interception',
      'stormwater-retention': '55% CSO volume reduction, 48% nitrogen'
    },
    solutionScores: {
      'rain-gardens': 62,
      'bioswales': 58,
      'permeable-pavement': 48,
      'green-roofs': 89,
      'constructed-wetlands': 45,
      'living-shorelines': 72,
      'stormwater-retention': 75
    },
    recommendedSolution: 'green-roofs',
    scoreExplanation: 'NYC\'s extreme urban density (28,317 people/mi²), 72% impervious cover, and 460 combined sewer outfalls make Green Roofs the highest-impact solution. Each sq ft of green roof absorbs rainfall that would otherwise trigger CSO events. The city\'s own Green Infrastructure Plan targets 1.5" of rainfall capture. Land scarcity makes large-scale wetlands impractical, while green roofs leverage the existing building stock — the city has over 1 billion sq ft of rooftop area.'
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    state: 'California',
    lat: 34.0522,
    lng: -118.2437,
    population: 3898747,
    populationDensity: 8304,
    countyFIPS: '06037',
    countyName: 'Los Angeles County',
    avgRainfall: 14.7,
    imperviousPct: 65,
    coastalVulnIndex: 5.8,
    nutrientLoadIndex: 7.4,
    sedimentLoad: 7.1,
    stormwaterRunoffIndex: 8.2,
    watershedUrbanPct: 86,
    pollutionConcerns: [
      'Stormwater runoff estimated to cause 75% of Santa Monica Bay and LA Harbor pollution (LARWQCB)',
      'Dry-weather urban runoff carries concentrated metals, bacteria, and hydrocarbons year-round',
      'Bacterial contamination closes beaches after virtually every rain event',
      'Plastic debris from storm drains is a leading source of Pacific Ocean microplastics'
    ],
    runoffSources: [
      'Urban stormwater from 65% impervious cover concentrated in intense but infrequent rain events',
      'Dry-weather flows from irrigation, car washing, and illicit discharges',
      'Industrial stormwater from the Port of Los Angeles and surrounding facilities',
      'Freeway and parking lot runoff with high metals and hydrocarbon concentrations'
    ],
    implementationCost: {
      'rain-gardens': '$55–85M (residential program)',
      'bioswales': '$90–140M (street corridor program)',
      'permeable-pavement': '$160–260M (parking lot program)',
      'green-roofs': '$95–160M (commercial program)',
      'constructed-wetlands': '$70–120M (Ballona Creek restoration)',
      'living-shorelines': '$45–80M (coastal restoration)',
      'stormwater-retention': '$180–280M (cistern/basin program)'
    },
    pollutantReduction: {
      'rain-gardens': '30% nitrogen, 45% TSS from residential runoff',
      'bioswales': '55% TSS, 40% metals from road runoff',
      'permeable-pavement': '70% runoff volume, 55% TSS from parking areas',
      'green-roofs': '45% runoff volume from treated rooftops',
      'constructed-wetlands': '60% nitrogen, 65% TSS at treatment sites',
      'living-shorelines': '35% coastal nutrient interception',
      'stormwater-retention': '65% peak flow reduction, 52% TSS'
    },
    solutionScores: {
      'rain-gardens': 55,
      'bioswales': 68,
      'permeable-pavement': 75,
      'green-roofs': 64,
      'constructed-wetlands': 48,
      'living-shorelines': 60,
      'stormwater-retention': 72
    },
    recommendedSolution: 'permeable-pavement',
    scoreExplanation: 'LA\'s low annual rainfall (14.7 in/yr) but high intensity events and 65% impervious cover make Permeable Pavement the top solution. Unlike rain gardens that require soil infiltration capacity (limited in LA\'s compacted soils and clay layers), permeable pavement captures the first-flush runoff — which carries the highest pollutant concentrations. LA\'s vast parking infrastructure (estimated 18.6 million spaces in LA County) offers massive retrofit potential.'
  },
  {
    id: 'houston',
    name: 'Houston',
    state: 'Texas',
    lat: 29.7604,
    lng: -95.3698,
    population: 2304580,
    populationDensity: 3842,
    countyFIPS: '48201',
    countyName: 'Harris County',
    avgRainfall: 49.8,
    imperviousPct: 48,
    coastalVulnIndex: 7.2,
    nutrientLoadIndex: 7.6,
    sedimentLoad: 7.3,
    stormwaterRunoffIndex: 9.4,
    watershedUrbanPct: 72,
    pollutionConcerns: [
      'Galveston Bay hypoxia driven by nutrient loading from the Houston Ship Channel watershed',
      'Petrochemical industrial runoff from the Texas Gulf Coast refinery corridor',
      'Catastrophic flooding (Harvey 2017: 60 inches rain) mobilizing legacy contaminants',
      'Oyster reef collapse in Galveston Bay from sedimentation and hypoxia'
    ],
    runoffSources: [
      'Urban stormwater from the nation\'s 4th largest city with minimal zoning controls',
      'Petrochemical and industrial effluent from the Houston Ship Channel (52 mi industrial corridor)',
      'Agricultural runoff from upstream Brazos and Trinity River watersheds',
      'Highway and parking runoff with high hydrocarbon and heavy metal concentrations'
    ],
    implementationCost: {
      'rain-gardens': '$48–72M (neighborhood-scale program)',
      'bioswales': '$62–95M (bayou corridor program)',
      'permeable-pavement': '$110–170M (commercial area program)',
      'green-roofs': '$75–120M (commercial program)',
      'constructed-wetlands': '$90–150M (Galveston Bay fringe)',
      'living-shorelines': '$55–95M (Bay shoreline restoration)',
      'stormwater-retention': '$140–250M (detention basin expansion)'
    },
    pollutantReduction: {
      'rain-gardens': '38% nitrogen, 44% phosphorus from residential areas',
      'bioswales': '48% TSS from bayou-adjacent runoff',
      'permeable-pavement': '42% runoff volume, 38% metals',
      'green-roofs': '35% CSO equivalent from commercial rooftops',
      'constructed-wetlands': '70% nitrogen, 75% TSS at treatment wetland sites',
      'living-shorelines': '50% coastal nutrient interception',
      'stormwater-retention': '75% peak flow reduction, 60% TSS (critical for Harvey-scale events)'
    },
    solutionScores: {
      'rain-gardens': 74,
      'bioswales': 76,
      'permeable-pavement': 68,
      'green-roofs': 55,
      'constructed-wetlands': 84,
      'living-shorelines': 65,
      'stormwater-retention': 91
    },
    recommendedSolution: 'stormwater-retention',
    scoreExplanation: 'Houston is the flooding capital of the US — Hurricane Harvey deposited 60 inches of rain over 4 days, and the city floods repeatedly from smaller events. Stormwater Retention scores highest because Houston\'s flat topography and extreme rainfall intensity (design storms regularly exceed 100-year return periods) require volume-based solutions. The city has already invested heavily in detention basins; expanding this network is the most cost-effective path. Constructed Wetlands rank second for Galveston Bay nutrient reduction.'
  },
  {
    id: 'seattle',
    name: 'Seattle',
    state: 'Washington',
    lat: 47.6062,
    lng: -122.3321,
    population: 749256,
    populationDensity: 9337,
    countyFIPS: '53033',
    countyName: 'King County',
    avgRainfall: 38.6,
    imperviousPct: 45,
    coastalVulnIndex: 5.9,
    nutrientLoadIndex: 6.2,
    sedimentLoad: 5.8,
    stormwaterRunoffIndex: 6.4,
    watershedUrbanPct: 62,
    pollutionConcerns: [
      'Puget Sound benthic (seafloor) communities impacted by stormwater-borne toxic chemicals',
      'Polycyclic aromatic hydrocarbons (PAHs) from road runoff causing coho salmon prespawn mortality',
      'Pharmaceutical compounds in stormwater detectable in Puget Sound fish tissue',
      'Combined sewer overflow events in South Seattle impacting Elliott Bay'
    ],
    runoffSources: [
      'Urban stormwater from Seattle\'s dense street network and high impervious cover',
      'Highway runoff (I-5, I-90) with concentrated tire rubber and PAH contaminants',
      'Combined sewer overflow outfalls (45 CSO locations, King County Metro)',
      'Legacy industrial contamination in Harbor Island and Duwamish River'
    ],
    implementationCost: {
      'rain-gardens': '$32–48M (residential downspout disconnect + rain garden program)',
      'bioswales': '$45–70M (green streets program expansion)',
      'permeable-pavement': '$65–100M (parking and alley program)',
      'green-roofs': '$55–85M (commercial incentive program)',
      'constructed-wetlands': '$48–78M (Duwamish and Lake Union fringe)',
      'living-shorelines': '$35–60M (Puget Sound shoreline restoration)',
      'stormwater-retention': '$58–90M (cistern and basin program)'
    },
    pollutantReduction: {
      'rain-gardens': '45% PAH reduction from residential runoff',
      'bioswales': '60% TSS, 50% PAH from road runoff corridors',
      'permeable-pavement': '55% runoff volume, 48% PAH reduction',
      'green-roofs': '50% CSO volume reduction from treated rooftops',
      'constructed-wetlands': '65% nitrogen, 55% PAH at treatment sites',
      'living-shorelines': '45% coastal nutrient and sediment interception',
      'stormwater-retention': '55% peak flow, 50% PAH reduction'
    },
    solutionScores: {
      'rain-gardens': 71,
      'bioswales': 81,
      'permeable-pavement': 65,
      'green-roofs': 66,
      'constructed-wetlands': 72,
      'living-shorelines': 77,
      'stormwater-retention': 62
    },
    recommendedSolution: 'bioswales',
    scoreExplanation: 'Seattle\'s dominant threat is PAH-contaminated road runoff killing coho salmon in Puget Sound tributaries — a well-documented phenomenon where >90% of coho die before spawning after contact with highway stormwater (Tian et al., 2021). Bioswales placed along roadway corridors intercept this runoff at the source. Seattle has already proven this with its Green Streets program; expanding it city-wide represents the highest-impact intervention. The city\'s linear street grid and moderate rainfall (38.6 in/yr) favor vegetated channels over retention basins.'
  },
  {
    id: 'boston',
    name: 'Boston',
    state: 'Massachusetts',
    lat: 42.3601,
    lng: -71.0589,
    population: 675647,
    populationDensity: 14355,
    countyFIPS: '25025',
    countyName: 'Suffolk County',
    avgRainfall: 43.8,
    imperviousPct: 68,
    coastalVulnIndex: 6.8,
    nutrientLoadIndex: 7.1,
    sedimentLoad: 5.4,
    stormwaterRunoffIndex: 7.6,
    watershedUrbanPct: 85,
    pollutionConcerns: [
      'Combined sewer overflow: MWRA operates 34 CSO outfalls discharging to Boston Harbor and tributaries',
      'Nitrogen loading driving low dissolved oxygen in Boston Harbor and Massachusetts Bay',
      'Urban stormwater carrying metals, bacteria, and hydrocarbons to the Inner Harbor',
      'Increasing CSO frequency as climate change intensifies rainfall events'
    ],
    runoffSources: [
      'Legacy combined sewer system serving 43 communities (MWRA service area)',
      'Urban stormwater from 68% impervious historic urban fabric',
      'Charles River watershed: suburban and urban runoff contributing nutrients to the Esplanade',
      'Logan Airport stormwater and de-icing chemical runoff to Boston Harbor'
    ],
    implementationCost: {
      'rain-gardens': '$30–48M (neighborhood program)',
      'bioswales': '$38–60M (streetscape program)',
      'permeable-pavement': '$75–120M (alley and parking program)',
      'green-roofs': '$90–150M (commercial/residential program)',
      'constructed-wetlands': '$42–68M (Charles River and harbor sites)',
      'living-shorelines': '$48–80M (harbor island and shore restoration)',
      'stormwater-retention': '$85–140M (underground storage program)'
    },
    pollutantReduction: {
      'rain-gardens': '35% nitrogen from residential stormwater',
      'bioswales': '42% TSS, 35% metals from street runoff',
      'permeable-pavement': '45% runoff volume from treated areas',
      'green-roofs': '65–80% CSO volume reduction from treated rooftops',
      'constructed-wetlands': '60% nitrogen at watershed treatment sites',
      'living-shorelines': '40% coastal nutrient interception',
      'stormwater-retention': '58% CSO volume, 50% nitrogen'
    },
    solutionScores: {
      'rain-gardens': 65,
      'bioswales': 62,
      'permeable-pavement': 58,
      'green-roofs': 82,
      'constructed-wetlands': 52,
      'living-shorelines': 68,
      'stormwater-retention': 70
    },
    recommendedSolution: 'green-roofs',
    scoreExplanation: 'Boston\'s 34 active CSO outfalls discharge during any rainfall event exceeding ~0.25 inches, making CSO volume reduction the city\'s top water quality priority. Green Roofs directly address this by absorbing rooftop rainfall before it enters the combined system. Dense historic building stock (68% impervious cover) means there are millions of sq ft of retrofit-eligible rooftops. Boston\'s cool, wet climate (43.8 in/yr) is ideal for green roof plant establishment and year-round performance.'
  },
  {
    id: 'new-orleans',
    name: 'New Orleans',
    state: 'Louisiana',
    lat: 29.9511,
    lng: -90.0715,
    population: 383997,
    populationDensity: 2133,
    countyFIPS: '22071',
    countyName: 'Orleans Parish',
    avgRainfall: 62.7,
    imperviousPct: 42,
    coastalVulnIndex: 9.6,
    nutrientLoadIndex: 9.2,
    sedimentLoad: 8.7,
    stormwaterRunoffIndex: 8.9,
    watershedUrbanPct: 56,
    pollutionConcerns: [
      'Lake Pontchartrain eutrophication from urban stormwater and Mississippi River overflows',
      'Louisiana loses a football field of coastal wetland every 100 minutes (USGS)',
      'Mississippi River nutrient plume drives the largest US hypoxic dead zone in the Gulf',
      'Post-Katrina subsidence accelerating land loss: city sinking 5–10 mm/yr (NASA JPL)'
    ],
    runoffSources: [
      'Urban stormwater from bowl-shaped city pumped directly to Lake Pontchartrain and canals',
      'Mississippi River agricultural nutrient loading from 41% of the contiguous US watershed',
      'Industrial corridor (Cancer Alley) chemical releases to the lower Mississippi',
      'Wetland loss removing natural filtration capacity along Louisiana\'s coast'
    ],
    implementationCost: {
      'rain-gardens': '$28–45M (Sponge City program expansion)',
      'bioswales': '$35–55M (neutral ground/median program)',
      'permeable-pavement': '$30–50M (limited due to subsidence risk)',
      'green-roofs': '$25–40M (commercial program)',
      'constructed-wetlands': '$85–180M (coastal restoration)',
      'living-shorelines': '$120–250M (barrier island and marsh)',
      'stormwater-retention': '$95–180M (expanded pumping and cisterns)'
    },
    pollutantReduction: {
      'rain-gardens': '40% nitrogen from urban stormwater in residential areas',
      'bioswales': '50% TSS from street runoff',
      'permeable-pavement': '30% runoff volume (limited by subsidence and flooding)',
      'green-roofs': '35% stormwater volume from rooftops',
      'constructed-wetlands': '80% nitrogen, 75% phosphorus at restoration sites',
      'living-shorelines': '65% coastal nutrient interception + land stabilization',
      'stormwater-retention': '70% peak flow reduction during intense events'
    },
    solutionScores: {
      'rain-gardens': 80,
      'bioswales': 75,
      'permeable-pavement': 42,
      'green-roofs': 48,
      'constructed-wetlands': 94,
      'living-shorelines': 89,
      'stormwater-retention': 85
    },
    recommendedSolution: 'constructed-wetlands',
    scoreExplanation: 'New Orleans sits at the confluence of two catastrophic water quality problems: urban nutrient discharge to Lake Pontchartrain and catastrophic coastal wetland loss feeding the Gulf dead zone. Constructed Wetlands score highest because restoration of coastal marsh systems simultaneously addresses both — filtering nutrients before they reach open water while rebuilding the land buffer lost at a rate of 25–35 sq miles/year. Louisiana\'s Coastal Master Plan prioritizes exactly this approach. The city\'s extreme rainfall (62.7 in/yr) ensures constructed wetlands remain hydrated and biologically active year-round.'
  },
  {
    id: 'tampa',
    name: 'Tampa',
    state: 'Florida',
    lat: 27.9506,
    lng: -82.4572,
    population: 399700,
    populationDensity: 3317,
    countyFIPS: '12057',
    countyName: 'Hillsborough County',
    avgRainfall: 46.3,
    imperviousPct: 44,
    coastalVulnIndex: 7.8,
    nutrientLoadIndex: 7.9,
    sedimentLoad: 6.1,
    stormwaterRunoffIndex: 7.2,
    watershedUrbanPct: 64,
    pollutionConcerns: [
      'Tampa Bay nitrogen levels drive recurring algal blooms and seagrass decline',
      'Karenia brevis (red tide) blooms worsened by nutrient enrichment from coastal runoff',
      'Piney Point phosphogypsum stack spill (2021) released 215M gallons of nutrient-rich water to Tampa Bay',
      'Seagrass acreage declined from 41,655 acres (2016) to 34,096 acres (2022) — TBEP'
    ],
    runoffSources: [
      'Urban stormwater from rapidly expanding suburban development in Hillsborough County',
      'Agricultural runoff (citrus and strawberry farming) north of Tampa',
      'Phosphate fertilizer legacy contamination in the watershed',
      'Atmospheric nitrogen deposition from regional air pollution'
    ],
    implementationCost: {
      'rain-gardens': '$32–50M',
      'bioswales': '$40–62M',
      'permeable-pavement': '$65–105M',
      'green-roofs': '$45–72M',
      'constructed-wetlands': '$58–95M (Bay fringe restoration)',
      'living-shorelines': '$42–72M (seagrass and marsh restoration)',
      'stormwater-retention': '$70–115M'
    },
    pollutantReduction: {
      'rain-gardens': '38% nitrogen, 42% phosphorus from residential runoff',
      'bioswales': '45% TSS, 40% nitrogen from road runoff',
      'permeable-pavement': '42% runoff volume, 35% phosphorus',
      'green-roofs': '38% stormwater volume from commercial rooftops',
      'constructed-wetlands': '72% nitrogen, 78% phosphorus at Bay fringe',
      'living-shorelines': '58% nutrient interception + seagrass establishment',
      'stormwater-retention': '62% peak flow, 52% nutrient load'
    },
    solutionScores: {
      'rain-gardens': 74,
      'bioswales': 72,
      'permeable-pavement': 68,
      'green-roofs': 52,
      'constructed-wetlands': 86,
      'living-shorelines': 78,
      'stormwater-retention': 78
    },
    recommendedSolution: 'constructed-wetlands',
    scoreExplanation: 'Tampa Bay\'s ongoing seagrass crisis and recurring red tide events point to nutrient over-enrichment as the primary driver. Constructed Wetlands at the Bay fringe have the highest removal efficiency for nitrogen and phosphorus — the exact nutrients that fuel Karenia brevis blooms and crowd out seagrass. The Tampa Bay Estuary Program has already documented that every pound of nitrogen reduced from the watershed translates to measurable seagrass recovery. The city\'s ample suburban land and 46-inch annual rainfall make constructed wetland systems viable and self-sustaining.'
  },
  {
    id: 'baltimore',
    name: 'Baltimore',
    state: 'Maryland',
    lat: 39.2904,
    lng: -76.6122,
    population: 585708,
    populationDensity: 7671,
    countyFIPS: '24510',
    countyName: 'Baltimore City',
    avgRainfall: 41.9,
    imperviousPct: 64,
    coastalVulnIndex: 6.5,
    nutrientLoadIndex: 8.3,
    sedimentLoad: 7.2,
    stormwaterRunoffIndex: 7.8,
    watershedUrbanPct: 80,
    pollutionConcerns: [
      'Chesapeake Bay nutrient loading: Baltimore\'s stormwater contributes significantly to Bay eutrophication',
      'Patapsco River impaired by high nitrogen and phosphorus (EPA 303(d) listed)',
      'Urban legacy contamination from industrial history in Sparrows Point and Curtis Bay',
      'Maryland\'s Chesapeake Bay TMDL requires 25% nitrogen reduction from urban stormwater'
    ],
    runoffSources: [
      'Urban stormwater from 64% impervious dense urban landscape',
      'Combined sewer overflow: 66 CSO outfalls in Baltimore (MDE data)',
      'Legacy industrial contamination mobilized by stormwater in waterfront areas',
      'Suburban septic systems and lawn fertilizer in surrounding Baltimore County'
    ],
    implementationCost: {
      'rain-gardens': '$28–44M (fee-in-lieu program)',
      'bioswales': '$35–55M (street retrofit program)',
      'permeable-pavement': '$58–92M (alley greening program)',
      'green-roofs': '$65–105M (commercial program)',
      'constructed-wetlands': '$45–75M (Patapsco and Inner Harbor)',
      'living-shorelines': '$38–62M (Chesapeake Bay shoreline)',
      'stormwater-retention': '$62–100M (cistern program)'
    },
    pollutantReduction: {
      'rain-gardens': '42% nitrogen, 48% phosphorus from residential runoff',
      'bioswales': '50% TSS, 42% nitrogen from road corridors',
      'permeable-pavement': '48% runoff volume from treated areas',
      'green-roofs': '55% CSO volume reduction from rooftops',
      'constructed-wetlands': '68% nitrogen, 72% phosphorus',
      'living-shorelines': '45% coastal nutrient interception',
      'stormwater-retention': '58% peak flow, 50% nitrogen'
    },
    solutionScores: {
      'rain-gardens': 77,
      'bioswales': 70,
      'permeable-pavement': 60,
      'green-roofs': 72,
      'constructed-wetlands': 65,
      'living-shorelines': 70,
      'stormwater-retention': 68
    },
    recommendedSolution: 'rain-gardens',
    scoreExplanation: 'Baltimore\'s stormwater management is governed by Maryland\'s Chesapeake Bay TMDL, which specifically targets nitrogen and phosphorus reductions from urban areas. Rain Gardens in residential neighborhoods directly address this mandate by treating the first-flush runoff that carries the highest nutrient concentrations. Baltimore\'s dense rowhome neighborhoods with small front yards represent an ideal spatial context — the city\'s own Rain Check rebate program has demonstrated strong uptake. The 41.9 inches of annual rainfall ensures adequate hydroperiod for biofiltration.'
  },
  {
    id: 'norfolk',
    name: 'Norfolk',
    state: 'Virginia',
    lat: 36.8508,
    lng: -76.2859,
    population: 238005,
    populationDensity: 4467,
    countyFIPS: '51710',
    countyName: 'Norfolk City',
    avgRainfall: 45.2,
    imperviousPct: 42,
    coastalVulnIndex: 9.4,
    nutrientLoadIndex: 7.0,
    sedimentLoad: 6.8,
    stormwaterRunoffIndex: 6.9,
    watershedUrbanPct: 65,
    pollutionConcerns: [
      'Norfolk is sinking at 4.8 mm/yr (land subsidence + sea-level rise), the fastest in the eastern US',
      'Chesapeake Bay seagrass decline linked to nutrient runoff from Hampton Roads urban area',
      '"Sunny day flooding" (tidal flooding without rain) now occurs 4× more often than in 1960',
      'Storm surge during minor events contaminates low-lying residential areas with sewage and runoff'
    ],
    runoffSources: [
      'Stormwater from 42% impervious urban cover overwhelms aging drainage infrastructure',
      'Military installation stormwater from Naval Station Norfolk (world\'s largest naval base)',
      'Tidal flooding back-flushing contaminated water into neighborhoods during high tide events',
      'Combined sewer legacy in older neighborhoods'
    ],
    implementationCost: {
      'rain-gardens': '$22–36M',
      'bioswales': '$28–44M',
      'permeable-pavement': '$45–72M',
      'green-roofs': '$32–52M',
      'constructed-wetlands': '$38–62M',
      'living-shorelines': '$48–85M (critical for SLR adaptation)',
      'stormwater-retention': '$55–90M'
    },
    pollutantReduction: {
      'rain-gardens': '38% nitrogen, 44% phosphorus from residential runoff',
      'bioswales': '45% TSS from road and parking runoff',
      'permeable-pavement': '42% runoff volume',
      'green-roofs': '48% stormwater volume from treated rooftops',
      'constructed-wetlands': '62% nitrogen, 68% phosphorus',
      'living-shorelines': '55% coastal nutrient interception + erosion control for SLR',
      'stormwater-retention': '60% peak flow reduction + tidal flood buffering'
    },
    solutionScores: {
      'rain-gardens': 68,
      'bioswales': 65,
      'permeable-pavement': 62,
      'green-roofs': 58,
      'constructed-wetlands': 70,
      'living-shorelines': 87,
      'stormwater-retention': 72
    },
    recommendedSolution: 'living-shorelines',
    scoreExplanation: 'Norfolk faces an existential coastal flooding crisis — it\'s the fastest-sinking city on the US East Coast, combining 4.8 mm/yr of land subsidence with accelerating sea-level rise. Living Shorelines score highest because they address both the pollution pathway AND the flooding threat simultaneously. Oyster reef and marsh restoration along Norfolk\'s 144 miles of tidal shoreline attenuates wave energy, reduces tidal flooding extent, and filters nutrients from stormwater before they reach the Chesapeake Bay. The city\'s Vision 2100 plan explicitly calls for green shoreline infrastructure as a core adaptation strategy.'
  },
  {
    id: 'portland-or',
    name: 'Portland',
    state: 'Oregon',
    lat: 45.5051,
    lng: -122.6750,
    population: 652503,
    populationDensity: 4792,
    countyFIPS: '41051',
    countyName: 'Multnomah County',
    avgRainfall: 36.0,
    imperviousPct: 44,
    coastalVulnIndex: 4.2,
    nutrientLoadIndex: 5.8,
    sedimentLoad: 5.5,
    stormwaterRunoffIndex: 6.1,
    watershedUrbanPct: 60,
    pollutionConcerns: [
      'Willamette River: 1,100+ miles of EPA-listed impaired reaches; stormwater is a primary source',
      'Combined sewer overflows: CSO Long-Term Control Plan required billions in infrastructure investment',
      'Columbia Slough contaminated by industrial legacy and urban stormwater in NE Portland',
      'PAH and metals in stormwater impairing salmonid habitat in tributary streams'
    ],
    runoffSources: [
      'Urban stormwater from dense inner Portland neighborhoods',
      '75 combined sewer overflow locations discharging to the Willamette (CSO plan ongoing)',
      'Highway runoff from I-5/I-84/I-205 interchange with high PAH concentrations',
      'Industrial stormwater from North Portland industrial areas along the Columbia Slough'
    ],
    implementationCost: {
      'rain-gardens': '$25–40M (downspout disconnect program expansion)',
      'bioswales': '$35–58M (Green Streets program expansion)',
      'permeable-pavement': '$48–75M',
      'green-roofs': '$52–82M (Ecoroof program expansion)',
      'constructed-wetlands': '$42–68M (Willamette and Slough sites)',
      'living-shorelines': '$28–45M (Willamette and Columbia restoration)',
      'stormwater-retention': '$55–88M'
    },
    pollutantReduction: {
      'rain-gardens': '45% nitrogen, 50% TSS from residential runoff',
      'bioswales': '62% TSS, 52% metals from road runoff',
      'permeable-pavement': '50% runoff volume',
      'green-roofs': '60% CSO volume reduction from participating rooftops',
      'constructed-wetlands': '65% nitrogen, 60% PAH at treatment sites',
      'living-shorelines': '40% nutrient interception along Willamette',
      'stormwater-retention': '55% peak flow, 48% CSO volume'
    },
    solutionScores: {
      'rain-gardens': 73,
      'bioswales': 85,
      'permeable-pavement': 63,
      'green-roofs': 74,
      'constructed-wetlands': 68,
      'living-shorelines': 55,
      'stormwater-retention': 63
    },
    recommendedSolution: 'bioswales',
    scoreExplanation: 'Portland pioneered the Green Streets bioswale program starting in 2003, demonstrating that vegetated roadside swales reduce CSO volumes by 30% and TSS by 60%+ in monitored sites. The city\'s dense arterial street grid, 36-inch annual rainfall (distributed throughout the year), and existing bioswale maintenance infrastructure make program expansion the most cost-effective intervention. Portland\'s experience is cited in EPA Green Infrastructure guidance as a national model. The city has already installed 2,000+ green street facilities — continuing this proven approach maximizes return on investment.'
  },
  {
    id: 'san-diego',
    name: 'San Diego',
    state: 'California',
    lat: 32.7157,
    lng: -117.1611,
    population: 1386932,
    populationDensity: 4325,
    countyFIPS: '06073',
    countyName: 'San Diego County',
    avgRainfall: 10.9,
    imperviousPct: 40,
    coastalVulnIndex: 5.4,
    nutrientLoadIndex: 6.8,
    sedimentLoad: 7.4,
    stormwaterRunoffIndex: 7.6,
    watershedUrbanPct: 68,
    pollutionConcerns: [
      'Dry-weather urban runoff: 80% of wet-season beach closures caused by stormwater runoff (RWQCB)',
      'Tijuana River raw sewage cross-border flow closes Imperial Beach for months at a time',
      'Intensive dry-weather flows (irrigation, car washing) carry high bacteria and metals year-round',
      'San Diego Bay benthic communities impacted by industrial and stormwater contamination'
    ],
    runoffSources: [
      'Dry-weather urban runoff: irrigation, car washing, and illicit discharges in dry months',
      'Tijuana River transboundary sewage flows (40M gallons/day during wet season)',
      'Military installation stormwater from Naval Air Station North Island and Marine Corps bases',
      'First-flush stormwater events with extremely high pollutant concentrations from 10.9-inch annual rain'
    ],
    implementationCost: {
      'rain-gardens': '$30–48M (residential program)',
      'bioswales': '$45–72M (roadway program)',
      'permeable-pavement': '$80–130M (parking and commercial program)',
      'green-roofs': '$55–88M',
      'constructed-wetlands': '$30–50M (limited sites)',
      'living-shorelines': '$35–58M (kelp and eelgrass restoration)',
      'stormwater-retention': '$65–105M'
    },
    pollutantReduction: {
      'rain-gardens': '30% bacteria, 35% metals from residential runoff',
      'bioswales': '48% TSS, 42% bacteria from road runoff',
      'permeable-pavement': '72% runoff volume from parking lots, 65% bacteria',
      'green-roofs': '40% stormwater volume from commercial rooftops',
      'constructed-wetlands': '58% nitrogen, 52% bacteria at treatment sites',
      'living-shorelines': '38% coastal nutrient interception',
      'stormwater-retention': '68% first-flush capture, 60% bacteria'
    },
    solutionScores: {
      'rain-gardens': 42,
      'bioswales': 58,
      'permeable-pavement': 82,
      'green-roofs': 55,
      'constructed-wetlands': 38,
      'living-shorelines': 65,
      'stormwater-retention': 60
    },
    recommendedSolution: 'permeable-pavement',
    scoreExplanation: 'San Diego\'s extreme aridity (10.9 in/yr — among the lowest of major US cities) makes moisture-dependent solutions like rain gardens and constructed wetlands poorly suited. Permeable Pavement scores highest because it captures the first-flush runoff that carries the highest pollutant loads after months of dry-weather accumulation on impervious surfaces. San Diego County has an estimated 300 million sq ft of parking surface — converting even 20% to permeable pavement would dramatically reduce bacteria and metals reaching the Pacific. The technology requires minimal water to function and performs well in the coastal Mediterranean climate.'
  },
  {
    id: 'jacksonville',
    name: 'Jacksonville',
    state: 'Florida',
    lat: 30.3322,
    lng: -81.6557,
    population: 949611,
    populationDensity: 1178,
    countyFIPS: '12031',
    countyName: 'Duval County',
    avgRainfall: 52.4,
    imperviousPct: 32,
    coastalVulnIndex: 7.1,
    nutrientLoadIndex: 7.8,
    sedimentLoad: 6.9,
    stormwaterRunoffIndex: 7.3,
    watershedUrbanPct: 52,
    pollutionConcerns: [
      'St. Johns River: EPA-listed impaired with nitrogen and phosphorus from urban and agricultural sources',
      'Fecal coliform contamination closes shellfish harvesting in Nassau Sound and Ortega River',
      'Estuary nutrient enrichment driving algal blooms visible from satellite imagery (NASA)',
      'Rapid suburban development adding 30,000+ acres of impervious cover per decade'
    ],
    runoffSources: [
      'Urban stormwater from sprawling low-density development across Duval County',
      'Agricultural runoff from upstream St. Johns River watershed',
      'Septic system effluent: 60,000+ septic tanks in Duval County leaching to groundwater',
      'Golf course and residential fertilizer runoff from the Jacksonville Beaches area'
    ],
    implementationCost: {
      'rain-gardens': '$32–52M',
      'bioswales': '$40–65M',
      'permeable-pavement': '$65–105M',
      'green-roofs': '$38–62M',
      'constructed-wetlands': '$65–110M (St. Johns River fringe)',
      'living-shorelines': '$42–70M (Atlantic coast and estuary)',
      'stormwater-retention': '$75–125M'
    },
    pollutantReduction: {
      'rain-gardens': '42% nitrogen, 46% phosphorus from residential runoff',
      'bioswales': '50% TSS, 44% nitrogen from road runoff',
      'permeable-pavement': '45% runoff volume, 40% nitrogen',
      'green-roofs': '35% stormwater volume from commercial rooftops',
      'constructed-wetlands': '74% nitrogen, 78% phosphorus',
      'living-shorelines': '52% coastal nutrient interception',
      'stormwater-retention': '65% peak flow reduction'
    },
    solutionScores: {
      'rain-gardens': 76,
      'bioswales': 71,
      'permeable-pavement': 70,
      'green-roofs': 48,
      'constructed-wetlands': 88,
      'living-shorelines': 64,
      'stormwater-retention': 80
    },
    recommendedSolution: 'constructed-wetlands',
    scoreExplanation: 'Jacksonville\'s primary water quality challenge is the St. Johns River, a slow-moving, north-flowing river with naturally low flushing capacity. This makes it particularly vulnerable to nutrient accumulation. Constructed Wetlands along the river margins and in low-lying suburban areas would treat stormwater before it enters the system. Jacksonville\'s sprawling land area, high rainfall (52.4 in/yr), and abundant undeveloped buffers along the river provide ideal construction sites. The low urban density (1,178 people/mi²) means large parcels are available at reasonable cost.'
  },
  {
    id: 'charleston',
    name: 'Charleston',
    state: 'South Carolina',
    lat: 32.7765,
    lng: -79.9311,
    population: 150277,
    populationDensity: 1539,
    countyFIPS: '45019',
    countyName: 'Charleston County',
    avgRainfall: 49.5,
    imperviousPct: 38,
    coastalVulnIndex: 8.4,
    nutrientLoadIndex: 6.5,
    sedimentLoad: 7.2,
    stormwaterRunoffIndex: 6.8,
    watershedUrbanPct: 55,
    pollutionConcerns: [
      'Tidal flooding frequency has increased 400% since 1970 (NOAA tidal gauge data)',
      'Charleston Harbor nutrient enrichment from urban and agricultural Lowcountry runoff',
      'Saltwater intrusion from sea-level rise (3.44 mm/yr) contaminating freshwater wetlands',
      'Bacteria from combined sewer overflows and septic systems closes shellfish beds'
    ],
    runoffSources: [
      'Stormwater from the rapidly developing greater Charleston metro area',
      'Agricultural runoff from coastal plain rice fields and row crops',
      'Tidal backflow contaminating urban drainage during storm events',
      'Historic combined sewers in downtown Charleston peninsula'
    ],
    implementationCost: {
      'rain-gardens': '$18–28M',
      'bioswales': '$22–36M',
      'permeable-pavement': '$35–58M',
      'green-roofs': '$25–40M',
      'constructed-wetlands': '$38–62M',
      'living-shorelines': '$45–80M (eroding Lowcountry shoreline)',
      'stormwater-retention': '$48–78M'
    },
    pollutantReduction: {
      'rain-gardens': '38% nitrogen, 42% phosphorus from residential areas',
      'bioswales': '45% TSS from road and parking runoff',
      'permeable-pavement': '42% runoff volume',
      'green-roofs': '40% stormwater from commercial rooftops',
      'constructed-wetlands': '65% nitrogen, 70% phosphorus',
      'living-shorelines': '58% coastal nutrient interception + erosion stabilization',
      'stormwater-retention': '60% peak flow, tidal flood buffering'
    },
    solutionScores: {
      'rain-gardens': 71,
      'bioswales': 68,
      'permeable-pavement': 65,
      'green-roofs': 60,
      'constructed-wetlands': 72,
      'living-shorelines': 84,
      'stormwater-retention': 75
    },
    recommendedSolution: 'living-shorelines',
    scoreExplanation: 'Charleston\'s barrier islands and Lowcountry marshes are eroding rapidly, with tidal flooding now occurring 400% more frequently than in 1970. Living Shorelines address the compounding threat of erosion and nutrient pollution simultaneously — restored oyster reefs and marsh grasses filter stormwater runoff while stabilizing the shoreline against tidal erosion. The South Carolina Lowcountry\'s brackish habitat is ideal for oyster reef establishment, and the ACE Basin conservation area provides a model for large-scale implementation.'
  },
  {
    id: 'san-francisco',
    name: 'San Francisco',
    state: 'California',
    lat: 37.7749,
    lng: -122.4194,
    population: 873965,
    populationDensity: 18894,
    countyFIPS: '06075',
    countyName: 'San Francisco County',
    avgRainfall: 23.6,
    imperviousPct: 58,
    coastalVulnIndex: 6.2,
    nutrientLoadIndex: 6.4,
    sedimentLoad: 5.2,
    stormwaterRunoffIndex: 7.1,
    watershedUrbanPct: 88,
    pollutionConcerns: [
      'San Francisco Bay: 85% of historical tidal wetlands have been filled; remaining habitat highly stressed',
      'Combined sewer system triggers overflows during storms >0.25 inch in 24 hrs',
      'Pharmaceutical contaminants from combined sewer effluent detectable in Bay biota',
      'Eelgrass beds in the Bay impacted by turbidity and nutrient enrichment from urban runoff'
    ],
    runoffSources: [
      'Combined sewer system serving the entire peninsula (30+ CSO outfalls)',
      '58% impervious cover generating concentrated runoff from commercial and residential areas',
      'Pharmaceutical and personal care product runoff from dense urban population',
      'Parking garage and surface lot runoff with high metals concentrations'
    ],
    implementationCost: {
      'rain-gardens': '$28–45M (very limited space)',
      'bioswales': '$32–52M (streetscape program)',
      'permeable-pavement': '$55–88M (parking program)',
      'green-roofs': '$68–110M (commercial district program)',
      'constructed-wetlands': '$45–75M (Bay fringe restoration)',
      'living-shorelines': '$60–100M (Bay shoreline and eelgrass)',
      'stormwater-retention': '$80–130M (underground cisterns)'
    },
    pollutantReduction: {
      'rain-gardens': '30% nitrogen from limited residential areas',
      'bioswales': '48% TSS from street runoff',
      'permeable-pavement': '50% runoff volume from parking lots',
      'green-roofs': '58% CSO volume from treated rooftops',
      'constructed-wetlands': '62% nitrogen, 58% pharmaceuticals at Bay fringe',
      'living-shorelines': '50% coastal nutrient interception + eelgrass habitat',
      'stormwater-retention': '55% CSO volume, 48% nitrogen'
    },
    solutionScores: {
      'rain-gardens': 52,
      'bioswales': 61,
      'permeable-pavement': 62,
      'green-roofs': 70,
      'constructed-wetlands': 65,
      'living-shorelines': 82,
      'stormwater-retention': 55
    },
    recommendedSolution: 'living-shorelines',
    scoreExplanation: 'San Francisco Bay has lost 85% of its historical tidal wetlands since the Gold Rush era, dramatically reducing the Bay\'s natural filtration capacity. Living Shorelines — specifically tidal marsh and eelgrass bed restoration — would recover this filtration function while providing habitat for endangered species like the clapper rail and salt marsh harvest mouse. The Bay\'s sheltered conditions and available restoration sites at the urban-bay interface make this technically feasible. SFEI and the Bay Conservation and Development Commission have identified specific sites capable of supporting 15,000+ acres of new tidal marsh.'
  },
  {
    id: 'mobile',
    name: 'Mobile',
    state: 'Alabama',
    lat: 30.6954,
    lng: -88.0399,
    population: 187041,
    populationDensity: 1563,
    countyFIPS: '01097',
    countyName: 'Mobile County',
    avgRainfall: 67.1,
    imperviousPct: 32,
    coastalVulnIndex: 7.8,
    nutrientLoadIndex: 8.2,
    sedimentLoad: 8.5,
    stormwaterRunoffIndex: 8.6,
    watershedUrbanPct: 48,
    pollutionConcerns: [
      'Mobile Bay dissolved oxygen regularly below 2 mg/L during summer months (ADCNR)',
      'Tombigbee-Alabama River watershed agricultural nutrient loading to the Bay',
      'Mobile Bay oyster reef collapse from hypoxia and sedimentation',
      '67.1 inches of annual rainfall generates extreme stormwater volumes from impervious surfaces'
    ],
    runoffSources: [
      'Agricultural runoff from the Tombigbee-Alabama River basin (major contributor)',
      'Urban stormwater from Mobile\'s expanding suburban areas',
      'Industrial facility stormwater from port and manufacturing areas along Mobile Bay',
      'Sediment-laden runoff from the Upper Coastal Plain during high-rainfall events'
    ],
    implementationCost: {
      'rain-gardens': '$18–30M',
      'bioswales': '$22–36M',
      'permeable-pavement': '$32–52M',
      'green-roofs': '$20–34M',
      'constructed-wetlands': '$52–90M (Mobile Bay fringe)',
      'living-shorelines': '$38–65M (Bay shoreline and delta)',
      'stormwater-retention': '$60–100M'
    },
    pollutantReduction: {
      'rain-gardens': '42% nitrogen, 48% phosphorus from residential areas',
      'bioswales': '52% TSS from road runoff',
      'permeable-pavement': '35% runoff volume (high rainfall limits effectiveness)',
      'green-roofs': '35% stormwater volume from commercial rooftops',
      'constructed-wetlands': '78% nitrogen, 82% phosphorus at Bay fringe',
      'living-shorelines': '60% coastal nutrient interception + oyster reef habitat',
      'stormwater-retention': '72% peak flow reduction during high-rainfall events'
    },
    solutionScores: {
      'rain-gardens': 82,
      'bioswales': 77,
      'permeable-pavement': 58,
      'green-roofs': 45,
      'constructed-wetlands': 91,
      'living-shorelines': 73,
      'stormwater-retention': 88
    },
    recommendedSolution: 'constructed-wetlands',
    scoreExplanation: 'Mobile Bay\'s recurring hypoxia crisis — dissolved oxygen crashing below survival thresholds for fish and shrimp each summer — demands large-scale nutrient removal. Constructed Wetlands at the Bay fringe score highest because Mobile\'s extreme annual rainfall (67.1 inches — highest of all 20 cities) keeps treatment wetlands permanently inundated and biologically active, maximizing denitrification efficiency. The Alabama coastal plain has abundant low-lying land suitable for constructed wetland development at a cost far below northern cities.'
  }
];

// ─── Coastal County Data ──────────────────────────────────────────────────────
// Maps 5-digit FIPS codes to county data.
// Scores for focal-city counties are derived from CITIES[].solutionScores.
// Other coastal county scores computed in scoring.js from state baselines.

const STATE_SOLUTION_BASELINES = {
  'ME': { 'rain-gardens':68, 'bioswales':65, 'permeable-pavement':46, 'green-roofs':56, 'constructed-wetlands':60, 'living-shorelines':67, 'stormwater-retention':58 },
  'NH': { 'rain-gardens':60, 'bioswales':63, 'permeable-pavement':52, 'green-roofs':62, 'constructed-wetlands':56, 'living-shorelines':62, 'stormwater-retention':64 },
  'MA': { 'rain-gardens':63, 'bioswales':64, 'permeable-pavement':56, 'green-roofs':74, 'constructed-wetlands':55, 'living-shorelines':65, 'stormwater-retention':68 },
  'RI': { 'rain-gardens':65, 'bioswales':62, 'permeable-pavement':54, 'green-roofs':70, 'constructed-wetlands':58, 'living-shorelines':62, 'stormwater-retention':66 },
  'CT': { 'rain-gardens':64, 'bioswales':61, 'permeable-pavement':56, 'green-roofs':70, 'constructed-wetlands':56, 'living-shorelines':65, 'stormwater-retention':68 },
  'NY': { 'rain-gardens':63, 'bioswales':60, 'permeable-pavement':52, 'green-roofs':84, 'constructed-wetlands':48, 'living-shorelines':70, 'stormwater-retention':74 },
  'NJ': { 'rain-gardens':64, 'bioswales':62, 'permeable-pavement':58, 'green-roofs':68, 'constructed-wetlands':56, 'living-shorelines':68, 'stormwater-retention':70 },
  'DE': { 'rain-gardens':69, 'bioswales':66, 'permeable-pavement':58, 'green-roofs':64, 'constructed-wetlands':64, 'living-shorelines':70, 'stormwater-retention':67 },
  'MD': { 'rain-gardens':75, 'bioswales':70, 'permeable-pavement':59, 'green-roofs':71, 'constructed-wetlands':67, 'living-shorelines':71, 'stormwater-retention':69 },
  'VA': { 'rain-gardens':70, 'bioswales':67, 'permeable-pavement':61, 'green-roofs':62, 'constructed-wetlands':70, 'living-shorelines':83, 'stormwater-retention':72 },
  'NC': { 'rain-gardens':68, 'bioswales':66, 'permeable-pavement':60, 'green-roofs':58, 'constructed-wetlands':71, 'living-shorelines':74, 'stormwater-retention':70 },
  'SC': { 'rain-gardens':70, 'bioswales':67, 'permeable-pavement':64, 'green-roofs':58, 'constructed-wetlands':72, 'living-shorelines':82, 'stormwater-retention':74 },
  'GA': { 'rain-gardens':70, 'bioswales':72, 'permeable-pavement':61, 'green-roofs':54, 'constructed-wetlands':76, 'living-shorelines':70, 'stormwater-retention':72 },
  'FL': { 'rain-gardens':76, 'bioswales':71, 'permeable-pavement':67, 'green-roofs':55, 'constructed-wetlands':87, 'living-shorelines':82, 'stormwater-retention':79 },
  'AL': { 'rain-gardens':79, 'bioswales':75, 'permeable-pavement':56, 'green-roofs':46, 'constructed-wetlands':88, 'living-shorelines':71, 'stormwater-retention':84 },
  'MS': { 'rain-gardens':76, 'bioswales':73, 'permeable-pavement':55, 'green-roofs':45, 'constructed-wetlands':84, 'living-shorelines':74, 'stormwater-retention':81 },
  'LA': { 'rain-gardens':78, 'bioswales':74, 'permeable-pavement':44, 'green-roofs':48, 'constructed-wetlands':91, 'living-shorelines':87, 'stormwater-retention':84 },
  'TX': { 'rain-gardens':65, 'bioswales':64, 'permeable-pavement':70, 'green-roofs':50, 'constructed-wetlands':72, 'living-shorelines':72, 'stormwater-retention':75 },
  'CA': { 'rain-gardens':56, 'bioswales':65, 'permeable-pavement':76, 'green-roofs':65, 'constructed-wetlands':46, 'living-shorelines':65, 'stormwater-retention':66 },
  'OR': { 'rain-gardens':71, 'bioswales':82, 'permeable-pavement':61, 'green-roofs':72, 'constructed-wetlands':66, 'living-shorelines':56, 'stormwater-retention':62 },
  'WA': { 'rain-gardens':70, 'bioswales':80, 'permeable-pavement':64, 'green-roofs':66, 'constructed-wetlands':71, 'living-shorelines':76, 'stormwater-retention':62 }
};

// Coastal counties list with state codes
// Source: NOAA Coastal County Snapshots / US Census coastal county definitions
const COASTAL_COUNTIES = {
  // Maine
  '23001': { state:'ME', name:'Androscoggin County' },
  '23005': { state:'ME', name:'Cumberland County' },
  '23009': { state:'ME', name:'Hancock County' },
  '23013': { state:'ME', name:'Knox County' },
  '23015': { state:'ME', name:'Lincoln County' },
  '23023': { state:'ME', name:'Sagadahoc County' },
  '23027': { state:'ME', name:'Waldo County' },
  '23029': { state:'ME', name:'Washington County' },
  '23031': { state:'ME', name:'York County' },
  // New Hampshire
  '33015': { state:'NH', name:'Rockingham County' },
  '33017': { state:'NH', name:'Strafford County' },
  // Massachusetts
  '25001': { state:'MA', name:'Barnstable County' },
  '25003': { state:'MA', name:'Berkshire County' },
  '25007': { state:'MA', name:'Dukes County' },
  '25009': { state:'MA', name:'Essex County' },
  '25011': { state:'MA', name:'Franklin County' },
  '25019': { state:'MA', name:'Nantucket County' },
  '25023': { state:'MA', name:'Plymouth County' },
  '25025': { state:'MA', name:'Suffolk County', cityId:'boston' },
  // Rhode Island
  '44001': { state:'RI', name:'Bristol County' },
  '44003': { state:'RI', name:'Kent County' },
  '44005': { state:'RI', name:'Newport County' },
  '44007': { state:'RI', name:'Providence County' },
  '44009': { state:'RI', name:'Washington County' },
  // Connecticut
  '09001': { state:'CT', name:'Fairfield County' },
  '09007': { state:'CT', name:'Middlesex County' },
  '09009': { state:'CT', name:'New Haven County' },
  '09011': { state:'CT', name:'New London County' },
  // New York
  '36047': { state:'NY', name:'Kings County (Brooklyn)' },
  '36059': { state:'NY', name:'Nassau County' },
  '36061': { state:'NY', name:'New York County', cityId:'new-york' },
  '36081': { state:'NY', name:'Queens County' },
  '36085': { state:'NY', name:'Richmond County (Staten Island)' },
  '36103': { state:'NY', name:'Suffolk County' },
  '36005': { state:'NY', name:'Bronx County' },
  // New Jersey
  '34001': { state:'NJ', name:'Atlantic County' },
  '34003': { state:'NJ', name:'Bergen County' },
  '34005': { state:'NJ', name:'Burlington County' },
  '34009': { state:'NJ', name:'Cape May County' },
  '34011': { state:'NJ', name:'Cumberland County' },
  '34013': { state:'NJ', name:'Essex County' },
  '34015': { state:'NJ', name:'Gloucester County' },
  '34021': { state:'NJ', name:'Mercer County' },
  '34023': { state:'NJ', name:'Middlesex County' },
  '34025': { state:'NJ', name:'Monmouth County' },
  '34029': { state:'NJ', name:'Ocean County' },
  '34033': { state:'NJ', name:'Salem County' },
  '34035': { state:'NJ', name:'Somerset County' },
  // Delaware
  '10001': { state:'DE', name:'Kent County' },
  '10003': { state:'DE', name:'New Castle County' },
  '10005': { state:'DE', name:'Sussex County' },
  // Maryland
  '24003': { state:'MD', name:'Anne Arundel County' },
  '24005': { state:'MD', name:'Baltimore County' },
  '24009': { state:'MD', name:'Calvert County' },
  '24013': { state:'MD', name:'Carroll County' },
  '24017': { state:'MD', name:'Charles County' },
  '24019': { state:'MD', name:'Dorchester County' },
  '24025': { state:'MD', name:'Harford County' },
  '24029': { state:'MD', name:'Kent County' },
  '24031': { state:'MD', name:'Montgomery County' },
  '24033': { state:'MD', name:'Prince George\'s County' },
  '24035': { state:'MD', name:'Queen Anne\'s County' },
  '24039': { state:'MD', name:'Somerset County' },
  '24047': { state:'MD', name:'Worcester County' },
  '24510': { state:'MD', name:'Baltimore City', cityId:'baltimore' },
  // Virginia
  '51073': { state:'VA', name:'Gloucester County' },
  '51093': { state:'VA', name:'Isle of Wight County' },
  '51115': { state:'VA', name:'Mathews County' },
  '51131': { state:'VA', name:'Northampton County' },
  '51149': { state:'VA', name:'Prince George County' },
  '51199': { state:'VA', name:'York County' },
  '51550': { state:'VA', name:'Chesapeake City' },
  '51600': { state:'VA', name:'Fairfax City' },
  '51650': { state:'VA', name:'Hampton City' },
  '51700': { state:'VA', name:'Newport News City' },
  '51710': { state:'VA', name:'Norfolk City', cityId:'norfolk' },
  '51730': { state:'VA', name:'Petersburg City' },
  '51735': { state:'VA', name:'Poquoson City' },
  '51740': { state:'VA', name:'Portsmouth City' },
  '51800': { state:'VA', name:'Suffolk City' },
  '51830': { state:'VA', name:'Virginia Beach City' },
  // North Carolina
  '37013': { state:'NC', name:'Beaufort County' },
  '37019': { state:'NC', name:'Brunswick County' },
  '37029': { state:'NC', name:'Camden County' },
  '37031': { state:'NC', name:'Carteret County' },
  '37049': { state:'NC', name:'Craven County' },
  '37095': { state:'NC', name:'Hyde County' },
  '37129': { state:'NC', name:'New Hanover County' },
  '37137': { state:'NC', name:'Onslow County' },
  '37141': { state:'NC', name:'Pender County' },
  '37143': { state:'NC', name:'Perquimans County' },
  '37147': { state:'NC', name:'Pitt County' },
  // South Carolina
  '45013': { state:'SC', name:'Berkeley County' },
  '45015': { state:'SC', name:'Beaufort County' },
  '45019': { state:'SC', name:'Charleston County', cityId:'charleston' },
  '45025': { state:'SC', name:'Chesterfield County' },
  '45029': { state:'SC', name:'Colleton County' },
  '45043': { state:'SC', name:'Georgetown County' },
  '45051': { state:'SC', name:'Horry County' },
  '45053': { state:'SC', name:'Jasper County' },
  // Georgia
  '13005': { state:'GA', name:'Appling County' },
  '13029': { state:'GA', name:'Bryan County' },
  '13051': { state:'GA', name:'Chatham County' },
  '13127': { state:'GA', name:'Glynn County' },
  '13179': { state:'GA', name:'Liberty County' },
  '13191': { state:'GA', name:'McIntosh County' },
  // Florida
  '12005': { state:'FL', name:'Bay County' },
  '12009': { state:'FL', name:'Brevard County' },
  '12011': { state:'FL', name:'Broward County' },
  '12015': { state:'FL', name:'Charlotte County' },
  '12017': { state:'FL', name:'Citrus County' },
  '12021': { state:'FL', name:'Collier County' },
  '12027': { state:'FL', name:'DeSoto County' },
  '12029': { state:'FL', name:'Dixie County' },
  '12031': { state:'FL', name:'Duval County', cityId:'jacksonville' },
  '12033': { state:'FL', name:'Escambia County' },
  '12035': { state:'FL', name:'Flagler County' },
  '12037': { state:'FL', name:'Franklin County' },
  '12045': { state:'FL', name:'Gulf County' },
  '12053': { state:'FL', name:'Hernando County' },
  '12057': { state:'FL', name:'Hillsborough County', cityId:'tampa' },
  '12061': { state:'FL', name:'Indian River County' },
  '12065': { state:'FL', name:'Jefferson County' },
  '12069': { state:'FL', name:'Lake County' },
  '12071': { state:'FL', name:'Lee County' },
  '12075': { state:'FL', name:'Levy County' },
  '12081': { state:'FL', name:'Manatee County' },
  '12083': { state:'FL', name:'Marion County' },
  '12085': { state:'FL', name:'Martin County' },
  '12086': { state:'FL', name:'Miami-Dade County', cityId:'miami' },
  '12087': { state:'FL', name:'Monroe County (Florida Keys)' },
  '12089': { state:'FL', name:'Nassau County' },
  '12091': { state:'FL', name:'Okaloosa County' },
  '12099': { state:'FL', name:'Palm Beach County' },
  '12101': { state:'FL', name:'Pasco County' },
  '12103': { state:'FL', name:'Pinellas County' },
  '12109': { state:'FL', name:'St. Johns County' },
  '12111': { state:'FL', name:'St. Lucie County' },
  '12113': { state:'FL', name:'Santa Rosa County' },
  '12115': { state:'FL', name:'Sarasota County' },
  '12127': { state:'FL', name:'Volusia County' },
  '12129': { state:'FL', name:'Wakulla County' },
  '12131': { state:'FL', name:'Walton County' },
  // Alabama
  '01003': { state:'AL', name:'Baldwin County' },
  '01097': { state:'AL', name:'Mobile County', cityId:'mobile' },
  '01129': { state:'AL', name:'Washington County' },
  // Mississippi
  '28045': { state:'MS', name:'Hancock County' },
  '28047': { state:'MS', name:'Harrison County' },
  '28059': { state:'MS', name:'Jackson County' },
  // Louisiana
  '22017': { state:'LA', name:'Caddo Parish' },
  '22019': { state:'LA', name:'Calcasieu Parish' },
  '22021': { state:'LA', name:'Caldwell Parish' },
  '22023': { state:'LA', name:'Cameron Parish' },
  '22029': { state:'LA', name:'Concordia Parish' },
  '22045': { state:'LA', name:'Iberia Parish' },
  '22057': { state:'LA', name:'Lafourche Parish' },
  '22063': { state:'LA', name:'Jefferson Parish' },
  '22071': { state:'LA', name:'Orleans Parish', cityId:'new-orleans' },
  '22075': { state:'LA', name:'Plaquemines Parish' },
  '22087': { state:'LA', name:'St. Bernard Parish' },
  '22089': { state:'LA', name:'St. Charles Parish' },
  '22093': { state:'LA', name:'St. Mary Parish' },
  '22095': { state:'LA', name:'St. Tammany Parish' },
  '22099': { state:'LA', name:'Tangipahoa Parish' },
  '22101': { state:'LA', name:'Terrebonne Parish' },
  '22109': { state:'LA', name:'Washington Parish' },
  '22113': { state:'LA', name:'Vermilion Parish' },
  // Texas
  '48007': { state:'TX', name:'Aransas County' },
  '48057': { state:'TX', name:'Calhoun County' },
  '48061': { state:'TX', name:'Cameron County' },
  '48071': { state:'TX', name:'Chambers County' },
  '48167': { state:'TX', name:'Galveston County' },
  '48201': { state:'TX', name:'Harris County', cityId:'houston' },
  '48245': { state:'TX', name:'Jefferson County' },
  '48261': { state:'TX', name:'Kenedy County' },
  '48273': { state:'TX', name:'Kleberg County' },
  '48291': { state:'TX', name:'Liberty County' },
  '48355': { state:'TX', name:'Nueces County' },
  '48361': { state:'TX', name:'Orange County' },
  '48371': { state:'TX', name:'Polk County' },
  '48409': { state:'TX', name:'San Patricio County' },
  '48469': { state:'TX', name:'Victoria County' },
  '48489': { state:'TX', name:'Willacy County' },
  // California
  '06001': { state:'CA', name:'Alameda County' },
  '06013': { state:'CA', name:'Contra Costa County' },
  '06037': { state:'CA', name:'Los Angeles County', cityId:'los-angeles' },
  '06041': { state:'CA', name:'Marin County' },
  '06053': { state:'CA', name:'Monterey County' },
  '06059': { state:'CA', name:'Orange County' },
  '06065': { state:'CA', name:'Riverside County' },
  '06073': { state:'CA', name:'San Diego County', cityId:'san-diego' },
  '06075': { state:'CA', name:'San Francisco County', cityId:'san-francisco' },
  '06079': { state:'CA', name:'San Luis Obispo County' },
  '06081': { state:'CA', name:'San Mateo County' },
  '06083': { state:'CA', name:'Santa Barbara County' },
  '06085': { state:'CA', name:'Santa Clara County' },
  '06087': { state:'CA', name:'Santa Cruz County' },
  '06097': { state:'CA', name:'Sonoma County' },
  '06111': { state:'CA', name:'Ventura County' },
  // Oregon
  '41001': { state:'OR', name:'Baker County' },
  '41003': { state:'OR', name:'Benton County' },
  '41005': { state:'OR', name:'Clatsop County' },
  '41011': { state:'OR', name:'Coos County' },
  '41017': { state:'OR', name:'Curry County' },
  '41029': { state:'OR', name:'Jackson County' },
  '41041': { state:'OR', name:'Lincoln County' },
  '41043': { state:'OR', name:'Linn County' },
  '41051': { state:'OR', name:'Multnomah County', cityId:'portland-or' },
  // Washington
  '53009': { state:'WA', name:'Clallam County' },
  '53011': { state:'WA', name:'Clark County' },
  '53015': { state:'WA', name:'Cowlitz County' },
  '53019': { state:'WA', name:'Ferry County' },
  '53027': { state:'WA', name:'Grays Harbor County' },
  '53029': { state:'WA', name:'Island County' },
  '53031': { state:'WA', name:'Jefferson County' },
  '53033': { state:'WA', name:'King County', cityId:'seattle' },
  '53035': { state:'WA', name:'Kitsap County' },
  '53041': { state:'WA', name:'Lewis County' },
  '53045': { state:'WA', name:'Mason County' },
  '53053': { state:'WA', name:'Pierce County' },
  '53055': { state:'WA', name:'San Juan County' },
  '53057': { state:'WA', name:'Skagit County' },
  '53061': { state:'WA', name:'Snohomish County' },
  '53069': { state:'WA', name:'Wahkiakum County' },
  '53073': { state:'WA', name:'Whatcom County' },
  '53077': { state:'WA', name:'Yakima County' }
};

// Build a quick lookup: city ID → city object
const CITY_BY_ID = {};
CITIES.forEach(c => { CITY_BY_ID[c.id] = c; });

// Build a quick lookup: countyFIPS → city object
const CITY_BY_FIPS = {};
CITIES.forEach(c => { CITY_BY_FIPS[c.countyFIPS] = c; });
