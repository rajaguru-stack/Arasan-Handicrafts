@echo off
setlocal
cd /d "%~dp0"

title Arasan Handicrafts - Dev Server

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js was not found in PATH. Please install Node.js LTS first.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

echo Refreshing product catalogue and site images...
call npm run products
if errorlevel 1 (
  echo [ERROR] Failed to generate product catalogue.
  pause
  exit /b 1
)

call npm run images
if errorlevel 1 (
  echo [ERROR] Failed to generate site images.
  pause
  exit /b 1
)

echo.
echo Starting Arasan Handicrafts at http://localhost:4200/
echo Press Ctrl+C in this window to stop the server.
echo.

call npm run dev
if errorlevel 1 (
  echo.
  echo [ERROR] Dev server exited with an error.
  pause
  exit /b 1
)
