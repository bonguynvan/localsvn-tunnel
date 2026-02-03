@echo off
echo [BUILD] Starting LocalSVN Monolith Build...

echo [1/3] Building Dashboard UI (Next.js)...
cd dashboard
call npm install
call npm run build
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..

echo [2/3] Preparing Embed Assets...
rmdir /s /q "core\server\dist"
mkdir "core\server\dist"
xcopy /E /I "dashboard\out" "core\server\dist"

echo [3/3] Building Core Binary (Go)...
cd core
go mod tidy
go build -o ../localsvn.exe main.go
cd ..

echo [SUCCESS] Build Complete! Run 'localsvn.exe 8080' to start.
