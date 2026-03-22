# Buck-Boost Simulator Widget

Create an interactive pixel-art Buck-Boost converter visualization.

## Parameters (from project)
- V_in = 10V, V_ref = 15V (Buck-Boost mode)
- L = 2.2mH, C = 8mF, R_load = 10Ω
- Feedforward: d = V_ref / (V_in + V_ref)
- Scoring: 35% settling + 35% SSE + 15% overshoot + 15% rise time

## Requirements
- Show circuit schematic in pixel art
- Animate current flow based on duty cycle
- Display real-time v_out waveform as pixel chart
- Allow user to adjust V_in or R_load as "disturbances"
- Show before/after: PID vs AlphaEvolve controller response

## Widget: $ARGUMENTS
