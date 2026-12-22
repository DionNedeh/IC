// Where the camera stands for each stop and each part, and what the labels
// point at. Angles are in degrees and distances in metres: az turns round the
// target from the front, el looks down on it.

const v = (az, el, dist, ...target) => ({ az, el, dist, target });

export const PART_VIEWS = {
  // Containment and reactor
  shield: v(-28, 16, 165, 0, 26, 0), vessel: v(-20, 15, 130, -4, 26, 2), iceCondenser: v(-8, 10, 62, 8, 22, 8),
  reactorVessel: v(-4, 14, 24, 0, 8, 1), internals: v(-3, 12, 15, 0, 7.4, 1), core: v(-4, 16, 12, 0, 5.2, 0.6), controlRods: v(-4, 10, 13, 0, 8, 0.6), crdm: v(-5, 12, 17, 0, 14.2, 0),
  steamGen: v(-17, 12, 34, 5.0, 15, 5), rcp: v(-38, 24, 26, -8.2, 8, 2.6), loops: v(4, 24, 26, 3.4, 5.6, 2), pressurizer: v(-10, 32, 40, 0, 18, -8.8),
  accumulator: v(26, 14, 42, 10.5, 5, 10.5), cavity: v(-24, 40, 34, -6.5, 13, 0), refuelMachine: v(-20, 28, 26, -8, 18, 0), polarCrane: v(-14, 12, 56, 0, 34, 0),
  // Fuel
  transferTube: v(-12, 14, 26, -24, 8.6, 0), fuelPool: v(-10, 20, 46, -38, 11.5, 0), fuelRacks: v(-12, 22, 24, -36.6, 8.4, 0), poolBridge: v(-22, 22, 30, -40.4, 17.6, -2.5), poolCooling: v(-14, 24, 30, -38, 6.6, 8),
  newFuel: v(-2, 18, 28, -41, 20, -19), caskCrane: v(-14, 16, 52, -39, 28, 0), transferCask: v(-10, 14, 26, -47, 9.5, 0), dryCasks: v(-32, 24, 58, -141, 3, -57),
  // Waste and ventilation
  gasTanks: v(-8, 10, 26, -70.6, 9, 5), wasteTanks: v(-8, 10, 25, -70.8, 17.4, 5), wasteTreatment: v(-6, 10, 22, -62.2, 17.2, 5.4), wasteDrums: v(-8, 16, 15, -54.2, 15.2, 9.6),
  airFilters: v(-8, 10, 30, -68.4, 25.2, 4), plantVent: v(-34, 16, 76, -32, 44, -16),
  // Auxiliary and safety systems
  auxBuilding: v(-24, 16, 145, -50, 9, 0), chargingPump: v(-14, 16, 24, -44.6, -1.6, 4), volumeTank: v(-6, 10, 20, -62, 9.4, 5), purification: v(-6, 10, 17, -55.8, 7.6, 5), boricTank: v(-10, 9, 23, -54.6, 17.4, 4),
  letdownHx: v(-24, 8, 21, -52.4, 8.2, 3.6), rhrPump: v(-6, 10, 26, -56.7, -8.6, 5), rhrHx: v(-6, 10, 26, -43.8, -8.4, 5), siPump: v(-14, 16, 24, -31, -9.6, 4.2), sprayPump: v(-6, 10, 26, -69.7, -8.6, 5),
  ccwPump: v(-18, 14, 28, -68.8, -1.4, 4), ccwHx: v(-14, 12, 28, -57.2, -1.2, 3.4), ccwSurge: v(-10, 9, 24, -54.6, 25, 4), afwMotor: v(-16, 24, 24, -34, -1.8, 1.6), afwTurbine: v(-12, 16, 20, -34.8, -1.8, 7.6),
  rwst: v(-168, 20, 46, -37, 6.5, -43), cst: v(-150, 22, 44, 24, 6.4, -39),
  // Steam and turbine
  valveVault: v(-18, 14, 52, 28.4, 9, 0), isolationValve: v(-20, 18, 24, 31.4, 11, 2), safetyValve: v(-24, 16, 22, 25.4, 11.6, 3.4), steamLine: v(-14, 18, 52, 24, 13, 2),
  stopValve: v(-14, 18, 24, 42.4, 18, 6), hpTurbine: v(-10, 22, 22, 45.6, 19.4, 0), msr: v(-14, 26, 54, 71, 19, -12), lpTurbine: v(-12, 18, 36, 64, 19.6, 0), turbineBuilding: v(-24, 16, 178, 85, 16, 0),
  pedestal: v(-10, 8, 66, 97, 10, 0), turbineCrane: v(-18, 14, 72, 117, 28, -4), condenser: v(-10, 10, 44, 68, 7.4, 3), vacuumPump: v(12, 20, 19, 107, 1.8, 13), steamDump: v(-8, 14, 24, 75, 11.6, 8),
  condensatePump: v(-14, 14, 20, 101.4, 2.4, 18.6), polisher: v(-12, 10, 32, 122, 3.4, 17.6), lpHeater: v(-14, 18, 34, 118.6, 9.6, 14), feedPump: v(-12, 12, 26, 45.4, 2.6, 15), hpHeater: v(-14, 20, 30, 45, 9.6, 14.4),
  feedLine: v(-18, 14, 36, 30, 5.4, 2), lubeOil: v(15, 17, 26, 113.6, 3, 2),
  // Electricity and control
  generator: v(-8, 18, 28, 104, 19.4, 0), exciter: v(-14, 18, 24, 114.4, 18.6, 2), phaseBus: v(34, 22, 50, 134, 12, -5), mainTransformer: v(38, 20, 58, 145, 5.6, 0), unitTransformer: v(52, 22, 30, 145, 4, -27), startupTransformer: v(52, 22, 32, 145, 4.6, -40),
  breakers: v(24, 18, 44, 206, 4.4, -61), busbars: v(-24, 24, 120, 206, 5, -76), pylon: v(-16, 8, 150, 270, 22, -88),
  switchgear: v(-8, 12, 24, -87.2, 2.6, 4), batteries: v(-10, 16, 20, -98.4, 1.8, 3), inverters: v(-6, 10, 17, -98.6, 1.6, 9), cableRoom: v(-8, 7, 25, -93, 14.9, 6), controlBuilding: v(-16, 12, 74, -93, 12, 0),
  controlRoom: v(-6, 20, 26, -93, 18.8, 1), protection: v(-10, 14, 22, -97.6, 8.6, 4), tripBreakers: v(-8, 10, 18, -87.6, 8.8, 3), dieselBuilding: v(-22, 20, 72, -122, 5, 0), diesel: v(-24, 22, 36, -128, 3, -1), dieselFuel: v(-14, 34, 42, -122, -1.4, 18),
  // Cooling and the site
  towerShell: v(-14, 12, 420, -62, 72, -160), towerFill: v(-6, 14, 120, -62, 11, -134), towerBasin: v(4, 26, 170, -60, 3, -140), circPump: v(152, 22, 44, 4.4, 4, -91), circPipe: v(150, 34, 120, 36, -1, -70),
  intake: v(-58, 18, 58, 42, -2, 90), screens: v(-52, 14, 34, 38, -2, 92), servicePump: v(-62, 14, 36, 38, -1, 85), river: v(-34, 24, 240, 60, -3, 104), discharge: v(-32, 32, 80, 86, -3, 106),
  fence: v(-40, 16, 70, -150, 2, 58), gatehouse: v(-128, 20, 60, -158, 2.4, 48), metTower: v(-52, 14, 190, -190, 44, 0), flexBuilding: v(-46, 30, 46, -100, 3, -48), firePump: v(-22, 42, 46, 18, 3, -55),
  serviceBuilding: v(196, 22, 96, 87, 6, -55), auxBoiler: v(-70, 36, 34, 124, 4, -38), person: v(-8, 14, 13, -93.6, 18, 7),
};

