@echo off
setlocal EnableDelayedExpansion

echo Starting Zrenderer Server for ROGGT (thROG)
echo.

REM ============================================
REM Configuration Variables
REM ============================================
set "CONTAINER_NAME=zrenderer"
REM C:\Workspace\ggtdata"
set "WORKING_DIR=G:\Workspace\MiiXel2\GinReab\ggtdata"
set "OUTPUT_DIR=%WORKING_DIR%\output\zout"
set "RESOURCE_DIR=%WORKING_DIR%\output\resource"
set "ACCESS_TOKENS=%WORKING_DIR%\accesstokens.conf"
set "RENDERER_CONF=%WORKING_DIR%\zrenderer.docker.conf"
set "HOST_PORT=11011"
set "CONTAINER_PORT=11011"
set "IMAGE_NAME=thanakit/zrenderer:v1.1.0"

REM ============================================
REM Validation
REM ============================================
echo [Validation] Checking Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not installed or not in PATH
    exit /b 1
)
echo [OK] Docker is available

echo [Validation] Checking data directory...
if not exist "%WORKING_DIR%" (
    echo [ERROR] Data directory not found: %WORKING_DIR%
    exit /b 1
)
echo [OK] Data directory exists

echo [Validation] Checking required files...
if not exist "%ACCESS_TOKENS%" (
    echo [ERROR] Access tokens file not found: %ACCESS_TOKENS%
    exit /b 1
)
echo [OK] Access tokens file exists

if not exist "%RENDERER_CONF%" (
    echo [ERROR] Renderer config file not found: %RENDERER_CONF%
    exit /b 1
)
echo [OK] Renderer config file exists

echo [Validation] Creating output directories if needed...
if not exist "%OUTPUT_DIR%" mkdir "%OUTPUT_DIR%"
if not exist "%RESOURCE_DIR%" mkdir "%RESOURCE_DIR%"
echo [OK] Output directories ready

echo [Validation] Checking for existing container...
docker ps -a --format "{{.Names}}" | findstr /x "%CONTAINER_NAME%" >nul 2>&1
if not errorlevel 1 (
    echo [WARNING] Container '%CONTAINER_NAME%' already exists. Removing...
    docker rm -f %CONTAINER_NAME% >nul 2>&1
    if errorlevel 1 (
        echo [ERROR] Failed to remove existing container
        exit /b 1
    )
    echo [OK] Existing container removed
)

REM ============================================
REM Start Container
REM ============================================
echo.
echo [Starting] Launching ZRenderer container...
docker run -d --name %CONTAINER_NAME% ^
    -v "%ACCESS_TOKENS%":/zren/accesstokens.conf ^
    -v "%RENDERER_CONF%":/zren/zrenderer.conf ^
    -v "%OUTPUT_DIR%":/zren/output ^
    -v "%RESOURCE_DIR%":/zren/resources ^
    -p %HOST_PORT%:%CONTAINER_PORT% ^
    %IMAGE_NAME%

if errorlevel 1 (
    echo [ERROR] Failed to start container
    exit /b 1
)

echo.
echo [SUCCESS] ZRenderer container started successfully!
echo Container name: %CONTAINER_NAME%
echo Host port: %HOST_PORT%
echo.
docker ps -a
echo To view logs: docker logs %CONTAINER_NAME%
echo To stop: docker stop %CONTAINER_NAME%
echo.

REM ## Server (Linux)
REM sudo docker run -d --name rorender \
REM   -v /usr/app/rovisual/be/accesstokens.conf:/zren/accesstokens.conf \
REM   -v /usr/app/rovisual/be/zrenderer.docker.conf:/zren/zrenderer.conf \
REM   -v /usr/app/rovisual/be/output:/zren/output \
REM   -v /usr/app/rovisual/rodata:/zren/resources \
REM   -p 8080:11011 \
REM   thanakit/zrenderer:v1.1.0

