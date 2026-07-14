$ErrorActionPreference = 'Stop'

$taskName = 'Jimmy Portfolio Local Site'
$launcher = Join-Path $PSScriptRoot 'start-local-site.ps1'
$powershell = (Get-Command powershell.exe).Source

$action = New-ScheduledTaskAction `
  -Execute $powershell `
  -Argument "-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$launcher`""
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -StartWhenAvailable `
  -ExecutionTimeLimit ([TimeSpan]::Zero)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited

Register-ScheduledTask `
  -TaskName $taskName `
  -Action $action `
  -Trigger $trigger `
  -Settings $settings `
  -Principal $principal `
  -Description 'Starts Jimmy portfolio on http://127.0.0.1:5173 after Windows sign-in.' `
  -Force | Out-Null

& $launcher
Write-Output "Installed startup task: $taskName"

