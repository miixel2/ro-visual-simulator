@echo off
chcp 65001

set today=%date:~10,4%%date:~4,2%%date:~7,2%

SET mypath=%~dp0

:loop
IF NOT "%1"=="" (
    IF "%1"=="-i" (
        set source=%2
        SHIFT
    )
    IF "%1"=="-o" (
        set target=%2
        SHIFT
    )
    SHIFT
    GOTO :loop
)

echo Decompile file %source%
if "%source%"=="" GOTO exit_with_help
if [%source%]==[] GOTO exit_with_help

if "%target%"=="" OR [%target%]==[] (
    set target=%source%_dec_%today%.lua
)

echo Output file %target%

:exe
java -jar %mypath%\unluac.jar %source% > %target%
GOTO exit

:exit_with_help
echo Please input source file. with -i
echo. & pause
exit /b 1

:exit
echo. & pause

