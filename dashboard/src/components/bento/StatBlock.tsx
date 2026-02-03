import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { BentoCard } from "./Card";

interface StatBlockProps {
    label: string;
    value: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    icon?: 'activity' | 'network' | 'cpu';
}

export function StatBlock({ label, value, trend, trendValue }: StatBlockProps) {
    return (
        <BentoCard noPadding className="h-full">
            <div className="p-5 flex flex-col justify-between h-full min-h-[140px]">
                <div className="flex justify-between items-start">
                    <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{label}</span>
                    <Activity className="text-zinc-700 w-4 h-4" />
                </div>

                <div>
                    <div className="text-3xl font-bold text-zinc-100 tracking-tighter tabular-nums break-all">
                        {value}
                    </div>

                    {(trend && trendValue) && (
                        <div className="flex items-center gap-1 mt-2 text-xs font-medium">
                            {trend === 'up' ? (
                                <ArrowUpRight className="w-3 h-3 text-lime-400" />
                            ) : trend === 'down' ? (
                                <ArrowDownRight className="w-3 h-3 text-red-400" />
                            ) : null}
                            <span className={
                                trend === 'up' ? 'text-lime-400' :
                                    trend === 'down' ? 'text-red-400' : 'text-zinc-500'
                            }>
                                {trendValue}
                            </span>
                            <span className="text-zinc-600 ml-1">vs last 1h</span>
                        </div>
                    )}
                </div>
            </div>
        </BentoCard>
    );
}
