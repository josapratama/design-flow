<#
.SYNOPSIS
  One-command build & deploy script for DesignFlow Studio to Raspberry Pi Docker.
#>
param(
  [string]$PiHost = "ubuntu@192.168.100.184",
  [string]$ContainerName = "vps-035f2226-design-flow",
  [string]$ImageName = "custom-vps-035f2226-design-flow:latest",
  [int]$HostPort = 16237
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$TarFile = Join-Path $env:TEMP "design-flow-src.tar.gz"

Write-Host "[1/4] Packaging DesignFlow source..." -ForegroundColor Cyan
Push-Location $ProjectRoot
try {
  tar --exclude="node_modules" --exclude="dist" --exclude=".git" --exclude="server/designflow.db*" -czf $TarFile .
} finally {
  Pop-Location
}

Write-Host "[2/4] Uploading archive to $PiHost..." -ForegroundColor Cyan
scp -o BatchMode=yes $TarFile "${PiHost}:/tmp/design-flow-src.tar.gz"
Remove-Item $TarFile -Force

Write-Host "[3/4] Building Docker image and restarting $ContainerName..." -ForegroundColor Cyan
$RemoteCmd = @"
rm -rf /tmp/design-flow-build && mkdir -p /tmp/design-flow-build && \
tar -xzf /tmp/design-flow-src.tar.gz -C /tmp/design-flow-build && \
rm -f /tmp/design-flow-src.tar.gz && \
docker build -t $ImageName /tmp/design-flow-build && \
docker rm -f $ContainerName || true && \
docker run -d --name $ContainerName --restart unless-stopped --label managed-by=mini-vps-panel -p ${HostPort}:80 -v designflow_data:/app/data -v designflow_uploads:/app/server/uploads -v designflow_backups:/app/server/backups $ImageName && \
docker network connect minivps-network $ContainerName && \
rm -rf /tmp/design-flow-build
"@
ssh -o BatchMode=yes $PiHost $RemoteCmd

Write-Host "[4/4] Verifying live endpoints..." -ForegroundColor Cyan
ssh -o BatchMode=yes $PiHost "sleep 2 && curl -s -o /dev/null -w 'HTTP_ROOT:%{http_code}\n' http://127.0.0.1:${HostPort}/ && curl -s -o /dev/null -w 'HTTP_API:%{http_code}\n' http://127.0.0.1:${HostPort}/api/templates?limit=1"
