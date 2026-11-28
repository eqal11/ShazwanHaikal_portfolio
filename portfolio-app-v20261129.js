/* =========================================================
   Portfolio data and project UI (v20261129)
   Edit PROJECTS / ENGINEERING_PROJECTS / CERTS below; the page
   (cards, counts, filters, stats) is generated from this data.
   ========================================================= */
const PROJECTS = [
  {
    id: "lenggong",
    title: "Assessing Land Cover Changes and Future Land Cover Prediction in Lenggong Geopark Using GIS Analysis",
    year: "2026",
    categoryLabel: "GIS Analysis / Remote Sensing / Spatial Modelling",
    categories: ["gis", "remote-sensing", "spatial-analysis"],
    tools: ["Google Earth Engine", "QGIS", "MOLUSCE", "GIS", "Satellite Imagery"],
    description: "Multi-temporal land cover analysis of Lenggong Geopark using satellite imagery from 2015–2025, followed by GIS-based modelling to predict future land cover scenarios and examine development pressure surrounding UNESCO Geosites.",
    role: "Sole researcher for this Final Year Project: designed the methodology, processed all imagery and produced the analysis and thematic maps under academic supervision.",
    methodology: ["Multi-temporal land cover classification", "Satellite imagery processing", "Land cover change analysis", "Future land cover prediction", "Buffer zone analysis around UNESCO Geosites", "Thematic map production"],
    outputs: ["Classified land cover maps for 2015, 2020 and 2025", "Land cover change map", "2030 land cover prediction map", "Geosite buffer / development pressure analysis"],
    learned: "Applying multi-temporal classification and CA-Markov style prediction (via MOLUSCE) to a real conservation landscape, and translating the results into planning-relevant outputs.",
    links: {},
    gallery: [
      { label: "2015 Land Cover Classification", caption: "Classified satellite imagery representing six major land cover classes.", src: "assets/projects/lenggong/lc-15.png" },
      { label: "2020 Land Cover Classification", caption: "Mid-period classification showing land cover shifts.", src: "assets/projects/lenggong/lc20.png" },
      { label: "2025 Land Cover Classification", caption: "Most recent classification used as the modelling baseline.", src: "assets/projects/lenggong/lc-25.png" },
      { label: "Land Cover Change Map", caption: "Change detection between classification years.", src: "assets/projects/lenggong/changemap-15-25.png" },
      { label: "2030 & 2035 Prediction Map", caption: "Modelled future land cover scenario.", src: "assets/projects/lenggong/Simulate2030&2035.png" },
      { label: "Geosite Buffer Analysis", caption: "Development pressure analysis around UNESCO Geosites.", src: "assets/projects/lenggong/2025-4-geosite.png" }
    ]
  },
  {
    id: "ev-charging",
    title: "Web GIS Dashboard for EV Charging Station Monitoring",
    year: "2025",
    location: "Johor Bahru",
    categoryLabel: "Web GIS / Interactive Mapping / Spatial Database",
    categories: ["web-gis", "gis", "data-visualization"],
    tools: ["Leaflet.js", "HTML", "CSS", "JavaScript", "Bootstrap 5", "MySQL", "PHP", "OpenStreetMap"],
    description: "Designed and developed an interactive Web GIS dashboard integrating a dataset of 108 EV charging stations for spatial monitoring, visualization, search, and route-based location analysis.",
    role: "Designed and built the full dashboard for Web-Based GIS coursework, from database schema to the interactive map interface.",
    methodology: ["Spatial database design in MySQL", "Leaflet.js map integration with OpenStreetMap base layers", "Station search and filter logic", "Geolocation and nearest-station calculation", "Routing to selected station"],
    outputs: ["Interactive map of 108 EV charging stations", "Search and filter interface", "Nearest station and routing feature"],
    learned: "Connecting a spatial database to a Leaflet front end, and handling geolocation-based interactions on a live map.",
    links: { "Go to Site": "https://eqal11.github.io/EV-Charger-Dashboard/" },
    gallery: [
      { label: "Main Dashboard", caption: "Overview of the EV charging station dashboard.", src: "assets/projects/ev-charging/main_dashboard.png" },
      { label: "Interactive Map", caption: "Leaflet-based map of 108 charging stations.", src: "assets/projects/ev-charging/interactive_map.png" },
      { label: "Station Information", caption: "Detail popup for a selected charging station.", src: "assets/projects/ev-charging/Station_information.png" },
      { label: "Search / Filter Interface", caption: "Filtering stations by criteria.", src: "assets/projects/ev-charging/search_filter_interface.png" },
      { label: "Geolocation / Nearest Station", caption: "Locating the nearest station to the user.", src: "assets/projects/ev-charging/geolocation.png" },
      { label: "Routing Result", caption: "Route generated to the selected station.", src: "assets/projects/ev-charging/routing_result.png" }
    ]
  },
  {
    id: "datacentre",
    title: "GIS-Based Data Centre Site Selection",
    year: "2025",
    categoryLabel: "Spatial Analysis / MCDM / AHP / Suitability Analysis",
    categories: ["spatial-analysis", "gis"],
    tools: ["QGIS", "GIS", "MCDM", "AHP"],
    description: "Applied Multi-Criteria Decision Making and Analytical Hierarchy Process to evaluate spatial suitability for data centre development using multiple geographic criteria.",
    role: "Carried out the criteria selection, weighting and overlay analysis for this coursework project.",
    methodology: ["Criteria selection", "Standardization / reclassification of input layers", "AHP pairwise comparison for criteria weighting", "Weighted overlay analysis"],
    outputs: ["Reclassified suitability layers", "Final site suitability map for data centre development"],
    learned: "Structuring a defensible AHP weighting scheme and combining it with GIS overlay analysis to support a siting decision.",
    links: {},
    gallery: [
      { label: "Input Criteria Layers", caption: "Geographic criteria used in the analysis.", src: "assets/projects/datacentre/input_criteria_layer.png" },
      { label: "Reclassified Layers", caption: "Standardized criteria layers.", src: "assets/projects/datacentre/reclassified_layer.png" },
      { label: "Weighted Overlay (AHP)", caption: "Combined suitability surface.", src: "assets/projects/datacentre/AHP.png" },
      { label: "Final Suitability Map", caption: "Ranked site suitability output.", src: "assets/projects/datacentre/final_output.png" }
    ]
  },
  {
    id: "agb",
    title: "GIS Training Camp 2: Above-Ground Biomass Estimation",
    year: "2025",
    categoryLabel: "Remote Sensing / GIS / Environmental Analysis",
    categories: ["remote-sensing", "environmental"],
    tools: ["GIS", "Remote Sensing", "Allometric Equations"],
    description: "Field and remote sensing-based assessment of above-ground biomass in the UTM Recreational Forest, combining field measurements, allometric equations, spatial analysis and thematic mapping.",
    role: "Participated in field data collection and contributed to the biomass estimation and mapping workflow.",
    methodology: ["Field data collection", "Allometric equation application", "Biomass estimation", "Spatial analysis", "Web-based visualization of results"],
    outputs: ["Biomass distribution map", "Web-based visualization of results"],
    learned: "Linking field-measured tree parameters to allometric biomass models and presenting the results spatially.",
    links: {},
    gallery: [
      { label: "Field Data Collection", caption: "Collecting tree measurements in the UTM Recreational Forest.", src: "assets/projects/agb/field data collection.jpg" },
      { label: "Methodology / Workflow", caption: "Overview of the biomass estimation workflow.", src: "assets/projects/agb/methodology.png" },
      { label: "Biomass Analysis", caption: "Applying allometric equations to field data.", src: "assets/projects/agb/Biomass_analysis.png" },
      { label: "Biomass Distribution Map", caption: "Spatial distribution of estimated biomass.", src: "assets/projects/agb/Biomass_Distribution_Map.png" }
    ]
  },
  {
    id: "poi",
    title: "Web GIS Application Development: POI System",
    year: "2025",
    categoryLabel: "Web GIS / Database / Spatial Data Management",
    categories: ["web-gis"],
    tools: ["PHP", "MySQL", "Bootstrap", "Leaflet.js"],
    description: "Developed a Web GIS application for managing and visualizing flora and fauna point-of-interest data with spatial database functionality.",
    role: "Built the application end to end, including the spatial database and the map-based management interface.",
    methodology: ["Spatial database design for POI records", "CRUD interface for flora and fauna data", "Leaflet-based POI visualization"],
    outputs: ["Interactive POI map", "Add / edit interface for POI records"],
    learned: "Managing spatial data through a full CRUD workflow rather than static mapping alone.",
    links: {},
    gallery: [
      { label: "Main Interface", caption: "Landing view of the POI Web GIS application.", src: "assets/projects/poi/main_interface.png" },
      { label: "POI Map", caption: "Flora and fauna points of interest on the map.", src: "assets/projects/poi/poi_map.png" },
      { label: "Add / Edit POI Interface", caption: "Form for managing POI records.", src: "assets/projects/poi/add_edit_poi.png" },
      { label: "Database / Management Interface", caption: "Backend view of stored spatial data.", src: "assets/projects/poi/Database.png" }
    ]
  },
  {
    id: "wind-sarawak",
    title: "Monitoring Wind Speed and Direction in Sarawak",
    year: "2025",
    categoryLabel: "Environmental Data Analysis / Remote Sensing / Geospatial Visualization",
    subject: "Non-Imaging Remote Sensing",
    categories: ["environmental", "remote-sensing", "data-visualization"],
    tools: ["GIS", "Remote Sensing", "Environmental Data"],
    description: "Analysed wind speed and wind direction patterns in Sarawak using environmental and spatial data to visualize geographic variation and identify spatial patterns.",
    role: "Processed the environmental dataset and produced the wind speed and direction visualizations for this non-imaging remote sensing project.",
    methodology: ["Environmental and spatial data processing", "Wind speed mapping", "Wind direction vector visualization"],
    outputs: ["Wind speed distribution map", "Wind direction vector visualization", "Analytical summary chart"],
    learned: "Representing directional environmental data spatially using vector symbology.",
    links: {},
    gallery: [
      { label: "Input Data Visualization", caption: "Environmental dataset used for the analysis.", src: "assets/projects/sarawak-wind/input_data_visualization.jpg" },
      { label: "Wind Speed Map", caption: "Spatial distribution of wind speed across Sarawak.", src: "assets/projects/sarawak-wind/wind_speed_map.jpg" },
      { label: "Wind Direction Visualization", caption: "Vector-based wind direction pattern.", src: "assets/projects/sarawak-wind/wind_direction_vizualization.png" },
      { label: "Final Analytical Output", caption: "Summary chart of findings.", src: "assets/projects/sarawak-wind/final_output.png" }
    ]
  }
];

