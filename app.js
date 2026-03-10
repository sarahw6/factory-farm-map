// =====================================================================
// Factory Farm GIS Map -- app.js
// Interactive Leaflet map of CAFOs across the United States
// Data based on USDA NASS Census of Agriculture, EPA, and public sources
// =====================================================================

// ---- NAVIGATION ----
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.section).classList.add('active');
  });
});

// ---- STATE DATA ----
// Approximate data compiled from USDA NASS Census of Agriculture,
// EPA CAFO permitting data, and Food & Water Watch analyses.
// Coordinates are approximate state centroids.
const stateData = [
  {
    state: "Iowa",
    abbr: "IA",
    coords: [42.0, -93.5],
    cattle: { cafos: 340, animals: 3900000, label: "Cattle/Beef" },
    poultry: { cafos: 180, animals: 60000000, label: "Poultry" },
    hog: { cafos: 3400, animals: 24200000, label: "Hog/Pork" },
    dairy: { cafos: 120, animals: 220000, label: "Dairy" },
    totalCafos: 4040,
    totalAnimals: 88320000,
    manureBillionLbs: 92,
    envImpact: "Iowa has more CAFOs than any other state. Over 750 waterways are impaired by agricultural runoff. Nitrate contamination of drinking water is a persistent crisis, with Des Moines Water Works spending millions annually on nitrate removal. Ammonia emissions from hog operations degrade air quality across rural communities.",
    keyFact: "Iowa produces roughly 1/3 of all U.S. hogs -- approximately 24 million at any given time."
  },
  {
    state: "North Carolina",
    abbr: "NC",
    coords: [35.5, -79.8],
    cattle: { cafos: 80, animals: 800000, label: "Cattle/Beef" },
    poultry: { cafos: 1600, animals: 830000000, label: "Poultry" },
    hog: { cafos: 2200, animals: 9000000, label: "Hog/Pork" },
    dairy: { cafos: 40, animals: 65000, label: "Dairy" },
    totalCafos: 3920,
    totalAnimals: 839865000,
    manureBillionLbs: 40,
    envImpact: "NC is the #2 hog-producing state with 9 million hogs concentrated in the eastern Coastal Plain. Open-pit lagoon and spray-field systems produce massive waste runoff. Hurricane Floyd (1999) flooded dozens of hog lagoons, releasing millions of gallons of untreated waste into rivers. Environmental justice is a critical issue: hog CAFOs are disproportionately located near Black, Latinx, and Native American communities.",
    keyFact: "Duplin and Sampson counties alone contain more hogs than the entire state's human population."
  },
  {
    state: "Minnesota",
    abbr: "MN",
    coords: [46.0, -94.5],
    cattle: { cafos: 280, animals: 2300000, label: "Cattle/Beef" },
    poultry: { cafos: 500, animals: 44000000, label: "Poultry" },
    hog: { cafos: 1800, animals: 9000000, label: "Hog/Pork" },
    dairy: { cafos: 300, animals: 460000, label: "Dairy" },
    totalCafos: 2880,
    totalAnimals: 55760000,
    manureBillionLbs: 38,
    envImpact: "Minnesota's 10,000+ lakes are increasingly threatened by agricultural nutrient runoff. Turkey production is the highest in the nation. Nitrate contamination of shallow aquifers is rising in CAFO-dense southern counties. The state has faced multiple avian influenza outbreaks linked to poultry density.",
    keyFact: "Minnesota is the #1 turkey-producing state, raising over 44 million turkeys annually."
  },
  {
    state: "Indiana",
    abbr: "IN",
    coords: [39.8, -86.1],
    cattle: { cafos: 160, animals: 820000, label: "Cattle/Beef" },
    poultry: { cafos: 400, animals: 44000000, label: "Poultry" },
    hog: { cafos: 1200, animals: 4400000, label: "Hog/Pork" },
    dairy: { cafos: 160, animals: 190000, label: "Dairy" },
    totalCafos: 1920,
    totalAnimals: 49410000,
    manureBillionLbs: 22,
    envImpact: "Indiana's CAFO expansion has intensified in the last decade, with a 50% increase in large operations. Agricultural runoff contributes to impairment of the Wabash River and its tributaries. The state's flat terrain and tile drainage accelerate nutrient transport to waterways.",
    keyFact: "Indiana has seen one of the fastest growth rates in CAFO permits of any state since 2010."
  },
  {
    state: "Ohio",
    abbr: "OH",
    coords: [40.4, -82.7],
    cattle: { cafos: 120, animals: 1250000, label: "Cattle/Beef" },
    poultry: { cafos: 350, animals: 31000000, label: "Poultry" },
    hog: { cafos: 300, animals: 2800000, label: "Hog/Pork" },
    dairy: { cafos: 180, animals: 265000, label: "Dairy" },
    totalCafos: 950,
    totalAnimals: 35315000,
    manureBillionLbs: 18,
    envImpact: "Ohio CAFO runoff is a primary contributor to Lake Erie algal blooms. The 2014 Toledo water crisis -- when algal toxins rendered drinking water unsafe for 500,000 people -- highlighted the link between agricultural nutrient loading and public health. Manure application on frozen or saturated ground remains a major issue.",
    keyFact: "Nutrient runoff from Ohio CAFOs and cropland is a leading cause of Lake Erie's recurring toxic algal blooms."
  },
  {
    state: "Georgia",
    abbr: "GA",
    coords: [32.7, -83.5],
    cattle: { cafos: 100, animals: 1100000, label: "Cattle/Beef" },
    poultry: { cafos: 2800, animals: 1400000000, label: "Poultry" },
    hog: { cafos: 60, animals: 400000, label: "Hog/Pork" },
    dairy: { cafos: 60, animals: 84000, label: "Dairy" },
    totalCafos: 3020,
    totalAnimals: 1401584000,
    manureBillionLbs: 14,
    envImpact: "Georgia is the #1 poultry-producing state. Broiler production is concentrated in north-central Georgia. Poultry litter disposal is a major water quality concern, with excess phosphorus and nitrogen contaminating streams and rivers. The Chattahoochee River watershed is especially impacted.",
    keyFact: "Georgia produces approximately 1.4 billion broiler chickens annually -- more than any other state."
  },
  {
    state: "Arkansas",
    abbr: "AR",
    coords: [34.8, -92.2],
    cattle: { cafos: 120, animals: 1600000, label: "Cattle/Beef" },
    poultry: { cafos: 2200, animals: 1100000000, label: "Poultry" },
    hog: { cafos: 100, animals: 400000, label: "Hog/Pork" },
    dairy: { cafos: 20, animals: 38000, label: "Dairy" },
    totalCafos: 2440,
    totalAnimals: 1102038000,
    manureBillionLbs: 11,
    envImpact: "Arkansas ranks #2 in broiler chicken production. Poultry litter from the Illinois River watershed has been the subject of major interstate water quality disputes with Oklahoma. The Buffalo National River has seen rising E. coli contamination linked to CAFO operations in its watershed.",
    keyFact: "Tyson Foods, the world's largest poultry processor, is headquartered in Springdale, Arkansas."
  },
  {
    state: "Alabama",
    abbr: "AL",
    coords: [32.8, -86.8],
    cattle: { cafos: 80, animals: 1200000, label: "Cattle/Beef" },
    poultry: { cafos: 1800, animals: 1050000000, label: "Poultry" },
    hog: { cafos: 30, animals: 200000, label: "Hog/Pork" },
    dairy: { cafos: 20, animals: 15000, label: "Dairy" },
    totalCafos: 1930,
    totalAnimals: 1051415000,
    manureBillionLbs: 8,
    envImpact: "Alabama ranks #3 in broiler production. North Alabama is the center of the state's poultry industry. Litter disposal challenges contribute to water quality issues in the Tennessee River watershed. Contract poultry growers face economic pressure and limited bargaining power with integrators.",
    keyFact: "Alabama's poultry industry generates over $15 billion in economic activity annually."
  },
  {
    state: "Mississippi",
    abbr: "MS",
    coords: [32.7, -89.7],
    cattle: { cafos: 50, animals: 900000, label: "Cattle/Beef" },
    poultry: { cafos: 1400, animals: 780000000, label: "Poultry" },
    hog: { cafos: 40, animals: 350000, label: "Hog/Pork" },
    dairy: { cafos: 15, animals: 12000, label: "Dairy" },
    totalCafos: 1505,
    totalAnimals: 781262000,
    manureBillionLbs: 6,
    envImpact: "Mississippi's catfish and poultry industries both generate significant waste management challenges. Poultry litter is applied to cropland, often in excess of agronomic need. The state has limited CAFO regulatory infrastructure and enforcement capacity.",
    keyFact: "Mississippi is the #5 broiler-producing state and also leads the nation in catfish production."
  },
  {
    state: "Texas",
    abbr: "TX",
    coords: [31.5, -99.5],
    cattle: { cafos: 1200, animals: 13000000, label: "Cattle/Beef" },
    poultry: { cafos: 600, animals: 680000000, label: "Poultry" },
    hog: { cafos: 100, animals: 950000, label: "Hog/Pork" },
    dairy: { cafos: 250, animals: 625000, label: "Dairy" },
    totalCafos: 2150,
    totalAnimals: 694575000,
    manureBillionLbs: 68,
    envImpact: "Texas has more cattle than any other state. The Texas Panhandle feedlot corridor is one of the densest concentrations of cattle CAFOs in the world. Groundwater depletion of the Ogallala Aquifer is compounded by feedlot water demand. Dairy operations in the Stephenville area have been linked to groundwater nitrate contamination.",
    keyFact: "The Texas Panhandle produces over 40% of the fed cattle in the U.S."
  },
  {
    state: "Nebraska",
    abbr: "NE",
    coords: [41.5, -100.0],
    cattle: { cafos: 1100, animals: 6800000, label: "Cattle/Beef" },
    poultry: { cafos: 40, animals: 7000000, label: "Poultry" },
    hog: { cafos: 400, animals: 3600000, label: "Hog/Pork" },
    dairy: { cafos: 80, animals: 85000, label: "Dairy" },
    totalCafos: 1620,
    totalAnimals: 17485000,
    manureBillionLbs: 42,
    envImpact: "Nebraska's beef feedlot industry is the second largest in the nation. The Platte River system faces nutrient loading from both CAFOs and irrigated cropland. Groundwater quality concerns are rising as the state's feedlot density increases, particularly in the western Sand Hills region near the Ogallala Aquifer.",
    keyFact: "Nebraska has approximately 6.8 million cattle, more than 3x its human population."
  },
  {
    state: "Kansas",
    abbr: "KS",
    coords: [38.5, -98.5],
    cattle: { cafos: 900, animals: 6500000, label: "Cattle/Beef" },
    poultry: { cafos: 20, animals: 3000000, label: "Poultry" },
    hog: { cafos: 250, animals: 2100000, label: "Hog/Pork" },
    dairy: { cafos: 100, animals: 170000, label: "Dairy" },
    totalCafos: 1270,
    totalAnimals: 11770000,
    manureBillionLbs: 38,
    envImpact: "Kansas feedlots are concentrated in the southwestern part of the state. Garden City, Dodge City, and Liberal form a feedlot corridor producing millions of head annually. Water depletion and contamination from the Ogallala Aquifer are critical long-term concerns. Meatpacking worker safety issues gained national attention during COVID-19.",
    keyFact: "Finney County (Garden City) alone processes more beef than most entire states."
  },
  {
    state: "California",
    abbr: "CA",
    coords: [36.8, -119.4],
    cattle: { cafos: 350, animals: 5100000, label: "Cattle/Beef" },
    poultry: { cafos: 200, animals: 33000000, label: "Poultry" },
    hog: { cafos: 20, animals: 50000, label: "Hog/Pork" },
    dairy: { cafos: 1200, animals: 1730000, label: "Dairy" },
    totalCafos: 1770,
    totalAnimals: 39880000,
    manureBillionLbs: 48,
    envImpact: "California is the #1 dairy state. The San Joaquin Valley has some of the worst air quality in the nation, with dairy emissions contributing significantly to ozone and PM2.5. The state has stricter CAFO regulations than most but still struggles with enforcement. Proposition 12 (2018) set new animal welfare standards. Water use by dairy operations is a major concern in a drought-prone state.",
    keyFact: "California produces about 18% of the nation's milk supply, primarily from Central Valley dairies."
  },
  {
    state: "Wisconsin",
    abbr: "WI",
    coords: [44.5, -89.5],
    cattle: { cafos: 180, animals: 3450000, label: "Cattle/Beef" },
    poultry: { cafos: 80, animals: 8000000, label: "Poultry" },
    hog: { cafos: 100, animals: 350000, label: "Hog/Pork" },
    dairy: { cafos: 350, animals: 1260000, label: "Dairy" },
    totalCafos: 710,
    totalAnimals: 13060000,
    manureBillionLbs: 30,
    envImpact: "Wisconsin's dairy industry has consolidated rapidly -- the number of dairy farms has plummeted while herd sizes have grown. Karst limestone geology makes groundwater especially vulnerable to manure contamination. Kewaunee County has documented widespread well water contamination from CAFO manure spreading. Brown County (Green Bay area) mega-dairies have been contentious.",
    keyFact: "Wisconsin has lost over 60% of its dairy farms since 2000, while milk production has increased."
  },
  {
    state: "Pennsylvania",
    abbr: "PA",
    coords: [40.9, -77.7],
    cattle: { cafos: 100, animals: 1500000, label: "Cattle/Beef" },
    poultry: { cafos: 500, animals: 190000000, label: "Poultry" },
    hog: { cafos: 200, animals: 1000000, label: "Hog/Pork" },
    dairy: { cafos: 250, animals: 520000, label: "Dairy" },
    totalCafos: 1050,
    totalAnimals: 193020000,
    manureBillionLbs: 16,
    envImpact: "Pennsylvania agriculture is a major contributor to Chesapeake Bay nutrient loading. Lancaster County is one of the most agriculturally intensive regions in the eastern U.S. Runoff from CAFOs and manure-applied fields degrades the Susquehanna River watershed. The state has made progress with nutrient management plans but implementation gaps persist.",
    keyFact: "Pennsylvania is the Chesapeake Bay watershed's largest source of agricultural nutrient pollution."
  },
  {
    state: "Missouri",
    abbr: "MO",
    coords: [38.5, -92.5],
    cattle: { cafos: 300, animals: 4100000, label: "Cattle/Beef" },
    poultry: { cafos: 600, animals: 310000000, label: "Poultry" },
    hog: { cafos: 500, animals: 3350000, label: "Hog/Pork" },
    dairy: { cafos: 60, animals: 95000, label: "Dairy" },
    totalCafos: 1460,
    totalAnimals: 317545000,
    manureBillionLbs: 24,
    envImpact: "Missouri's karst topography makes groundwater highly vulnerable to CAFO contamination. Premium Standard Farms (now Smithfield) operations in northern Missouri have faced repeated Clean Water Act violations. Community opposition to CAFO expansion has been strong in the Ozarks region.",
    keyFact: "Missouri ranks in the top 10 for both hog and poultry production, with CAFOs concentrated in the northern and southwestern regions."
  },
  {
    state: "Colorado",
    abbr: "CO",
    coords: [39.0, -105.5],
    cattle: { cafos: 500, animals: 2700000, label: "Cattle/Beef" },
    poultry: { cafos: 30, animals: 8000000, label: "Poultry" },
    hog: { cafos: 60, animals: 750000, label: "Hog/Pork" },
    dairy: { cafos: 120, animals: 180000, label: "Dairy" },
    totalCafos: 710,
    totalAnimals: 11630000,
    manureBillionLbs: 16,
    envImpact: "Colorado feedlots are concentrated in the northeastern part of the state along the South Platte River. Weld County is one of the largest livestock-producing counties in the U.S. Feedlot air emissions, including ammonia and hydrogen sulfide, impact nearby communities. Water quality in the South Platte is degraded by animal agriculture.",
    keyFact: "Weld County, CO ranks among the top 10 U.S. counties for both cattle and dairy production."
  },
  {
    state: "South Dakota",
    abbr: "SD",
    coords: [44.0, -100.0],
    cattle: { cafos: 300, animals: 3900000, label: "Cattle/Beef" },
    poultry: { cafos: 80, animals: 18000000, label: "Poultry" },
    hog: { cafos: 250, animals: 1600000, label: "Hog/Pork" },
    dairy: { cafos: 60, animals: 125000, label: "Dairy" },
    totalCafos: 690,
    totalAnimals: 23625000,
    manureBillionLbs: 20,
    envImpact: "South Dakota has experienced rapid CAFO expansion, especially in dairy and poultry. The state's relatively permissive regulatory environment has attracted large operations. Water quality in the Big Sioux River and James River watersheds is impacted by agricultural runoff.",
    keyFact: "South Dakota's cattle population of 3.9 million is nearly 4.5 times its human population."
  },
  {
    state: "Oklahoma",
    abbr: "OK",
    coords: [35.5, -97.5],
    cattle: { cafos: 200, animals: 5100000, label: "Cattle/Beef" },
    poultry: { cafos: 700, animals: 270000000, label: "Poultry" },
    hog: { cafos: 400, animals: 2200000, label: "Hog/Pork" },
    dairy: { cafos: 50, animals: 55000, label: "Dairy" },
    totalCafos: 1350,
    totalAnimals: 277355000,
    manureBillionLbs: 22,
    envImpact: "Oklahoma has been in a long-running dispute with Arkansas over poultry litter contamination of the Illinois River watershed. The eastern part of the state has high poultry CAFO density. Hog operations in the Panhandle and western Oklahoma impact groundwater quality.",
    keyFact: "The Oklahoma-Arkansas Illinois River dispute is one of the longest-running CAFO water quality battles in the U.S."
  },
  {
    state: "Idaho",
    abbr: "ID",
    coords: [44.0, -114.7],
    cattle: { cafos: 150, animals: 2500000, label: "Cattle/Beef" },
    poultry: { cafos: 10, animals: 2000000, label: "Poultry" },
    hog: { cafos: 10, animals: 30000, label: "Hog/Pork" },
    dairy: { cafos: 300, animals: 640000, label: "Dairy" },
    totalCafos: 470,
    totalAnimals: 3170000,
    manureBillionLbs: 14,
    envImpact: "Idaho's dairy industry has grown rapidly since the 1990s, particularly in the Magic Valley region around Twin Falls. The Snake River aquifer faces increasing nitrate contamination from dairy waste. Air quality in the Magic Valley has deteriorated due to concentrated dairy operations.",
    keyFact: "Idaho is the #3 dairy state, with the Magic Valley region housing some of the largest dairies in the Western U.S."
  }
];

