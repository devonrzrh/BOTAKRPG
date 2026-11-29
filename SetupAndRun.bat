@echo off
setlocal

where node.exe >nul 2>&1
if errorlevel 1 (
    echo Install Node.js 22 or newer with npm and run SetupAndRun again.
    pause
    exit /b 1
)

node "%~dp0scripts\setup-and-run.mjs"
set "result=%errorlevel%"
if not "%result%"=="0" pause
exit /b %result%
