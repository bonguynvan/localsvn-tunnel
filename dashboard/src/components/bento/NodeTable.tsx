import { Server, Wifi, WifiOff } from "lucide-react";
import { BentoCard } from "./Card";
import { StatusSignal } from "./StatusSignal";

interface Node {
    id: string;
    spec: string;
    status: string; // 'ONLINE' | 'OFFLINE' | ...
    traffic: string;
}

interface NodeTableProps {
    nodes: Node[];
}

export function NodeTable({ nodes }: NodeTableProps) {
    return (
        <div className="w-full text-left text-sm">
            <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-zinc-800 bg-zinc-900/50 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                <div className="col-span-4">Node ID</div>
                <div className="col-span-3">Spec</div>
                <div className="col-span-3">Status</div>
                <div className="col-span-2 text-right">Traffic</div>
            </div>

            <div className="divide-y divide-zinc-800/50">
                {nodes.map((node) => (
                    <div key={node.id} className="grid grid-cols-12 gap-4 px-4 py-3 items-center hover:bg-zinc-800/30 transition-colors group">
                        <div className="col-span-4 font-mono font-bold text-zinc-300 flex items-center gap-2">
                            <Server className="w-3 h-3 text-zinc-600 group-hover:text-lime-400 transition-colors" />
                            {node.id}
                        </div>
                        <div className="col-span-3 text-zinc-500 truncate">
                            {node.spec}
                        </div>
                        <div className="col-span-3">
                            <StatusSignal status={node.status as any} showLabel={false} />
                        </div>
                        <div className="col-span-2 text-right font-mono text-zinc-400">
                            {node.traffic}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
