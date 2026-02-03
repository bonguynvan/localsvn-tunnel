import { clsx } from 'clsx';
import { ReactNode } from 'react';

interface BentoCardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    headerAction?: ReactNode;
    noPadding?: boolean;
}

export function BentoCard({
    children,
    className,
    title,
    headerAction,
    noPadding = false
}: BentoCardProps) {
    return (
        <div className={clsx(
            "bg-zinc-900 border border-zinc-800 flex flex-col relative overflow-hidden group hover:border-zinc-600 transition-colors duration-200",
            className
        )}>
            {(title || headerAction) && (
                <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50">
                    {title && (
                        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                            {title}
                        </h3>
                    )}
                    {headerAction && (
                        <div>
                            {headerAction}
                        </div>
                    )}
                </div>
            )}
            <div className={clsx(
                "flex-1",
                !noPadding && "p-5"
            )}>
                {children}
            </div>
        </div>
    );
}
