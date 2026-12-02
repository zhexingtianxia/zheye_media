package main

import (
	"context"
	"crypto/rand"
	"crypto/subtle"
	_ "embed"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"time"
)

const gateway = "/app/zheye-media"

//go:embed panel.html
var panel string

var version = "dev"
var revision = "local"

type entry struct {
	ID      uint64    `json:"id"`
	Time    time.Time `json:"time"`
	Level   string    `json:"level"`
	Message string    `json:"message"`
}

type launcher struct {
	mu                   sync.Mutex
	server               *http.Server
	listener             net.Listener
	addr, failure, token string
	started              time.Time
	files                fs.FS
	index, previewIndex  string
	logMu                sync.Mutex
	logs                 []entry
	nextID               uint64
}

func (l *launcher) record(level, message string) {
	l.logMu.Lock()
	defer l.logMu.Unlock()
	l.nextID++
	if len(l.logs) >= 300 {
		copy(l.logs, l.logs[1:])
		l.logs = l.logs[:299]
	}
	l.logs = append(l.logs, entry{l.nextID, time.Now(), level, message})
}

func (l *launcher) change(action string) error {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.server != nil && (action == "stop" || action == "restart") {
		_ = l.server.Close()
		_ = l.listener.Close()
		l.server = nil
		l.started = time.Time{}
		l.record("service", "官网服务已停止")
	}
	l.failure = ""
	if action == "stop" || l.server != nil {
		return nil
	}
	listener, err := net.Listen("tcp", l.addr)
	if err != nil {
		l.failure = "官网启动失败，" + err.Error()
		l.record("error", l.failure)
		return errors.New(l.failure)
	}
	server := &http.Server{Handler: http.HandlerFunc(l.website), ReadHeaderTimeout: 5 * time.Second, IdleTimeout: 30 * time.Second}
	l.server = server
	l.listener = listener
	l.started = time.Now()
	l.record("service", "官网服务已启动，监听 "+l.addr)
	go func() {
		err := server.Serve(listener)
		if !errors.Is(err, http.ErrServerClosed) {
			l.mu.Lock()
			defer l.mu.Unlock()
			if l.server == server {
				l.server = nil
				l.started = time.Time{}
				l.failure = fmt.Sprintf("官网服务异常退出，%v", err)
				l.record("error", l.failure)
			}
		}
	}()
	return nil
}

func (l *launcher) website(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet && r.Method != http.MethodHead {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	preview := strings.HasPrefix(r.URL.Path, "/site/")
	requestPath, index := r.URL.Path, l.index
	if preview {
		requestPath, index = strings.TrimPrefix(requestPath, "/site"), l.previewIndex
	}
	name := strings.TrimPrefix(path.Clean(requestPath), "/")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	switch {
	case name == "", name == "index.html", name == "cases", name == "contact",
		strings.HasPrefix(name, "cases/") && path.Ext(name) == "":
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-cache")
		w.WriteHeader(http.StatusOK)
		if r.Method == http.MethodGet {
			_, _ = fmt.Fprint(w, index)
		}
		l.record("service", fmt.Sprintf("%s %q → 200", r.Method, requestPath))
		return
	case strings.HasPrefix(name, "assets/"):
		w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
	default:
		w.Header().Set("Cache-Control", "public, max-age=3600")
	}
	file, err := l.files.Open(name)
	if err == nil {
		defer file.Close()
		info, statErr := file.Stat()
		if reader, ok := file.(*os.File); ok && statErr == nil && info.Mode().IsRegular() {
			http.ServeContent(w, r, name, info.ModTime(), reader)
			return
		}
	}
	l.record("error", fmt.Sprintf("%s %q → 404", r.Method, requestPath))
	http.NotFound(w, r)
}

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(body)
}

