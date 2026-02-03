import { ShieldCheck, RefreshCw } from "lucide-react";
import { BentoCard } from "./Card";
import { StatusSignal } from "./StatusSignal";

export function StatusHeader() {
    return (
        <BentoCard className="col-span-1 md:col-span-3 lg:col-span-4" noPadding>
            <div className="flex flex-col md:flex-row items-center justify-between p-6 gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="h-12 w-12 bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <ShieldCheck className="text-lime-400 w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-3">
                            LocalSVN
                            <span className="text-zinc-600 text-sm font-normal tracking-widest font-mono">CORE v1.1.0</span>
                        </h1>
                        <div className="flex items-center gap-4 mt-1 text-xs font-mono text-zinc-400">
                            <span>Protocol: <span className="text-zinc-200">QUIC-MUX</span></span>
                            <span>Region: <span className="text-zinc-200">AP-Southeast</span></span>
                            <span>Uptime: <span className="text-zinc-200">14h 23m</span></span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end bg-zinc-950/50 md:bg-transparent p-4 md:p-0 border border-zinc-800 md:border-0 rounded-sm md:rounded-none">
                    <div className="text-right">
                        <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Tunnel Status</div>
                        <StatusSignal status="ONLINE" />
                    </div>
                    <button className="h-10 w-10 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 transition-colors group cursor-pointer">
                        <RefreshCw className="w-4 h-4 text-zinc-400 group-hover:text-lime-400 group-hover:rotate-180 transition-all duration-500" />
                    </button>
                </div>
            </div>
        </BentoCard>
    );
}
