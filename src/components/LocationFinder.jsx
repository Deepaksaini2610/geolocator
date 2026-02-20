import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const API_KEY = "glKrfFnWgoegcJCs7eLD";

const LocationFinder = () => {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [error, setError] = useState("");

  // Initialize map
  useEffect(() => {
    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets/style.json?key=${API_KEY}`,
      center: [78.9629, 20.5937], // India default
      zoom: 4,
    });

    return () => mapRef.current.remove();
  }, []);

  // Search location
  const handleSearch = async () => {
    if (!location) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.maptiler.com/geocoding/${encodeURIComponent(
          location
        )}.json?key=${API_KEY}`
      );

      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;

        mapRef.current.flyTo({
          center: [lng, lat],
          zoom: 12,
        });

        if (markerRef.current) markerRef.current.remove();

        markerRef.current = new maplibregl.Marker()
          .setLngLat([lng, lat])
          .addTo(mapRef.current);
      } else {
        setError("No location found.");
      }
    } catch (err) {
      setError("Something went wrong.");
    }

    setLoading(false);
  };

  // Get current location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported.");
      return;
    }

    setGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        mapRef.current.flyTo({
          center: [longitude, latitude],
          zoom: 14,
        });

        if (markerRef.current) markerRef.current.remove();

        markerRef.current = new maplibregl.Marker()
          .setLngLat([longitude, latitude])
          .addTo(mapRef.current);

        setGpsLoading(false);
      },
      () => {
        setError("Permission denied.");
        setGpsLoading(false);
      }
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
        padding: "20px",
        width:"100vw"
      }}
    >
      <h1 style={{ textAlign: "center" }}>🌍 GeoLocator</h1>

      {/* Search Bar */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          maxWidth: "600px",
          margin: "20px auto",
        }}
      >
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Search city, address, landmark..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(45deg, #00c6ff, #0072ff)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {loading ? "Searching..." : "SEARCH"}
        </button>
      </div>

      {/* GPS Button */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={handleCurrentLocation}
          style={{
            padding: "10px 20px",
            borderRadius: "25px",
            border: "2px solid #fff",
            background: "transparent",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {gpsLoading ? "Locating..." : "📍 Use My Current Location"}
        </button>
      </div>

      {error && (
        <p style={{ textAlign: "center", color: "yellow" }}>{error}</p>
      )}

      {/* Map */}
      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height: "500px",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      />
    </div>
  );
};

export default LocationFinder;