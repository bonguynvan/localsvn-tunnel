document.addEventListener('DOMContentLoaded', () => {
    const consoleLayer = document.getElementById('console');
    const logs = [
        "Incoming request from 182.21.x.x [SG]",
        "Traffic routed via node: prod-edge-01",
        "Handshake completed (v2.1 protocol)",
        "GET /dashboard - 200 OK (8ms)",
        "Syncing node Pi-Worker-Node... [RETRY]",
        "Local SVN Snapshot: REV-442 created",
        "Data through-put optimized: +4.2MB/s"
    ];

    let logCounter = 0;

    // Simulation: Typewriter Logs
    const addLog = () => {
        const line = document.createElement('p');
        line.className = 'text-zinc-600 animate-pulse';
        line.innerHTML = `<span class="text-emerald/30">${new Date().toLocaleTimeString()}</span> > ${logs[logCounter % logs.length]}`;
        consoleLayer.appendChild(line);

        if (consoleLayer.children.length > 12) {
            consoleLayer.removeChild(consoleLayer.children[4]); // Keep it clean
        }

        logCounter++;
        setTimeout(addLog, 2000 + Math.random() * 3000);
    };

    setTimeout(addLog, 1000);

    // Simulation: Stat Oscillations
    const statValues = document.querySelectorAll('.stat-card .font-heading');
    setInterval(() => {
        // Throughput
        const baseThroughput = 42.8;
        statValues[0].innerText = (baseThroughput + (Math.random() * 2 - 1)).toFixed(1);

        // Latency
        const baseLatency = 12;
        statValues[1].innerText = Math.floor(baseLatency + (Math.random() * 4 - 2));
    }, 1500);

    // Subtle Log message
    console.log("%c LocalSVN Engine Initialized ", "background: #10b981; color: #000; font-weight: bold;");
});
