# Production sources

All film study materials are local and excluded from production.

- The original fictional founder's complexion study is documented in art/source/PROMPTS.md.
- Roadster. A static exterior of the owner's 2026 Ano White vehicle from the Tesla Circuit studio. Exported at the owner's request without driver, cockpit, physics or external media. The vehicle name belongs to its respective owner. This project has no official affiliation.
- Environment maps. Greg Zaal, Poly Haven, CC0, via the Blender 4.5 studio light bundle. The Blender attribution lists [Studio Small 01](https://polyhaven.com/a/studio_small_01), [Venice Sunset](https://polyhaven.com/a/venice_sunset) and [Moonless Golf](https://polyhaven.com/a/moonless_golf) as the likely originals for studio, sunset and night.
- Three.js and its add-ons, MIT. Archivo and IBM Plex Mono via Fontsource, SIL Open Font License.
- The founder uses the [MakeHuman hm08 topology and three macro targets](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data), CC0. The base mesh credits Data Collection AB, Joel Palmius and Jonas Hauquier. The head fitting, eyes, hair, textures and expression rig were authored for this project.
- The man in the flight liner (`public/models/pilot.glb`) is the same hm08 base mesh with the [MPFB game engine rig and its weights](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data/rigs/standard), CC0, fitted to the joints of the armor by `art/pilot/body.py`. The liner and its textures are our own (`art/pilot/paint.py`).
- The undersuit of the film (`art/undersuit/`, `art/body.py`) is cut on the same CC0 hm08 base mesh, fitted to the joints of the armor. The panels, the cloth solver, the folds, the gloves and all fabric textures are our own.
- People in the city, the body and clothes of the founder, and all recorded motions on foot: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT. See public/licenses/rocketbox.txt and motion.txt.
- Vehicles: Sketchfab authors, CC BY 4.0, one line each in public/licenses/vehicles.txt.
- Trees: scans and textures listed in public/licenses/polyhaven-trees.txt.
- Music: songs under CC BY or CC0 only, every one with its author, link and licence in public/licenses/music.txt.
- Sounds, public/sound: cut and mixed from the recordings listed under "Recordings" below. The mixes are written down in art/sound/recipes.py.

## Coast

- Poly Haven (CC0): grounds `rock_face_03`, `cliff_side`, `aerial_grass_rock`, `coast_sand_rocks_02`, `aerial_rocks_02` (graded and packed by `art/coast/ground.py`); scans `namaqualand_cliff_01`, `namaqualand_cliff_02`, `mountainside`, `namaqualand_boulder_02`, `namaqualand_boulder_03` (thinned by `art/coast/rocks.py`). The coast around the workshop.
- Clouds: our own, marched by `art/sky/bake.mjs`.

## City

- Rooms behind the shop windows and lobbies: half panoramas cut by `art/city/rooms.py` from the CC0 interiors `comfy_cafe`, `cowboy_town_saloon`, `decor_shop`, `phone_shop`, `witsand_woolshop`, `gear_store`, `warm_bar`, `sculpture_exhibition`, `entrance_hall`, `st_fagans_interior`, `vestibule` and `cinema_lobby` by [Poly Haven](https://polyhaven.com). Names of companies in them are blurred.
- Walls, roofs and streets: scans `brick_wall_006`, `brick_wall_10`, `brick_wall_003`, `brick_wall_11`, `brick_wall_001`, `sandstone_blocks_08`, `concrete_wall_008`, `asphalt_04`, `aerial_asphalt_01`, `stadium_limestone_gravel_floor` and `bitumen` by [Poly Haven](https://polyhaven.com), CC0, packed by `art/city/maps.py`.
- Street furniture and shop fronts (`public/city/dress.bin`, `public/city/goods.webp`): modelled by `art/small/dress/models.py`. Scans thinned and packed from [Poly Haven](https://polyhaven.com), CC0: models `trashbag`, `cardboard_box_01`, `plastic_crate_02`, `outdoor_table_chair_set_01`, `utility_box_02`, `planter_box_01`, `standing_chalkboard_01`, `hand_truck`, `metal_trash_can`, `industrial_wall_lamp`, `potted_plant_02`, `concrete_road_barrier_02`, `shrub_02`, `shrub_04`, `periwinkle_plant`; surfaces `painted_metal_shutter`, `rough_linen`, `granite_tile_03`, `dark_wooden_planks`, `brown_mud_leaves_01`, `metal_plate`, `fine_grained_wood`.
- Signs, posters, menus and newspapers in the streets (`public/city/signs.webp`): drawn by `art/small/dress/signs.py`, all names are invented. Set in fonts from [Google Fonts](https://github.com/google/fonts), SIL Open Font License: Abril Fatface, Alfa Slab One, Archivo Narrow, Bebas Neue, Bowlby One SC, Bungee, Josefin Sans, Limelight, Monoton, Oswald, Pacifico, Playfair Display, Poiret One, Righteous, Rozha One, Sacramento, Staatliches.

## Recordings

Every sound of the game is made of these recordings from [Freesound](https://freesound.org), all of them released as [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) by the people who made them. CC0 asks for no credit. They get it here because the game would be silent without them. Checked file by file on 2026-12-22: the mark on the page and what the author says about the recording. art/sound/sources.json keeps both.

<!-- recordings -->
- 15HPanska_Ruttner_Jan: [05 Horn.wav](https://freesound.org/s/461679/)
- 5deMayo: [Quadcopter Flyby (Multiple).mp3](https://freesound.org/s/524331/)
- aidansamuel: [Punching Bag.wav](https://freesound.org/s/540131/)
- AlanCat: [RockFall1b.wav](https://freesound.org/s/381645/), [rockfall2a.wav](https://freesound.org/s/389303/)
- Alex_hears_things: [CLANGING AND DROPPING METAL IN THE DIRT.wav](https://freesound.org/s/376665/)
- Ali_6868: [Crossbow Firing and Hitting Target](https://freesound.org/s/384919/)
- andrewfordham: [Air from compressor 100psi](https://freesound.org/s/848819/)
- antfactor: [Piledriver NYC 2014.wav](https://freesound.org/s/343693/)
- AugustSandberg: [Bolt Action Rifle Reload](https://freesound.org/s/508747/)
- aust_paul: [bullet ricochet.wav](https://freesound.org/s/30932/)
- avrahamy: [Glass Break](https://freesound.org/s/141563/)
- Barnface: [Deadbolt and Doorknob lock.wav](https://freesound.org/s/333250/)
- bassmosphere: [A relay switch being activated.](https://freesound.org/s/384698/)
- be_a_hero_not_a_patriot: [angle grinder, big (230), Flex, grinding metal, close up, various moves.wav](https://freesound.org/s/512991/)
- Bird_man: [Big Splash.wav](https://freesound.org/s/316744/)
- birdswkaren: [taser.wav](https://freesound.org/s/540012/)
- BlondPanda: [Car_Door_Closing_Dull_04](https://freesound.org/s/778421/)
- BlueDelta: [Heavy Thunder Strike - no Rain - QUADRO.wav](https://freesound.org/s/446753/)
- breiti: [Metal Sheet Cabinet Hit against 50cmx50cmx200cm hollow Part 1.wav](https://freesound.org/s/342976/)
- Breviceps: [Open fridge + fridge interior + close fridge](https://freesound.org/s/458402/)
- BroAsis: [1000000003.aif](https://freesound.org/s/106853/)
- Bruce Burbank: [electric garage door opens.aif](https://freesound.org/s/151258/)
- bruno.auzet: [circular saw.wav](https://freesound.org/s/525204/), [5 meters dive.wav](https://freesound.org/s/529794/)
- brunoboselli: [Air (or steam) pressure release](https://freesound.org/s/457294/)
- buzzatsea: [jumping in empty dumpster sounds metallic echoes](https://freesound.org/s/562866/)
- C-V: [22 caliber with ricochet.wav](https://freesound.org/s/523403/), [Jet Engine Start Cart.wav](https://freesound.org/s/704945/), [Plasma Cutter 01](https://freesound.org/s/733483/)
- Caitlin_100: [Seat belt unbuckle & buckling](https://freesound.org/s/384406/)
- CapsLok: [Tools Ratchet.wav](https://freesound.org/s/181634/), [Tools Screw Clamp.wav](https://freesound.org/s/181635/)
- CHallSmith: [Cannon Fires, Take 3, Quarter Speed, Debris](https://freesound.org/s/870746/)
- CogFireStudios: [Hit Swing Sword Small 3](https://freesound.org/s/547041/)
- DarkSidedGenXer: [Propane_Torch_1.mp3](https://freesound.org/s/654360/)
- deleted_user_3544904: [Firework Explosion 4](https://freesound.org/s/212684/)
- deleted_user_7146007: [Metal Scraping on Concrete](https://freesound.org/s/383794/)
- DeVern: [Wind Turbine.wav](https://freesound.org/s/434098/)
- devy32: [Boat Horn.aif](https://freesound.org/s/441223/)
- dilsun: [Old_Truck_Metal_Squeaks-Creaks-Rattle-Impact_Squeaky_Door_Hinge.wav](https://freesound.org/s/508281/)
- elle-trudgett: [Sigh1.wav](https://freesound.org/s/146769/)
- endlessenigma: [piledriver.flac](https://freesound.org/s/251243/)
- Engineer_815: [Steam_trap_short_burst.wav](https://freesound.org/s/520071/)
- erkanozan: [Car Alarm in Parking Structure.wav](https://freesound.org/s/51747/)
- Eyewer: [Bank vault.wav](https://freesound.org/s/435768/)
- felix.blume: [Car driving in highway with muffled wind on front window open, recorded from the inside in 29 Palms](https://freesound.org/s/685078/)
- FillSoko: [Light Switch ON / OFF](https://freesound.org/s/257958/)
- Fission9: [Distant Thunder 3](https://freesound.org/s/581124/)
- flood-mix: [Astoria NYC - N Train Approach Broadway Station - Night/Exterior](https://freesound.org/s/413384/), [Astoria NYC - Elevated train passes above, water droplets](https://freesound.org/s/413387/)
- florianreichelt: [Shopping Street Ambience](https://freesound.org/s/451734/)
- follytowers: [Big Tesla coil sound cut.wav](https://freesound.org/s/362975/), [high-voltage-discharge-2.wav](https://freesound.org/s/415962/)
- funkysandwich: [metal_chain_drop2](https://freesound.org/s/871034/)
- FunWithSound: [Wind Whipping By.wav](https://freesound.org/s/361487/)
- G_M_D_THREE: [CANAL_STREET_NEW_YORK_A011.wav](https://freesound.org/s/424404/)
- Gingie: [Knife throw.mp3](https://freesound.org/s/181679/)
- gpag1: [Small servo (arduino)](https://freesound.org/s/520514/)
- granconill: [skrudiver.wav](https://freesound.org/s/609605/)
- gzooropa: [chiavistello.wav](https://freesound.org/s/191095/)
- ikbenraar: [F16 fighter jet start up.aif](https://freesound.org/s/322178/)
- ivolipa: [Welding_1_short_bursts.wav](https://freesound.org/s/385993/)
- JamesCato101: [BricksFalling_OWI.wav](https://freesound.org/s/542330/)
- JesterWhoo: [Hitting a brick with a sledgehammer. OWI.wav](https://freesound.org/s/706979/)
- johnnyguitar01: [Trafalgar St Car Park Brighton.wav](https://freesound.org/s/416212/)
- JoontheFloof: [Relay 3](https://freesound.org/s/740253/)
- JPBILLINGSLEYJR: [One car passing by](https://freesound.org/s/465397/)
- keirofinch: [Strong Wind Recorded with Soundfield Microphone Manchester 2](https://freesound.org/s/376534/)
- keweldog: [car horn.wav](https://freesound.org/s/182474/)
- kiefspoon: [Power Transformer Waterloo Station London-2.aiff](https://freesound.org/s/144559/)
- kirkpatrick.live: [IR_artisan_garage_B1_01_balloon_stereo_noise_filter](https://freesound.org/s/568064/)
- klangfabrik: [shuttlelaunch.wav](https://freesound.org/s/220127/), [wave loop 1.wav](https://freesound.org/s/428088/)
- kmyers1316: [Kicking_Dumpster.wav](https://freesound.org/s/344592/)
- Kneeling: [cannon.mp3](https://freesound.org/s/448002/)
- kyles: [metal heavy dungeon prison door hatch open close slide squeak various int perspective on offmic +bg voices Logandan hostel kitchen.wav](https://freesound.org/s/407319/), [metal heavy dungeon prison door unlatch open close thud rattle and hatch open close slide squeak various ext perspective on offmic +bg hostel kitchen sounds2.wav](https://freesound.org/s/407323/), [truck pickup horn honk aggressive annoyed various1.wav](https://freesound.org/s/450821/), [flare fire full cool-sounding with tail.wav](https://freesound.org/s/450835/), [school bus truck destroy crush smash window break metal bend wreck crunch with forklift yes a forklift because why not.flac](https://freesound.org/s/451665/), [window small trailer rv glass smash with an axe debris fall metal grill.wav](https://freesound.org/s/452670/), [metal locker open close creaks slow groan.flac](https://freesound.org/s/454081/), [boxing glove punches big various.flac](https://freesound.org/s/637255/), [scissor lifts machines up down hydraulic movements1.flac](https://freesound.org/s/637810/), [scissor lifts machines up down hydraulic movements2.flac](https://freesound.org/s/637811/)
- laserlife: [The sound of Union Square (New York City)](https://freesound.org/s/361390/)
- leo153: [Shooting brads with a nail gun](https://freesound.org/s/535621/)
- leonelmail: [Spring Loaded Metal Door Creak Open Close 02](https://freesound.org/s/429130/)
- LilMati: [Force Field 02.wav](https://freesound.org/s/702772/)
- lolamadeus: [Large Metal Lift Door Closing.wav](https://freesound.org/s/161230/)
- LordForklift: [Fuze Switch Flick](https://freesound.org/s/448394/), [Metallic Bolt Lock 2](https://freesound.org/s/448395/), [Metallic Bolt Lock 1](https://freesound.org/s/448396/), [Metallic Bolt Lock 4](https://freesound.org/s/448399/), [Metallic Bolt Lock 3](https://freesound.org/s/448400/)
- LPA134: [Hood Impact](https://freesound.org/s/329516/)
- Lunardrive: [Metal Door Slam_SoundSmith.wav](https://freesound.org/s/48980/)
- lurpsis: [Splash 4](https://freesound.org/s/444018/)
- Mark_Ian: [PileDriver.wav](https://freesound.org/s/131245/)
- martian: [foley cloth rustle.wav](https://freesound.org/s/19291/), [car pass fast 4 times.wav](https://freesound.org/s/180324/)
- megashroom: [DeWalt 18V Cordless Combi Drill 170427_1452.wav](https://freesound.org/s/390162/)
- michorvath: [Anvil Hit 2](https://freesound.org/s/270588/)
- MicktheMicGuy: [Car Honking](https://freesound.org/s/434878/)
- mickyman5000: [Factory_Crane_Bang.wav](https://freesound.org/s/340632/), [Factory_Crane_Roll.wav](https://freesound.org/s/340634/)
- mpuffenbarger: [SFX Electric ACtuator Under Load 1.mp3](https://freesound.org/s/683806/), [SFX Electric Actuator 2.mp3](https://freesound.org/s/683807/), [SFX Electric Actuator Jack 1.mp3](https://freesound.org/s/683808/)
- NachtmahrTV: [Car Door open and close.wav](https://freesound.org/s/556689/)
- NeoSpica: [bike_drop2.wav](https://freesound.org/s/419115/)
- nettimato: [screwing and unscrewing brass](https://freesound.org/s/353245/)
- newlocknew: [IR_Residential Area.5-Storey Residential Buildings 2_EM](https://freesound.org/s/816877/)
- NinjaSharkStudios: [Nail Gun Shoot and Wind Down](https://freesound.org/s/712890/)
- nmscher: [Car_Hood-Open_metalic-hollow-springy.aif](https://freesound.org/s/86233/), [Car_Suspension_Creak.aif](https://freesound.org/s/86234/)
- nomadas: [River boat with outboard engine (bow breaking through water)](https://freesound.org/s/690162/)
- Nox_Sound: [Foley_Impact_Metal_Long_Mono.wav](https://freesound.org/s/569555/)
- nuckan: [hydraulics.wav](https://freesound.org/s/212941/)
- o_ciz: [Metal hit_1(sword, hammer, blacksmith).wav](https://freesound.org/s/475416/)
- OOF9: [Metallic Slam (Anvil)](https://freesound.org/s/841804/)
- petebuchwald: [Sledgehammer Hitting Spike](https://freesound.org/s/351312/)
- Phil25: [Metal Steps](https://freesound.org/s/208101/)
- photogtony: [microwave beep.wav](https://freesound.org/s/242006/)
- Planish: [sliding metal](https://freesound.org/s/729589/)
- Profispiesser: [BGSaSc Room Tone Workshop Birds Hum Clock Ticking](https://freesound.org/s/520467/), [BG SaSc Old Truck Pass By.wav](https://freesound.org/s/583278/)
- quantumriver: [Recording of Busy New York City Street](https://freesound.org/s/552120/)
- qubodup: [Swosh Sword Swing](https://freesound.org/s/59992/), [swosh-08.flac - "stick cutting air"](https://freesound.org/s/59995/), [Swipe Whoosh](https://freesound.org/s/60007/), [swosh-22.flac](https://freesound.org/s/60009/), [Whoosh](https://freesound.org/s/60013/), [Swosh swoosh whoosh air sound, free, high quality](https://freesound.org/s/60026/), [Double Whoosh](https://freesound.org/s/60028/), [Swosh / Whoosh / Air Cut](https://freesound.org/s/60030/), [Tank Firing](https://freesound.org/s/168707/), [Rocket Launch.flac](https://freesound.org/s/182794/), [Idle F-22 Jet Plane.flac](https://freesound.org/s/187734/), [Cannon Shot](https://freesound.org/s/187767/), [Jet Turbine Noise.flac](https://freesound.org/s/205581/), [Door Smash 3](https://freesound.org/s/218888/), [Door Smash 1](https://freesound.org/s/218890/), [Tank Shots](https://freesound.org/s/239135/), [FPV Drone Flight 3](https://freesound.org/s/854466/)
- rabbydaw: [air_brakes_loud_fade_out.wav](https://freesound.org/s/504865/)
- reg7783: [release_air_pffft.wav](https://freesound.org/s/131302/), [air_nailer_single_shot_1.wav](https://freesound.org/s/131304/)
- Richard27: [Debris Falling on Tank 1.wav](https://freesound.org/s/530209/)
- richwise: [RoomTone07](https://freesound.org/s/474832/)
- romeoplank: [String tightens and whips.wav](https://freesound.org/s/337668/)
- RoyalRose: [MetalWheelBinBash.m4a](https://freesound.org/s/560302/)
- rsellick: [briefcase latch open close click.wav](https://freesound.org/s/545521/)
- Rudmer_Rotteveel: [Karabiner_Click_04.wav](https://freesound.org/s/457454/), [Karabiner_Click_05.wav](https://freesound.org/s/457461/)
- RutgerMuller: [Metal Hollow Bin Scraping.aif](https://freesound.org/s/104360/)
- rylandbrooks: [Click of a Motorcycle Helmet Visor](https://freesound.org/s/328103/)
- Sadiquecat: [Tiny Hawk 2 short flight.wav](https://freesound.org/s/677833/), [Dji Mavic Mini 2 Take-off flyby landing LR XY Zoom H5 mic.wav](https://freesound.org/s/683296/)
- sammerz_: [(Loud) Camera Flash Charge-Up](https://freesound.org/s/842933/)
- SamsterBirdies: [Calm ocean waves](https://freesound.org/s/578524/), [Gun / Cannon / Explosion](https://freesound.org/s/580040/)
- sangtao: [Open sliding door](https://freesound.org/s/189664/)
- satanicupsman: [off camera flash charging](https://freesound.org/s/148267/)
- Sheyvan: [Watersplash](https://freesound.org/s/469608/), [Impact: Metal 1](https://freesound.org/s/475221/)
- sidohzen: [Explosion with debris - authentic. 4kg TNT](https://freesound.org/s/165808/)
- SoftDistortionFX: [Concrete Footsteps](https://freesound.org/s/465299/)
- soneproject: [Air compressor valve](https://freesound.org/s/185515/)
- SoundsofTheMachine: [Motors_Linear_Actuator_Table_Lifter](https://freesound.org/s/754342/), [Motors_Linear_Actuator_Medium_Sized](https://freesound.org/s/804931/)
- SpeedY: [welder 2.wav](https://freesound.org/s/62923/), [welder 4.wav](https://freesound.org/s/62925/)
- SpliceSound: [NYC exterior ambience, Myrtle-Broadway, traffic, elevated trains, moderate walla.wav](https://freesound.org/s/260192/)
- spookymodem: [Crossbow Shot.wav](https://freesound.org/s/249810/)
- squareal: [Car Crash](https://freesound.org/s/237375/)
- sribubba: [Circuit Breaker 1 SP.wav](https://freesound.org/s/130152/), [Circuit Breaker 2 DP.wav](https://freesound.org/s/130153/), [Circuit Breaker 3 DP.wav](https://freesound.org/s/130154/)
- surrey_film: [Eurofighter afterburner woomph](https://freesound.org/s/162242/)
- SyntaxSeed: [Gas Torch Light](https://freesound.org/s/244229/)
- tec_studio: [Nail_Gun.wav](https://freesound.org/s/362329/)
- tierrafilm: [ship horn very close](https://freesound.org/s/420716/)
- Tim_Verberne: [Electric Screwdriver.wav](https://freesound.org/s/504962/)
- trijohnstone: [sheet metal sound four: Bang.wav](https://freesound.org/s/547979/)
- TRP: [200829 Sirens, distant, ambulence, police, urban echoes roof, stops 9am.flac](https://freesound.org/s/568814/), [180521 Police siren distant good reflections roof fireworks ms.flac](https://freesound.org/s/572365/), [Splashes big jumping in water rock down slide Di Manitoulin Island 05.mp3](https://freesound.org/s/574863/)
- unfa: [Gas Ignition with a Match](https://freesound.org/s/212458/), [Glass Break](https://freesound.org/s/221528/)
- unreadpages: [leather creaking 2.wav](https://freesound.org/s/338213/)
- Vendarro: [Leather](https://freesound.org/s/399540/)
- VeronicaStratton: [Small Metal Objects Falling.wav](https://freesound.org/s/388494/)
- wavecal22: [Compressed Air-Short-9](https://freesound.org/s/753138/)
- weaveofkev: [Welding_Electric Sparks.wav](https://freesound.org/s/396240/)
- wilhellboy: [HeavyBulletPing.mp3](https://freesound.org/s/351371/)
- WilliamJMeyer: [FOLEY_toolbox.wav](https://freesound.org/s/432429/)
- wlabarron: [Hotel room door locking](https://freesound.org/s/494129/)
- xkeril: [Big falling debris (crash)](https://freesound.org/s/703247/), [Fall debris (crash)](https://freesound.org/s/703248/), [Mechanical switch (latch) 03](https://freesound.org/s/815491/)
- Yin_Yang_Jake007: [Fridge Door.mp3](https://freesound.org/s/411885/)
- Yoyodaman234: [Thunder3](https://freesound.org/s/267550/), [train door open 1a](https://freesound.org/s/341198/)
<!-- /recordings -->
- Pictures of the weapon board (`art/ui`): surfaces `fine_grained_wood` and `concrete_wall_008` by [Poly Haven](https://polyhaven.com), CC0.
- Typeface Oxanium by the Oxanium Project Authors, [github.com/sevmeyer/oxanium](https://github.com/sevmeyer/oxanium), SIL Open Font License 1.1 (`public/licenses/oxanium.txt`).
- Typeface Michroma by the Michroma Project Authors, [github.com/googlefonts/Michroma-font](https://github.com/googlefonts/Michroma-font), SIL Open Font License 1.1 (`public/licenses/michroma.txt`).

## Sound of the nanotech suit

Recordings from Freesound, all CC0 1.0.

<!-- nano -->
- bassimat: [Rice grains poured into a cup recorded with contact microphone](https://freesound.org/s/823855/)
- bassmosphere: [A relay switch being activated.](https://freesound.org/s/384698/)
- benjammin2006: [Rainstick (Stereo)](https://freesound.org/s/235966/)
- beskhu: [ball bearing lng.wav](https://freesound.org/s/273906/)
- breadparticles: [squishing gel between hands](https://freesound.org/s/575333/)
- cbird1057: [Dry Ice On Oven Rack](https://freesound.org/s/453299/)
- dynamique: [Small metal objects moving](https://freesound.org/s/554733/)
- felix.blume: [Electrical vibration of an electric transformer box](https://freesound.org/s/155834/)
- HighWaistedPants: [wet clay thud](https://freesound.org/s/847272/)
- Karomasa: [pindrop.wav](https://freesound.org/s/262359/)
- martinimeniscus: [sand pour on metal FF679.aif](https://freesound.org/s/199363/)
- mincedbeats: [Gel Squelches.wav](https://freesound.org/s/593990/)
- qubodup: [Ball of Whacks - Magnet clicks](https://freesound.org/s/189315/)
- thecityrings: [dropping pins](https://freesound.org/s/128605/)
- thecoug: [BowedCymbal.wav](https://freesound.org/s/436678/)
- Timmeh515: [Little Metal Piece Drop](https://freesound.org/s/413300/)
- tt_runscript: [Contactor/motor overload relay noises](https://freesound.org/s/807384/)
- Vrymaa: [Ice - Lake fractures](https://freesound.org/s/737896/)
<!-- /nano -->
