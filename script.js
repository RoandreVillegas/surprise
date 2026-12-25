const container = document.getElementById("snow-container");

for (let i = 0; i < 50; i++) {
    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";

    const size = Math.random() * 4 + 1;

    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    snowflake.style.animationDuration = `${Math.random() * 7 + 5}s`;
    snowflake.style.animationDelay = `-${Math.random() * 12}s`;

    container.appendChild(snowflake);
}

const envelope = document.getElementById("envelope");
const hint = document.querySelector(".hint");
const overlay = document.getElementById("letterOverlay");
const closeButton = document.getElementById("closeLetter");

envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open", "has-opened");
    envelope.setAttribute("aria-expanded", "true");
    hint.textContent = "";

    setTimeout(() => {
        overlay.inert = false;
        overlay.setAttribute("aria-hidden", "false");
        overlay.classList.add("active");
        closeButton.focus();
    }, 1400);
});

closeButton.addEventListener("click", () => {
    overlay.classList.remove("active");

    envelope.classList.remove("open");
    envelope.setAttribute("aria-expanded", "false");
    envelope.focus();

    overlay.inert = true;
    overlay.setAttribute("aria-hidden", "true");

    hint.textContent = "Tap to open";
});