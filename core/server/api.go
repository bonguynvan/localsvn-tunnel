package server

import (
	"embed"
	"encoding/json"
	"fmt"
	"io/fs"
	"net/http"
	"sync"
)

// Embedded static files from dashboard/out
// Note: We expect the dashboard to be built into ../dashboard/out
//
//go:embed all:dist
var staticFiles embed.FS

type TrafficStats struct {
	Sent string `json:"sent"`
	Recv string `json:"recv"`
}

type Node struct {
	ID      string `json:"id"`
	Spec    string `json:"spec"`
	Status  string `json:"status"`
	Traffic string `json:"traffic"`
}

type CLIStatus struct {
	Mode    string       `json:"mode"`
	Online  bool         `json:"online"`
	Traffic TrafficStats `json:"traffic"`
}

// AppState holds the shared state
type AppState struct {
	Subdomain string
	LocalPort int
	Protocol  string
	IsOnline  bool
	Traffic   TrafficStats
	mu        sync.RWMutex
}

func (s *AppState) UpdateTraffic(sent, recv string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Traffic.Sent = sent
	s.Traffic.Recv = recv
}

func (s *AppState) SetOnline(online bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.IsOnline = online
}

func StartAPIServer(port int, state *AppState) {
	mux := http.NewServeMux()

	// 1. API Endpoints
	mux.HandleFunc("/api/status", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Access-Control-Allow-Origin", "*") // Allow CORS for dev

		state.mu.RLock()
		defer state.mu.RUnlock()

		status := CLIStatus{
			Mode:    fmt.Sprintf("%s-MUX", state.Protocol),
			Online:  state.IsOnline,
			Traffic: state.Traffic,
		}
		json.NewEncoder(w).Encode(status)
	})

	mux.HandleFunc("/api/nodes", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Access-Control-Allow-Origin", "*")

		state.mu.RLock()
		defer state.mu.RUnlock()

		trafficDisplay := "IDLE"
		if state.Traffic.Sent != "0 B" || state.Traffic.Recv != "0 B" {
			trafficDisplay = "ACTIVE"
		}

		// Real Node State
		nodes := []Node{
			{
				ID:      "LOCAL-CLI",
				Spec:    fmt.Sprintf("Host -> :%d", state.LocalPort),
				Status:  "ONLINE",
				Traffic: trafficDisplay,
			},
			{ID: "GATEWAY", Spec: "Cloud Relay", Status: isOnlineStr(state.IsOnline), Traffic: "LINKED"},
		}
		json.NewEncoder(w).Encode(nodes)
	})

	// 2. Static File Server (Dashboard)
	// We need to strip the "dist" prefix because files are in "dist" folder inside embed
	distFS, err := fs.Sub(staticFiles, "dist")
	if err != nil {
		fmt.Printf("⚠️  Static UI Load Error: %v\n", err)
	} else {
		// Serve static files
		fileServer := http.FileServer(http.FS(distFS))
		mux.Handle("/", fileServer)
	}

	addr := fmt.Sprintf(":%d", port)
	fmt.Printf("🎨 Dashboard UI: http://localhost%s\n", addr)

	// Start Server
	go func() {
		if err := http.ListenAndServe(addr, mux); err != nil {
			fmt.Printf("❌ API Server Error: %v\n", err)
		}
	}()
}

func isOnlineStr(online bool) string {
	if online {
		return "ONLINE"
	}
	return "OFFLINE"
}