PROJECTS.push(...[
  {
    "id": "malaysia-haze-watch",
    "title": "Malaysia Haze Watch",
    "year": "2026",
    "location": "Malaysia",
    "categoryLabel": "Environmental Web GIS / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "environmental"
    ],
    "tools": [
      "Web GIS",
      "Air Quality",
      "Satellite Data"
    ],
    "description": "Explore Malaysian haze observations alongside air-pollution, wind and satellite heat-detection context. Station observations and district estimates are distinguished; heat detections do not establish burned area or the cause of haze.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "Station IPU and labelled district estimates",
      "PM2.5, wind and satellite-hotspot context",
      "Source and interpretation guidance"
    ],
    "outputs": [
      "Station IPU and labelled district estimates",
      "PM2.5, wind and satellite-hotspot context",
      "Source and interpretation guidance"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://eqal11.github.io/malaysia-haze-watch/",
      "View Code": "https://github.com/eqal11/malaysia-haze-watch"
    },
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/malaysia-haze-watch.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  },
  {
    "id": "hulu-selangor-nrw",
    "title": "Hulu Selangor NRW Monitor",
    "year": "2026",
    "location": "Hulu Selangor",
    "categoryLabel": "Utility Web GIS / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "spatial-analysis"
    ],
    "tools": [
      "Leaflet.js",
      "GeoJSON",
      "QA/QC"
    ],
    "description": "A demonstration dashboard for comparing non-revenue water across district metered areas, exploring infrastructure and leak reports, and checking data quality. All utility records and boundaries are synthetic; this is a portfolio demonstration.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "Monthly and annual DMA water balances",
      "Infrastructure and leak-report layers",
      "QA/QC checks and CSV issue export"
    ],
    "outputs": [
      "Monthly and annual DMA water balances",
      "Infrastructure and leak-report layers",
      "QA/QC checks and CSV issue export"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://eqal11.github.io/hulu-selangor-nrw/",
      "View Code": "https://github.com/eqal11/hulu-selangor-nrw"
    },
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/hulu-selangor-nrw.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  },
  {
    "id": "malaysia-transit-live",
    "title": "Malaysia Transit Live",
    "year": "2026",
    "location": "Malaysia",
    "categoryLabel": "Transport Web GIS / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "data-visualization"
    ],
    "tools": [
      "Interactive Mapping",
      "Transit Networks",
      "Vehicle Reports"
    ],
    "description": "Explore Malaysian public-transport networks, stations and terminal connections, with vehicle reports where available. The interface communicates live-data coverage rather than implying every service is tracked.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "Transport-network exploration",
      "Stations and terminal connections",
      "Vehicle reports and coverage information"
    ],
    "outputs": [
      "Transport-network exploration",
      "Stations and terminal connections",
      "Vehicle reports and coverage information"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://malaysia-transit-live.netlify.app/"
    },
    // TODO(eqal11): the repository github.com/eqal11/malaysia-transit-live is private (visitors got a 404).
    // Add back "View Code": "https://github.com/eqal11/malaysia-transit-live" once it is public.
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/malaysia-transit-live.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  },
  {
    "id": "last-meter-delivery",
    "title": "Last-Meter Delivery 3D",
    "year": "2026",
    "location": "Kuala Lumpur",
    "categoryLabel": "3D Web GIS / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "spatial-analysis"
    ],
    "tools": [
      "3D Visualization",
      "Indoor Navigation",
      "Simulation"
    ],
    "description": "A vertical-addressing and indoor-navigation simulator exploring the final metres of a delivery. Select a demonstration building, explore floors and try different user roles.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "Demonstration buildings and floor exploration",
      "Explorer, food-rider and courier roles",
      "Map-pin and camera controls"
    ],
    "outputs": [
      "Demonstration buildings and floor exploration",
      "Explorer, food-rider and courier roles",
      "Map-pin and camera controls"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://last-meter-delivery-kl.netlify.app/"
    },
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/last-meter-delivery.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  },
  {
    "id": "site-selection-malaysia",
    "title": "Site Selection Malaysia",
    "year": "2026",
    "location": "Malaysia",
    "categoryLabel": "Spatial Decision Support / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "spatial-analysis"
    ],
    "tools": [
      "Open Geospatial Data",
      "Weighted Criteria",
      "Scenario Exploration"
    ],
    "description": "Explore business-location suitability using open geospatial data. Adjust city, business type and criterion weights to compare scenarios; this supports exploration rather than guaranteeing business performance.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "City and business-type selection",
      "Adjustable criterion weights",
      "Shareable scenario URL"
    ],
    "outputs": [
      "City and business-type selection",
      "Adjustable criterion weights",
      "Shareable scenario URL"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://site-selection-malaysia.netlify.app/#city=kuala-lumpur&business=cafe&weights=25%2C20%2C20%2C15%2C10%2C10"
    },
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/site-selection-malaysia.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  },
  {
    "id": "kl-corporate-explorer",
    "title": "KL Corporate District 3D Explorer",
    "year": "2026",
    "location": "Kuala Lumpur",
    "categoryLabel": "3D Urban Exploration / AI-assisted Development",
    "categories": [
      "web-gis",
      "gis",
      "ai-assisted",
      "data-visualization"
    ],
    "tools": [
      "CesiumJS",
      "3D City Visualization",
      "Urban Exploration"
    ],
    "description": "Explore six Kuala Lumpur corporate districts in 3D, compare landmark heights and investigate rail connections and urban shadows through an interactive city interface.",
    "role": "Personal vibe-coding project developed with AI assistance, focused on the application concept and iterative refinement of the interface.",
    "methodology": [
      "AI-assisted prototyping and iterative development",
      "Six corporate districts",
      "Landmark-height comparisons",
      "Rail connections and urban shadows"
    ],
    "outputs": [
      "Six corporate districts",
      "Landmark-height comparisons",
      "Rail connections and urban shadows"
    ],
    "learned": "Exploring how interactive geospatial interfaces communicate data, scenarios and interpretation limits.",
    "links": {
      "Go to Site": "https://kl-corporate-explorer.netlify.app/#klcc"
    },
    "gallery": [
      {
        "label": "Project overview",
        "caption": "Designed project cover, not a screenshot. Select Go to Site to explore the published application.",
        "src": "assets/projects/new-projects/kl-corporate-explorer.svg"
      }
    ],
    "previewLabel": "AI-assisted project"
  }
]);

