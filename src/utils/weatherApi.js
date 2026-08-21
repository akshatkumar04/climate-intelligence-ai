// Handles all communication with the Open-Meteo API (no API key required)

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

// Fetches current weather + recent hourly temperature history for a city
export async function fetchClimateData(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "precipitation",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    hourly: "temperature_2m",
    past_days: "1",
    forecast_days: "1",
    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Weather API request failed with status ${response.status}`);
  }

  const data = await response.json();

  if (!data.current || !data.hourly) {
    throw new Error("Invalid response received from weather API");
  }

  return data;
}

// Extracts the most recent hourly temperature readings up to the current hour
export function extractRecentHistory(hourlyData, count = 8) {
  const times = hourlyData.time;
  const temps = hourlyData.temperature_2m;

  const now = new Date();
  let cutoffIndex = times.findIndex((t) => new Date(t) > now);
  if (cutoffIndex === -1) {
    cutoffIndex = times.length;
  }

  const startIndex = Math.max(0, cutoffIndex - count);

  const history = [];
  for (let i = startIndex; i < cutoffIndex; i++) {
    history.push({
      time: new Date(times[i]).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperature: temps[i],
    });
  }

  return history;
}
