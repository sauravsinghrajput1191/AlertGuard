
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const getSeverity = (category) => {
  switch (category.toLowerCase()) {
    case "volcanoes":
    case "earthquakes":
    case "severe storms":
      return "Severe";
    case "wildfires":
    case "floods":
      return "Moderate";
    default:
      return "High";
  }
};

const MapSection = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("https://eonet.gsfc.nasa.gov/api/v3/events")
      .then((res) => res.json())
      .then((data) => {
        const sliced = data.events.slice(0, 10);
        setAlerts(sliced);
      })
      .catch((err) => {
        console.error("Error loading map alerts:", err);
      });
  }, []);

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-lg">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {alerts.map((event) => {
          const coords = event.geometry[0]?.coordinates;
          const category = event.categories[0]?.title || "Unknown";
          if (!coords) return null;

          return (
            <Marker key={event.id} position={[coords[1], coords[0]]}>
              <Popup>
                <strong>{event.title}</strong>
                <br />
                Category: {category}
                <br />
                Severity: {getSeverity(category)}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapSection;
