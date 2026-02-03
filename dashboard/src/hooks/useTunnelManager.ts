"use client";

import { useState, useCallback } from 'react';

export const useTunnelManager = () => {
    const [isAllKilled, setIsAllKilled] = useState(false);
    const [activeTunnelCount, setActiveTunnelCount] = useState(3);

    const killAllSessions = useCallback(() => {
        setIsAllKilled(true);
        setActiveTunnelCount(0);
        // In a real app, this would call the API: await fetch('/api/tunnels/kill', { method: 'POST' });
    }, []);

    const spawnNewTunnel = useCallback(() => {
        setIsAllKilled(false);
        setActiveTunnelCount(prev => prev + 1);
    }, []);

    return {
        isAllKilled,
        activeTunnelCount,
        killAllSessions,
        spawnNewTunnel
    };
};
