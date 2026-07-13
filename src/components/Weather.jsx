import React, { useState, useEffect } from "react";
import "./Weather.css";

// --- ANIMATED WEATHER SVG COMPONENT ---
const WeatherIcon = ({ code, size = 100 }) => {
  const isNight = code ? code.endsWith("n") : false;
  const iconPrefix = code ? code.slice(0, 2) : "01";

  // Sunrise/Sunset Defs gradients
  const defs = (
    <defs>
      <linearGradient id="sun-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffea79" />
        <stop offset="100%" stopColor="#ff9800" />
      </linearGradient>
      <linearGradient id="moon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
      <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
      <linearGradient id="dark-cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="thunder-cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="mist-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
        <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
      </linearGradient>
    </defs>
  );

  switch (iconPrefix) {
    case "01": // Clear
      if (isNight) {
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {defs}
            <path d="M46 38.5c-9.7 0-17.5-7.8-17.5-17.5 0-4.6 1.8-8.8 4.7-12-11.4 1.5-20.2 11.3-20.2 23 0 12.8 10.4 23.2 23.2 23.2 11.2 0 20.6-8 22.8-18.7-3.2 1.3-6.7 2-10.4 2z" 
                  fill="url(#moon-grad)" stroke="#94a3b8" />
            <path d="M48 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill="#fef08a" stroke="none" className="anim-twinkle" />
            <path d="M54 24l0.5 1 1 0.5-1 0.5-0.5 1-0.5-1-1-0.5 1-0.5 0.5-1z" fill="#fef08a" stroke="none" className="anim-twinkle-delayed" />
          </svg>
        );
      }
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {defs}
          <circle cx="32" cy="32" r="12" fill="url(#sun-grad)" stroke="#f59e0b" strokeWidth="2" className="anim-spin" style={{ transformOrigin: '32px 32px' }} />
          <g stroke="#f59e0b" strokeWidth="2.5" className="anim-spin" style={{ transformOrigin: '32px 32px' }}>
            <line x1="32" y1="8" x2="32" y2="14" />
            <line x1="32" y1="50" x2="32" y2="56" />
            <line x1="8" y1="32" x2="14" y2="32" />
            <line x1="50" y1="32" x2="56" y2="32" />
            <line x1="15" y1="15" x2="19.2" y2="19.2" />
            <line x1="44.8" y1="44.8" x2="49" y2="49" />
            <line x1="15" y1="49" x2="19.2" y2="44.8" />
            <line x1="44.8" y1="19.2" x2="49" y2="15" />
          </g>
        </svg>
      );

    case "02": // Few clouds
      if (isNight) {
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
            {defs}
            <path d="M28 16c-2 0-3.8-.5-5.5-1.5 3.5-1.3 5.5-5 4.3-8.5A8 8 0 0 0 16 12a8 8 0 0 0 8 8c1 0 2-.2 2.7-.5A5 5 0 0 1 28 16z" 
                  fill="url(#moon-grad)" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M44 38a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 38c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 51h21a6.5 6.5 0 0 0 1-12.9z" 
                  fill="url(#cloud-grad)" stroke="#cbd5e1" className="anim-drift" />
          </svg>
        );
      }
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
          {defs}
          <circle cx="22" cy="24" r="8" fill="url(#sun-grad)" stroke="#f59e0b" strokeWidth="1.5" className="anim-spin" style={{ transformOrigin: '22px 24px' }} />
          <path d="M44 38a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 38c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 51h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#cloud-grad)" stroke="#cbd5e1" className="anim-drift" />
        </svg>
      );

    case "03": // Scattered clouds
    case "04": // Broken/overcast clouds
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
          {defs}
          <path d="M44 38a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 38c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 51h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#cloud-grad)" stroke="#cbd5e1" className="anim-drift" />
        </svg>
      );

    case "09": // Drizzle / Showers
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {defs}
          <path d="M44 32a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 32c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 45h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#cloud-grad)" stroke="#cbd5e1" className="anim-drift" />
          <g stroke="#0ea5e9" strokeWidth="2" className="anim-drizzle">
            <line x1="24" y1="49" x2="24" y2="55" />
            <line x1="32" y1="49" x2="32" y2="55" />
            <line x1="40" y1="49" x2="40" y2="55" />
          </g>
        </svg>
      );

    case "10": // Rain
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {defs}
          <path d="M44 32a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 32c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 45h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#dark-cloud-grad)" stroke="#475569" className="anim-drift" />
          <g stroke="#38bdf8" strokeWidth="2.5" className="anim-rain">
            <line x1="24" y1="48" x2="20" y2="56" />
            <line x1="32" y1="48" x2="28" y2="56" />
            <line x1="40" y1="48" x2="36" y2="56" />
          </g>
        </svg>
      );

    case "11": // Thunderstorm
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {defs}
          <path d="M44 32a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 32c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 45h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#thunder-cloud-grad)" stroke="#1e293b" />
          <path d="M30 43l-4 6h5l-2 7 7-9h-5l2-4z" fill="#facc15" stroke="none" className="anim-lightning" />
        </svg>
      );

    case "13": // Snow
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {defs}
          <path d="M44 32a7 7 0 0 0-4.6-12.2 9.5 9.5 0 0 0-18.4-1.8A7 7 0 0 0 16 32c0 .2 0 .4 0 .6A7.5 7.5 0 0 0 22 45h21a6.5 6.5 0 0 0 1-12.9z" 
                fill="url(#cloud-grad)" stroke="#cbd5e1" className="anim-drift" />
          <g fill="#e2e8f0" className="anim-snow">
            <circle cx="24" cy="50" r="2.5" />
            <circle cx="32" cy="53" r="2" />
            <circle cx="40" cy="50" r="2.5" />
          </g>
        </svg>
      );

    case "50": // Mist / Fog
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          {defs}
          <g stroke="url(#mist-grad)" className="anim-mist">
            <line x1="16" y1="20" x2="48" y2="20" />
            <line x1="12" y1="28" x2="52" y2="28" />
            <line x1="20" y1="36" x2="44" y2="36" />
            <line x1="16" y1="44" x2="48" y2="44" />
          </g>
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
          {defs}
          <circle cx="32" cy="32" r="12" fill="url(#sun-grad)" stroke="#f59e0b" strokeWidth="1.5" />
        </svg>
      );
  }
};

