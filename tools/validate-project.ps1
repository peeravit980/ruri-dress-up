# RuRi Dress Up — Automated Version & Zero-Duplicate Validator (PowerShell) (build# ver 1.00)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$errors = 0

function Fail([string]$msg) {
    Write-Host "FAIL: $msg" -ForegroundColor Red
    $script:errors++
}

# 1. Read version-manifest.js
$manifestPath = Join-Path $root 'core\version-manifest.js'
if (-not (Test-Path $manifestPath)) {
    Fail "Missing core/version-manifest.js"
    exit 1
}
$manifestText = Get-Content -Raw -Encoding UTF8 $manifestPath
$modBlockMatch = [regex]::Match($manifestText, 'MODULE_VERSIONS\s*=\s*Object\.freeze\(\{([\s\S]*?)\}\)')
if (-not $modBlockMatch.Success) {
    Fail "Could not parse MODULE_VERSIONS in version-manifest.js"
    exit 1
}

$manifestModules = @{}
foreach ($m in [regex]::Matches($modBlockMatch.Groups[1].Value, "'([^']+)'\s*:\s*'([^']+)'")) {
    $manifestModules[$m.Groups[1].Value] = $m.Groups[2].Value
}

Write-Host "=== RuRi Dress Up Validation ===" -ForegroundColor Cyan

# 2. Check index.html references carry ?v=
$indexText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'index.html')
foreach ($ref in [regex]::Matches($indexText, '(?:src|href)="([^"]+)"')) {
    $url = $ref.Groups[1].Value
    if ($url -notmatch '\?v=\d+\.\d{2}$') {
        Fail "index.html asset missing ?v=x.xx cache buster: $url"
    }
}
Write-Host "OK: index.html cache-busting query strings checked."

# 3. Validate each module file, version, and unique ids/names/shapes
foreach ($name in ($manifestModules.Keys | Sort-Object)) {
    $expectedVer = $manifestModules[$name]
    $file = Join-Path $root "modules\$name\index.js"
    if (-not (Test-Path $file)) {
        Fail "Missing module file: modules/$name/index.js"
        continue
    }
    $content = Get-Content -Raw -Encoding UTF8 $file
    $verMatch = [regex]::Match($content, "export\s+const\s+MODULE_VERSION\s*=\s*'([^']+)'")
    if (-not $verMatch.Success) {
        Fail "Missing MODULE_VERSION in modules/$name/index.js"
    } elseif ($verMatch.Groups[1].Value -ne $expectedVer) {
        Fail "Version mismatch in ${name}: manifest=$expectedVer, module=$($verMatch.Groups[1].Value)"
    }

    # Check IDs uniqueness
    $ids = [regex]::Matches($content, "id:\s*'([^']+)'") | ForEach-Object { $_.Groups[1].Value }
    $dupIds = $ids | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupIds) { Fail "Duplicate id '$($d.Name)' in $name" }

    # Check TH names uniqueness
    $thNames = [regex]::Matches($content, "th:\s*'([^']+)'") | ForEach-Object { $_.Groups[1].Value }
    $dupTh = $thNames | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupTh) { Fail "Duplicate TH name '$($d.Name)' in $name" }

    # Check EN names uniqueness
    $enNames = [regex]::Matches($content, "en:\s*'([^']+)'") | ForEach-Object { $_.Groups[1].Value }
    $dupEn = $enNames | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupEn) { Fail "Duplicate EN name '$($d.Name)' in $name" }

    # Check basic brace/paren balance
    $openBrace = ([regex]::Matches($content, '\{')).Count
    $closeBrace = ([regex]::Matches($content, '\}')).Count
    if ($openBrace -ne $closeBrace) {
        Fail "Unbalanced braces in modules/$name/index.js ($openBrace vs $closeBrace)"
    }

    Write-Host "OK: $name (v$expectedVer, $($ids.Count) ids)"
}

# 4. Check core JS files brace balance & required manifest entries
$coreFiles = Get-ChildItem -Path (Join-Path $root 'core') -Filter '*.js'
foreach ($cf in $coreFiles) {
    $text = Get-Content -Raw -Encoding UTF8 $cf.FullName
    $ob = ([regex]::Matches($text, '\{')).Count
    $cb = ([regex]::Matches($text, '\}')).Count
    if ($ob -ne $cb) {
        Fail "Unbalanced braces in core/$($cf.Name) ($ob vs $cb)"
    }
    $vm = [regex]::Match($text, "export\s+const\s+MODULE_VERSION\s*=\s*'([^']+)'")
    if (-not $vm.Success) {
        Fail "Missing MODULE_VERSION in core/$($cf.Name)"
    }
}
Write-Host "OK: core/ files verified ($($coreFiles.Count) files)."

# 5. Check skin tones count (must be 16)
$bodyText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'modules\body-skin\index.js')
$skinCount = ([regex]::Matches($bodyText, "id:\s*'skin_\d+'")).Count
if ($skinCount -lt 16) {
    Fail "Expected at least 16 skin tones, found $skinCount"
} else {
    Write-Host "OK: skin tones count = $skinCount (light -> dark)."
}

if ($errors -gt 0) {
    Write-Host "`nValidation FAILED with $errors error(s)." -ForegroundColor Red
    exit 1
}
Write-Host "`nValidation PASSED: 0 errors, 0 duplicates." -ForegroundColor Green
exit 0
