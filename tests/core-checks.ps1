#requires -Version 7
$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot '../Assets/VivaMente/Core/MemorySession.cs'
Add-Type -TypeDefinition (Get-Content -Raw -LiteralPath $source)
function Assert-True($condition, $label) { if (-not $condition) { throw $label }; Write-Output "PASS: $label" }
$s = [VivaMente.Core.MemorySession]::new()
$sequence = [int[]](1,2)
$s.StartRound($sequence)
$sequence[0] = 9
Assert-True (-not $s.Select(1)) 'bloqueia entrada durante apresentação'
$s.SetPaused($true)
$s.FinishShowing()
Assert-True ($s.State.ToString() -eq 'Showing') 'pausa bloqueia fim da apresentação'
$s.SetPaused($false)
$s.FinishShowing()
Assert-True (-not $s.Select(3) -and $s.Mistakes -eq 1 -and $s.CurrentIndex -eq 0) 'erro não avança'
$s.SetPaused($true)
Assert-True (-not $s.Select(1) -and $s.Mistakes -eq 1) 'pausa não conta tentativa'
$s.SetPaused($false)
Assert-True ($s.Select(1)) 'cópia defensiva preserva sequência'
Assert-True ($s.Select(2) -and $s.State.ToString() -eq 'Completed') 'conclusão após último item'
Assert-True (-not $s.Select(2)) 'conclusão bloqueia novas entradas'
$s.Reset()
Assert-True ($s.State.ToString() -eq 'Idle' -and $s.CurrentIndex -eq 0 -and $s.Mistakes -eq 0) 'reset limpa rodada'