/** Views for the tour's stops. */
export const STOP_VIEWS = {
  overview: v(-26, 18, 'fit', 22, 40, -30),
  energy: v(-20, 22, 330, 52, 12, -18),
  containment: v(-14, 13, 128, 0, 26, 0),
  core: v(-4, 14, 22, 0, 8, 0.8),
  steamgen: v(-17, 13, 44, 2.4, 13.4, 3),
  steam: v(-20, 16, 40, 29.4, 11, 2),
  turbine: v(-13, 19, 112, 78, 17, 0),
  condenser: v(-9, 10, 46, 68, 8.6, 3),
  feedwater: v(-15, 15, 118, 82, 7, 12),
  generator: v(-7, 18, 36, 106, 18.6, 0),
  grid: v(30, 22, 190, 184, 10, -44),
  tower: v(-10, 13, 330, -58, 58, -150),
  riverside: v(-50, 18, 72, 44, -3, 92),
  chemistry: v(-12, 11, 62, -57, 5.4, 5),
  emergency: v(-15, 13, 78, -46, -3.4, 5),
  controlroom: v(-7, 15, 42, -93, 15.8, 3),
  diesels: v(-20, 22, 58, -121, 3, 4),
  blackout: v(-18, 20, 232, -34, 8, -4),
  refuelling: v(-15, 17, 76, -20, 13.6, 2),
  pool: v(-9, 20, 44, -38.6, 12, 0),
  waste: v(-12, 13, 58, -62.6, 17.6, 4),
  site: v(-42, 27, 420, -30, 6, -14),
};

