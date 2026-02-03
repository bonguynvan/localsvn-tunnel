import { useState, useEffect, useCallback } from 'react';

export interface Stats {
    online: boolean;
    mode: string;
    startTime: string | null;
    traffic: {
        sent: string | number;
        recv: string | number;
    };
    logs: string[];
}

export function useWebSocket(url: string) {
    const [stats, setStats] = useState<Stats | null>(null);
    const [connected, setConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let socket: WebSocket | null = null;
        let reconnectTimer: NodeJS.Timeout;

        const connect = () => {
            socket = new WebSocket(url);

            socket.onopen = () => {
                console.log('Connected to LocalSVN Stream');
                setConnected(true);
                setError(null);
            };

            socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    if (data.type === 'INIT' || data.type === 'UPDATE') {
                        setStats(data.stats);
                    }
                } catch (e) {
                    console.error('Failed to parse WS message', e);
                }
            };

            socket.onclose = () => {
                console.log('Disconnected from LocalSVN Stream');
                setConnected(false);
                // Attempt to reconnect in 2 seconds
                reconnectTimer = setTimeout(connect, 2000);
            };

            socket.onerror = (err) => {
                console.error('WS Error', err);
                setError('Connection lost');
            };
        };

        connect();

        return () => {
            if (socket) socket.close();
            clearTimeout(reconnectTimer);
        };
    }, [url]);

    return { stats, connected, error };
}
