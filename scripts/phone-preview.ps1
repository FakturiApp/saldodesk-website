# Opens the website and the app to a phone on the same Wi-Fi (owner 2026-11-27: „localhost
# doesn't work on the phone"). Starts three servers in their own windows, open to the local
# network, and prints the addresses to type on the phone:
#   website  http://<this PC>:4321/mk/
#   app      http://<this PC>:5150/   (a throwaway copy of the demo company „Кони Копи",
#                                      data/mobile-audit.db, with self sign-up open)
# The website's „Пробајте" / „Најава" lead to that app, so the whole road — site → new
# company → the program — can be walked on the phone (owner 2026-11-28).
# The first time, Windows asks whether Node / Python may use the network: tick „Private
# networks" and Allow. Close the three windows to stop. Run from the website folder:
#   powershell -ExecutionPolicy Bypass -File scripts\phone-preview.ps1

$site = Split-Path -Parent $PSScriptRoot
$app = Join-Path (Split-Path -Parent $site) 'Business_M-main'

$ip = (Get-NetIPAddress -AddressFamily IPv4 |
  Where-Object { $_.IPAddress -match '^(192\.168|10\.|172\.(1[6-9]|2\d|3[01]))\.' -and $_.PrefixOrigin -ne 'WellKnown' } |
  Select-Object -First 1).IPAddress
if (-not $ip) { Write-Host 'No Wi-Fi / LAN address found on this PC.' -ForegroundColor Red; exit 1 }

# The servers listen on THIS address only, not on every network the PC is on (security
# audit 2026-11-28). On a network Windows calls Public (a café, a hotel) everyone there
# could reach them: say so, and go on only on a typed „yes".
$netCategory = (Get-NetConnectionProfile | Where-Object { $_.IPv4Connectivity -ne 'Disconnected' } | Select-Object -First 1).NetworkCategory
if ($netCategory -eq 'Public') {
  Write-Host 'Windows calls this network Public. On a home or office Wi-Fi, mark it Private' -ForegroundColor Yellow
  Write-Host '(Settings > Network > the connection > Private). On a café or hotel Wi-Fi, do not run this.' -ForegroundColor Yellow
  if ((Read-Host 'Start anyway? (yes/no)') -ne 'yes') { exit 1 }
}

# The website (Astro), open to the network; its buttons lead to the app below.
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$site'; `$env:PUBLIC_APP_URL='http://${ip}:5150/'; npm run dev -- --host $ip --port 4321"

if (Test-Path $app) {
  # The throwaway copy: made from the demo company the first time, then kept between runs —
  # companies opened while testing never land in the data the website's pictures come from.
  $db = Join-Path $app 'data\mobile-audit.db'
  if (-not (Test-Path $db)) { Copy-Item (Join-Path $app 'data\website-shots.db') $db }

  # The app's server. Only the phone's browser talks to the frontend below; the frontend
  # passes /api on to this server, so it stays on this PC alone.
  $backend = "Set-Location '$app'; " +
    "`$env:DB_PATH='data/mobile-audit.db'; `$env:SIGNUP_MODE='open'; `$env:FISCAL_ALLOW_STUB='true'; `$env:UJP_ENABLED='false'; " +
    "`$env:DRAFT_PURGE_ENABLED='false'; `$env:RECURRING_SCHEDULER_ENABLED='false'; `$env:REMINDERS_SCHEDULER_ENABLED='false'; " +
    "`$env:RENTALS_SCHEDULER_ENABLED='false'; `$env:RESERVATIONS_SCHEDULER_ENABLED='false'; `$env:SNAPSHOTS_SCHEDULER_ENABLED='false'; " +
    "`$env:UJP_STATUS_SCHEDULER_ENABLED='false'; `$env:WEBSYNC_SCHEDULER_ENABLED='false'; `$env:BACKUP_EVERY_HOURS='0'; " +
    "& .venv/Scripts/python.exe -m uvicorn backend.main:app --port 8150"
  Start-Process powershell -ArgumentList '-NoExit', '-Command', $backend
  # The app's screens (Vite), open to the network.
  Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$app'; `$env:DEV_PORT='5150'; `$env:DEV_API_PORT='8150'; npm run dev --prefix frontend -- --host $ip"
}

Write-Host ''
Write-Host 'On the phone (same Wi-Fi as this PC), open:' -ForegroundColor Green
Write-Host "  Website:  http://${ip}:4321/mk/   (Пробајте opens a new company, Најава the login)"
if (Test-Path $app) { Write-Host "  App:      http://${ip}:5150/   (or log in with Business_M-main\data\mobile-audit-login.txt)" }
Write-Host ''
Write-Host 'Nothing opens? Windows may have blocked it: Windows Security > Firewall > Allow an app, tick Node.js on Private.'
