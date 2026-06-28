@echo off
setlocal
set SOURCE=c:\Users\lynat\Downloads\Ocean Health Atlas
set DEST=c:\Users\lynat\Downloads\Ocean Health Atlas Snapshots

if not exist "%DEST%" mkdir "%DEST%"

:: Timestamp: YYYY-MM-DD_HH-MM
for /f "tokens=1-5 delims=/: " %%a in ("%DATE% %TIME%") do (
  set YY=%%d
  set MM=%%b
  set DD=%%c
  set HH=%%e
)
for /f "tokens=2 delims=: " %%a in ("%TIME%") do set MIN=%%a
set MIN=%TIME:~3,2%
set HH=%TIME:~0,2%
set HH=%HH: =0%

set STAMP=%YY%-%MM%-%DD%_%HH%-%MIN%
set SNAPNAME=snapshot_%STAMP%
set SNAPDIR=%DEST%\%SNAPNAME%

echo.
echo  Saving snapshot: %SNAPNAME%
echo  Destination: %SNAPDIR%
echo.

xcopy "%SOURCE%\*.html"          "%SNAPDIR%\"        /Y /Q
xcopy "%SOURCE%\*.bat"           "%SNAPDIR%\"        /Y /Q
xcopy "%SOURCE%\*.ps1"           "%SNAPDIR%\"        /Y /Q
xcopy "%SOURCE%\*.json"          "%SNAPDIR%\"        /Y /Q
xcopy "%SOURCE%\css\*"           "%SNAPDIR%\css\"    /Y /Q
xcopy "%SOURCE%\js\*"            "%SNAPDIR%\js\"     /Y /Q

echo  Done! Snapshot saved.
echo  Open: %DEST%
echo.
pause