func (l *launcher) dashboard() http.HandlerFunc {
	hostname, _ := os.Hostname()
	kernel, _ := os.ReadFile("/proc/sys/kernel/osrelease")
	return func(w http.ResponseWriter, r *http.Request) {
		requestPath := r.URL.Path
		if strings.HasPrefix(requestPath, gateway+"/") {
			requestPath = strings.TrimPrefix(requestPath, gateway)
		}
		w.Header().Set("X-Content-Type-Options", "nosniff")
		if strings.HasPrefix(requestPath, "/site/") && (r.Method == "GET" || r.Method == "HEAD") {
			l.mu.Lock()
			running := l.server != nil
			l.mu.Unlock()
			if !running {
				http.Error(w, "官网服务已停止，请返回启动台启动。", http.StatusServiceUnavailable)
				return
			}
			rewrite := r.Clone(r.Context())
			rewrite.URL.Path, rewrite.URL.RawPath = requestPath, ""
			l.website(w, rewrite)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		switch {
		case r.Method == "GET" && (requestPath == "/deployment/" || requestPath == "/"):
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			_, _ = fmt.Fprint(w, strings.ReplaceAll(panel, "__ACTION_TOKEN__", l.token))
		case r.Method == "GET" && requestPath == "/api/status":
			l.mu.Lock()
			state := map[string]any{"version": version, "revision": revision, "os": runtime.GOOS,
				"arch": runtime.GOARCH, "host": hostname, "kernel": strings.TrimSpace(string(kernel)),
				"cpu": runtime.NumCPU(), "pid": os.Getpid(), "address": "http://" + l.addr,
				"running": l.server != nil, "error": l.failure, "started": l.started.Unix()}
			l.mu.Unlock()
			writeJSON(w, http.StatusOK, state)
		case r.Method == "GET" && requestPath == "/api/logs":
			l.logMu.Lock()
			rows := append([]entry{}, l.logs...)
			l.logMu.Unlock()
			writeJSON(w, http.StatusOK, rows)
		case r.Method == "POST" && strings.HasPrefix(requestPath, "/api/service/"):
			if subtle.ConstantTimeCompare([]byte(r.Header.Get("X-Launcher-Token")), []byte(l.token)) != 1 {
				http.Error(w, "Forbidden", http.StatusForbidden)
				return
			}
			action := strings.TrimPrefix(requestPath, "/api/service/")
			switch action {
			case "start", "stop", "restart":
				if err := l.change(action); err != nil {
					writeJSON(w, http.StatusConflict, map[string]string{"error": err.Error()})
					return
				}
				writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
			default:
				http.NotFound(w, r)
			}
		default:
			http.NotFound(w, r)
		}
	}
}

func main() {
	socket := flag.String("socket", "", "fnOS gateway Unix socket")
	dashboardAddr := flag.String("dashboard", "127.0.0.1:18637", "local dashboard for development")
	siteAddr := flag.String("site-address", "127.0.0.1:18636", "website listener")
	root := flag.String("site", "dist", "built website directory")
	flag.Parse()

	index, err := os.ReadFile(filepath.Join(*root, "index.html"))
	if err != nil {
		log.Fatal(err)
	}
	previewBase := "/site/"
	if *socket != "" {
		previewBase = gateway + previewBase
	}
	withBase := func(base string) string {
		return strings.Replace(string(index), "<head>", `<head><base href="`+base+`">`, 1)
	}
	l := &launcher{addr: *siteAddr, token: hex.EncodeToString(randomToken()),
		files: os.DirFS(*root), index: withBase("/"), previewIndex: withBase(previewBase)}
	var listener net.Listener
	if *socket == "" {
		listener, err = net.Listen("tcp", *dashboardAddr)
	} else {
		listener, err = net.Listen("unix", *socket)
		if err == nil {
			err = os.Chmod(*socket, 0666)
		}
	}
	if err != nil {
		log.Fatal(err)
	}
	handleDashboard := l.dashboard()
	dashboard := &http.Server{Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if *socket == "" && r.Host != listener.Addr().String() {
			http.Error(w, "Forbidden", http.StatusForbidden)
			return
		}
		handleDashboard(w, r)
	}), ReadHeaderTimeout: 5 * time.Second, IdleTimeout: 30 * time.Second}
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGTERM, os.Interrupt)
	defer stop()
	go func() {
		<-ctx.Done()
		_ = l.change("stop")
		_ = dashboard.Close()
	}()
	_ = l.change("start")
	if err := dashboard.Serve(listener); !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}

func randomToken() []byte {
	bytes := make([]byte, 32)
	if _, err := rand.Read(bytes); err != nil {
		log.Fatal(err)
	}
	return bytes
}