const CERTS = [
  {name:'Web GIS Development', year:'2026', tags:['2026','web-gis'], file:'assets/certificates/webGIS_shazwan_UDEMY.jpg'},
  {name:'Grab GeoStars', year:'2025', tags:['2025','gis'], file:'assets/certificates/GrabGeoStars_shazwan.pdf'},
  {name:'Getting Started with BigQuery GIS for Data Analysts — Google Cloud', year:'2026', tags:['2026','data','gis'], file:'assets/certificates/Coursera_BigQueryGIS.pdf'},
  {name:'SuperMap Basic Training', year:'2026', tags:['2026','gis'], file:'assets/certificates/supermap-basic-training.pdf'},
  {name:'Talent & Competency Management Course', year:'2026', tags:['2026','other'], file:'assets/certificates/talent-competency-management.pdf'},
  {name:'Master Microsoft Excel: Apply, Analyze & Visualize Data', year:'2026', tags:['2026','other'], file:'assets/certificates/Coursera_excel.pdf'}
];

/* ---------------------------------------------------------
   Geospatial Engineering & Web GIS collection (2026).
   Shown first, as featured cards. Gallery images are real
   screenshots of the published sites captured on 28 Nov 2026.
   --------------------------------------------------------- */
const ENGINEERING_PROJECTS = [
  {
    id: "klang-valley-digital-twin",
    collection: "engineering",
    title: "Klang Valley Digital Twin | 3D Urban & Environmental Observatory",
    year: "2026",
    location: "Klang Valley, Malaysia",
    categoryLabel: "3D Web GIS / Geospatial Data Engineering / Environmental Data Visualisation",
    categories: ["web-gis", "gis", "spatial-analysis", "data-visualization", "environmental"],
    tools: ["CesiumJS", "React", "TypeScript", "Vite", "Zustand", "Turf.js", "h3-js", "Web Workers", "uPlot", "Vitest", "Vercel"],
    keywords: ["3D Web GIS", "Urban Digital Twin", "Geospatial Data Engineering", "Interactive Environmental Visualisation", "Model-based Weather & Air Quality Data", "Spatial Analysis", "H3 Hexagonal Grid", "Time-series Visualisation", "Forecast Exploration", "Open Data Integration"],
    description: "Developed an interactive 3D Web GIS for Klang Valley using CesiumJS, React and TypeScript. Integrated model-based weather and air-quality forecasts, terrain data and public transit stops, with spatial interpolation, H3 grid analysis, time-series charts and geospatial exports.",
    dataNote: "Weather and air-quality values are model-based estimates from Open-Meteo, not ground station observations.",
    role: "Independent portfolio project. Designed and developed the 3D application, its data integration and the spatial analysis features.",
    methodology: [
      "3D map with terrain and OpenStreetMap buildings via Cesium ion",
      "Open-Meteo API integration for model-based weather and air quality",
      "IDW spatial interpolation and bilinear sampling",
      "Time-travel controls to explore past and forecast data",
      "Processing of GTFS transit stops, elevation data and H3 hexagonal grid",
      "Straight-line transit accessibility analysis",
      "Web Workers and batched rendering for heavy geospatial computation",
      "GeoJSON/CSV export, caching, snapshot fallback and automated tests"
    ],
    outputs: [
      "Interactive 3D view of Klang Valley with terrain and OpenStreetMap buildings",
      "Model-based weather and air-quality exploration across past and forecast hours",
      "H3 grid analysis and straight-line transit accessibility layers",
      "GeoJSON and CSV exports of the analysed data"
    ],
    learned: "Keeping heavy geospatial computation responsive in the browser, and labelling model-based environmental data clearly so it is never mistaken for ground observations.",
    links: { "Go to Site": "https://klang-valley-digital-twin.vercel.app" },
    gallery: [
      { label: "3D city view of Kuala Lumpur", caption: "Screenshot of the published application, captured on 28 November 2026. Buildings are coloured by height; environmental values are model-based and change over time.", src: "assets/projects/klang-valley-digital-twin/overview.webp" }
    ],
    previewLabel: "Live site screenshot"
  },
  {
    id: "powergrid-intelligence",
    collection: "engineering",
    title: "PowerGrid Intelligence: Electricity Distribution Asset Management & Spatial Intelligence Web GIS",
    year: "2026",
    location: "Selangor, Malaysia",
    categoryLabel: "Utility Web GIS / Spatial Database / Full-stack GIS",
    categories: ["web-gis", "gis", "spatial-analysis"],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Leaflet", "Turf.js", "Recharts", "PostgreSQL", "PostGIS", "Supabase", "Zod", "Vitest", "Cloudflare Pages"],
    keywords: ["Utility Web GIS", "PostGIS Spatial Analysis", "Asset Management", "Open Data Pipeline", "Row Level Security", "Audit Logging"],
    description: "A full-stack Web GIS for electricity infrastructure asset management covering all nine districts of Selangor, Malaysia. It manages 7,664 real OpenStreetMap power assets with full data provenance. Users can map, filter, analyse and report on substations, transmission lines, towers and transformers. All spatial analysis runs server-side in PostGIS. Access control, data-integrity rules and audit logging are enforced in the database. Built only with real open data.",
    role: "Independent portfolio project. Designed and built the full stack, from the open-data pipeline and PostGIS database to the mapping interface.",
    methodology: [
      "Server-side PostGIS analysis: geodesic buffers, KNN nearest-asset search, point-in-polygon, density choropleths",
      "Reproducible open-data pipeline (Overpass API and OpenDOSM API to GeoJSON to validated PostGIS import): 7,664 power assets and 12,276 road and river features across 9 districts",
      "Expanded from a 3-district pilot to statewide without changing any existing record (verified by hash)",
      "Row Level Security, role-based access (Admin / GIS Editor / Viewer / public read-only) and automatic audit trail"
    ],
    outputs: [
      "Asset management module with maintenance records, inspections and work orders, plus CSV, GeoJSON and PDF export",
      "87 automated tests (unit, UI and database)",
      "Spatial query optimisation, map data load time reduced from about 2.1 s to 1.4 s"
    ],
    learned: "Moving spatial analysis, access control and data-integrity rules into the database, and keeping every record traceable to its open-data source.",
    links: {
      "Go to Site": "https://powergrid-intelligence.pages.dev",
      "View Code": "https://github.com/eqal11/powergrid-intelligence"
    },
    gallery: [
      { label: "Executive dashboard", caption: "Screenshot of the published application, captured on 28 November 2026. Figures are computed live from the database.", src: "assets/projects/powergrid-intelligence/dashboard.webp" },
      { label: "GIS Explorer", caption: "Screenshot of the GIS Explorer map with substations, power lines and district boundaries across Selangor, captured on 28 November 2026.", src: "assets/projects/powergrid-intelligence/gis-explorer.webp" }
    ],
    previewLabel: "Live site screenshot"
  },
  {
    id: "klia-live-flight-tracker",
    collection: "engineering",
    title: "KLIA Live Flight Tracker 3D",
    year: "2026",
    location: "KLIA, Sepang, Malaysia",
    categoryLabel: "3D Web GIS / Aviation Data Visualisation / Serverless Data Pipeline",
    categories: ["web-gis", "gis", "spatial-analysis", "data-visualization"],
    tools: ["MapLibre GL JS", "deck.gl", "React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Pages", "Workers", "D1", "Vitest", "Overpass API"],
    keywords: ["3D Web GIS", "Real-time ADS-B Tracking", "ICAO Annex 14 OLS", "Serverless Data Pipeline", "H3 Density Analytics", "Flight Replay"],
    description: "A real-time 3D Web GIS application that tracks aircraft around Kuala Lumpur International Airport using open ADS-B data. It models ICAO Annex 14 Obstacle Limitation Surfaces in 3D and checks 2,352 OpenStreetMap buildings for surface penetration. Live weather (METAR/TAF), terrain, H3 traffic density analytics and 72-hour flight replay are included. It runs fully serverless on Cloudflare, with an automated data collector storing flight history every minute.",
    role: "Independent portfolio project. Designed and developed the 3D tracking interface, the obstacle analysis and the serverless data collector.",
    methodology: [
      "Real-time 3D tracking within a 100 NM radius of KLIA with automatic failover between two ADS-B sources",
      "Serverless pipeline (Cloudflare Workers + D1) collecting snapshots every minute, about 12% of the free-tier write limit",
      "METAR/TAF weather, headwind and crosswind calculation, dead reckoning and trajectory interpolation"
    ],
    outputs: [
      "5 ICAO Annex 14 obstacle limitation surfaces modelled for 3 runways, 2,352 buildings analysed, 6 penetrations identified",
      "Analytics: runway usage, traffic flow, airline statistics, H3 density maps, flight movement classification (arrival, departure, overflight)",
      "84 automated unit tests"
    ],
    learned: "Turning an aviation standard into 3D geometry that can be tested against real buildings, and running a reliable data collector within a serverless free tier.",
    links: { "Go to Site": "https://klia-flight-tracker.pages.dev" },
    // TODO(eqal11): add "View Code": "https://github.com/eqal11/klia-flight-tracker" to links once the repository is made public.
    gallery: [
      { label: "Live tracking view", caption: "Screenshot of the published application, captured on 28 November 2026. Aircraft and counts reflect traffic at the time of capture.", src: "assets/projects/klia-live-flight-tracker/live-tracking.webp" }
    ],
    previewLabel: "Live site screenshot"
  }
];

