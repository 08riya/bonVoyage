// src/components/PlaceSearchOSM.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../AuthContext.tsx";

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/250x150.png?text=Place+Image";

const PlaceSearchOSM = ({ tripId, onPlaceSaved }) => {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTripId, setSelectedTripId] = useState(tripId || "");
  const [userTrips, setUserTrips] = useState([]);

  // Load user trips if not passed
  useEffect(() => {
    if (!tripId && user) {
      loadUserTrips();
    }
  }, [tripId, user]);

  const loadUserTrips = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/trips", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUserTrips(data.data || []);
      }
    } catch (err) {
      console.error("Failed to load trips:", err);
    }
  };

  // ✅ Search places using Nominatim API
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        query
      )}&format=json&limit=10`;

      const res = await fetch(url, {
        headers: {
          "User-Agent": "TravelPlannerApp/1.0", // required by Nominatim policy
        },
      });

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      if (data.length === 0) {
        setError("No results found");
      } else {
        // Add mock rating for demo
        const mapped = data.map((place) => ({
          ...place,
          rating: (Math.random() * 5).toFixed(1),
        }));
        setResults(mapped);
      }
    } catch (err) {
      setError("Failed to fetch places");
    } finally {
      setLoading(false);
    }
  };

  // Save to trip
  const saveToTrip = async (place) => {
    if (!selectedTripId) {
      alert("Please select a trip first");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const placeData = {
        name: place.display_name.split(",")[0] || "Unnamed Place",
        address: place.display_name,
        coordinates: { lat: place.lat, lng: place.lon },
        rating: parseFloat(place.rating),
        placeId: place.place_id.toString(),
        category: place.type || "place",
        notes: `Saved from OpenStreetMap Nominatim`,
      };

      const res = await fetch(`/api/trips/${selectedTripId}/places`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(placeData),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.message || "Failed to save place");
        return;
      }

      alert("Place saved successfully!");
      onPlaceSaved?.();
    } catch (err) {
      console.error(err);
      alert("Error saving place");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Places (OpenStreetMap)</h2>

      {!tripId && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontWeight: "bold" }}>Select Trip:</label>
          <select
            value={selectedTripId}
            onChange={(e) => setSelectedTripId(e.target.value)}
            style={{ marginLeft: "10px", padding: "5px" }}
          >
            <option value="">Choose...</option>
            {userTrips.map((t) => (
              <option key={t._id} value={t._id}>
                {t.title} - {t.destination}
              </option>
            ))}
          </select>
        </div>
      )}

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a place..."
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          style={{ padding: "5px", width: "300px", marginRight: "10px" }}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {results.map((place) => (
          <div
            key={place.place_id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "5px",
              padding: "10px",
              width: "250px",
              background: "#fff",
            }}
          >
            <img
              src={PLACEHOLDER_IMAGE}
              alt="Place"
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />
            <h3 style={{ fontSize: "16px", margin: "8px 0" }}>
              {place.display_name.split(",")[0]}
            </h3>
            <p style={{ fontSize: "14px", color: "#666" }}>
              Rating: {place.rating}/5.0
            </p>
            <p style={{ fontSize: "12px", color: "#888" }}>
              {parseFloat(place.lat).toFixed(4)},{" "}
              {parseFloat(place.lon).toFixed(4)}
            </p>
            <button
              onClick={() => saveToTrip(place)}
              disabled={!selectedTripId}
              style={{
                width: "100%",
                background: selectedTripId ? "#28a745" : "#ccc",
                color: "#fff",
                border: "none",
                padding: "8px",
                borderRadius: "4px",
                cursor: selectedTripId ? "pointer" : "not-allowed",
                marginTop: "10px",
              }}
            >
              Save to Trip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlaceSearchOSM;