// --- CORE WEATHER COMPONENT ---
const Weather = ({ onThemeChange }) => {
  const [query, setQuery] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [unit, setUnit] = useState("C"); // 'C' or 'F'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Load favorites & recent searches from LocalStorage
  useEffect(() => {
    const savedFavs = localStorage.getItem("weather_favs");
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
    const savedRecent = localStorage.getItem("weather_recent");
    if (savedRecent) {
      setRecentSearches(JSON.parse(savedRecent));
    }

    // Attempt geolocation on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude });
        },
        () => {
          // Fallback to London if geolocation is disabled/denied
          fetchWeather("London");
        }
      );
    } else {
      fetchWeather("London");
    }
  }, []);

  const fetchWeather = async (queryParam) => {
    setLoading(true);
    setError(null);
    try {
      const appid = import.meta.env.VITE_APP_ID;
      let weatherUrl = "";
      let forecastUrl = "";

      if (typeof queryParam === "string") {
        const cleanCity = queryParam.trim();
        if (cleanCity === "") {
          setError("Please enter a city name");
          setLoading(false);
          return;
        }
        weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cleanCity)}&units=metric&appid=${appid}`;
        forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cleanCity)}&units=metric&appid=${appid}`;
      } else if (queryParam.lat && queryParam.lon) {
        weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${queryParam.lat}&lon=${queryParam.lon}&units=metric&appid=${appid}`;
        forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${queryParam.lat}&lon=${queryParam.lon}&units=metric&appid=${appid}`;
      }

      const [weatherRes, forecastRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(forecastUrl),
      ]);

      const mainData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      if (mainData.cod !== 200) {
        setError(mainData.message || "City not found");
        setLoading(false);
        return;
      }

      // 1. Dynamic Theme Class Computation
      const mainWeather = mainData.weather[0].main.toLowerCase();
      const iconCode = mainData.weather[0].icon;
      let themeClass = "theme-default";

      if (mainWeather.includes("thunderstorm")) {
        themeClass = "theme-thunderstorm";
      } else if (mainWeather.includes("drizzle") || mainWeather.includes("rain")) {
        themeClass = "theme-rain";
      } else if (mainWeather.includes("snow")) {
        themeClass = "theme-snow";
      } else if (
        mainWeather.includes("mist") ||
        mainWeather.includes("fog") ||
        mainWeather.includes("haze") ||
        mainWeather.includes("smoke")
      ) {
        themeClass = "theme-mist";
      } else if (mainWeather.includes("clear")) {
        themeClass = iconCode.endsWith("n") ? "theme-clear-night" : "theme-clear";
      } else if (mainWeather.includes("clouds")) {
        themeClass = "theme-clouds";
      }

      if (onThemeChange) {
        onThemeChange(themeClass);
      }

      // 2. 5-Day Forecast Parsing (one entry per day, calculating min/max)
      const forecastMap = {};
      forecastData.list.forEach((item) => {
        const dateStr = item.dt_txt.split(" ")[0];
        if (!forecastMap[dateStr]) {
          forecastMap[dateStr] = [];
        }
        forecastMap[dateStr].push(item);
      });

      const parsedForecast = Object.keys(forecastMap)
        .slice(0, 5)
        .map((dateStr) => {
          const items = forecastMap[dateStr];
          // Pick the element closest to midday (12:00:00) as the visual descriptor
          const middayItem =
            items.find((item) => item.dt_txt.includes("12:00:00")) ||
            items[Math.floor(items.length / 2)];

          let minTemp = Infinity;
          let maxTemp = -Infinity;
          items.forEach((it) => {
            if (it.main.temp_min < minTemp) minTemp = it.main.temp_min;
            if (it.main.temp_max > maxTemp) maxTemp = it.main.temp_max;
          });

          return {
            date: dateStr,
            dayName: new Date(middayItem.dt * 1000).toLocaleDateString("en-US", { weekday: "short" }),
            tempMin: Math.floor(minTemp),
            tempMax: Math.floor(maxTemp),
            description: middayItem.weather[0].description,
            icon: middayItem.weather[0].icon,
          };
        });

      // 3. Set weatherData state
      setWeatherData({
        name: mainData.name,
        country: mainData.sys.country,
        temp: Math.round(mainData.main.temp),
        tempMin: Math.floor(mainData.main.temp_min),
        tempMax: Math.ceil(mainData.main.temp_max),
        feelsLike: Math.round(mainData.main.feels_like),
        humidity: mainData.main.humidity,
        pressure: mainData.main.pressure,
        visibility: (mainData.visibility / 1000).toFixed(1),
        windSpeed: mainData.wind.speed,
        windDeg: mainData.wind.deg,
        sunrise: mainData.sys.sunrise,
        sunset: mainData.sys.sunset,
        timezone: mainData.timezone,
        dt: mainData.dt,
        description: mainData.weather[0].description,
        iconCode: mainData.weather[0].icon,
        forecast: parsedForecast,
      });

      // 4. Update Recent Searches in state & localstorage
      setRecentSearches((prev) => {
        const filtered = prev.filter((c) => c.toLowerCase() !== mainData.name.toLowerCase());
        const updated = [mainData.name, ...filtered].slice(0, 5);
        localStorage.setItem("weather_recent", JSON.stringify(updated));
        return updated;
      });

    } catch (err) {
      console.error(err);
      setError("Failed to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query);
    }
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude });
        },
        () => {
          setError("Location access denied or unavailable.");
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  const toggleFavorite = () => {
    if (!weatherData) return;
    const name = weatherData.name;
    let updated;
    if (favorites.includes(name)) {
      updated = favorites.filter((c) => c !== name);
    } else {
      updated = [...favorites, name];
    }
    setFavorites(updated);
    localStorage.setItem("weather_favs", JSON.stringify(updated));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("weather_recent");
  };

  // --- UNIT CONVERSIONS & HELPERS ---
  const convertTemp = (tempInC) => {
    if (unit === "C") return tempInC;
    return Math.round((tempInC * 9) / 5 + 32);
  };

  const getWindSpeedString = (speedInMs) => {
    if (unit === "C") {
      return `${(speedInMs * 3.6).toFixed(1)} km/h`;
    }
    return `${(speedInMs * 2.237).toFixed(1)} mph`;
  };

  const getWindDirection = (deg) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round((deg % 360) / 45) % 8;
    return directions[index];
  };

  const getLocalTime = (utcTimestamp, timezoneOffsetSeconds) => {
    const offsetTime = utcTimestamp + timezoneOffsetSeconds;
    const d = new Date(offsetTime * 1000);
    const hours = d.getUTCHours();
    const minutes = d.getUTCMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? "0" + minutes : minutes;

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    return {
      time: `${displayHours}:${displayMinutes} ${ampm}`,
      date: `${days[d.getUTCDay()]} • ${months[d.getUTCMonth()]} ${d.getUTCDate()}`,
    };
  };

  const formatSunTime = (timestamp, timezoneOffsetSeconds) => {
    const d = new Date((timestamp + timezoneOffsetSeconds) * 1000);
    const hours = d.getUTCHours();
    const minutes = d.getUTCMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  const isFavorite = weatherData && favorites.includes(weatherData.name);

  return (
    <div className="weather-dashboard">
      
      {/* 1. TOP HEADER & CONTROLS */}
      <header className="dashboard-header">
        <div className="brand">
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            <circle cx="12" cy="12" r="4" fill="currentColor" />
          </svg>
          <h1>SkyFlow</h1>
        </div>

        <div className="unit-selector">
          <button 
            className={`unit-btn ${unit === "C" ? "active" : ""}`} 
            onClick={() => setUnit("C")}
          >
            °C
          </button>
          <button 
            className={`unit-btn ${unit === "F" ? "active" : ""}`} 
            onClick={() => setUnit("F")}
          >
            °F
          </button>
        </div>
      </header>

      {/* 2. SEARCH & LOCATION */}
      <form className="search-box" onSubmit={handleSearchSubmit}>
        <div className="input-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="clear-btn" onClick={() => setQuery("")}>
              ✕
            </button>
          )}
        </div>

        <button type="button" className="icon-btn geo-btn" onClick={handleGeolocation} title="Use Current Location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <line x1="12" y1="1" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="23" />
            <line x1="1" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="23" y2="12" />
          </svg>
        </button>

        <button type="submit" className="submit-btn">
          Search
        </button>
      </form>

      {/* 3. QUICK CHIPS BAR (Favorites & Suggestions) */}
      <div className="quick-tags-container">
        <div className="tags-row">
          <span className="row-label">Favorites:</span>
          {favorites.length === 0 ? (
            <span className="no-tags-tip">No favorited cities. Star a city to add it here.</span>
          ) : (
            <div className="chips-list">
              {favorites.map((city) => (
                <button key={city} className="chip-btn fav-chip" onClick={() => fetchWeather(city)}>
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {recentSearches.length > 0 && (
          <div className="tags-row mt-8">
            <span className="row-label">Recents:</span>
            <div className="chips-list">
              {recentSearches.map((city) => (
                <button key={city} className="chip-btn recent-chip" onClick={() => fetchWeather(city)}>
                  {city}
                </button>
              ))}
              <button className="clear-recents-btn" onClick={clearRecentSearches}>
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. ERROR TOAST */}
      {error && (
        <div className="error-toast animate-slide-in">
          <div className="error-content">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p>{error}</p>
          </div>
          <button className="close-toast-btn" onClick={() => setError(null)}>
            ✕
          </button>
        </div>
      )}

      {/* 5. LOADING SHIMMER / SKELETON */}
      {loading ? (
        <div className="loading-container">
          <div className="skeleton-main-card">
            <div className="skeleton skeleton-icon"></div>
            <div className="skeleton skeleton-text skeleton-title"></div>
            <div className="skeleton skeleton-text skeleton-subtitle"></div>
          </div>
          <div className="skeleton-grid">
            <div className="skeleton skeleton-block"></div>
            <div className="skeleton skeleton-block"></div>
            <div className="skeleton skeleton-block"></div>
            <div className="skeleton skeleton-block"></div>
            <div className="skeleton skeleton-block"></div>
            <div className="skeleton skeleton-block"></div>
          </div>
        </div>
      ) : (
        weatherData && (
          <div className="dashboard-content fade-in">
            
            {/* 6. MAIN CURRENT WEATHER DISPLAY */}
            <div className="current-weather-section">
              <div className="weather-hero">
                <div className="hero-visual">
                  <WeatherIcon code={weatherData.iconCode} size={150} />
                  <p className="weather-desc">{weatherData.description}</p>
                </div>

                <div className="hero-details">
                  <div className="location-header">
                    <h2>
                      {weatherData.name}, <span className="country-code">{weatherData.country}</span>
                    </h2>
                    <button 
                      className={`fav-toggle-btn ${isFavorite ? "active" : ""}`} 
                      onClick={toggleFavorite}
                      title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    >
                      <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                  </div>

                  <p className="local-time-stamp">
                    {getLocalTime(weatherData.dt, weatherData.timezone).time} • {getLocalTime(weatherData.dt, weatherData.timezone).date}
                  </p>

                  <div className="temp-block">
                    <span className="current-temp">{convertTemp(weatherData.temp)}°</span>
                    <span className="temp-range">
                      High: {convertTemp(weatherData.tempMax)}° • Low: {convertTemp(weatherData.tempMin)}°
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. DETAILED WEATHER METRICS GRID */}
            <section className="metrics-grid">
              <div className="metric-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                  </svg>
                  <span>Feels Like</span>
                </div>
                <h3>{convertTemp(weatherData.feelsLike)}°</h3>
                <p className="metric-context">
                  {weatherData.feelsLike > weatherData.temp ? "Feels warmer" : "Feels cooler"} than actual temp
                </p>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
                  </svg>
                  <span>Humidity</span>
                </div>
                <h3>{weatherData.humidity}%</h3>
                <p className="metric-context">
                  The dew point is currently active
                </p>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                  </svg>
                  <span>Wind Speed</span>
                </div>
                <h3>{getWindSpeedString(weatherData.windSpeed)}</h3>
                <p className="metric-context">
                  Direction: {getWindDirection(weatherData.windDeg)} ({weatherData.windDeg}°)
                </p>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>Pressure</span>
                </div>
                <h3>{weatherData.pressure} hPa</h3>
                <p className="metric-context">
                  Standard sea-level atmospheric pressure
                </p>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>Visibility</span>
                </div>
                <h3>{weatherData.visibility} km</h3>
                <p className="metric-context">
                  {parseFloat(weatherData.visibility) > 9 ? "Excellent clarity" : "Partial obstruction"}
                </p>
              </div>

              <div className="metric-card sun-cycle-card">
                <div className="metric-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M17 18a5 5 0 0 0-10 0" />
                    <line x1="12" y1="9" x2="12" y2="2" />
                    <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
                    <line x1="1" y1="18" x2="3" y2="18" />
                    <line x1="21" y1="18" x2="23" y2="18" />
                    <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
                    <line x1="23" y1="22" x2="1" y2="22" />
                  </svg>
                  <span>Sun Cycle</span>
                </div>
                <div className="sun-times">
                  <div className="sun-time-item">
                    <span>Sunrise</span>
                    <span className="sun-val">{formatSunTime(weatherData.sunrise, weatherData.timezone)}</span>
                  </div>
                  <div className="sun-time-item">
                    <span>Sunset</span>
                    <span className="sun-val">{formatSunTime(weatherData.sunset, weatherData.timezone)}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 8. 5-DAY WEATHER FORECAST */}
            <section className="forecast-section">
              <h3 className="section-title">5-Day Forecast</h3>
              <div className="forecast-list-container">
                <div className="forecast-scroll-wrapper">
                  {weatherData.forecast.map((day, idx) => (
                    <div key={day.date} className="forecast-card">
                      <p className="forecast-day-name">{idx === 0 ? "Today" : day.dayName}</p>
                      <p className="forecast-date-num">
                        {new Date(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                      <div className="forecast-icon-wrapper">
                        <WeatherIcon code={day.icon} size={60} />
                      </div>
                      <p className="forecast-desc">{day.description}</p>
                      <div className="forecast-temp-range">
                        <span className="temp-max-val">{convertTemp(day.tempMax)}°</span>
                        <span className="temp-min-val">{convertTemp(day.tempMin)}°</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )
      )}
    </div>
  );
};

export default Weather;