PROJECTS.unshift(...ENGINEERING_PROJECTS);

/* =========================================================
   COLLECTIONS, FILTERS AND HELPERS
   ========================================================= */
const COLLECTIONS = [
  { id: "engineering", title: "Geospatial Engineering & Web GIS", note: "Full-stack and 3D Web GIS applications built with real open data." },
  { id: "academic", title: "Academic & university projects", note: "Research, coursework and geospatial evidence." },
  { id: "studio", title: "Geospatial Application Studio", note: "Personal explorations developed with AI assistance." }
];
PROJECTS.forEach(p => { if (!p.collection) p.collection = p.categories.includes("ai-assisted") ? "studio" : "academic"; });
const ORDERED = COLLECTIONS.flatMap(c => PROJECTS.filter(p => p.collection === c.id));

const FILTER_LABELS = {
  "all": "All projects",
  "geospatial-engineering": "Geospatial Engineering",
  "web-gis": "Web GIS",
  "gis": "GIS",
  "spatial-analysis": "Spatial Analysis",
  "remote-sensing": "Remote Sensing",
  "environmental": "Environmental",
  "data-visualization": "Data Visualisation",
  "ai-assisted": "AI-Assisted Development",
  "academic": "Academic Projects"
};
function matchFilter(p, f) {
  if (f === "all") return true;
  if (f === "geospatial-engineering") return p.collection === "engineering";
  if (f === "academic") return p.collection === "academic";
  return p.categories.includes(f);
}
function matchSearch(p, q) {
  if (!q) return true;
  const hay = [p.title, p.description, p.categoryLabel, p.location || "", p.tools.join(" "), (p.keywords || []).join(" ")].join(" ").toLowerCase();
  return q.split(/\s+/).every(word => hay.includes(word));
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = s => esc(encodeURI(s));
/* Cards and the modal use compressed WebP thumbnails; the lightbox loads the original file. */
function thumbOf(src) {
  if (/\.svg$/i.test(src)) return src;
  return "assets/thumbs/" + src.replace(/^assets\//, "").replace(/\.[a-z0-9]+$/i, ".webp");
}
const icon = (name, cls = "icon") => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
const isCover = src => /\.svg$/i.test(src);
function imageAlt(p, g) {
  return isCover(g.src) ? `Designed cover for ${p.title}` : `${g.label}, from ${p.title}`;
}
function chipList(items, max, cls, label) {
  const shown = items.slice(0, max), extra = items.length - shown.length;
  return `<ul class="${cls}" aria-label="${esc(label)}">` +
    shown.map(t => `<li>${esc(t)}</li>`).join("") +
    (extra > 0 ? `<li class="more"><span aria-hidden="true">+${extra}</span><span class="sr-only">and ${extra} more</span></li>` : "") +
    `</ul>`;
}

/* =========================================================
   PROJECT RENDERING
   ========================================================= */
const grid = document.getElementById("projects-grid");
const statusEl = document.getElementById("project-status");
let activeFilter = "all", searchTerm = "";

function featureCard(p, i) {
  const live = p.links["Go to Site"], code = p.links["View Code"], g = p.gallery[0];
  return `<article class="feature" data-id="${p.id}">
    <div class="feature-media" data-open="${p.id}">
      <img src="${url(thumbOf(g.src))}" alt="${esc(imageAlt(p, g))}" width="960" height="600" loading="${i === 0 ? "eager" : "lazy"}" decoding="async">
      <span class="media-tag">${esc(p.previewLabel || "Project image")}</span>
    </div>
    <div class="feature-body">
      <p class="feature-cat"><span class="chip chip--cat">${esc(p.categoryLabel.split(" / ")[0])}</span><span>${esc(p.year)}</span><span>${esc(p.location)}</span></p>
      <h4 class="feature-title">${esc(p.title)}</h4>
      <p class="feature-desc">${esc(p.description)}</p>
      ${p.dataNote ? `<p class="note">${icon("info")}${esc(p.dataNote)}</p>` : ""}
      ${p.disclaimer ? `<p class="note note--warn">${icon("info")}${esc(p.disclaimer)}</p>` : ""}
      ${chipList(p.keywords || p.tools, 5, "chips", "Keywords")}
      <div class="feature-actions">
        ${live ? `<a class="btn btn-primary" href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live demo ${icon("external")}<span class="sr-only">(opens in a new tab)</span></a>` : ""}
        ${code ? `<a class="btn btn-ghost" href="${esc(code)}" target="_blank" rel="noopener noreferrer">${icon("code")} Source<span class="sr-only">(opens in a new tab)</span></a>` : ""}
        <button class="btn-text" type="button" data-project="${p.id}">Project details ${icon("arrow-right")}</button>
      </div>
    </div>
  </article>`;
}

function card(p) {
  const live = p.links && p.links["Go to Site"], g = p.gallery[0];
  return `<article class="card" data-id="${p.id}">
    <div class="card-media${isCover(g.src) ? " card-media--cover" : ""}" data-open="${p.id}">
      <img src="${url(thumbOf(g.src))}" alt="${esc(imageAlt(p, g))}" width="960" height="600" loading="lazy" decoding="async">
    </div>
    <div class="card-body">
      <p class="card-meta"><span class="chip chip--cat">${esc(p.categoryLabel.split(" / ")[0])}</span><span>${esc(p.year)}</span></p>
      <h4 class="card-title">${esc(p.title)}</h4>
      ${p.subject ? `<p class="card-subject">Subject: ${esc(p.subject)}</p>` : ""}
      <p class="card-desc">${esc(p.description)}</p>
      ${chipList(p.tools, 3, "tech", "Tools")}
      <div class="card-actions">
        <button class="btn btn-sm btn-primary" type="button" data-project="${p.id}">View details<span class="sr-only">: ${esc(p.title)}</span></button>
        ${live ? `<a class="link-ext" href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live site ${icon("external")}<span class="sr-only">(opens in a new tab)</span></a>` : ""}
      </div>
    </div>
  </article>`;
}

function renderProjects() {
  const q = searchTerm.trim().toLowerCase();
  const list = ORDERED.filter(p => matchFilter(p, activeFilter) && matchSearch(p, q));
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><h3>No projects match${q ? ` “${esc(searchTerm.trim())}”` : ""}</h3><p>Try a different keyword, or reset the filters to see all ${PROJECTS.length} projects.</p><button class="btn btn-primary" type="button" id="reset-search">Reset filters</button></div>`;
  } else {
    grid.innerHTML = COLLECTIONS.map(c => {
      const items = list.filter(p => p.collection === c.id);
      if (!items.length) return "";
      const featured = c.id === "engineering";
      return `<section class="collection collection--${c.id}" aria-labelledby="col-${c.id}">
        <div class="collection-head">
          <div><h3 id="col-${c.id}">${esc(c.title)}</h3><p>${esc(c.note)}</p></div>
          <span class="collection-count">${items.length} ${items.length === 1 ? "project" : "projects"}</span>
        </div>
        <div class="${featured ? "feature-list" : "card-grid"}">${items.map(featured ? featureCard : card).join("")}</div>
      </section>`;
    }).join("");
  }
  const label = activeFilter === "all" ? "" : ` in ${FILTER_LABELS[activeFilter]}`;
  statusEl.textContent = list.length === PROJECTS.length
    ? `Showing all ${PROJECTS.length} projects`
    : `Showing ${list.length} of ${PROJECTS.length} projects${label}${q ? ` matching “${searchTerm.trim()}”` : ""}`;
}

grid.addEventListener("click", e => {
  const trigger = e.target.closest("[data-project],[data-open]");
  if (trigger) { openModal(trigger.dataset.project || trigger.dataset.open, trigger); return; }
  if (e.target.closest("#reset-search")) resetFilters();
});

/* Filter tabs: counts come from the data so the HTML never drifts. */
const tabs = [...document.querySelectorAll("#filter-tabs .filter-tab")];
tabs.forEach(btn => {
  const n = PROJECTS.filter(p => matchFilter(p, btn.dataset.filter)).length;
  let count = btn.querySelector(".count");
  if (!count) { count = document.createElement("span"); count.className = "count"; btn.appendChild(count); }
  count.textContent = n;
  btn.setAttribute("aria-pressed", btn.dataset.filter === activeFilter);
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});
function setFilter(f) {
  activeFilter = f;
  tabs.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === f));
  renderProjects();
}
const searchInput = document.getElementById("project-search");
searchInput.addEventListener("input", e => { searchTerm = e.target.value; renderProjects(); });
function resetFilters() {
  searchTerm = ""; searchInput.value = ""; setFilter("all");
  tabs[0].focus();
}
renderProjects();

/* Stats derived from the data. */
const statValues = {
  projects: PROJECTS.length,
  live: PROJECTS.filter(p => p.links && p.links["Go to Site"]).length
};
document.querySelectorAll("[data-stat]").forEach(el => { el.textContent = statValues[el.dataset.stat]; });

/* =========================================================
   PROJECT MODAL (native <dialog>)
   ========================================================= */
const modal = document.getElementById("project-modal");
const modalPanel = document.getElementById("modal-panel");
let currentIndex = 0, modalReturnFocus = null;

function listSection(title, items) {
  return items && items.length ? `<section class="modal-section"><h3>${title}</h3><ul class="dot-list">${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></section>` : "";
}
function fillModal(p) {
  const collection = COLLECTIONS.find(c => c.id === p.collection);
  const g0 = p.gallery[0];
  const links = Object.entries(p.links || {});
  const prev = ORDERED[(currentIndex - 1 + ORDERED.length) % ORDERED.length];
  const next = ORDERED[(currentIndex + 1) % ORDERED.length];
  modalPanel.innerHTML = `
    <div class="modal-bar">
      <p class="modal-crumb">${esc(collection.title)} <span>${currentIndex + 1} of ${ORDERED.length}</span></p>
      <button class="icon-btn" type="button" id="modal-close" aria-label="Close project details">${icon("x")}</button>
    </div>
    <figure class="modal-hero">
      <button class="modal-hero-btn" type="button" data-lightbox="0" aria-label="Enlarge image: ${esc(g0.label)}">
        <img src="${url(thumbOf(g0.src))}" alt="${esc(imageAlt(p, g0))}" width="960" height="600" decoding="async">
      </button>
      <figcaption>${esc(g0.caption)}</figcaption>
    </figure>
    <div class="modal-body">
      <p class="modal-meta"><span class="chip chip--cat">${esc(p.categoryLabel)}</span><span>${esc(p.year)}</span>${p.location ? `<span>${esc(p.location)}</span>` : ""}${p.subject ? `<span>Subject: ${esc(p.subject)}</span>` : ""}</p>
      <h2 id="modal-title" class="modal-title">${esc(p.title)}</h2>
      ${p.disclaimer ? `<p class="note note--warn">${icon("info")}${esc(p.disclaimer)}</p>` : ""}
      <section class="modal-section"><h3>Overview</h3><p>${esc(p.description)}</p>${p.dataNote ? `<p class="note">${icon("info")}${esc(p.dataNote)}</p>` : ""}<p>${esc(p.role)}</p></section>
      ${listSection("Technical work", p.methodology)}
      ${listSection("Outputs", p.outputs)}
      <section class="modal-section"><h3>Tech stack</h3>
        <ul class="chips" aria-label="Tools">${p.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.keywords ? `<h4 class="modal-sub">Keywords</h4><ul class="chips chips--quiet" aria-label="Keywords">${p.keywords.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      </section>
      ${p.gallery.length > 1 ? `<section class="modal-section"><h3>Gallery <span class="muted">${p.gallery.length} images</span></h3>
        <ul class="gallery">${p.gallery.map((g, i) => `<li><button class="gallery-item" type="button" data-lightbox="${i}" aria-label="Enlarge image ${i + 1} of ${p.gallery.length}: ${esc(g.label)}">
          <img src="${url(thumbOf(g.src))}" alt="" width="960" height="600" loading="lazy" decoding="async"><span>${esc(g.label)}</span></button></li>`).join("")}</ul></section>` : ""}
      <section class="modal-section"><h3>Links</h3>${links.length
        ? `<div class="link-row">${links.map(([label, href]) => `<a class="btn ${label === "Go to Site" ? "btn-primary" : "btn-ghost"}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label === "Go to Site" ? "Live demo" : label === "View Code" ? "Source code" : esc(label)} ${icon("external")}<span class="sr-only">(opens in a new tab)</span></a>`).join("")}</div>`
        : `<p class="muted">No public link for this project. The images above show the project evidence.</p>`}</section>
      ${p.learned ? `<section class="modal-section"><h3>What I learned</h3><p>${esc(p.learned)}</p></section>` : ""}
      <nav class="modal-nav" aria-label="Browse projects">
        <button type="button" data-step="-1"><span class="modal-nav-dir">${icon("arrow-left")} Previous</span><span class="modal-nav-title">${esc(prev.title)}</span></button>
        <button type="button" data-step="1"><span class="modal-nav-dir">Next ${icon("arrow-right")}</span><span class="modal-nav-title">${esc(next.title)}</span></button>
      </nav>
    </div>`;
}
function openModal(id, trigger) {
  currentIndex = ORDERED.findIndex(p => p.id === id);
  if (currentIndex < 0) return;
  modalReturnFocus = trigger && trigger.matches("button,a") ? trigger : grid.querySelector(`[data-id="${id}"] [data-project]`);
  fillModal(ORDERED[currentIndex]);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  document.getElementById("modal-close").focus();
}
function stepModal(step) {
  currentIndex = (currentIndex + step + ORDERED.length) % ORDERED.length;
  fillModal(ORDERED[currentIndex]);
  modal.scrollTop = 0;
  modalPanel.querySelector(`[data-step="${step}"]`).focus();
}
modal.addEventListener("click", e => {
  if (e.target === modal) { modal.close(); return; }
  if (e.target.closest("#modal-close")) { modal.close(); return; }
  const step = e.target.closest("[data-step]");
  if (step) { stepModal(Number(step.dataset.step)); return; }
  const lbTrigger = e.target.closest("[data-lightbox]");
  if (lbTrigger) openLightbox(ORDERED[currentIndex], Number(lbTrigger.dataset.lightbox), lbTrigger);
});
modal.addEventListener("close", () => {
  if (modalReturnFocus && document.contains(modalReturnFocus)) modalReturnFocus.focus();
});

/* =========================================================
   LIGHTBOX: shows the full, uncropped original image
   ========================================================= */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
let lbState = null, lbReturnFocus = null;
function renderLightbox() {
  const { p, idx } = lbState, g = p.gallery[idx];
  document.getElementById("lb-count").textContent = `Image ${idx + 1} of ${p.gallery.length}`;
  document.getElementById("lb-caption").textContent = `${g.label}. ${g.caption}`;
  lbImg.alt = imageAlt(p, g);
  lbImg.src = encodeURI(thumbOf(g.src));
  const full = new Image();
  full.onload = () => { if (lbState && lbState.p.gallery[lbState.idx] === g) lbImg.src = full.src; };
  full.src = encodeURI(g.src);
  lb.classList.toggle("single", p.gallery.length < 2);
}
function openLightbox(p, idx, trigger) {
  lbReturnFocus = trigger;
  lbState = { p, idx };
  renderLightbox();
  lb.showModal();
  document.getElementById("lb-close").focus();
}
function stepLightbox(step) {
  const n = lbState.p.gallery.length;
  lbState.idx = (lbState.idx + step + n) % n;
  renderLightbox();
}
document.getElementById("lb-close").addEventListener("click", () => lb.close());
document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});
lb.addEventListener("close", () => { if (lbReturnFocus && document.contains(lbReturnFocus)) lbReturnFocus.focus(); });

/* =========================================================
   CERTIFICATIONS
   ========================================================= */
const certGrid = document.getElementById("cert-grid");
function renderCerts(list) {
  certGrid.innerHTML = list.map(c => {
    const pdf = /\.pdf$/i.test(c.file);
    return `<article class="cert">
      <div class="cert-thumb">${pdf
        ? `<div class="doc-cover">${icon("file", "icon doc-icon")}<span>PDF certificate</span></div>`
        : `<img src="${url(thumbOf(c.file))}" alt="Certificate: ${esc(c.name)}" width="960" height="714" loading="lazy" decoding="async">`}</div>
      <div class="cert-body">
        <p class="cert-year">${esc(c.year)}</p>
        <h3 class="cert-name">${esc(c.name)}</h3>
        <a class="link-ext" href="${url(c.file)}" target="_blank" rel="noopener">View certificate ${icon("external")}<span class="sr-only">(opens in a new tab)</span></a>
      </div>
    </article>`;
  }).join("");
}
renderCerts(CERTS);
const certTabs = [...document.querySelectorAll("#cert-filter .filter-tab")];
certTabs.forEach(btn => {
  btn.setAttribute("aria-pressed", btn.dataset.cfilter === "all");
  btn.addEventListener("click", () => {
    certTabs.forEach(b => b.setAttribute("aria-pressed", b === btn));
    const f = btn.dataset.cfilter;
    renderCerts(f === "all" ? CERTS : CERTS.filter(c => c.tags.includes(f)));
  });
});
