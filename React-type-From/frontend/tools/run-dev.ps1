# Run frontend dev server in an external PowerShell window
# Usage: double-click this file or run it from File Explorer

$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit","-Command","cd \"$projectDir\"; npm run dev" -WorkingDirectory $projectDir
