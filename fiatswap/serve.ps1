param(
  [int]$Port = 5173,
  [string]$Root = $PSScriptRoot
)

# Minimal static file server for FiatSwap (no Node/Python required).
# Uses TcpListener so it works on Windows PowerShell 5.1 without URL ACL rights.

$ErrorActionPreference = 'Stop'
$rootFull = [System.IO.Path]::GetFullPath($Root).TrimEnd('\')
$encodingUtf8 = New-Object System.Text.UTF8Encoding($false)

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.js'   = 'text/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.ico'  = 'image/x-icon'
  '.woff' = 'font/woff'
  '.woff2'= 'font/woff2'
}

function Get-Reason($code) {
  switch ($code) {
    200 { return 'OK' }
    400 { return 'Bad Request' }
    403 { return 'Forbidden' }
    404 { return 'Not Found' }
    405 { return 'Method Not Allowed' }
    default { return 'Internal Server Error' }
  }
}

function Send-Response($client, [int]$code, [string]$contentType, [byte[]]$body, [bool]$headOnly) {
  $stream = $client.GetStream()
  $reason = Get-Reason $code
  $headers = "HTTP/1.1 $code $reason`r`n" +
    "Content-Type: $contentType`r`n" +
    "Content-Length: $($body.Length)`r`n" +
    "Cache-Control: no-store`r`n" +
    "X-Content-Type-Options: nosniff`r`n" +
    "Connection: close`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headers)
  $stream.Write($headerBytes, 0, $headerBytes.Length)
  if (-not $headOnly -and $body.Length -gt 0) {
    $stream.Write($body, 0, $body.Length)
  }
  $stream.Flush()
}

$ip = [System.Net.IPAddress]::Loopback
$listener = New-Object System.Net.Sockets.TcpListener($ip, $Port)
$listener.Start()

Write-Host ''
Write-Host 'FiatSwap local server is running:'
Write-Host ("  http://localhost:{0}/" -f $Port)
Write-Host ("  http://127.0.0.1:{0}/" -f $Port)
Write-Host 'Press Ctrl+C to stop.'
Write-Host ''

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $client.ReceiveTimeout = 8000
      $client.SendTimeout = 15000
      $stream = $client.GetStream()
      $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $requestLine = $reader.ReadLine()
      if (-not $requestLine) { continue }

      while ($true) {
        $headerLine = $reader.ReadLine()
        if ($null -eq $headerLine -or $headerLine.Length -eq 0) { break }
      }

      $parts = $requestLine -split '\s+'
      $method = if ($parts.Count -gt 0) { $parts[0].ToUpperInvariant() } else { 'GET' }
      $target = if ($parts.Count -gt 1) { $parts[1] } else { '/' }
      $headOnly = ($method -eq 'HEAD')

      if ($method -ne 'GET' -and $method -ne 'HEAD') {
        $body = $encodingUtf8.GetBytes('405 - Method not allowed')
        Send-Response $client 405 'text/plain; charset=utf-8' $body $headOnly
        continue
      }

      $path = [Uri]::UnescapeDataString($target.Split('?')[0])
      if (-not $path -or $path -eq '/') { $path = '/index.html' }
      $relative = $path.TrimStart('/') -replace '/', '\'
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $relative))
      $prefix = $rootFull + '\'

      if (-not $fullPath.StartsWith($prefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        $body = $encodingUtf8.GetBytes('403 - Forbidden')
        Send-Response $client 403 'text/plain; charset=utf-8' $body $headOnly
        continue
      }

      if (Test-Path -LiteralPath $fullPath -PathType Container) {
        $fullPath = Join-Path $fullPath 'index.html'
      }

      if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        $body = $encodingUtf8.GetBytes('404 - Not found')
        Send-Response $client 404 'text/plain; charset=utf-8' $body $headOnly
        continue
      }

      $extension = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $contentType = if ($mimeTypes.ContainsKey($extension)) { $mimeTypes[$extension] } else { 'application/octet-stream' }
      $body = [System.IO.File]::ReadAllBytes($fullPath)
      Send-Response $client 200 $contentType $body $headOnly
    } catch {
      try {
        $body = $encodingUtf8.GetBytes('500 - Server error')
        Send-Response $client 500 'text/plain; charset=utf-8' $body $false
      } catch { /* client already gone */ }
    } finally {
      $client.Close()
    }
  }
} finally {
  $listener.Stop()
}
