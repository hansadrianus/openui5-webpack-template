param(
    [string]$Version = "1.0.0",
    [string]$ApiKey = $env:NUGET_API_KEY,
    [switch]$Publish
)

Set-StrictMode -Version 3.0
$ErrorActionPreference = "Stop"

$nuspecFile = "UI5.WebComponents.WebpackTemplate.nuspec"
$outputDir = "nupkg"
$packageId = "UI5.WebComponents.WebpackTemplate"
$packageFile = Join-Path $outputDir "$packageId.$Version.nupkg"

function Write-Step {
    param([string]$Message)
    Write-Host "==> $Message" -ForegroundColor Cyan
}

if (-not (Get-Command nuget.exe -ErrorAction SilentlyContinue)) {
    throw "NuGet CLI was not found. Install it from https://www.nuget.org/downloads."
}

if (-not (Test-Path $nuspecFile)) {
    throw "Missing $nuspecFile."
}

Write-Step "Updating package version to $Version"
[xml]$nuspec = Get-Content $nuspecFile
$nuspec.package.metadata.version = $Version
$nuspec.Save((Resolve-Path $nuspecFile))

Write-Step "Building frontend"
npm run build

Write-Step "Packing NuGet template"
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

nuget pack $nuspecFile -OutputDirectory $outputDir

if (-not (Test-Path $packageFile)) {
    throw "Package was not created: $packageFile"
}

Write-Host "Created $packageFile" -ForegroundColor Green

Write-Step "Local test command"
Write-Host "dotnet new install .\$packageFile"
Write-Host "dotnet new openui5-webpack -n Demo.Ui5 --appId demo.ui5 --title `"Demo UI5`""

if ($Publish) {
    if ([string]::IsNullOrWhiteSpace($ApiKey)) {
        throw "Provide -ApiKey or set NUGET_API_KEY before publishing."
    }

    Write-Step "Publishing to NuGet.org"
    nuget push $packageFile -Source https://api.nuget.org/v3/index.json -ApiKey $ApiKey
}
