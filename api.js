const outputEl = document.getElementById("output");
const statusEl = document.getElementById("status");
const allCropsBtn = document.getElementById("all-crops-btn");
const tomatoBtn = document.getElementById("tomato-info-btn");

const API_KEY = "YOUR_API_KEY";
const SPECIES_LIST_URL = "https://perenual.com/api/v2/species-list";
const SPECIES_DETAILS_BASE = "https://perenual.com/api/v2/species/details";

async function fetchJson(url, label) {
  statusEl.textContent = `Loading ${label}...`;
  outputEl.innerHTML = "";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    statusEl.textContent = `Loaded ${label}`;
    return payload;
  } catch (error) {
    statusEl.textContent = `Failed to load ${label}: ${error.message}`;
    return null;
  }
}

// Endpoint 1: GET /api/v2/species-list
allCropsBtn.addEventListener("click", async () => {
  const url = `${SPECIES_LIST_URL}?key=${encodeURIComponent(API_KEY)}&page=1`;
  const payload = await fetchJson(url, "species list (/v2/species-list)");
  if (!Array.isArray(payload?.data)) return;

  outputEl.innerHTML = payload.data
    .slice(0, 10)
    .map(
      (plant) => `
        <article class="card">
          <h2>${plant.common_name ?? "Unnamed Species"}</h2>
          <p><strong>ID:</strong> ${plant.id ?? "N/A"}</p>
          <p><strong>Scientific:</strong> ${(plant.scientific_name ?? []).join(", ") || "N/A"}</p>
          <p><strong>Cycle:</strong> ${plant.cycle ?? "N/A"}</p>
        </article>
      `
    )
    .join("");
});

// Endpoint 2: GET /api/v2/species/details/{id} (e.g., species ID 1)
tomatoBtn.addEventListener("click", async () => {
  const speciesId = 1;
  const url = `${SPECIES_DETAILS_BASE}/${speciesId}?key=${encodeURIComponent(API_KEY)}`;
  const detail = await fetchJson(url, `species details (/v2/species/details/${speciesId})`);
  if (!detail || typeof detail !== "object") return;

  outputEl.innerHTML = `
    <article class="card">
      <h2>${detail.common_name ?? "Species Details"}</h2>
      <p><strong>Scientific:</strong> ${(detail.scientific_name ?? []).join(", ") || "N/A"}</p>
      <p><strong>Family:</strong> ${detail.family ?? "N/A"}</p>
      <p><strong>Watering:</strong> ${detail.watering ?? "N/A"}</p>
      <p><strong>Description:</strong> ${detail.description ?? "No description available."}</p>
    </article>
  `;
});