/** Points that labels hold on to, for things without a part of their own or seen best at one spot. */
export const ANCHORS = {
  overviewContainment: [0, 48, 6], overviewAux: [-63, 31, 0], overviewTurbine: [90, 37.6, -10], overviewTower: [-70, 120, -134], overviewControl: [-93, 26, 0], overviewDiesel: [-122, 10.8, -8], overviewYard: [206, 9, -76], overviewRiver: [-40, -3.4, 118], overviewIntake: [44, 9, 84],
  shield: [-9, 45, 16.4], vessel: [-15.6, 30, 8.3], iceCondenser: [9.6, 24, 11.4], reactorVessel: [-2.2, 6.2, 2.0], core: [0.2, 5.4, 0.4], controlRods: [0.2, 9.4, 0.2], crdm: [0, 15, 1.3], lid: [1.2, 12.2, 2], coreBarrel: [1.6, 8.6, 1.2],
  steamGen: [5.6, 21, 7.4], tubes: [5.4, 13, 5.9], separators: [5.6, 19, 5.6], rcp: [8.6, 10.4, 2.5], pressurizer: [0, 18.6, -7.7], hotLeg: [3.4, 6.9, 4.6], accumulator: [9.3, 6, 13.3], polarCrane: [-4, 36.4, 2], operatingDeck: [3, 18.5, 5],
  steamLine: [22.4, 9.4, 5.1], safetyValve: [25, 11.2, 5.1], reliefValve: [28.3, 11.2, 5.1], isolationValve: [32.8, 12.8, 5.1], feedLine: [26, 4.9, 5.1], vents: [25, 18.8, 4.5],
  stopValve: [40.9, 19.4, 7], hpTurbine: [45.5, 21, 0.4], lpTurbine: [75, 23.2, 1.2], lpRotor: [61, 19.6, 1.6], msr: [59.5, 20.4, -11.6], crossover: [61, 26.6, -3], generator: [104, 21.6, 0], exciter: [114.6, 20.6, 1], turbineCrane: [121.5, 31.4, 4], pedestal: [97, 8, 5.3],
  condenserTubes: [61.6, 7, 2.5], hotwell: [61, 1.8, 2.3], waterBox: [77.8, 6, 6.8], neck: [75, 12.4, 4.6], steamDump: [74, 12.4, 9.2], circPipe: [72.2, 2, 8.6],
  condensatePump: [101.4, 3.6, 20.2], polisher: [118.3, 4, 19], lpHeater: [118.6, 10.4, 18.8], feedPump: [43, 2.6, 18.6], hpHeater: [46, 10.4, 18.2], stator: [104, 21, 0.6], genRotor: [106, 19.5, 0.9], windings: [98.9, 18.4, 1.5], phaseBus: [128, 13.4, -6.6],
  mainTransformer: [146, 5, 14.6], unitTransformer: [146, 4, -26], startupTransformer: [146, 5, -39], breakers: [206, 3, -54], busbars: [174, 8.5, -60], pylon: [286, 34, -92], gantry: [158, 17, 8],
  towerShell: [-60, 100, -133.6], towerFill: [-46, 12.2, -143], towerBasin: [-70, 0, -112], plume: [-52, 178, -172], circPump: [4, 7, -90], air: [-108, 5, -125],
  intake: [48, 9.2, 80], trashRack: [33, -2, 97.4], screens: [31, 3.4, 93], servicePump: [33, 4.4, 85.2], river: [20, -3.5, 112], serviceHeader: [40, 3.2, 82.2],
  letdownHx: [-52, 8.2, 5.6], purification: [-54.9, 7.4, 7.5], volumeTank: [-62.4, 9.4, 5.9], chargingPump: [-43.5, -2.6, 9.6], boricTank: [-54.9, 18, 8.7], ccwPump: [-71.4, -2.6, 9], ccwHx: [-57, -1, 7.4], ccwSurge: [-54.6, 25.6, 7.5], gasTanks: [-73.4, 9.4, 8.4],
  sprayPump: [-72.4, -8.4, 6.9], rhrPump: [-59.8, -9, 6.8], rhrHx: [-46.8, -8, 6.8], siPump: [-32.6, -10.6, 7.8], afwMotor: [-36, -2.6, 4], afwTurbine: [-36.4, -2.8, 9.4],
  controlRoom: [-93, 19.6, -3.4], cableRoom: [-86, 14.4, 9], protection: [-99.4, 8.8, 6.7], tripBreakers: [-88.4, 8.4, 4], batteries: [-101, 2.4, 5], switchgear: [-86, 2, 7.7], inverters: [-98.6, 1.4, 10],
  diesel: [-128, 3.6, 2.4], dieselGenerator: [-116, 3.6, -5.6], dieselFuel: [-122, -0.8, 21.4], dieselTurbo: [-128, 3.6, 7.4], silencer: [-116, 12.9, -7],
  lid: [1.4, 12, 1.9], cavity: [-7, 17.8, 0.9], refuelMachine: [-8.4, 20.8, 0.4], transferTube: [-22.4, 8.7, 0.2], upender: [-26.6, 8.8, 0.9], poolBridge: [-40.4, 19.6, 3.4], fuelRacks: [-37, 9.4, 2.8], fuelPool: [-33, 16.9, 2.6], transferCask: [-47.1, 9, 1.4], newFuel: [-38.4, 21.4, -19], poolCooling: [-37.4, 6.6, 10.2], caskCrane: [-34, 30.4, 2.2],
  wasteTanks: [-73.3, 18, 7.9], wasteTreatment: [-64.6, 18.2, 5.7], wasteDrums: [-55.4, 15.6, 11.2], airFilters: [-70, 24.6, 7.4], plantVent: [-28, 48, -16.8],
  dryCasks: [-141, 6.4, -52], fence: [-120, 2.6, 72], gatehouse: [-158, 4.6, 54], metTower: [-196, 70, 0], flexBuilding: [-100, 8.4, -46], serviceBuilding: [87, 14, -50], tanks: [-37, 13, -40], fireTanks: [18, 9, -58],
  person: [-10.4, 1.7, 27.6],
};

