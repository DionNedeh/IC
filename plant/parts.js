// Everything in the whole-plant model that can be identified, in id order. Each
// vertex carries the id of its part, so a click can be resolved to one of these.
// `area` groups them in the parts list and names the file that builds them.

export const AREAS = {
  reactor: 'Containment and reactor',
  fuel: 'Fuel',
  waste: 'Waste and ventilation',
  auxiliary: 'Auxiliary and safety systems',
  turbine: 'Steam and turbine',
  electrical: 'Electricity and control',
  site: 'Cooling and the site',
};

const byArea = {
  reactor: [
    ['shield', 'Shield building'], ['vessel', 'Steel containment vessel'], ['iceCondenser', 'Ice condenser'],
    ['reactorVessel', 'Reactor vessel'], ['internals', 'Reactor internals'], ['core', 'Core and fuel assemblies'],
    ['controlRods', 'Control rods'], ['crdm', 'Control rod drives'], ['steamGen', 'Steam generators'],
    ['rcp', 'Reactor coolant pumps'], ['loops', 'Reactor coolant piping'], ['pressurizer', 'Pressurizer'],
    ['accumulator', 'Cold-leg accumulators'], ['cavity', 'Refuelling cavity'], ['refuelMachine', 'Refuelling machine'],
    ['polarCrane', 'Polar crane'],
  ],
  fuel: [
    ['transferTube', 'Fuel transfer tube'], ['fuelPool', 'Spent fuel pool'], ['fuelRacks', 'Fuel storage racks'],
    ['poolBridge', 'Fuel handling bridge'], ['poolCooling', 'Pool cooling system'], ['newFuel', 'New fuel storage'],
    ['caskCrane', 'Cask handling crane'], ['transferCask', 'Transfer cask'], ['dryCasks', 'Dry storage casks'],
  ],
  waste: [
    ['gasTanks', 'Waste gas decay tanks'], ['wasteTanks', 'Liquid waste tanks'], ['wasteTreatment', 'Liquid waste treatment'],
    ['wasteDrums', 'Solid waste packages'], ['airFilters', 'Ventilation filters and fans'], ['plantVent', 'Plant vent'],
  ],
  auxiliary: [
    ['auxBuilding', 'Auxiliary building'], ['chargingPump', 'Charging pumps'], ['volumeTank', 'Volume control tank'],
    ['purification', 'Purification demineralizers'], ['boricTank', 'Boric acid tanks'], ['letdownHx', 'Letdown heat exchangers'],
    ['rhrPump', 'Residual heat removal pumps'], ['rhrHx', 'Residual heat exchangers'], ['siPump', 'Safety injection pumps'],
    ['sprayPump', 'Containment spray pumps'], ['ccwPump', 'Component cooling pumps'], ['ccwHx', 'Component cooling heat exchangers'],
    ['ccwSurge', 'Component cooling surge tanks'], ['afwMotor', 'Motor-driven auxiliary feedwater pumps'],
    ['afwTurbine', 'Steam-driven auxiliary feedwater pump'], ['rwst', 'Refuelling water storage tank'], ['cst', 'Condensate storage tank'],
  ],
  turbine: [
    ['valveVault', 'Main steam valve vault'], ['isolationValve', 'Main steam isolation valves'], ['safetyValve', 'Steam safety and relief valves'],
    ['steamLine', 'Main steam lines'], ['stopValve', 'Turbine stop and control valves'], ['hpTurbine', 'High-pressure turbine'],
    ['msr', 'Moisture separator reheaters'], ['lpTurbine', 'Low-pressure turbines'], ['turbineBuilding', 'Turbine building'],
    ['pedestal', 'Turbine pedestal'], ['turbineCrane', 'Turbine hall crane'], ['condenser', 'Main condenser'],
    ['vacuumPump', 'Condenser vacuum pumps'], ['steamDump', 'Steam dump valves'], ['condensatePump', 'Condensate pumps'],
    ['polisher', 'Condensate polishers'], ['lpHeater', 'Low-pressure feedwater heaters'], ['feedPump', 'Main feedwater pumps'],
    ['hpHeater', 'High-pressure feedwater heaters'], ['feedLine', 'Main feedwater lines'], ['lubeOil', 'Turbine oil system'],
  ],
  electrical: [
    ['generator', 'Main generator'], ['exciter', 'Exciter'], ['phaseBus', 'Isolated phase bus'],
    ['mainTransformer', 'Main transformers'], ['unitTransformer', 'Unit auxiliary transformer'], ['startupTransformer', 'Startup transformer'],
    ['breakers', 'Switchyard breakers'], ['busbars', 'Switchyard buses'], ['pylon', 'Transmission lines'],
    ['switchgear', 'Safety switchgear'], ['batteries', 'Station batteries'], ['inverters', 'Chargers and inverters'],
    ['cableRoom', 'Cable spreading room'], ['controlBuilding', 'Control building'], ['controlRoom', 'Control room'],
    ['protection', 'Reactor protection cabinets'], ['tripBreakers', 'Reactor trip breakers'], ['dieselBuilding', 'Diesel generator building'],
    ['diesel', 'Emergency diesel generators'], ['dieselFuel', 'Diesel fuel tanks'],
  ],
  site: [
    ['towerShell', 'Cooling tower'], ['towerFill', 'Cooling tower fill'], ['towerBasin', 'Cooling tower basin'],
    ['circPump', 'Circulating water pumps'], ['circPipe', 'Circulating water conduits'], ['intake', 'River intake station'],
    ['screens', 'Travelling screens'], ['servicePump', 'Essential service water pumps'], ['river', 'River'],
    ['discharge', 'Discharge diffuser'], ['fence', 'Protected area boundary'], ['gatehouse', 'Gatehouse'],
    ['metTower', 'Meteorological tower'], ['flexBuilding', 'FLEX equipment building'], ['firePump', 'Fire water system'],
    ['serviceBuilding', 'Service building'], ['auxBoiler', 'Auxiliary boiler'], ['person', 'Scale figures'],
  ],
};

export const PARTS = [['none', ''], ...Object.values(byArea).flat()];
export const PART_ID = Object.fromEntries(PARTS.map(([key], i) => [key, i]));
export const PART_AREA = Object.fromEntries(Object.entries(byArea).flatMap(([area, list]) => list.map(([key]) => [key, area])));
