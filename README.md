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
