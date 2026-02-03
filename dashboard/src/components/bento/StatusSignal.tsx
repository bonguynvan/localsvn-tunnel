import { clsx } from "clsx";

interface StatusSignalProps {
    status: 'ONLINE' | 'OFFLINE' | 'SNOOZED';
    showLabel?: boolean;
}

export function StatusSignal({ status, showLabel = true }: StatusSignalProps) {
    const color =
        status === 'ONLINE' ? 'bg-lime-500' :
            status === 'OFFLINE' ? 'bg-red-500' :
                'bg-yellow-500';

    return (
        <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
                {status === 'ONLINE' && (
                    <span className={clsx("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", color)}></span>
                )}
                <span className={clsx("relative inline-flex rounded-full h-3 w-3", color)}></span>
            </div>
            {showLabel && (
                <span className={clsx(
                    "font-bold tracking-widest text-sm",
                    status === 'ONLINE' ? 'text-lime-400' :
                        status === 'OFFLINE' ? 'text-red-400' :
                            'text-yellow-400'
                )}>
                    {status}
                </span>
            )}
        </div>
    );
}
