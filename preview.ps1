$ErrorActionPreference = "Stop"

$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765
$url = "http://127.0.0.1:$port/"

$listener = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $listener) {
    $python = $null

    foreach ($commandName in @("python", "python3", "py")) {
        $command = Get-Command $commandName -ErrorAction SilentlyContinue
        if ($command) {
            $python = $command.Source
            break
        }
    }

    if (-not $python) {
        $runtimeRoot = "C:\Program Files\WindowsApps"
        $runtimePython = Get-ChildItem -Path $runtimeRoot -Directory -Filter "OpenAI.CodexPrimaryRuntime.*" |
            Sort-Object LastWriteTime -Descending |
            ForEach-Object {
                Join-Path $_.FullName "dependencies\python\python.exe"
            } |
            Where-Object { Test-Path -LiteralPath $_ } |
            Select-Object -First 1
        $python = $runtimePython
    }

    if (-not $python) {
        throw "Python was not found. Install Python or run a different static file server."
    }

    $argumentList = if ([IO.Path]::GetFileName($python) -eq "py.exe") {
        @("-3", "-m", "http.server", "$port", "--bind", "127.0.0.1")
    } else {
        @("-m", "http.server", "$port", "--bind", "127.0.0.1")
    }

    Start-Process `
        -FilePath $python `
        -ArgumentList $argumentList `
        -WorkingDirectory $repo `
        -WindowStyle Hidden

    Start-Sleep -Milliseconds 900
}

Start-Process $url
