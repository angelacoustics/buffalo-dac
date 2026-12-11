# Download Ian Canada PDFs from github.com/iancanada/DocumentDownload into ../docs
$docs = Join-Path $PSScriptRoot "..\docs"
$urls = @{
    "IanCanada-FifoPi-Q3-Ultimate-Manual-V3.2.pdf" = "https://raw.githubusercontent.com/iancanada/DocumentDownload/master/FifoPi/FifoPiQ3/FifoPiQ3UltimateManualV3.2.pdf"
    "IanCanada-FifoPi-Comparison.pdf"             = "https://raw.githubusercontent.com/iancanada/DocumentDownload/master/FifoPi/FifoPiComparison.pdf"
    "IanCanada-FifoPi-Q7-III-manual.pdf"            = "https://raw.githubusercontent.com/iancanada/DocumentDownload/master/FifoPi/FifoPiQ7III/FifoPiQ7IIIUserManual.pdf"
    "IanCanada-BridgePi-users-manual.pdf"           = "https://raw.githubusercontent.com/iancanada/DocumentDownload/master/BridgePi/BridgePiUsersManual.pdf"
}
foreach ($name in $urls.Keys) {
    $out = Join-Path $docs $name
    Write-Host "Downloading $name ..."
  try {
        Invoke-WebRequest -Uri $urls[$name] -OutFile $out -UseBasicParsing
        $len = (Get-Item $out).Length
        if ($len -lt 5000) { Write-Warning "File may be invalid ($len bytes)." }
        else { Write-Host "OK ($len bytes)" }
    } catch {
        Write-Warning $_.Exception.Message
    }
}
Write-Host "Optional: npm install pdf-parse@1.1.1 (in repo root) and extract text to docs/_extract/ for search."