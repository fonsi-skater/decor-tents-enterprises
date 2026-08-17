function Write-ProjectFile {
  param(
    [Parameter(Mandatory=$true)][string]$Path,
    [Parameter(Mandatory=$true)][string]$B64
  )
  $bytes = [System.Convert]::FromBase64String($B64)
  $fullPath = Join-Path $PWD $Path
  $dir = Split-Path $fullPath -Parent
  if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
  }
  [System.IO.File]::WriteAllBytes($fullPath, $bytes)
  Write-Host "Written: $Path" -ForegroundColor Green
}
