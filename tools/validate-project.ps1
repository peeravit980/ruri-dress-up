# RuRi Dress Up — Automated Version, Cache-Busting & Zero-Duplicate Validator (PowerShell) (build# ver 1.03)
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
if (-not $modBlockMatch.Success) { Fail "Could not parse MODULE_VERSIONS in version-manifest.js"; exit 1 }
$manifestModules = @{}
foreach ($m in [regex]::Matches($modBlockMatch.Groups[1].Value, "'([^']+)'\s*:\s*'([^']+)'")) {
    $manifestModules[$m.Groups[1].Value] = $m.Groups[2].Value
}

$coreBlockMatch = [regex]::Match($manifestText, 'CORE_VERSIONS\s*=\s*Object\.freeze\(\{([\s\S]*?)\}\)')
if (-not $coreBlockMatch.Success) { Fail "Could not parse CORE_VERSIONS in version-manifest.js"; exit 1 }
$manifestCore = @{}
foreach ($m in [regex]::Matches($coreBlockMatch.Groups[1].Value, "'([^']+)'\s*:\s*'([^']+)'")) {
    $manifestCore[$m.Groups[1].Value] = $m.Groups[2].Value
}

Write-Host "=== RuRi Dress Up Phase 4 Final Validation ===" -ForegroundColor Cyan

# 2. Check index.html references carry ?v= matching CORE_VERSIONS
$indexText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'index.html')
foreach ($ref in [regex]::Matches($indexText, '(?:src|href)="([^"]+)"')) {
    $url = $ref.Groups[1].Value
    if ($url -notmatch '^([^?]+)\?v=(\d+\.\d{2})$') {
        Fail "index.html asset missing ?v=x.xx cache buster: $url"
        continue
    }
    $assetPath = $Matches[1]
    $ver = $Matches[2]
    $coreKey = if ($assetPath -match '^core/(.+)\.js$') { $Matches[1] } else { $assetPath }
    if ($manifestCore.ContainsKey($coreKey) -and $manifestCore[$coreKey] -ne $ver) {
        Fail "index.html version mismatch for ${assetPath}: html=$ver, manifest=$($manifestCore[$coreKey])"
    }
}
Write-Host "OK: index.html cache-busting query strings match manifest."

# 3. Check core/app.js & core/module-loader.js import ?v= against CORE_VERSIONS
foreach ($relFile in @('core\app.js', 'core\module-loader.js')) {
    $txt = Get-Content -Raw -Encoding UTF8 (Join-Path $root $relFile)
    foreach ($imp in [regex]::Matches($txt, "from\s+'(\./([^'?]+)\.js)\?v=(\d+\.\d{2})'")) {
        $key = $imp.Groups[2].Value
        $ver = $imp.Groups[3].Value
        if ($manifestCore.ContainsKey($key) -and $manifestCore[$key] -ne $ver) {
            Fail "$relFile import version mismatch for ${key}: import=$ver, manifest=$($manifestCore[$key])"
        }
    }
}
Write-Host "OK: core/ ES module import query strings match manifest."

# 4. Check sw.js cache name & CORE_ASSETS versions
$swText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'sw.js')
$appVerMatch = [regex]::Match($manifestText, "APP_VERSION\s*=\s*'([^']+)'")
$appVer = $appVerMatch.Groups[1].Value
if ($swText -notmatch "CACHE_NAME\s*=\s*'ruri-dress-up-v$([regex]::Escape($appVer))'") {
    Fail "sw.js CACHE_NAME does not match APP_VERSION ($appVer)"
}
foreach ($swAsset in [regex]::Matches($swText, "'(\./([^'?]+))\?v=(\d+\.\d{2})'")) {
    $p = $swAsset.Groups[2].Value
    $ver = $swAsset.Groups[3].Value
    $coreKey = if ($p -match '^core/(.+)\.js$') { $Matches[1] } else { $p }
    if ($manifestCore.ContainsKey($coreKey) -and $manifestCore[$coreKey] -ne $ver) {
        Fail "sw.js version mismatch for ${p}: sw=$ver, manifest=$($manifestCore[$coreKey])"
    }
}
Write-Host "OK: sw.js CACHE_NAME & CORE_ASSETS match manifest."

