@echo off
setlocal
cd /d "%~dp0"
if not exist ".env" (
  echo [ERROR] Missing .env - copy .env.example to .env and fill it in first.
  pause
  exit /b 1
)
rem Keep everything below in one block: cmd reads it fully before running,
rem so git pull can safely replace this file while it is running.
(
  echo === Pulling latest code ===
  git pull --ff-only || (
    echo [ERROR] git pull failed. The running site was not changed.
    pause
    exit /b 1
  )
  echo === Building and starting on port 4567 ===
  docker compose up -d --build || (
    echo [ERROR] docker compose failed. See the messages above.
    pause
    exit /b 1
  )
  docker compose ps
  echo === Update finished ===
  pause
  exit /b 0
)