/** Which part each of those points belongs to, where the name differs. */
export const LABEL_PARTS = {
  overviewContainment: 'shield', overviewAux: 'auxBuilding', overviewTurbine: 'turbineBuilding', overviewTower: 'towerShell', overviewControl: 'controlBuilding', overviewDiesel: 'dieselBuilding', overviewYard: 'busbars', overviewRiver: 'river', overviewIntake: 'intake',
  lid: 'reactorVessel', coreBarrel: 'internals', tubes: 'steamGen', separators: 'steamGen', hotLeg: 'loops', operatingDeck: 'vessel', reliefValve: 'safetyValve', vents: 'safetyValve', lpRotor: 'lpTurbine', crossover: 'lpTurbine',
  condenserTubes: 'condenser', hotwell: 'condenser', waterBox: 'condenser', neck: 'condenser', stator: 'generator', genRotor: 'generator', windings: 'generator', gantry: 'busbars', plume: 'towerShell', air: 'towerShell',
  trashRack: 'intake', serviceHeader: 'servicePump', dieselGenerator: 'diesel', dieselTurbo: 'diesel', silencer: 'diesel', upender: 'transferTube', tanks: 'rwst', fireTanks: 'firePump',
};

export const CALLOUTS = {
  overview: [['overviewContainment', 'Containment'], ['overviewTurbine', 'Turbine building'], ['overviewAux', 'Auxiliary building'], ['overviewControl', 'Control building'], ['overviewDiesel', 'Diesel generators'], ['overviewTower', 'Cooling tower'], ['overviewYard', 'Switchyard'], ['overviewIntake', 'River intake']],
  energy: [['core', 'Reactor'], ['steamGen', 'Steam generators'], ['hpTurbine', 'Turbines'], ['generator', 'Generator'], ['waterBox', 'Condenser'], ['mainTransformer', 'Transformers'], ['towerShell', 'Cooling tower']],
  containment: [['shield', 'Shield building'], ['vessel', 'Steel vessel'], ['iceCondenser', 'Ice condenser'], ['polarCrane', 'Polar crane'], ['steamGen', 'Steam generator'], ['reactorVessel', 'Reactor vessel'], ['accumulator', 'Accumulator']],
  core: [['core', 'Fuel assemblies'], ['controlRods', 'Control rods'], ['crdm', 'Rod drives'], ['lid', 'Vessel lid'], ['reactorVessel', 'Reactor vessel'], ['coreBarrel', 'Core barrel']],
  steamgen: [['tubes', 'U-shaped tubes'], ['separators', 'Steam separators'], ['rcp', 'Reactor coolant pump'], ['pressurizer', 'Pressurizer'], ['reactorVessel', 'Reactor vessel'], ['hotLeg', 'Hot leg']],
  steam: [['steamLine', 'Main steam line'], ['safetyValve', 'Safety valves'], ['reliefValve', 'Relief valve'], ['isolationValve', 'Isolation valve'], ['feedLine', 'Feedwater line'], ['vents', 'Vent pipes']],
  turbine: [['stopValve', 'Stop and control valves'], ['hpTurbine', 'High-pressure turbine'], ['msr', 'Reheater'], ['lpRotor', 'Low-pressure turbine'], ['crossover', 'Crossover pipe'], ['generator', 'Generator'], ['turbineCrane', 'Turbine crane'], ['condenserTubes', 'Condenser']],
  condenser: [['condenserTubes', 'Tube bundles'], ['hotwell', 'Hotwell'], ['waterBox', 'Water box'], ['neck', 'Neck'], ['steamDump', 'Steam dump valves'], ['circPipe', 'Cooling water pipe']],
  feedwater: [['condensatePump', 'Condensate pumps'], ['polisher', 'Polishers'], ['lpHeater', 'Low-pressure heaters'], ['feedPump', 'Feedwater pumps'], ['hpHeater', 'High-pressure heaters'], ['hotwell', 'Hotwell']],
  generator: [['stator', 'Stator core'], ['genRotor', 'Rotor'], ['windings', 'Copper windings'], ['exciter', 'Exciter'], ['pedestal', 'Pedestal']],
  grid: [['mainTransformer', 'Main transformers'], ['phaseBus', 'Isolated phase bus'], ['startupTransformer', 'Startup transformer'], ['breakers', 'Circuit breakers'], ['busbars', 'Buses'], ['pylon', 'Transmission line']],
  tower: [['towerShell', 'Shell'], ['towerFill', 'Fill'], ['towerBasin', 'Basin'], ['plume', 'Water vapour'], ['air', 'Air comes in'], ['circPump', 'Circulating pumps']],
  riverside: [['trashRack', 'Trash racks'], ['screens', 'Travelling screens'], ['servicePump', 'Service water pumps'], ['serviceHeader', 'To the plant'], ['river', 'River']],
  chemistry: [['letdownHx', 'Letdown heat exchangers'], ['purification', 'Purification'], ['volumeTank', 'Volume control tank'], ['chargingPump', 'Charging pumps'], ['boricTank', 'Boric acid tanks'], ['ccwPump', 'Component cooling pumps'], ['ccwHx', 'Component cooling heat exchangers']],
  emergency: [['sprayPump', 'Spray pumps'], ['rhrPump', 'Residual heat pumps'], ['rhrHx', 'Residual heat exchangers'], ['siPump', 'Safety injection pumps'], ['chargingPump', 'Charging pumps'], ['afwMotor', 'Auxiliary feedwater pumps'], ['afwTurbine', 'Steam-driven pump']],
  controlroom: [['controlRoom', 'Control room'], ['cableRoom', 'Cable spreading room'], ['protection', 'Protection cabinets'], ['tripBreakers', 'Reactor trip breakers'], ['batteries', 'Batteries'], ['switchgear', 'Safety switchgear']],
  diesels: [['diesel', 'Diesel engine'], ['dieselGenerator', 'Generator'], ['silencer', 'Exhaust silencer'], ['dieselFuel', 'Fuel tanks']],
  blackout: [['controlRods', 'Reactor'], ['steamGen', 'Steam generators'], ['hpTurbine', 'Turbine'], ['diesel', 'Diesel generators'], ['afwTurbine', 'Auxiliary feedwater'], ['vents', 'Relief valve vents'], ['rhrPump', 'Residual heat removal']],
  refuelling: [['lid', 'Vessel lid'], ['cavity', 'Refuelling cavity'], ['refuelMachine', 'Refuelling machine'], ['transferTube', 'Transfer tube'], ['poolBridge', 'Pool bridge'], ['fuelRacks', 'Storage racks'], ['transferCask', 'Transfer cask']],
  pool: [['fuelPool', 'Spent fuel pool'], ['fuelRacks', 'Storage racks'], ['poolBridge', 'Handling bridge'], ['newFuel', 'New fuel'], ['transferCask', 'Transfer cask'], ['poolCooling', 'Pool cooling'], ['upender', 'Transfer canal']],
  waste: [['gasTanks', 'Gas decay tanks'], ['wasteTanks', 'Liquid waste tanks'], ['wasteTreatment', 'Treatment'], ['wasteDrums', 'Solid waste'], ['airFilters', 'Filters and fans'], ['plantVent', 'Plant vent']],
  site: [['dryCasks', 'Dry casks'], ['fence', 'Fence'], ['gatehouse', 'Gatehouse'], ['metTower', 'Weather mast'], ['flexBuilding', 'Emergency equipment'], ['serviceBuilding', 'Offices and workshops'], ['tanks', 'Water tanks']],
};