# 5. Phase 2 & 3 target minimums & gradient checks
$minCounts = @{
    'eyes'             = 36
    'hair'             = 50
    'tops'             = 50
    'bottoms'          = 45
    'socks'            = 20
    'shoes'            = 25
    'bags'             = 20
    'backgrounds'      = 21
    'animations-basic' = 20
    'animations-dance' = 30
    'fx'               = 6
}
$dressUpModules = @('eyes', 'hair', 'tops', 'bottoms', 'socks', 'shoes', 'bags')
$actualCounts = @{}
$totalDressUp = 0

function Check-Balance([string]$text, [string]$label) {
    $ob = ([regex]::Matches($text, '\{')).Count
    $cb = ([regex]::Matches($text, '\}')).Count
    if ($ob -ne $cb) { Fail "Unbalanced braces {} in $label ($ob vs $cb)" }
    $op = ([regex]::Matches($text, '\(')).Count
    $cp = ([regex]::Matches($text, '\)')).Count
    if ($op -ne $cp) { Fail "Unbalanced parens () in $label ($op vs $cp)" }
    $oq = ([regex]::Matches($text, '\[')).Count
    $cq = ([regex]::Matches($text, '\]')).Count
    if ($oq -ne $cq) { Fail "Unbalanced brackets [] in $label ($oq vs $cq)" }
}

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

    # Check IDs (support both object literals `id: '...'` and helper calls `makeHair('hair_06', ...)` / `makeTop('top_06', ...)`)
    $ids = New-Object System.Collections.Generic.List[string]
    foreach ($m in [regex]::Matches($content, "id:\s*'([^']+)'")) { $ids.Add($m.Groups[1].Value) }
    foreach ($m in [regex]::Matches($content, "make(?:Hair|Top)\(\s*'([^']+)'")) { $ids.Add($m.Groups[1].Value) }
    $dupIds = $ids | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupIds) { Fail "Duplicate id '$($d.Name)' in $name" }

    # Check TH / EN names (object literals + makeHair/makeTop args)
    $thNames = New-Object System.Collections.Generic.List[string]
    $enNames = New-Object System.Collections.Generic.List[string]
    foreach ($m in [regex]::Matches($content, "\bth:\s*'([^']+)'")) { $thNames.Add($m.Groups[1].Value) }
    foreach ($m in [regex]::Matches($content, "\ben:\s*'([^']+)'")) { $enNames.Add($m.Groups[1].Value) }
    foreach ($m in [regex]::Matches($content, "make(?:Hair|Top)\(\s*'[^']+',\s*'[^']+',\s*'([^']+)',\s*'([^']+)'")) {
        $thNames.Add($m.Groups[1].Value)
        $enNames.Add($m.Groups[2].Value)
    }
    $dupTh = $thNames | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupTh) { Fail "Duplicate TH name '$($d.Name)' in $name" }
    $dupEn = $enNames | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($d in $dupEn) { Fail "Duplicate EN name '$($d.Name)' in $name" }

    # Check zero-duplicate helper tuples for hair/tops & inline SVG/animation uniqueness for Phase 3 modules
    if ($name -eq 'hair') {
        $tuples = [regex]::Matches($content, "makeHair\('[^']+',\s*'[^']+',\s*'[^']+',\s*'[^']+',\s*([^)]+)\)") | ForEach-Object { ($_.Groups[1].Value -replace '\s+', '') }
        $dupT = $tuples | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($d in $dupT) { Fail "Duplicate hair builder combo '$($d.Name)' in hair" }
    }
    if ($name -eq 'tops') {
        $tuples = [regex]::Matches($content, "makeTop\('[^']+',\s*'[^']+',\s*'[^']+',\s*'[^']+',\s*([\s\S]*?)\);") | ForEach-Object { ($_.Groups[1].Value -replace '\s+', '') }
        $dupT = $tuples | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($d in $dupT) { Fail "Duplicate top builder combo in tops" }
    }
    if ($name -eq 'backgrounds') {
        if ($ids.Count -lt $minCounts['backgrounds']) {
            Fail "Item count below Phase 3 target in backgrounds: found $($ids.Count), expected >= $($minCounts['backgrounds'])"
        }
        if ($content -notmatch "id:\s*'bg_04_transparent'") {
            Fail "Missing transparent background id 'bg_04_transparent' in backgrounds"
        }
        $gradIds = [regex]::Matches($content, '<(?:linear|radial)Gradient\s+id="([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
        $dupGrads = $gradIds | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($d in $dupGrads) { Fail "Duplicate gradient id '$($d.Name)' in backgrounds" }
        $bgSvgs = [regex]::Matches($content, 'svg:\s*`([\s\S]*?)`') | ForEach-Object { ($_.Groups[1].Value -replace '\s+', '') }
        $dupBg = $bgSvgs | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($d in $dupBg) { Fail "Duplicate background SVG markup in backgrounds" }
        if ($content -match '#4A3759') {
            Fail "Legacy #4A3759 ink stroke found in backgrounds (expected #1B1720)"
        }
        $actualCounts[$name] = $ids.Count
    }
    if ($name -eq 'fx') {
        if ($ids.Count -lt $minCounts['fx']) {
            Fail "FX count below Phase 4 target: found $($ids.Count), expected >= $($minCounts['fx'])"
        }
        if ($content -match '<linearGradient|<radialGradient') {
            Fail "Forbidden <linearGradient>/<radialGradient> found in modules/fx/index.js"
        }
        $actualCounts[$name] = $ids.Count
    }
    if ($name -eq 'animations-basic' -or $name -eq 'animations-dance') {
        if ($ids.Count -lt $minCounts[$name]) {
            Fail "Item count below Phase 3 target in ${name}: found $($ids.Count), expected >= $($minCounts[$name])"
        }
        $samples = [regex]::Matches($content, 'sample\(t\)\s*\{([\s\S]*?)\n    \}') | ForEach-Object { ($_.Groups[1].Value -replace '\s+', '') }
        if ($samples.Count -ne $ids.Count) {
            Fail "Sample function count mismatch in ${name}: samples=$($samples.Count), ids=$($ids.Count)"
        }
        $dupSamples = $samples | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($d in $dupSamples) { Fail "Duplicate sample(t) animation formula in $name" }
        $actualCounts[$name] = $ids.Count
    }

    # Check no duplicate gradients in dress-up modules
    if ($dressUpModules -contains $name) {
        if ($content -match '<linearGradient|<radialGradient') {
            Fail "Forbidden <linearGradient>/<radialGradient> found in modules/$name/index.js"
        }
        $actualCounts[$name] = $ids.Count
        $totalDressUp += $ids.Count
        if ($minCounts.ContainsKey($name) -and $ids.Count -lt $minCounts[$name]) {
            Fail "Item count below Phase 2 target in ${name}: found $($ids.Count), expected >= $($minCounts[$name])"
        }
        # Gender spread check
        $hasF = $content -match "'female'"
        $hasM = $content -match "'male'"
        $hasN = $content -match "'nonbinary'"
        if (-not ($hasF -and $hasM -and $hasN)) {
            Fail "Missing gender coverage (F/M/NB) in modules/$name/index.js"
        }
    }

    Check-Balance $content "modules/$name/index.js"
    Write-Host "OK: $name (v$expectedVer, $($ids.Count) unique ids)"
}

