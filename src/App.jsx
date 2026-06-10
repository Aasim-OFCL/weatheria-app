import React, { useState, useEffect } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { FiSearch, FiCloud, FiMapPin } from "react-icons/fi";
import "./App.css";

function App() {
  const [coords, setCoords] = useState({
  lat: 19.076,
  lon: 72.8777,
});
  const [suggestions, setSuggestions] = useState([]);
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bgImage, setBgImage] = useState("");
  const [snow, setSnow] = useState([]);
  const [time, setTime] = useState(new Date());

  const API_KEY = "e48418e684e2161eb3a623ee14f30328";
  const UNSPLASH_KEY = "LLlZ2EbZs8FuqZBuGyUYfiGA-WpwXn12XseSL1i5tvY";

  // 🕒 LIVE TIME
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // ❄️ SNOW EFFECT
  useEffect(() => {
    const flakes = Array.from({ length: 40 }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 5 + 5,
    }));
    setSnow(flakes);
  }, []);

  // 🌦 WEATHER FETCH
  const getWeather = async (cityName) => {
    if (!cityName) return;

    try {
      setLoading(true);

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);

      getForecast(cityName);
      getCityImage(cityName);

    } catch {
      alert("City not found");
    } finally {
      setLoading(false);
    }
  };
  const getCitySuggestions = async (text) => {
  if (text.length < 2) {
    setSuggestions([]);
    return;
  }

  try {
    const res = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct`,
      {
        params: {
          q: text,
          limit: 5,
          appid: API_KEY,
        },
      }
    );

    setSuggestions(res.data);
  } catch (err) {
    console.log(err.message);
  }
};
  // 📊 FORECAST
  const getForecast = async (cityName) => {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
    );

    const data = res.data.list
      .filter((d) => d.dt_txt.includes("12:00:00"))
      .map((d) => ({
        time: d.dt_txt.slice(5, 10),
        temp: d.main.temp,
      }));

    setForecast(data);
  };

  // 🖼 FAMOUS PLACE IMAGE
  const getCityImage = async (cityName) => {
    try {
      const res = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            query: `${cityName} famous place landmark`,
            per_page: 1,
          },
          headers: {
            Authorization: `Client-ID ${UNSPLASH_KEY}`,
          },
        }
      );

      const img = res.data.results?.[0]?.urls?.regular;
      setBgImage(img || "");
    } catch {
      setBgImage("");
    }
  };

  // 🌈 THEME
  const getTheme = () => {
    if (!weather) return "clear";
    const w = weather.weather[0].main.toLowerCase();

    if (w.includes("rain")) return "rain";
    if (w.includes("cloud")) return "cloud";
    if (w.includes("snow")) return "snow";
    if (w.includes("thunder")) return "storm";
    return "clear";
  };

  return (
    <div
      className={`app ${getTheme()}`}
    >

      {/* ❄️ SNOW */}
      <div className="snow-container">
        {snow.map((f, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* DARK OVERLAY */}
      <div className="overlay"></div>

      {/* HEADER */}
      <div className="header">
        <h1 className={`title ${getTheme()}`}>WEATHERIA</h1>
        <div className="live-time">{time.toLocaleTimeString()}</div>
      </div>

      {/* SEARCH */}
      {/* SEARCH */}
<div className="search-wrapper">

  <div className="search-box">
    <input
      value={city}
      onChange={(e) => {
        setCity(e.target.value);
        getCitySuggestions(e.target.value);
      }}
      placeholder="Enter city..."
    />

    <button onClick={() => getWeather(city)}>
      <FiSearch />
    </button>
  </div>

  {/* 👇 DROPDOWN */}
  {suggestions.length > 0 && (
    <div className="suggestions-box">
      {suggestions.map((item, i) => (
        <div
          key={i}
          className="suggestion-item"
          onClick={() => {
            setCity(item.name);
            setSuggestions([]);
            getWeather(item.name);
          }}
        >
          {item.name}, {item.country}
        </div>
      ))}
    </div>
  )}

</div>

      {/* LOADING */}
      {loading && <p className="loading">Loading...</p>}

      {/* WEATHER CARD */}
      {weather && (
        <motion.div className="weather-card">

          {/* 🏛 FAMOUS PLACE IMAGE INSIDE CARD */}
          {bgImage && (
            <div className="city-image">
              <img src={bgImage} alt="place" />
            </div>
          )}

          <h2>
            <FiMapPin /> {weather.name}
          </h2>

          <FiCloud size={40} />
          <h1>{weather.main.temp}°C</h1>

          <p>{weather.weather[0].description}</p>

          <div className="extra">
            <p>💧 {weather.main.humidity}%</p>
            <p>🌬 {weather.wind.speed} m/s</p>
          </div>
        </motion.div>
      )}
      <div className="map-container">
        <h3>Live Weather Map</h3>

        <iframe
          title="weather-map"
          width="100%"
          height="300"
          style={{ borderRadius: "15px", border: "none" }}
          src={`https://embed.windy.com/embed2.html?lat=${coords.lat}&lon=${coords.lon}&zoom=6&level=surface&overlay=rain&menu=&message=true&marker=true`}
        ></iframe>
      </div>

      {/* 📊 ADVANCED GRAPH CARD */}
      {forecast.length > 0 && (
        <div className="chart">
          <h3>Temperature Trend</h3>

          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={forecast}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  background: "rgba(0,0,0,0.7)",
                  borderRadius: "10px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={{ r: 6 }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      
  
    </div>
  );
}

export default App;