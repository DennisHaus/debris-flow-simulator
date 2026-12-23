# Debris Flow Simulator

A lightweight, browser-based particle simulation for observing debris flow
movement across terrain.

The model uses simplified contact between particles and a heightfield terrain.
It is not a Material Point Method (MPM) solver and has not been physically
validated. It is intended as an exploratory design and research interface.

Custom terrain models (STL, PLY, OBJ) can be imported by drag and drop and keep
their real dimensions. A source material location and volume can be defined, and
material properties like friction and cohesion edited. Eroded, deposited and
outflowing volumes are tracked during the simulation.

## Material presets

| Preset | μ | ξ (m/s²) | Yield stress | Density | Stays as deposit |
| --- | --- | --- | --- | --- | --- |
| Dry landslide | 0.58 | 1000 | 0 Pa | 1800 kg/m³ | 100 % |
| Muddy debris flow | 0.08 | 500 | 500 Pa | 1900 kg/m³ | 100 % |
| Liquid flow | 0.04 | 500 | 0 Pa | 1400 kg/m³ | 40 % |

μ and ξ of the muddy and liquid presets follow the values for viscous debris
flow and hyperconcentrated flow in Mikoš & Bezak (2021),
https://doi.org/10.3389/feart.2020.605061. The other values are plausible
assumptions and are not calibrated.

## Example terrain

`example/kandersteg.stl` is the original terrain model of Kandersteg.
The app loads `example/kandersteg-grid.bin`, a 5 m height grid of the same
terrain. To rebuild it after changing the STL:

```
node tools/stl-to-grid.mjs example/kandersteg.stl example/kandersteg-grid 5
```

## Run locally

```
python3 -m http.server
```

Then open http://localhost:8000.

---

Authorship: Dennis Häusler, Institute for Landscape and Urban Studies, ETH Zurich, 2026
Contact: haeusler@arch.ethz.ch
Copyright: ETH Zurich

This is an intermediate beta version, which is not published yet.