# 6. Check outfit combo count >= 2000 & Phase 3 animations >= 50
$combos = $actualCounts['tops'] * $actualCounts['bottoms']
if ($combos -lt 2000) {
    Fail "Outfit combos below 2000: $($actualCounts['tops']) x $($actualCounts['bottoms']) = $combos"
} else {
    Write-Host "OK: Outfit combos = $($actualCounts['tops']) tops x $($actualCounts['bottoms']) bottoms = $combos (>= 2,000)!" -ForegroundColor Cyan
    Write-Host "OK: Total dress-up items = $totalDressUp unique items across 7 modules." -ForegroundColor Cyan
}
$totalAnims = $actualCounts['animations-basic'] + $actualCounts['animations-dance']
if ($totalAnims -lt 50) {
    Fail "Total animations below 50: $totalAnims"
} else {
    Write-Host "OK: Backgrounds = $($actualCounts['backgrounds']) (20 scenes + transparent), Animations = $($actualCounts['animations-basic']) basic + $($actualCounts['animations-dance']) dance = $totalAnims total!" -ForegroundColor Cyan
}
foreach ($reqMod in @('save-slots', 'monetization', 'fx', 'pwa-install')) {
    if (-not $manifestModules.ContainsKey($reqMod)) {
        Fail "Missing required Phase 4 module in version-manifest.js: $reqMod"
    }
}
Write-Host "OK: Phase 4 modules save-slots, monetization, fx ($($actualCounts['fx'])), & pwa-install registered." -ForegroundColor Cyan

