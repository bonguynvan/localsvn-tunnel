package main

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"

	"github.com/username/localsvn-core/server"

	"github.com/fatedier/frp/client"
	v1 "github.com/fatedier/frp/pkg/config/v1"
)

func main() {
	fmt.Println("🚀 LocalSVN Edge Engine | v2.0.0 (FRP-Modern)")

	if len(os.Args) < 2 {
		fmt.Println("Usage: localsvn <port> [--subdomain name]")
		os.Exit(1)
	}

	rawPort := os.Args[1]
	localPort, err := strconv.Atoi(rawPort)
	if err != nil {
		fmt.Printf("❌ Invalid port: %s\n", rawPort)
		os.Exit(1)
	}

	subdomain := "dev-session"
	for i, arg := range os.Args {
		if arg == "--subdomain" && i+1 < len(os.Args) {
			subdomain = os.Args[i+1]
		}
	}

	// 1. Configure Client (New v1 API)
	clientCfg := v1.ClientCommonConfig{}
	clientCfg.ServerAddr = "gateway.localsvn.com"
	clientCfg.ServerPort = 7000
	clientCfg.Auth.Token = "SECRET_HANDSHAKE_TOKEN"
	clientCfg.Transport.Protocol = "quic"
	isTLS := true
	clientCfg.Transport.TLS.Enable = &isTLS

	// Enable Admin UI for Metrics
	clientCfg.WebServer.Addr = "127.0.0.1"
	clientCfg.WebServer.Port = 7400

	// 2. Configure Proxy (HTTP)
	proxyCfg := &v1.HTTPProxyConfig{}
	proxyCfg.Name = subdomain
	proxyCfg.LocalPort = localPort
	proxyCfg.SubDomain = subdomain

	proxies := []v1.ProxyConfigurer{
		proxyCfg,
	}

	// 3. Create Service
	svr, err := client.NewService(client.ServiceOptions{
		Common:    &clientCfg,
		ProxyCfgs: proxies,
	})
	if err != nil {
		fmt.Printf("❌ Failed to init service: %v\n", err)
		os.Exit(1)
	}

	// 4. Integration: Start API Server & Dashboard
	appState := &server.AppState{
		Subdomain: subdomain,
		LocalPort: localPort,
		Protocol:  "QUIC-Modern",
		IsOnline:  false,
		Traffic:   server.TrafficStats{Sent: "0 B", Recv: "0 B"},
	}
	server.StartAPIServer(3001, appState)

	// 5. Run Service
	fmt.Printf("🔹 Tunnel: localhost:%d -> https://%s.localsvn.com\n", localPort, subdomain)

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		// BLOCKING CALL - Will wait here until connected
		// Ideally we would wait for 'OnConnect' callback but simple 'Run' is blocking.
		// For better UX, we assume 'Online' if Run() doesn't error immediately.
		// In a real robust implementation, we'd use a custom visitor or internal FRPS Hook.

		// Update Status: Attempting
		appState.SetOnline(false)

		err := svr.Run(ctx)

		// If Run returns, it means it disconnected or failed
		appState.SetOnline(false) // OFFLINE

		if err != nil {
			fmt.Printf("⚠️ Tunnel Disconnected: %v\n", err)
		}
	}()

	// Simulate "Online" after a short delay if no error occurs (Approximation for now)
	// (Since we can't easily hook into 'OnConnect' of the public `client.Service` without valid credentials)
	// Real-time Health Check & Stats Polling
	// Uses the Admin UI we just enabled on port 7400
	go func() {
		client := http.Client{Timeout: 500 * time.Millisecond}

		for {
			time.Sleep(2 * time.Second)

			// 1. Check Online Status
			resp, err := client.Get("http://127.0.0.1:7400/healthz")
			if err != nil {
				appState.SetOnline(false)
				continue
			}
			resp.Body.Close()

			if resp.StatusCode == 200 {
				appState.SetOnline(true)

				// 2. TODO: Fetch Metrics from /api/proxy/tcp or /api/status
				// For now, we confirm it is ONLINE based on Admin API availability
				appState.UpdateTraffic("ACTIVE", "LINKED")
			} else {
				appState.SetOnline(false)
			}
		}
	}()

	// Wait for Signal
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop

	fmt.Println("\n🛑 Shutting down...")
	appState.SetOnline(false)
	cancel()
	svr.Close()
}
