// Robotic HUD script for non-interactive signage display

// 1. Clock functionality
function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const ms = String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');

    document.getElementById('clock').textContent = `${h}:${m}:${s}:${ms}`;
}
setInterval(updateClock, 47); // ~20fps clock update

// 2. Terminal Logs Simulator
const terminal = document.getElementById('terminal');
const logMessages = [
    { text: "Initializing neural subroutines...", type: "log-normal" },
    { text: "Checking actuator feedback loops... OK", type: "log-success" },
    { text: "WARNING: High temperature in servo 4", type: "log-warn" },
    { text: "Recalibrating gyroscopic sensors.", type: "log-normal" },
    { text: "Connecting to swarm network...", type: "log-normal" },
    { text: "CONNECTION ESTABLISHED.", type: "log-success" },
    { text: "ERR: Visual processing delay detected.", type: "log-err" },
    { text: "Bypassing visual cortex module...", type: "log-warn" },
    { text: "Telemetry data stream nominal.", type: "log-normal" },
    { text: "Scanning perimeter for biological entities.", type: "log-normal" },
    { text: "Entity detected: Sector 7G.", type: "log-warn" },
    { text: "Awaiting primary directive override.", type: "log-normal" },
    { text: "Battery reserves at 94.2%", type: "log-success" }
];

function addLog() {
    const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
    const logEl = document.createElement('div');
    logEl.className = `log-entry ${msg.type}`;

    // Add timestamp
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    logEl.textContent = `[${time}] ${msg.text}`;

    terminal.appendChild(logEl);

    // Keep max 15 logs
    if (terminal.children.length > 15) {
        terminal.removeChild(terminal.firstChild);
    }

    // Auto scroll to bottom
    terminal.scrollTop = terminal.scrollHeight;

    // Random delay for next log to make it look realistic
    setTimeout(addLog, Math.random() * 2000 + 500);
}
// Start logs
setTimeout(addLog, 1000);

// 3. Diagnostics Bars Simulator
function updateMetrics() {
    // Randomly fluctuate bars
    const cpu = Math.floor(Math.random() * 40) + 30; // 30-70%
    const mem = Math.floor(Math.random() * 20) + 60; // 60-80%
    const net = Math.floor(Math.random() * 60) + 20; // 20-80%

    document.getElementById('cpu-bar').style.width = `${cpu}%`;
    document.getElementById('cpu-text').textContent = `${cpu}%`;

    document.getElementById('mem-bar').style.width = `${mem}%`;
    document.getElementById('mem-text').textContent = `${mem}%`;

    document.getElementById('net-bar').style.width = `${net}%`;
    document.getElementById('net-text').textContent = `${net}%`;
}
setInterval(updateMetrics, 1500);

// 4. Coordinates Simulator
function updateCoordinates() {
    const latBase = 34.0522;
    const lngBase = 118.2437;

    const latDrift = (Math.random() * 0.0010 - 0.0005).toFixed(4);
    const lngDrift = (Math.random() * 0.0010 - 0.0005).toFixed(4);

    document.getElementById('lat-val').textContent = `${(latBase + parseFloat(latDrift)).toFixed(4)} N`;
    document.getElementById('lng-val').textContent = `${(lngBase + parseFloat(lngDrift)).toFixed(4)} W`;
}
setInterval(updateCoordinates, 3000);

// 5. Target State Machine
const states = ["SCANNING", "ACQUIRING", "LOCKED", "TRACKING"];
let currentStateIndex = 0;

function updateTargetStatus() {
    currentStateIndex = (currentStateIndex + 1) % states.length;
    const el = document.getElementById('target-val');
    el.textContent = states[currentStateIndex];

    if (states[currentStateIndex] === "LOCKED") {
        el.className = "red-text";
        document.getElementById('core-eye').style.background = "radial-gradient(circle, #fff 10%, var(--red) 80%)";
    } else {
        el.className = "cyan-text";
        document.getElementById('core-eye').style.background = "radial-gradient(circle, var(--red) 20%, transparent 80%)";
    }
}
setInterval(updateTargetStatus, 4000);

// Initialize instantly
updateClock();
updateMetrics();
updateCoordinates();
