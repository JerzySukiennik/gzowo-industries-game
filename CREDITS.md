# Production sources

All film study materials are local and excluded from production.

- The original fictional founder's complexion study is documented in art/source/PROMPTS.md.
- Roadster. A static exterior of the owner's 2026 Ano White vehicle from the Tesla Circuit studio. Exported at the owner's request without driver, cockpit, physics or external media. The vehicle name belongs to its respective owner. This project has no official affiliation.
- Environment maps. Greg Zaal, Poly Haven, CC0, via the Blender 4.5 studio light bundle. The Blender attribution lists [Studio Small 01](https://polyhaven.com/a/studio_small_01), [Venice Sunset](https://polyhaven.com/a/venice_sunset) and [Moonless Golf](https://polyhaven.com/a/moonless_golf) as the likely originals for studio, sunset and night.
- Three.js and its add-ons, MIT. Archivo and IBM Plex Mono via Fontsource, SIL Open Font License.
- The founder uses the [MakeHuman hm08 topology and three macro targets](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data), CC0. The base mesh credits Data Collection AB, Joel Palmius and Jonas Hauquier. The head fitting, eyes, hair, textures and expression rig were authored for this project.
- The man in the flight liner (`public/models/pilot.glb`) is the same hm08 base mesh with the [MPFB game engine rig and its weights](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data/rigs/standard), CC0, fitted to the joints of the armor by `art/pilot/body.py`. The liner and its textures are our own (`art/pilot/paint.py`).
- People in the city, the body and clothes of the founder, and all recorded motions on foot: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT. See public/licenses/rocketbox.txt and motion.txt.
- Vehicles: Sketchfab authors, CC BY 4.0, one line each in public/licenses/vehicles.txt.
- Trees: scans and textures listed in public/licenses/polyhaven-trees.txt.
- Free songs: Scott Buckley and Kevin MacLeod, CC BY 4.0, credit lines in public/licenses/music.txt. Other songs are store previews in the local prototype only and need a licence before a release.
- Sounds, public/sound/cues.wav and shore.wav: made with [earshot](https://github.com/Leonxlnx/earshot) from its catalogue of public-domain recordings: footsteps on concrete (`step/concrete`) and on metal (`step/metal`), a deep thud (`boom/deep`), car horn (`car_horn/honk`), sea waves on sand (`waves/sand`, a loop). Built by art/sound/build_cues.py. The original recordings' authors are named in earshot's catalogue; not checked one by one for this release.

## Coast

- Poly Haven (CC0): grounds `rock_face_03`, `cliff_side`, `aerial_grass_rock`, `coast_sand_rocks_02`, `aerial_rocks_02` (graded and packed by `art/coast/ground.py`); scans `namaqualand_cliff_01`, `namaqualand_cliff_02`, `mountainside`, `namaqualand_boulder_02`, `namaqualand_boulder_03` (thinned by `art/coast/rocks.py`). The coast around the workshop.
- Clouds: our own, marched by `art/sky/bake.mjs`.
