# Start Flask SAM Service with proper logging
Write-Host "🚀 Starting Flask SAM Service..." -ForegroundColor Green
Write-Host ""

# Change to script directory
Set-Location $PSScriptRoot

# Activate virtual environment
Write-Host "📦 Activating virtual environment..." -ForegroundColor Cyan
& .\.venv\Scripts\Activate.ps1

# Start Flask
Write-Host "🔥 Starting Flask on port 8002..." -ForegroundColor Yellow
Write-Host "⏳ First image will take 60-90 seconds (SAM model loading)" -ForegroundColor Yellow
Write-Host "📊 Watch for segmentation results in console below:" -ForegroundColor Yellow
Write-Host ""

python app.py
