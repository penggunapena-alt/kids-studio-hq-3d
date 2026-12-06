@echo off
title Kids Studio HQ - 3D Dashboard
cd /d "%~dp0"

set "NODE_EXE="
where node >nul 2>nul && set "NODE_EXE=node"

if not defined NODE_EXE (
  for /f "delims=" %%v in ('dir /b /ad /o-n "C:\Users\Lenovo\.workbuddy-ai\binaries\node\versions" 2^>nul') do (
    if not defined NODE_EXE set "NODE_EXE=C:\Users\Lenovo\.workbuddy-ai\binaries\node\versions\%%v\node.exe"
  )
)

if not defined NODE_EXE (
  echo [!] Node.js not found on this PC. Install it from https://nodejs.org then try again.
  pause
  exit /b 1
)

"%NODE_EXE%" server.js
if errorlevel 1 pause