# Phase 4 legacy ink sweep across Round C dress-up modules
foreach ($inkMod in @('tops', 'bottoms', 'socks', 'shoes', 'bags', 'backgrounds')) {
    $inkTxt = Get-Content -Raw -Encoding UTF8 (Join-Path $root "modules\$inkMod\index.js")
    if ($inkTxt -match 'stroke="#4A3759"') {
        Fail "Legacy stroke=#4A3759 found in modules/$inkMod/index.js"
    }
}
Write-Host "OK: Zero legacy #4A3759 strokes across tops, bottoms, socks, shoes, bags & backgrounds."

# Phase 4 PWA One-Step Install, Service Worker & 60fps/HD Export checks
$manifestJson = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'manifest.webmanifest') | ConvertFrom-Json
if ($manifestJson.display -ne 'standalone' -or -not $manifestJson.start_url -or $manifestJson.icons.Count -lt 1) {
    Fail "manifest.webmanifest missing standalone display, start_url, or icons"
} else {
    Write-Host "OK: manifest.webmanifest valid (id=$($manifestJson.id), start_url=$($manifestJson.start_url), display=$($manifestJson.display))."
}
if ($swText -notmatch 'install' -or $swText -notmatch 'activate' -or $swText -notmatch 'fetch' -or $swText -notmatch "mode === 'navigate'") {
    Fail "sw.js missing lifecycle listeners or network-first navigation strategy"
} else {
    Write-Host "OK: sw.js lifecycle + network-first HTML navigation verified."
}
$pwaText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'modules\pwa-install\index.js')
if ($pwaText -notmatch 'beforeinstallprompt') {
    Fail "modules/pwa-install/index.js missing beforeinstallprompt handler"
}
$expText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'core\export-png.js')
if ($expText -notmatch 'width = 1600' -or $expText -notmatch 'height = 2000') {
    Fail "core/export-png.js missing 1600x2000 Ultra-HD defaults"
}
$rigText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'core\chibi-rig.js')
if ($rigText -notmatch 'visibilitychange') {
    Fail "core/chibi-rig.js missing visibilitychange 60fps battery optimization"
}
Write-Host "OK: PWA One-Step Install, Ultra-HD 1600x2000 export & visibilitychange 60fps checks passed."

# 7. Check core JS files balance & MODULE_VERSION match against CORE_VERSIONS
$coreFiles = Get-ChildItem -Path (Join-Path $root 'core') -Filter '*.js'
foreach ($cf in $coreFiles) {
    $text = Get-Content -Raw -Encoding UTF8 $cf.FullName
    Check-Balance $text "core/$($cf.Name)"
    $vm = [regex]::Match($text, "export\s+const\s+MODULE_VERSION\s*=\s*'([^']+)'")
    if (-not $vm.Success) {
        Fail "Missing MODULE_VERSION in core/$($cf.Name)"
    } else {
        $baseKey = [System.IO.Path]::GetFileNameWithoutExtension($cf.Name)
        if ($manifestCore.ContainsKey($baseKey) -and $manifestCore[$baseKey] -ne $vm.Groups[1].Value) {
            Fail "Core version mismatch in core/$($cf.Name): file=$($vm.Groups[1].Value), manifest=$($manifestCore[$baseKey])"
        }
    }
}
Write-Host "OK: core/ files verified ($($coreFiles.Count) files)."

# 8. Check skin tones count >= 16 & EQUIP_MAP alignment
$bodyText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'modules\body-skin\index.js')
$skinCount = ([regex]::Matches($bodyText, "id:\s*'skin_\d+'")).Count
if ($skinCount -lt 16) {
    Fail "Expected at least 16 skin tones, found $skinCount"
} else {
    Write-Host "OK: skin tones count = $skinCount (light -> dark)."
}

$appText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'core\app.js')
$stateText = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'core\app-state.js')
$eqBlock = [regex]::Match($appText, 'EQUIP_MAP\s*=\s*\{([\s\S]*?)\}').Groups[1].Value
$stBlock = [regex]::Match($stateText, 'equipped:\s*\{([\s\S]*?)\}').Groups[1].Value
foreach ($m in [regex]::Matches($eqBlock, ":\s*'([^']+)'")) {
    $k = $m.Groups[1].Value
    if ($stBlock -notmatch "\b$k\s*:") { Fail "EQUIP_MAP key mismatch: $k" }
}
Write-Host "OK: EQUIP_MAP matches app-state.js equipped keys."

if ($errors -gt 0) {
    Write-Host "`nValidation FAILED with $errors error(s)." -ForegroundColor Red
    exit 1
}
Write-Host "`nValidation PASSED: 0 errors, 0 duplicates." -ForegroundColor Green
exit 0
