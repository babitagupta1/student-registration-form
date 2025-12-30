<##
.SYNOPSIS
  Safe diagnostic + repair for blank PowerShell/cmd prompt
.DESCRIPTION
  This script inspects PowerShell profile(s), backs them up, and sets a minimal prompt function
  for the current user if the profile appears to override the prompt. It also ensures the
  Command Prompt (cmd.exe) PROMPT variable has a reasonable default.

  The script makes backups of any profiles it edits (.bak), and prints instructions to restore.

  Run as a normal user. For PATH edits system-wide you might need admin privileges.
##>

Write-Host "== Fix Shell Prompt Script (diagnose & safe repair) =="
Write-Host "Date: $(Get-Date)"

# Basic info
Write-Host "\n--- Host & PowerShell Version ---"
Get-Host | Format-List -Property Name, Version
$PSVersionTable | Format-List -Property *

Write-Host "\n--- Current Location ---"
Get-Location | Format-List

Write-Host "\n--- Current PATH (first 2 lines) ---"
$env:PATH -split ';' | Select-Object -First 50 | ForEach-Object { Write-Host $_ }

Write-Host "\n--- Check PowerShell Prompt function ---"
if (Get-Command prompt -ErrorAction SilentlyContinue -CommandType Function) {
    Write-Host "A prompt function is defined. Here's its code:\n"
    Get-Command prompt | Select-Object -ExpandProperty ScriptBlock
}
else {
    Write-Host "No prompt function was defined in the session (default)."
}

Write-Host "\n--- PowerShell profile locations (user & all users) ---"
$Profile | Format-List -Force

# Define profiles array and backup any existing ones
$profiles = @($Profile.AllUsersAllHosts, $Profile.AllUsersCurrentHost, $Profile.CurrentUserAllHosts, $Profile.CurrentUserCurrentHost)
Write-Host "\n--- Backing up found profile files (if any) ---"
foreach ($p in $profiles) {
    if (Test-Path $p) {
        $bak = "$p.bak"
        Copy-Item -Path $p -Destination $bak -Force
        Write-Host "Backed up: $p -> $bak"
    }
}

# Now check whether current user's profile contains changes that could blank the prompt
$curr = $Profile.CurrentUserCurrentHost
$foundProblems = $false
if (Test-Path $curr) {
    $content = Get-Content $curr -ErrorAction SilentlyContinue
    # Check for lines that might clear the prompt or exit the shell
    if ($content -match "(?i)exit\b|throw\b|prompt\s*\(|prompt\s*=|PROMPT\s*=") {
        Write-Host "Potential problematic lines found in $curr (exit/throw/prompt/PROMPT). We'll replace prompt with a safe default, keeping a backup." -ForegroundColor Yellow
        $foundProblems = $true
    }
}

# If we found something shady, replace or add a minimal prompt function in the user profile
if ($foundProblems -or -not (Get-Command prompt -ErrorAction SilentlyContinue -CommandType Function)) {
    Write-Host "\n--- Installing minimal safe prompt in $curr (and creating backup) ---" -ForegroundColor Cyan
    if (-not (Test-Path $curr)) {
        # Make sure folder exists
        $dir = Split-Path -Path $curr -Parent
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        New-Item -Path $curr -ItemType File -Force | Out-Null
    }

    $defaultPrompt = @"
# Minimal profile automatically added by fix-shell-prompt.ps1
function prompt {
    return "PS $(Get-Location)> "
}

# Example safe additions (commented out):
# Import-Module Posh-Git # Use module if you trust it
"@

    # Double back-up created file if original not present
    if (-not (Test-Path "$curr.bak")) {
        Copy-Item -Path $curr -Destination "$curr.bak" -Force
    }

    Set-Content -Path $curr -Value $defaultPrompt -Force
    Write-Host "Updated $curr with a safe minimal prompt. A backup was created as $curr.bak" -ForegroundColor Green
}
else {
    Write-Host "No troubles detected in $curr and a prompt function already exists; nothing replaced." -ForegroundColor Green
}

Write-Host "\n--- Command Prompt (cmd.exe) PROMPT variable check ---"
# Show user and system PROMPT values
try {
    $userPrompt = [Environment]::GetEnvironmentVariable('PROMPT', 'User')
    $sysPrompt = [Environment]::GetEnvironmentVariable('PROMPT', 'Machine')
    Write-Host "User PROMPT: $userPrompt"
    Write-Host "Machine PROMPT: $sysPrompt"
} catch {
    Write-Host "Couldn't read PROMPT environment variables: $_" -ForegroundColor Yellow
}

Write-Host "If your cmd prompt is empty, set a good default by running: setx PROMPT \"$P$G\" (in a cmd window)."
Write-Host "\n--- How to restore if something goes wrong ---"
Write-Host "To restore a profile backup you can run (from PowerShell):`\nCopy-Item -Path '$curr.bak' -Destination '$curr' -Force`"
Write-Host "Or, remove the file we wrote and replace with the backup."

Write-Host "\n--- Done. Restart your terminal (close all terminal windows and re-open) to verify the change. ---" -ForegroundColor Cyan
Write-Host "If the prompt is still blank in VS Code's integrated terminal, try: Terminal: Select Default Profile -> Choose PowerShell or Command Prompt; or run PowerShell with -NoProfile.

Exit script with the message above and re-open terminals to test."
