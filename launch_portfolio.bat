@echo off
REM Launch index.html and admin.html using PowerShell for Unicode-safe paths.
pushd "%~dp0"
powershell.exe -NoProfile -Command "Start-Process \"%~dp0index.html\"; Start-Process \"%~dp0admin.html\""
popd
exit /b

