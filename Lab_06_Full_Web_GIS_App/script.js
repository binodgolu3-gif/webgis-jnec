
// TASK 1: Create Map
const map = L.map("map").setView([27.5, 90.4], 8);


// TASK 2: Basemap
const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);


// TASK 3: Layer Groups
// =========================
const dzongkhagLayer = L.layerGroup().addTo(map);
const educationLayer = L.layerGroup();
const healthLayer = L.layerGroup();


// TASK 4: Zoom Function
function zoomToBhutan() {
  map.setView([27.5, 90.4], 8);
}

// TASK 5: Load GeoJSON Data
// Dzongkhag Boundary
fetch("../Data/bhutan_dzong_web.geojson")
  .then(res => res.json())
  .then(data => {

    const dzongLayer = L.geoJSON(data, {
      style: {
        color: "#333",
        weight: 1.2,
        fillColor: "#f39c12",
        fillOpacity: 0.4
      },

      onEachFeature: (feature, layer) => {

        const props = feature.properties;

        // Get name (handles different possible field names)
        const name = props.name || props.NAME || props.dzongkhag || props.Dzongkhag || "Unknown";

        // Get area (handles different field names)
        const area = props.area || props.AREA || props.area_km2 || props.AREA_KM2 || "N/A";

        layer.bindPopup(`
          <div style="font-size:14px;">
            <h4>${name}</h4>
            <b>Area:</b> ${area} sq.km
          </div>
        `);
      }
    });

    dzongLayer.addTo(dzongkhagLayer);
    map.fitBounds(dzongLayer.getBounds());
  })
  .catch(err => console.error("Error loading dzongkhag:", err));


// Education Centers
fetch("../Data/bhutan_education_center.geojson")
  .then(res => res.json())
  .then(data => {
    const eduLayer = L.geoJSON(data, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 6,
          color: "#b2d5ec",
          fillColor: "#3498db",
          fillOpacity: 0.9
        }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`<b>Education Center</b>`);
      }
    });

    eduLayer.addTo(educationLayer);
   })
  .catch(err => console.error("Education load error:", err));
  


// Health Centers
fetch("../Data/bhutan_health_center.geojson")
  .then(res => res.json())
  .then(data => {
    const healthLyr = L.geoJSON(data, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 6,
          color: "#f5a59c",
          fillColor: "#e74c3c",
          fillOpacity: 0.9
        }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`<b>Health Center</b>`);
      }
    });

    healthLyr.addTo(healthLayer);
   })
  .catch(err => console.error("Health load error:", err));


// TASK 6: Layer Control
const baseMaps = {
  "OpenStreetMap": osm
};

const overlayMaps = {
  "Dzongkhag Boundary": dzongkhagLayer,
  "Education Centers": educationLayer,
  "Health Centers": healthLayer
};

L.control.layers(baseMaps, overlayMaps, {
  collapsed: false
}).addTo(map);

