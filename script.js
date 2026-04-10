const toggleBtn = document.getElementById("toggleBtn");
const bulbIcon = document.getElementById("bulbIcon");

toggleBtn.addEventListener("click", () => {
    const isLightMode = document.body.classList.toggle("light-mode");

    if (isLightMode) {
        bulbIcon.classList.remove("ri-lightbulb-line");
        bulbIcon.classList.add("ri-lightbulb-flash-fill");
        toggleBtn.textContent = "Off";
    } else {
        bulbIcon.classList.remove("ri-lightbulb-flash-fill");
        bulbIcon.classList.add("ri-lightbulb-line");
        toggleBtn.textContent = "On";
    }
}); 