/** What the first button on a stop's card does: an animation to switch on, or a sequence to play. */
export const STOP_MOTION = {
  energy: { toggle: 'energy' }, core: { toggle: 'rods' }, steamgen: { toggle: 'loops' }, steam: { toggle: 'steam' }, turbine: { toggle: 'turbine' }, condenser: { toggle: 'condense' }, feedwater: { toggle: 'feed' },
  generator: { toggle: 'generator' }, grid: { toggle: 'grid' }, tower: { toggle: 'tower' }, riverside: { toggle: 'intake' }, chemistry: { toggle: 'letdown' }, emergency: { toggle: 'emergency' },
  blackout: { sequence: 'blackout' }, refuelling: { sequence: 'refuelling' },
};

export const PRESETS = {
  front: v(0, 14, 'fit', 20, 28, -30),
  above: v(-8, 72, 'fit', 20, 0, -34),
  back: v(158, 24, 'fit', 20, 26, -30),
};
export const VIEW_LABELS = {
  front: [['overviewContainment', 'Containment'], ['overviewTurbine', 'Turbine building'], ['overviewAux', 'Auxiliary building'], ['overviewControl', 'Control building'], ['overviewTower', 'Cooling tower'], ['overviewIntake', 'River intake']],
  above: [['overviewContainment', 'Containment'], ['overviewTurbine', 'Turbine building'], ['overviewAux', 'Auxiliary building'], ['towerBasin', 'Cooling tower'], ['overviewYard', 'Switchyard'], ['river', 'River'], ['dryCasks', 'Dry casks']],
  back: [['towerShell', 'Cooling tower'], ['circPump', 'Circulating pumps'], ['tanks', 'Refuelling water tank'], ['serviceBuilding', 'Offices and workshops'], ['fireTanks', 'Fire water'], ['breakers', 'Switchyard']],
};

