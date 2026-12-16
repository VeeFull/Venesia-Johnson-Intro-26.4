const outputEl = document.getElementById("output");
const statusEl = document.getElementById("status");
const allCropsBtn = document.getElementById("all-crops-btn");
const tomatoBtn = document.getElementById("tomato-info-btn");

// Example using Trefle / Perenual pattern: swap in your chosen API base URL and key/params
const API_BASE = "https://perenual.com/api/species-list";
const API_KEY = "YOUR_API_KEY";

async function fetchEndpoint(url, label) {
  statusEl.textContent = `Loading ${label}...`;
  outputEl.innerHTML = "";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    statusEl.textContent = `Showing ${label}`;
    return data;
  } catch (err) {
    statusEl.textContent = `Could not load ${label}: ${err.message}`;
    return null;
  }
}

// GET Request 1: List / collection of crops
allCropsBtn.addEventListener("click", async () => {
  const url = `${API_BASE}?key=${encodeURIComponent(API_KEY)}&page=1`;
  const data = await fetchEndpoint(url, "all crops (endpoint 1)");
  if (!data?.data) return;

  outputEl.innerHTML = data.data
    .slice(0, 10)
    .map(
      (plant) => `
        <article class="card">
          <h2>${plant.common_name ?? "Unnamed Crop"}</h2>
          <p><strong>Scientific:</strong> ${(plant.scientific_name ?? []).join(", ")}</p>
          <p><strong>Cycle:</strong> ${plant.cycle ?? "N/A"}</p>
        </article>
      `
    )
    .join("");
});

// GET Request 2: Filtered / search query for tomatoes
tomatoBtn.addEventListener("click", async () => {
  const url = `${API_BASE}?key=${encodeURIComponent(API_KEY)}&q=tomato`;
  const data = await fetchEndpoint(url, "tomato results (endpoint 2)");
  if (!data?.data) return;

  outputEl.innerHTML = data.data
    .slice(0, 10)
    .map(
      (plant) => `
        <article class="card">
          <h2>${plant.common_name ?? "Tomato Variety"}</h2>
          <p><strong>Scientific:</strong> ${(plant.scientific_name ?? []).join(", ")}</p>
          <p><strong>Watering:</strong> ${plant.watering ?? "N/A"}</p>
          <p><strong>Sunlight:</strong> ${(plant.sunlight ?? []).join(", ") || "N/A"}</p>
        </article>
      `
    )
    .join("");
});