# Start Backend
Write-Host "Starting Backend..."
Start-Process -FilePath "uvicorn" -ArgumentList "backend.main:app --reload --port 8000" -WorkingDirectory "C:\Users\Lenovo\.gemini\antigravity\scratch\TrendAI" -NoNewWindow

# Start Frontend
Write-Host "Starting Frontend..."
Start-Process -FilePath "npm" -ArgumentList "run dev" -WorkingDirectory "C:\Users\Lenovo\.gemini\antigravity\scratch\TrendAI\frontend" -NoNewWindow

Write-Host "TrendAI is starting! Access Frontend at http://localhost:5173 and Backend at http://localhost:8000"
