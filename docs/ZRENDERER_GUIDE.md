# ZRenderer Guide

This guide explains how to update the Zrenderer with the latest data from Ragnarok Online game files.

## Overview

The update process consists of three main steps:
1. Update Ragnarok Online game data
2. Extract game files using Zextractor
3. Start/restart Zrenderer Docker container

## Process Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         ZRENDERER UPDATE WORKFLOW                        │
└─────────────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────────────┐
│ STEP 1: Update Ragnarok Online Game Data                                 │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   1. Open RO Game Directory                                              │
│      └─> C:\Games\RagnarokOnline\                                        │
│                                                                           │
│   2. Launch Game Patcher                                                 │
│      └─> Ragnarok.exe (or game launcher)                               │
│                                                                           │
│   3. Wait for Updates to Complete                                        │
│      └─> Downloads patches and updates data.grf                          │
│                                                                           │
│   4. Verify Update                                                       │
│      └─> Check data.grf modification date                                │
│                                                                           │
│   Result: data.grf contains latest game data                             │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│ STEP 2: Extract Game Files with Zextractor                               │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   Prerequisites Setup:                                                   │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ • Use zextractor.exe from docs/extractor/                   │       │
│   │ • Prepare configuration files in C:\Workspace\ggtdata\      │       │
│   │   - zextractor.conf                                         │       │
│   │   - filters.txt                                             │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Configure zextractor.conf:                                             │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ grf=C:/Games/RagnarokOnline/data.grf                        │       │
│   │ outdir=C:/Workspace/ggtdata/output/resource                 │       │
│   │ filtersfile=C:/Workspace/ggtdata/filters.txt                │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Run Extraction:                                                        │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ cd C:\Workspace\ggtdata                                   │       │
│   │ $ zextractor.exe                                            │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Extracts from data.grf:                                                │
│        │                                                                 │
│        ├─> data\imf\*           (Image files)                            │
│        ├─> data\luafiles514\*  (Lua scripts)                             │
│        ├─> data\palette\*      (Color palettes)                          │
│        └─> data\sprite\*       (Sprite animations)                       │
│                                                                           │
│   Result: Extracted files in C:\Workspace\ggtdata\output\resource\       │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│ STEP 3: Start/Restart Zrenderer Docker Container                         │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   Prerequisites Setup:                                                   │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ • Docker Desktop installed and running                      │       │
│   │ • Configuration files in C:\Workspace\ggtdata\              │       │
│   │   - zrenderer.docker.conf                                   │       │
│   │   - accesstokens.conf                                       │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Configure zrenderer_start.bat:                                         │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ DATA_DIR=C:\Workspace\ggtdata                               │       │
│   │ RESOURCE_DIR=%DATA_DIR%\output\resource  (from Step 2)      │       │
│   │ OUTPUT_DIR=%DATA_DIR%\output\zout                           │       │
│   │ HOST_PORT=11011                                             │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Choose Option:                                                         │
│                                                                           │
│   Option A - New Installation:                                           │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ cd docs\zrenderer                                         │       │
│   │ $ zrenderer_start.bat                                       │       │
│   │                                                             │       │
│   │ Script will:                                                │       │
│   │  • Validate Docker & files                                  │       │
│   │  • Remove old container (if exists)                         │       │
│   │  • Start new container with updated data                    │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Option B - Container Already Exists:                                   │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ docker restart zrenderer                                  │       │
│   │                                                             │       │
│   │ This will reload the container with new resource files      │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Container Mounts:                                                      │
│        resource/  ────────────> /zren/resources  (read game data)        │
│        zout/      ────────────> /zren/output     (write rendered sprites)│
│        *.conf     ────────────> /zren/*.conf     (configuration)         │
│                                                                           │
│   Verify Container:                                                      │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ docker ps -a | findstr zrenderer                          │       │
│   │ $ docker logs zrenderer                                     │       │
│   │ $ curl http://localhost:11011/health                        │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   Result: Zrenderer API running at http://localhost:11011               │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │  UPDATE COMPLETE!     │
                        │                       │
                        │  Zrenderer is now     │
                        │  serving latest       │
                        │  game sprites         │
                        └───────────────────────┘
```

### File Flow Diagram

```
RO Game Installation                  Working Directory
─────────────────────                ──────────────────────────────────────

C:\Games\RagnarokOnline\             C:\Workspace\ggtdata\
│                                    │
├─ Ragnarok.exe ───┐               ├─ zextractor.exe
├─ data.grf          │               ├─ zextractor.conf ───────┐
└─ (other files)     │               ├─ filters.txt            │
                     │               ├─ accesstokens.conf      │
        [STEP 1]     │               ├─ zrenderer.docker.conf  │
     Update Game     │               │                         │
          │          │               │                         │
          └──────────┘               └─ output\                │
                     │                  │                      │
                     └──[STEP 2]────────┼─> resource\         │
                       Extract via      │   └─ data\          │
                       zextractor       │      ├─ imf\        │
                                        │      ├─ luafiles514\│
                                        │      ├─ palette\    │
                                        │      └─ sprite\     │
                                        │                     │
                                        └─> zout\             │
                                           (rendered output)  │
                                                              │
                  ┌───────────────────────────────────────────┘
                  │
          [STEP 3] Mount to Docker Container
                  │
                  ▼
          ┌───────────────────────┐
          │ Docker Container      │
          │  (zrenderer)          │
          ├───────────────────────┤
          │ /zren/resources/   ◄──┼── Read: Extracted game files
          │ /zren/output/      ◄──┼── Write: Rendered sprites
          │ /zren/*.conf       ◄──┼── Read: Configuration
          │                       │
          │ Port 11011         ◄──┼── HTTP API
          └───────────────────────┘
                  │
                  ▼
          Your Application
      (http://localhost:11011)
```

---

## Step 1: Update Ragnarok Online Game Data

### Process
1. Navigate to your Ragnarok Online game directory
2. Launch the game patcher/launcher (e.g., `Ragnarok.exe` or similar)
3. Wait for the patcher to download and install all updates
4. Close the patcher once updates are complete

### Verification
- Check the game's `data.grf` file modification date to confirm it has been updated
- Default location: `C:\Games\RagnarokOnline\data.grf`

---

## Step 2: Extract Game Files with Zextractor

### About Zextractor
Zextractor is a tool that extracts sprite, palette, IMF, and lua files from Ragnarok Online's GRF archive files.

Reference: https://github.com/zhad3/zextractor

### Prerequisites
- Zextractor executable (`zextractor.exe`)
- Configuration file (`zextractor.conf`)
- Filters file (`filters.txt`)

Location: `docs/extractor/`

### Configuration Files

#### zextractor.conf
This file contains the main configuration for the extraction process.

**Key Settings:**

```ini
[zextractor]
; Path to the GRF file to extract
grf=C:/Games/RagnarokOnline/data.grf

; Output directory for extracted files
outdir=C:/Workspace/ggtdata/output/resource

; Path to the filters file
filtersfile=C:/Workspace/ggtdata/filters.txt
```

**Configuration Parameters:**

| Parameter | Description | Example |
|-----------|-------------|---------|
| `grf` | Path to GRF file(s) to extract. Can be comma-separated for multiple files. | `C:/Games/RagnarokOnline/data.grf` |
| `outdir` | Directory where extracted files will be saved | `C:/Workspace/ggtdata/output/resource` |
| `filtersfile` | Path to filters.txt that defines which files to extract | `C:/Workspace/ggtdata/filters.txt` |
| `keepLettercase` | Preserve original filename casing (default: false) | `false` |
| `outputAscii` | Use raw ASCII filenames instead of Korean UTF encoding (default: false) | `false` |
| `verbose` | Enable detailed logging (default: false) | `false` |

#### filters.txt
This file defines which files should be extracted from the GRF archive.

**Default filters:**
```
data\imf\*
data\luafiles514\*
data\palette\*
data\sprite\*
```

These filters extract:
- **imf**: Image files (sprites, textures)
- **luafiles514**: Lua script files (item data, etc.)
- **palette**: Color palette files for sprite rendering
- **sprite**: Sprite animation files

### How to Run Zextractor

1. **Prepare the configuration:**
   - Copy `docs/extractor/zextractor.conf` to your data directory (e.g., `C:\Workspace\ggtdata\`)
   - Copy `docs/extractor/filters.txt` to your data directory
   - Edit `zextractor.conf` to match your paths:
     - `grf`: Path to your RO installation's `data.grf`
     - `outdir`: Output directory (should match the resource path in zrenderer config)
     - `filtersfile`: Path to your `filters.txt`

2. **Place the executable:**
   - Download the latest zextractor executable from https://github.com/zhad3/zextractor/releases
   - Place `zextractor.exe` in the same directory as your `zextractor.conf` file

3. **Run the extraction:**
   ```batch
   cd C:\Workspace\ggtdata
   zextractor.exe
   ```

   The tool will read `zextractor.conf` from the current directory automatically.

4. **Verify extraction:**
   - Check the output directory (`C:\Workspace\ggtdata\output\resource`)
   - Verify that the following subdirectories exist and contain files:
     - `data\imf\`
     - `data\luafiles514\`
     - `data\palette\`
     - `data\sprite\`

### Extraction Notes

- **Extraction time**: Depending on the size of the GRF file, extraction may take several minutes
- **Disk space**: Ensure you have sufficient disk space (extracted files are typically 1-5 GB)
- **Existing files**: Zextractor will overwrite existing files in the output directory

---

## Step 3: Start/Restart Zrenderer Docker Container

### About Zrenderer
Zrenderer is a service that renders Ragnarok Online sprites on-demand via HTTP API.

### Prerequisites
- Docker Desktop installed and running
- Zrenderer Docker image: `thanakit/zrenderer:v1.1.0`
- Configuration files:
  - `zrenderer.docker.conf`
  - `accesstokens.conf`

Location: `docs/zrenderer/`

### Configuration Files

#### zrenderer_start.bat
This batch script automates the container startup with validation.

**Key Variables (at top of file):**

```batch
set "CONTAINER_NAME=zrenderer"
set "DATA_DIR=C:\Workspace\ggtdata"
set "OUTPUT_DIR=%DATA_DIR%\output\zout"
set "RESOURCE_DIR=%DATA_DIR%\output\resource"
set "ACCESS_TOKENS=%DATA_DIR%\accesstokens.conf"
set "RENDERER_CONF=%DATA_DIR%\zrenderer.docker.conf"
set "HOST_PORT=11011"
set "CONTAINER_PORT=11011"
set "IMAGE_NAME=thanakit/zrenderer:v1.1.0"
```

**Configuration Parameters:**

| Variable | Description | Example |
|----------|-------------|---------|
| `CONTAINER_NAME` | Name for the Docker container | `zrenderer` |
| `DATA_DIR` | Base directory for all data files | `C:\Workspace\ggtdata` |
| `OUTPUT_DIR` | Directory for rendered sprite output | `C:\Workspace\ggtdata\output\zout` |
| `RESOURCE_DIR` | Directory containing extracted game files (from zextractor) | `C:\Workspace\ggtdata\output\resource` |
| `ACCESS_TOKENS` | Path to access tokens configuration | `C:\Workspace\ggtdata\accesstokens.conf` |
| `RENDERER_CONF` | Path to zrenderer configuration | `C:\Workspace\ggtdata\zrenderer.docker.conf` |
| `HOST_PORT` | Port on your machine to access zrenderer | `11011` |
| `CONTAINER_PORT` | Port inside the Docker container | `11011` |
| `IMAGE_NAME` | Docker image to use | `thanakit/zrenderer:v1.1.0` |

#### zrenderer.docker.conf
Configuration file for zrenderer service behavior.

**Key Settings:**

```ini
; Output directory for rendered sprites
outdir=output

; Resource directory (extracted game files)
resourcepath=resources

; Use unique filenames based on render parameters
enableUniqueFilenames=true

; Return existing files instead of re-rendering
returnExistingFiles=true

[server]
; Server host
hosts=0.0.0.0

; Server port
port=11011

; Enable CORS for web access
enableCORS=true

; Allowed CORS origins
allowCORSOrigin=http://localhost:8080,http://localhost:3000
```

**Important Configuration Parameters:**

| Parameter | Description | Recommended Value |
|-----------|-------------|-------------------|
| `outdir` | Output directory (inside container) | `output` |
| `resourcepath` | Resource directory (inside container) | `resources` |
| `enableUniqueFilenames` | Generate unique filenames based on parameters | `true` |
| `returnExistingFiles` | Reuse previously rendered sprites | `true` |
| `enableCORS` | Enable Cross-Origin Resource Sharing | `true` |
| `allowCORSOrigin` | Comma-separated list of allowed origins | Your app URLs |

#### accesstokens.conf
Contains API access tokens for authentication. This file is auto-generated if it doesn't exist.

### How to Start Zrenderer

#### Option A: Using the Batch Script (Recommended)

1. **Prepare configuration files:**
   - Copy `docs/zrenderer/zrenderer.docker.conf` to your data directory (e.g., `C:\Workspace\ggtdata\`)
   - Copy `docs/zrenderer/accesstokens.conf` to your data directory (create empty file if doesn't exist)

2. **Configure the batch script:**
   - Edit `docs/zrenderer/zrenderer_start.bat`
   - Update the variables at the top to match your paths (especially `DATA_DIR`)

3. **Run the script:**
   ```batch
   cd docs\zrenderer
   zrenderer_start.bat
   ```

4. **Script validation:**
   The script will automatically:
   - Check if Docker is installed and running
   - Verify all required files and directories exist
   - Create output directories if needed
   - Remove existing container with the same name
   - Start the new container
   - Display success message with useful commands

**Expected output:**
```
Starting Zrenderer Server for ROGGT (thROG)

[Validation] Checking Docker...
[OK] Docker is available
[Validation] Checking data directory...
[OK] Data directory exists
[Validation] Checking required files...
[OK] Access tokens file exists
[OK] Renderer config file exists
[Validation] Creating output directories if needed...
[OK] Output directories ready
[Validation] Checking for existing container...
[OK] Existing container removed

[Starting] Launching Zrenderer container...

[SUCCESS] Zrenderer container started successfully!
Container name: zrenderer
Host port: 11011

To view logs: docker logs zrenderer
To stop: docker stop zrenderer
```

#### Option B: Manual Docker Command

If you prefer to run Docker manually or the batch script is not suitable:

```batch
docker run -d --name zrenderer ^
    -v "C:\Workspace\ggtdata\accesstokens.conf":/zren/accesstokens.conf ^
    -v "C:\Workspace\ggtdata\zrenderer.docker.conf":/zren/zrenderer.conf ^
    -v "C:\Workspace\ggtdata\output\zout":/zren/output ^
    -v "C:\Workspace\ggtdata\output\resource":/zren/resources ^
    -p 11011:11011 ^
    thanakit/zrenderer:v1.1.0
```

**Volume mappings explanation:**
- `accesstokens.conf` → Access tokens for API authentication
- `zrenderer.docker.conf` → Zrenderer configuration
- `output\zout` → Where rendered sprites are saved
- `output\resource` → Extracted game files (from zextractor)

#### Option C: Restart Existing Container

If the container already exists and you just extracted new data:

```batch
docker restart zrenderer
```

This will reload the container with the updated resource files.

### Verification

1. **Check container status:**
   ```batch
   docker ps -a
   ```
   You should see the `zrenderer` container with status "Up"

2. **View container logs:**
   ```batch
   docker logs zrenderer
   ```
   Look for "Server started" message

3. **Test the API:**
   Open browser and navigate to:
   ```
   http://localhost:11011/health
   ```
   You should see a health check response

### Common Operations

**View logs:**
```batch
docker logs zrenderer
docker logs -f zrenderer    # Follow logs in real-time
```

**Stop container:**
```batch
docker stop zrenderer
```

**Start stopped container:**
```batch
docker start zrenderer
```

**Remove container:**
```batch
docker rm -f zrenderer
```

**Check container resource usage:**
```batch
docker stats zrenderer
```

---

## Troubleshooting

### Zextractor Issues

**Problem: "Failed to open GRF file"**
- Verify the GRF path in `zextractor.conf` is correct
- Ensure the GRF file exists and is not corrupted
- Check that the path uses forward slashes (`/`) or escaped backslashes (`\\`)

**Problem: "No files extracted"**
- Check `filters.txt` exists and contains valid patterns
- Verify `filtersfile` path in `zextractor.conf` is correct
- Ensure output directory is writable

**Problem: "Permission denied"**
- Run command prompt as Administrator
- Check that output directory is not write-protected

### Zrenderer Issues

**Problem: "Container fails to start"**
- Check Docker Desktop is running
- Verify all volume paths exist
- Ensure ports are not already in use: `netstat -ano | findstr :11011`

**Problem: "Cannot access resource files"**
- Verify `RESOURCE_DIR` path is correct in `zrenderer_start.bat`
- Ensure extracted files exist in the resource directory
- Check that all required subdirectories (`data\sprite`, etc.) are present

**Problem: "Access denied errors in logs"**
- Check file permissions on mounted volumes
- Ensure Docker has access to the drives being mounted (Docker Desktop → Settings → Resources → File Sharing)

**Problem: "Container exists with same name"**
- The batch script auto-removes existing containers
- If using manual commands: `docker rm -f zrenderer` before starting

**Problem: "Port already in use"**
- Check if another service is using port 11011
- Change `HOST_PORT` in the batch script to a different port
- Find what's using the port: `netstat -ano | findstr :11011`

---

## Directory Structure

After completing all steps, your directory structure should look like:

```
C:\Workspace\ggtdata\
├── accesstokens.conf
├── zrenderer.docker.conf
├── zextractor.conf
├── filters.txt
└── output\
    ├── resource\           # Extracted game files (input for zrenderer)
    │   └── data\
    │       ├── imf\
    │       ├── luafiles514\
    │       ├── palette\
    │       └── sprite\
    └── zout\              # Rendered sprites (output from zrenderer)
```

---

## Quick Reference

### Complete Update Process

```batch
REM 1. Update RO game data (use game launcher)

REM 2. Extract game files
cd C:\Workspace\ggtdata
zextractor.exe

REM 3. Restart zrenderer
cd G:\Workspace\MiiXel2\GinReab\ro-visual-simulator\docs\zrenderer
zrenderer_start.bat
```

### Essential Docker Commands

```batch
REM Start container (if already exists)
docker start zrenderer

REM Restart container
docker restart zrenderer

REM Stop container
docker stop zrenderer

REM View logs
docker logs -f zrenderer

REM Check status
docker ps -a | findstr zrenderer

REM Remove container
docker rm -f zrenderer
```

---

## Additional Resources

- Zextractor GitHub: https://github.com/zhad3/zextractor
- Docker Documentation: https://docs.docker.com/
- Zrenderer Docker Image: https://hub.docker.com/r/thanakit/zrenderer

---

## Notes

- Always update game files before extracting to ensure you have the latest data
- Keep backups of working configurations before making changes
- The extraction process may take several minutes depending on GRF file size
- Extracted files typically require 1-5 GB of disk space
- Zrenderer will cache rendered sprites in the output directory for better performance
