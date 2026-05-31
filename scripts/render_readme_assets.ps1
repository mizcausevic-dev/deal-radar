$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$screenshots = Join-Path $root "screenshots"
New-Item -ItemType Directory -Force -Path $screenshots | Out-Null
Get-ChildItem -Path $screenshots -File -ErrorAction SilentlyContinue | Remove-Item -Force

Add-Type -AssemblyName System.Drawing

function New-ProofImage {
  param(
    [string]$Title,
    [string]$Subtitle,
    [string[]]$Bullets,
    [string]$OutputPath
  )

  $width = 1600
  $height = 900
  $bmp = New-Object System.Drawing.Bitmap($width, $height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = "AntiAlias"
  $bg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(7,10,15))
  $panelPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(60, 120, 255, 170), 2)
  $textBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(233,243,255))
  $mutedBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(186,200,218))
  $accentBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(55,255,139))
  $dotBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(25,199,255))
  $fontTitle = New-Object System.Drawing.Font("Georgia", 30, [System.Drawing.FontStyle]::Bold)
  $fontSub = New-Object System.Drawing.Font("Segoe UI", 16)
  $fontBody = New-Object System.Drawing.Font("Segoe UI", 14)

  $g.FillRectangle($bg, 0, 0, $width, $height)
  $rect = New-Object System.Drawing.Rectangle(40, 40, 1520, 820)
  $g.DrawRectangle($panelPen, $rect)
  $g.DrawString("Deal Radar", $fontSub, $accentBrush, 70, 85)
  $g.DrawString($Title, $fontTitle, $textBrush, 70, 135)
  $subtitleRect = New-Object System.Drawing.RectangleF(70, 220, 1400, 80)
  $g.DrawString($Subtitle, $fontSub, $mutedBrush, $subtitleRect)

  $y = 320
  foreach ($bullet in $Bullets) {
    $g.FillEllipse($dotBrush, 85, $y + 8, 10, 10)
    $bulletRect = New-Object System.Drawing.RectangleF(110, $y, 1320, 48)
    $g.DrawString($bullet, $fontBody, $textBrush, $bulletRect)
    $y += 72
  }

  $g.DrawString("Synthetic proof render for README packaging.", $fontSub, $mutedBrush, 70, 800)
  $bmp.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

New-ProofImage -Title "Radar snapshot for board-ready opportunity sequencing" -Subtitle "One outward-looking market layer for timing, readiness, board angle, and investment case." -Bullets @(
  "The overview keeps urgency, readiness, near-term windows, savings signal, and expansion signal in one executive radar.",
  "Leadership can see which stories are commercially warm now and which lanes still need stronger proof before escalation.",
  "This layer exists after the scorecards, briefs, diligence packs, vertical brief, and registry."
) -OutputPath (Join-Path $screenshots "01-overview-proof.png")

New-ProofImage -Title "Pipeline lane keeps buyer, trigger, and next move visible" -Subtitle "Every opportunity retains executive buyer, urgency, readiness, and action sequence." -Bullets @(
  "The lane shows where leadership should push now versus what belongs on the watch list.",
  "Triggers stay attached to the next move instead of dissolving into generic market commentary.",
  "Readiness remains visible so strong timing does not hide weak proof."
) -OutputPath (Join-Path $screenshots "02-pipeline-lane-proof.png")

New-ProofImage -Title "Timing signals tie confidence back to live surfaces" -Subtitle "Signals, evidence state, and relevant domains stay readable in one table." -Bullets @(
  "This view turns the portfolio into an outward-looking timing map rather than a static catalog.",
  "Confidence and evidence freshness stay connected to the live surface that supports the story.",
  "Leadership can see which opportunities are real enough for a board or investor memo now."
) -OutputPath (Join-Path $screenshots "03-timing-signals-proof.png")

New-ProofImage -Title "Board angles and investment cases keep sequencing honest" -Subtitle "Savings, expansion, and narrative fit remain attached to the opportunity itself." -Bullets @(
  "The radar is about decision sequence: where to invest attention, where to save, and what story is strongest next.",
  "Board angles stay bounded to evidence instead of drifting into unsupported positioning claims.",
  "This creates a repeatable commercial loop for the executive-intelligence estate."
) -OutputPath (Join-Path $screenshots "04-board-angle-proof.png")
