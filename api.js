const output = document.getElementById("output");

document.getElementById("showCrops").addEventListener("click", () => {
    output.textContent = "Showing all crops.";
});

document.getElementById("showTomatoes").addEventListener("click", () => {
    output.textContent = "Tomatoes are a warm-season crop.";
});
