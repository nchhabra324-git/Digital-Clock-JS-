function updateClock() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, 0);
    const m = now.getMinutes().toString().padStart(2, 0);
    const s = now.getSeconds().toString().padStart(2, 0);
    const timeString = `${h}:${m}:${s}`;
    document.getElementById("clock").textContent = timeString;
}

setInterval(updateClock, 1000);