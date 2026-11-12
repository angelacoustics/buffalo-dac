# Re-download TPA PDFs into ../docs when twistedpearaudio.com is reachable.
$docs = Join-Path $PSScriptRoot "..\docs"
$urls = @{
    "leonvb-Placid_HD_2.1_Guide_V1.0.pdf" = "http://www.twistedpearaudio.com/docs/community_docs/leonvb-Placid_HD_2.1_Guide_V1.0.pdf"
    "Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf" = "http://www.twistedpearaudio.com/docs/community_docs/leonvb-Buffalo_III_DAC_Integration_Guide_V2.1.3.pdf"
    "legato_user_manual_1.0.2.pdf" = "http://www.twistedpearaudio.com/docs/linestages/legato_user_manual_1.0.2.pdf"
}
foreach ($name in $urls.Keys) {
    $out = Join-Path $docs $name
    Write-Host "Downloading $name ..."
    try {
        Invoke-WebRequest -Uri $urls[$name] -OutFile $out -UseBasicParsing
        $len = (Get-Item $out).Length
        if ($len -lt 10000) { Write-Warning "File may be an error page ($len bytes) — delete and retry later." }
        else { Write-Host "OK ($len bytes)" }
    } catch {
        Write-Warning $_.Exception.Message
    }
}