export const LAYERS = [
  { id: 'shield', label: 'Shield building', parts: ['shield'] },
  { id: 'vessel', label: 'Steel containment vessel and deck', parts: ['vessel'] },
  { id: 'ice', label: 'Ice condenser', parts: ['iceCondenser', 'accumulator'] },
  { id: 'crane', label: 'Crane wall and polar crane', parts: ['polarCrane'] },
  { id: 'loops', label: 'Steam generators, pumps and pipes', parts: ['steamGen', 'rcp', 'loops', 'pressurizer'] },
  { id: 'auxiliary', label: 'Auxiliary building walls and floors', parts: ['auxBuilding'] },
  { id: 'vault', label: 'Valve vault walls', parts: ['valveVault'] },
  { id: 'hall', label: 'Turbine building and crane', parts: ['turbineBuilding', 'turbineCrane'] },
  { id: 'control', label: 'Control and diesel building walls', parts: ['controlBuilding', 'dieselBuilding'] },
  { id: 'tower', label: 'Cooling tower', parts: ['towerShell', 'towerFill', 'towerBasin'] },
  { id: 'yard', label: 'Switchyard and lines', parts: ['breakers', 'busbars', 'pylon'] },
  { id: 'river', label: 'River', parts: ['river'] },
  { id: 'fence', label: 'Fence', parts: ['fence'] },
];
