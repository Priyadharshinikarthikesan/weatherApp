import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "3c988715b34ae2d1bad5d01526ee6241"; // replace with your key

  const getReport = async () => {
    setError("");
    setData(null);

    const q = city.trim();
    if (!q) {
      setError("Please enter a city.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
       "https://api.openweathermap.org/data/2.5/weather?q=london&appid=3c988715b34ae2d1bad5d01526ee6241"
      );
      const json = await res.json();
      if (json.cod !== 200) throw new Error(json.message || "Failed to fetch");
      setData({
        weather: json.weather?.[0]?.main,
        temperature: json.main?.temp,
        description: json.weather?.[0]?.description
      });
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Weather Report</h1>
        <p className="subtitle">I can give you a weather report about your city !</p>

        <div className="controls">
          <input
            type="text"
            placeholder="Enter your City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input"
          />
          <button className="btn" onClick={getReport} disabled={loading}>
            {loading ? "Loading..." : "Get Report"}
          </button>
        </div>

        <div className="result">
          <div className="row">
            <span className="label">Weather:</span>
            <span className="value">{data?.weather || ""}</span>
          </div>
          <div className="row">
            <span className="label">Temperature:</span>
            <span className="value">
              {data?.temperature !== undefined && data?.temperature !== null
                ? `${Math.round(data.temperature)}°C`
                : ""}
            </span>
          </div>
          <div className="row">
            <span className="label">Description:</span>
            <span className="value">{data?.description || ""}</span>
          </div>

          {error ? <div className="error">{error}</div> : null}
        </div>
      </div>
    </div>
  );
}