// ---- COLORS & CONFIGURATION ----
const COLORS = {
  cattle: '#e74c3c',
  poultry: '#f39c12',
  hog: '#e91e9e',
  dairy: '#3498db'
};

// Radius scaling functions (returns pixel radius)
function getRadius(animals, type) {
  let scale;
  switch (type) {
    case 'cattle':
      scale = Math.sqrt(animals) / 40;
      return Math.max(6, Math.min(scale, 40));
    case 'poultry':
      // Poultry numbers are much larger, scale differently
      scale = Math.sqrt(animals) / 600;
      return Math.max(6, Math.min(scale, 45));
    case 'hog':
      scale = Math.sqrt(animals) / 50;
      return Math.max(6, Math.min(scale, 40));
    case 'dairy':
      scale = Math.sqrt(animals) / 30;
      return Math.max(6, Math.min(scale, 40));
    default:
      return 10;
  }
}

// ---- FORMAT NUMBERS ----
function formatNumber(n) {
  if (n >= 1000000000) return (n / 1000000000).toFixed(1) + 'B';
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

function formatNumberFull(n) {
  return n.toLocaleString('en-US');
}

// ---- STATISTICS BAR ----
function updateStatsBar() {
  let totalCafos = 0;
  let totalAnimals = 0;
  let totalManure = 0;
  stateData.forEach(s => {
    totalCafos += s.totalCafos;
    totalAnimals += s.totalAnimals;
    totalManure += s.manureBillionLbs;
  });

  animateCounter('stat-cafos', totalCafos);
  animateCounter('stat-animals', totalAnimals, true);
  animateCounter('stat-states', stateData.length);
  animateCounter('stat-manure', totalManure);
}

function animateCounter(id, target, abbreviate) {
  const el = document.getElementById(id);
  const duration = 1500;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current += increment;
    if (step >= steps) {
      current = target;
      clearInterval(timer);
    }
    if (abbreviate) {
      el.textContent = formatNumber(Math.round(current));
    } else {
      el.textContent = formatNumberFull(Math.round(current));
    }
  }, duration / steps);
}

