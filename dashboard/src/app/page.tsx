"use client";

import { useEffect, useState } from "react";
import { StatBlock } from "@/components/bento/StatBlock";
import { StatusHeader } from "@/components/bento/StatusHeader";
import { NodeTable } from "@/components/bento/NodeTable";
import { TerminalLog } from "@/components/bento/TerminalLog";
import { BentoCard } from "@/components/bento/Card";

// Types matching Go API
interface Node {
    id: string;
    spec: string;
    status: string;
    traffic: string;
}

interface APIStatus {
    mode: string;
    online: boolean;
    traffic: { sent: string; recv: string };
}

// Hook for fetching data
function useDashboardData() {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [status, setStatus] = useState<APIStatus | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            // Fetch Nodes
            const nodesRes = await fetch('/api/nodes');
            if (nodesRes.ok) {
                setNodes(await nodesRes.json());
            }

            // Fetch Status
            const statusRes = await fetch('/api/status');
            if (statusRes.ok) {
                setStatus(await statusRes.json());
            }
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 2000); // Poll every 2s
        return () => clearInterval(interval);
    }, []);

    return { nodes, status, loading };
}

export default function Page() {
    const { nodes, status, loading } = useDashboardData();

    return (
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {/* Row 1: Status Header */}
                <StatusHeader />

                {/* Row 2: KPI Stats (Dynamic Data) */}
                <div className="col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    <StatBlock
                        label="Active Tunnels"
                        value={loading ? "..." : (status?.online ? "1" : "0")}
                        trend={status?.online ? "up" : "neutral"}
                        trendValue={status?.online ? "Active" : "-"}
                    />
                    <StatBlock
                        label="Upload Speed"
                        value={loading ? "..." : (status?.traffic.sent || "0 B/s")}
                        trend="up"
                        trendValue="Live"
                    />
                    <StatBlock
                        label="Download Speed"
                        value={loading ? "..." : (status?.traffic.recv || "0 B/s")}
                        trend="down"
                        trendValue="Live"
                    />
                    <StatBlock label="Protocol" value={status?.mode || "Unknown"} trend="neutral" trendValue="-" />
                </div>

                {/* Row 3: Main Content */}
                <div className="col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    {/* Left: Nodes Table */}
                    <BentoCard title="Connected Nodes" className="col-span-1 lg:col-span-2 h-full min-h-[400px]">
                        <NodeTable nodes={nodes} />
                    </BentoCard>

                    {/* Right: Tools & Logs */}
                    <div className="col-span-1 space-y-6 flex flex-col h-full">
                        <TerminalLog />

                        <BentoCard title="Quick Actions" className="flex-1">
                            <div className="grid grid-cols-2 gap-3">
                                <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold py-3 px-4 border border-zinc-700 hover:border-zinc-500 transition-all text-left">
                                    RESTART CORE
                                </button>
                                <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold py-3 px-4 border border-zinc-700 hover:border-zinc-500 transition-all text-left">
                                    CLEAR LOGS
                                </button>
                                <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold py-3 px-4 border border-zinc-700 hover:border-zinc-500 transition-all text-left col-span-2">
                                    EXPORT CONFIG
                                </button>
                            </div>
                        </BentoCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
