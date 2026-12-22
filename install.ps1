# rumb's installer for Windows, served as https://rumb.net/install.ps1
#
#   irm https://rumb.net/install.ps1 | iex
#   & ([scriptblock]::Create((irm https://rumb.net/install.ps1))) -Uninstall
#
# It downloads one release, checks it against the SHA-256 written below, and
# unpacks it in %LOCALAPPDATA%\Programs\rumb, with a shortcut in the Start
# menu. It asks for no administrator. Like install-mac.sh it does not check the
# signature of the release: it trusts the SHA-256 below as much as the page of
# rumb.net that shows it.
#
# Written by packaging/release/web-installer-windows.sh from
# web-install-windows.ps1.in, again for each new release. It runs in the
# PowerShell 5.1 of Windows, and is plain ASCII for it.
#
# Everything is inside a function, called on the last line: a download cut
# short runs nothing. Errors are thrown, as "exit" would close the user's
# window.
param([switch]$Uninstall)

function Install-Rumb([bool]$Uninstall) {
    $ErrorActionPreference = 'Stop'
    $url = 'https://syrakon-api.svitrio.com/api/p/rumb/releases'
    $version = '0.7.1'
    $sha256 = '16387672eacb87cd357b2d38652c2c7d3ff40f6ce283f1bafe8ba650e5a65c67'
    $size = 118970594

    $programs = Join-Path $env:LOCALAPPDATA 'Programs'
    $dir = Join-Path $programs 'rumb'
    $link = Join-Path ([Environment]::GetFolderPath('Programs')) 'rumb.lnk'
    $running = Get-Process rumb -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -and $_.Path.StartsWith("$dir\", 'OrdinalIgnoreCase') }
    if ($running) { throw 'rumb: close rumb first, and run this again' }

    if ($Uninstall) {
        if (Test-Path $link) { Remove-Item $link }
        if (Test-Path "$dir\rumb.exe") {
            Remove-Item -Recurse -Force $dir
            Write-Host "rumb: removed from $dir; your data stays"
        } else {
            Write-Host 'rumb: it is not installed'
        }
        return
    }

    if (-not [Environment]::Is64BitOperatingSystem) { throw 'rumb: it needs a 64-bit Windows' }
    if ([Environment]::OSVersion.Version.Build -lt 17763) { throw 'rumb: it needs Windows 10 1809 or later' }
    # Not ours to replace.
    if ((Test-Path $dir) -and -not (Test-Path "$dir\rumb.exe")) { throw "rumb: $dir is there, and is not rumb" }

    # Beside its place, so that taking it is a rename.
    New-Item -ItemType Directory -Force $programs | Out-Null
    $work = Join-Path $programs ".rumb-$PID"
    New-Item -ItemType Directory $work | Out-Null
    try {
        Write-Host ("rumb: downloading rumb $version ({0:N0} MB)" -f ($size / 1MB))
        $zip = Join-Path $work 'rumb.zip'
        # A connection cut halfway is picked up where it stopped, a few times.
        for ($try = 1; ; $try++) {
            & "$env:WINDIR\System32\curl.exe" -fL --progress-bar -C - -o $zip "$url/files/$sha256"
            if ($LASTEXITCODE -eq 0) { break }
            if ($try -ge 6) { throw 'rumb: the download failed: try again in a while' }
            Start-Sleep 3
        }
        if ((Get-Item $zip).Length -ne $size -or (Get-FileHash $zip -Algorithm SHA256).Hash -ne $sha256) {
            throw "rumb: the file downloaded is not rumb ${version}: it is not installed"
        }
        Write-Host "rumb: unpacking it in $dir"
        $progress = $ProgressPreference
        $ProgressPreference = 'SilentlyContinue'
        Expand-Archive $zip $work
        $ProgressPreference = $progress
        if (-not (Test-Path "$work\rumb\rumb.exe")) { throw 'rumb: the release has no rumb.exe' }
        # The old copy waits in the work folder, and comes back if this fails.
        if (Test-Path $dir) { Move-Item $dir "$work\old" }
        try {
            Move-Item "$work\rumb" $dir
        } catch {
            if (Test-Path "$work\old") { Move-Item "$work\old" $dir }
            throw
        }
        $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
        $shortcut.TargetPath = "$dir\rumb.exe"
        $shortcut.WorkingDirectory = $dir
        $shortcut.IconLocation = "$dir\rumb.ico"
        $shortcut.Save()
    } finally {
        Remove-Item -Recurse -Force $work
    }
    Write-Host "rumb: rumb $version is installed; open it from the Start menu"
    Write-Host 'rumb: on Windows it is a beta, and web pages do not run in a sandbox yet:'
    Write-Host 'rumb: do not use it for sites you do not trust'
}

Install-Rumb $Uninstall.IsPresent