// ---- MAP INITIALIZATION ----
let map;
let layerGroups = {
  cattle: null,
  poultry: null,
  hog: null,
  dairy: null
};

function initMap() {
  // Dark tile layer
  map = L.map('map', {
    center: [39.5, -98.5],
    zoom: 4,
    minZoom: 3,
    maxZoom: 10
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Create layer groups
  layerGroups.cattle = L.layerGroup().addTo(map);
  layerGroups.poultry = L.layerGroup().addTo(map);
  layerGroups.hog = L.layerGroup().addTo(map);
  layerGroups.dairy = L.layerGroup().addTo(map);

  // Add markers for each state and each animal type
  stateData.forEach(state => {
    addStateMarkers(state);
  });
}

function addStateMarkers(state) {
  const types = ['cattle', 'poultry', 'hog', 'dairy'];
  // Offset markers slightly so they don't stack perfectly
  const offsets = {
    cattle: [-0.3, -0.3],
    poultry: [0.3, -0.3],
    hog: [-0.3, 0.3],
    dairy: [0.3, 0.3]
  };

  types.forEach(type => {
    const data = state[type];
    if (!data || data.animals === 0) return;

    const offset = offsets[type];
    const lat = state.coords[0] + offset[0];
    const lng = state.coords[1] + offset[1];
    const radius = getRadius(data.animals, type);

    const marker = L.circleMarker([lat, lng], {
      radius: radius,
      fillColor: COLORS[type],
      color: COLORS[type],
      weight: 1.5,
      opacity: 0.9,
      fillOpacity: 0.45
    });

    // Build popup
    const popupHTML = buildPopup(state, type);
    marker.bindPopup(popupHTML, { maxWidth: 320 });

    // On click, update info panel
    marker.on('click', () => {
      updateInfoPanel(state);
    });

    // Hover effect
    marker.on('mouseover', function () {
      this.setStyle({ fillOpacity: 0.75, weight: 2.5 });
    });
    marker.on('mouseout', function () {
      this.setStyle({ fillOpacity: 0.45, weight: 1.5 });
    });

    // Store state reference on marker for search
    marker._stateData = state;
    marker._animalType = type;

    layerGroups[type].addLayer(marker);
  });
}

function buildPopup(state, type) {
  const data = state[type];
  const typeLabels = { cattle: 'Cattle/Beef', poultry: 'Poultry/Chicken', hog: 'Hog/Pork', dairy: 'Dairy' };

  return `
    <h3>${state.state}</h3>
    <div class="popup-type ${type}">${typeLabels[type]}</div>
    <div class="popup-stat"><span class="label">CAFOs</span><span class="value">${formatNumberFull(data.cafos)}</span></div>
    <div class="popup-stat"><span class="label">Animals Confined</span><span class="value">${formatNumber(data.animals)}</span></div>
    <div class="popup-stat"><span class="label">Total State CAFOs</span><span class="value">${formatNumberFull(state.totalCafos)}</span></div>
    <div class="popup-stat"><span class="label">Manure (B lbs/yr)</span><span class="value">${state.manureBillionLbs}</span></div>
    <div class="popup-env"><strong>Impact:</strong> ${state.envImpact.substring(0, 180)}...</div>
  `;
}

// ---- INFO PANEL ----
function updateInfoPanel(state) {
  const title = document.getElementById('info-title');
  const content = document.getElementById('info-content');

  title.textContent = state.state + ' (' + state.abbr + ')';

  content.innerHTML = `
    <div class="info-grid">
      <div class="info-card type-cattle">
        <h4>Cattle/Beef</h4>
        <span class="big-number">${formatNumber(state.cattle.animals)}</span>
        <p>${formatNumberFull(state.cattle.cafos)} CAFOs</p>
      </div>
      <div class="info-card type-poultry">
        <h4>Poultry/Chicken</h4>
        <span class="big-number">${formatNumber(state.poultry.animals)}</span>
        <p>${formatNumberFull(state.poultry.cafos)} CAFOs</p>
      </div>
      <div class="info-card type-hog">
        <h4>Hog/Pork</h4>
        <span class="big-number">${formatNumber(state.hog.animals)}</span>
        <p>${formatNumberFull(state.hog.cafos)} CAFOs</p>
      </div>
      <div class="info-card type-dairy">
        <h4>Dairy</h4>
        <span class="big-number">${formatNumber(state.dairy.animals)}</span>
        <p>${formatNumberFull(state.dairy.cafos)} CAFOs</p>
      </div>
      <div class="info-card type-env" style="grid-column: 1 / -1;">
        <h4>Environmental Impact</h4>
        <p>${state.envImpact}</p>
        <p style="margin-top: 0.5rem; color: #f39c12; font-weight: 600;">${state.keyFact}</p>
      </div>
    </div>
    <div style="margin-top: 1rem; padding: 0.75rem; background: rgba(231, 76, 60, 0.1); border-radius: 8px; border-left: 3px solid #e74c3c;">
      <p style="font-size: 0.85rem; color: #ccc;">
        <strong style="color: #e74c3c;">Total Animals:</strong> ${formatNumberFull(state.totalAnimals)} |
        <strong style="color: #e74c3c;">Total CAFOs:</strong> ${formatNumberFull(state.totalCafos)} |
        <strong style="color: #e74c3c;">Manure:</strong> ${state.manureBillionLbs} billion lbs/year
      </p>
    </div>
  `;
}

// ---- LAYER TOGGLES ----
function setupLayerToggles() {
  const toggles = {
    'toggle-cattle': 'cattle',
    'toggle-poultry': 'poultry',
    'toggle-hog': 'hog',
    'toggle-dairy': 'dairy'
  };

  Object.entries(toggles).forEach(([id, type]) => {
    document.getElementById(id).addEventListener('change', function () {
      if (this.checked) {
        map.addLayer(layerGroups[type]);
      } else {
        map.removeLayer(layerGroups[type]);
      }
    });
  });
}

// ---- SEARCH / FILTER ----
function setupSearch() {
  const input = document.getElementById('state-search');
  const dropdown = document.getElementById('search-results');

  input.addEventListener('input', function () {
    const query = this.value.toLowerCase().trim();
    dropdown.innerHTML = '';

    if (query.length === 0) {
      dropdown.classList.remove('visible');
      return;
    }

    const matches = stateData.filter(s =>
      s.state.toLowerCase().includes(query) ||
      s.abbr.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      dropdown.innerHTML = '<div class="search-result-item" style="color: #666;">No states found</div>';
      dropdown.classList.add('visible');
      return;
    }

    matches.forEach(state => {
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.textContent = `${state.state} (${state.abbr}) -- ${formatNumberFull(state.totalCafos)} CAFOs`;
      item.addEventListener('click', () => {
        // Fly to state
        map.flyTo(state.coords, 6, { duration: 1.2 });
        // Update info panel
        updateInfoPanel(state);
        // Clear search
        input.value = '';
        dropdown.classList.remove('visible');
        // Make sure we're on map section
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelector('[data-section="map-section"]').classList.add('active');
        document.getElementById('map-section').classList.add('active');
      });
      dropdown.appendChild(item);
    });

    dropdown.classList.add('visible');
  });

  // Close dropdown on outside click
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-box')) {
      dropdown.classList.remove('visible');
    }
  });

  // Handle Enter key
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      const query = this.value.toLowerCase().trim();
      const match = stateData.find(s =>
        s.state.toLowerCase() === query ||
        s.abbr.toLowerCase() === query
      );
      if (match) {
        map.flyTo(match.coords, 6, { duration: 1.2 });
        updateInfoPanel(match);
        this.value = '';
        dropdown.classList.remove('visible');
      }
    }
  });
}

// ---- INITIALIZE EVERYTHING ----
document.addEventListener('DOMContentLoaded', function () {
  initMap();
  setupLayerToggles();
  setupSearch();
  updateStatsBar();
});
