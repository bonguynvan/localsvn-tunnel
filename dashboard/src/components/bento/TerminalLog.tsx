import { TerminalSquare } from "lucide-react";
import { BentoCard } from "./Card";

const MOCK_LOGS = [
    "[10:42:01] QUIC stream opened: ID 4921",
    "[10:42:05] Handshake success with gateway.localsvn.com",
    "[10:42:15] Proxy traffic: 1.2MB -> 127.0.0.1:8080",
    "[10:43:00] Keep-alive ping sent (24ms)",
    "[10:44:12] New client connected: 192.168.1.42",
    "[10:45:00] Traffic spike detected on Node-01",
];

export function TerminalLog() {
    return (
        <BentoCard title="System Logs" className="col-span-1 md:col-span-2 h-full min-h-[250px]"
            headerAction={<TerminalSquare className="w-4 h-4 text-zinc-600" />}
        >
            <div className="font-mono text-xs text-zinc-400 space-y-2 h-full overflow-y-auto max-h-[200px] scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900 pr-2">
                {MOCK_LOGS.map((log, i) => (
                    <div key={i} className="flex gap-2 hover:text-zinc-200 transition-colors cursor-text selection:bg-zinc-700">
                        <span className="text-zinc-600 shrink-0">$</span>
                        <span>{log}</span>
                    </div>
                ))}
                <div className="flex gap-2 animate-pulse">
                    <span className="text-lime-500 shrink-0">_</span>
                </div>
            </div>
        </BentoCard>
    );
}
