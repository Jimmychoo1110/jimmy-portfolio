$ErrorActionPreference = 'Stop'

$projectPath = Split-Path -Parent $PSScriptRoot
$logPath = Join-Path $projectPath '.local-site.log'
$errorLogPath = Join-Path $projectPath '.local-site-error.log'
$port = 5173

# Avoid starting a second Vite process when the login task runs more than once.
$listener = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($listener) {
  exit 0
}

$npm = (Get-Command npm.cmd -ErrorAction SilentlyContinue).Source
if (-not $npm) {
  $npm = (Get-Command npm -ErrorAction SilentlyContinue).Source
}

if (-not $npm) {
  "$(Get-Date -Format s) npm was not found in PATH." | Add-Content -LiteralPath $errorLogPath
  exit 1
}

Start-Process `
  -FilePath $npm `
  -ArgumentList @('start') `
  -WorkingDirectory $projectPath `
  -WindowStyle Hidden `
  -RedirectStandardOutput $logPath `
  -RedirectStandardError $errorLogPath

