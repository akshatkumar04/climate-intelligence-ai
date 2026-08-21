// Utility functions for climate calculations used across the dashboard

// Calculates heat index (°C) using the Rothfusz regression formula (Celsius version)
export function calculateHeatIndex(temperatureC, relativeHumidity) {
  const T = temperatureC;
  const RH = relativeHumidity;

  const HI =
    -8.784695 +
    1.61139411 * T +
    2.338549 * RH -
    0.14611605 * T * RH -
    0.012308094 * T * T -
    0.016424828 * RH * RH +
    0.002211732 * T * T * RH +
    0.00072546 * T * RH * RH -
    0.000003582 * T * T * RH * RH;

  // For lower temperatures the regression formula is unreliable,
  // so simply fall back to the actual temperature.
  if (T < 20) {
    return Math.round(T * 10) / 10;
  }

  return Math.round(HI * 10) / 10;
}

// Classifies heatwave risk based on the heat index / temperature
export function classifyRisk(heatIndex) {
  if (heatIndex >= 40) {
    return {
      level: "Extreme",
      advisory: "Heatwave warning; avoid prolonged outdoor exposure",
    };
  }
  if (heatIndex >= 30) {
    return {
      level: "Moderate",
      advisory: "Stay hydrated and monitor conditions",
    };
  }
  return {
    level: "Safe",
    advisory: "Normal outdoor activities",
  };
}

// Maps Open-Meteo WMO weather codes to a human readable condition
const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow fall",
  73: "Moderate snow fall",
  75: "Heavy snow fall",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

export function getWeatherCondition(weatherCode) {
  return weatherCodeMap[weatherCode] || "Unknown";
}

// Formats a Date object into a readable local time string
export function formatTimestamp(date) {
  return date.toLocaleString();
}
