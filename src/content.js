// Tour copy, camera stops, callouts and part descriptions. The documents they
// draw on are listed in sources.js. Figures vary by unit and by licence
// amendment, so treat them as approximate. Angles are degrees, distances metres.

import { ANCHORS, DIM } from './plant.js';
import { polar, DEG } from './math.js';
import { PERIOD } from './flow.js';
import { SOURCES } from './sources.js';
import { useSources } from './cite.js';

useSources(SOURCES); // what a citation such as 'cook-ufsar:21' refers to on this page

export const STOPS = [
  {
    id: 'overview',
    title: 'Ice condenser containment',
    body: [
      'A 300° ring of borated ice surrounds the reactor. If a coolant pipe breaks, steam must pass through the ice to reach the upper compartment. Most of it condenses on the way.',
      'Absorbing energy in the ice allows roughly half the volume and about a quarter of the design pressure of a conventional large dry containment.',
    ],
    figures: [['1,944', 'ice baskets'], ['24', 'bays'], ['1.9–2.4M lb', 'minimum ice, by plant']],
    sources: ['sts-ice', 'nureg-1150', 'b-54', 'sandia-overview'],
    links: [['plant/', 'Tour the whole power plant around it']],
    view: { az: 21, el: 15, dist: 'fit', target: [0, 26.5, 0] },
    callouts: [
      ['iceBed', 'Ice bed'],
      ['shield', 'Shield building'],
      ['vessel', 'Steel vessel'],
      ['craneWall', 'Crane wall'],
      ['upper', 'Upper compartment'],
      ['lower', 'Lower compartment'],
      ['person', 'Scale figure'],
    ],
  },
  {
    id: 'shells',
    title: 'Walls within walls',
    body: [
      'The outer building is a concrete shield. Inside it stands a separate steel vessel, which is what holds the pressure and keeps leaks in. The gap between them is the annulus. Further in, the concrete crane wall carries the polar crane and forms the inner side of the ring of ice.',
      'After an accident, fans hold the annulus slightly below atmospheric pressure, so whatever seeps through the steel is drawn through filters before it leaves by the vent stack. D.C. Cook is built differently: one concrete building lined with steel, and no annulus.',
    ],
    figures: [['3', 'nested walls'], ['1⅜ to ½ in', 'steel, bottom to dome, Sequoyah']],
    sources: ['nureg-1150', 'mcguire-bases', 'sequoyah-its', 'cook-ufsar'],
    view: { az: 62, el: 14, dist: 92, target: [8, 24, 4] },
    callouts: [
      ['shield', 'Shield building'],
      ['vessel', 'Steel vessel'],
      ['craneWall', 'Crane wall'],
      ['iceBed', 'Ice bed'],
      ['crane', 'Polar crane'],
    ],
  },
  {
    id: 'compartments',
    title: 'One way through',
    body: [
      'A divider barrier separates the lower compartment, which holds the reactor coolant system, from the upper compartment, a large and mostly empty expansion volume. The barrier is the operating deck, the crane wall, the walls of the refuelling canal, and the enclosures that box in the tops of the steam generators and the pressurizer.',
      'The only significant path between the two is the ice condenser. Steam released below has to push through the ice to get above, which is the whole idea of the design.',
    ],
    figures: [['3', 'compartments: lower, ice, upper'], ['3', 'sets of doors in the path']],
    sources: ['cook-ufsar', 'mcguire-ufsar', 'sts-ice'],
    view: { az: 16, el: 24, dist: 'fit', target: [0, 24, 0] },
    callouts: [
      ['deck', 'Divider deck'],
      ['sgEnclosure', 'Steam generator enclosure'],
      ['craneWall', 'Crane wall'],
      ['dome', 'Upper compartment'],
      ['lower', 'Lower compartment'],
      ['iceBed', 'Ice condenser'],
    ],
  },
  {
    id: 'rcs',
    title: 'Where the steam would come from',
    body: [
      'Four coolant loops circle the reactor vessel. In each, a pump drives water at about 2,250 psi (15.5 MPa) through the core and on through a steam generator. The water enters the core near 555 °F (290 °C) and leaves near 617 °F (325 °C), and the pressurizer keeps it from boiling.',
      'A break in one of these pipes lets that water flash to steam in the lower compartment. That is the main accident the ice is sized for. A broken steam line inside the building is the other.',
    ],
    figures: [['4', 'coolant loops'], ['≈ 2,250 psi', 'operating pressure (15.5 MPa)'], ['≈ 3,400 MW', 'of heat, as designed']],
    sources: ['wtsm-rcs', 'catawba-ufsar', 'catawba-table', 'mcguire-ufsar', 'pwr-primer'],
    view: { az: 5, el: 17, dist: 52, target: [0, 8.5, 1.0] },
    callouts: [
      ['reactor', 'Reactor vessel'],
      ['crdm', 'Control rod drives'],
      ['hotLeg', 'Hot leg'],
      ['rcp', 'Reactor coolant pump'],
      ['steamGen', 'Steam generator'],
      ['sump', 'Containment sump'],
    ],
  },
  {
    id: 'bed',
    title: 'The ice bed',
    body: [
      'Each bay holds 81 columns of perforated steel baskets, roughly 12 in (0.3 m) across and 48 ft (14.6 m) tall, packed with flake ice frozen from a sodium tetraborate solution. Lattice frames every 6 ft (1.8 m) keep the columns aligned and leave flow passages between them.',
      'The perforations expose a very large ice surface to passing steam. The borate keeps the meltwater borated for cooling the core, and alkaline, which helps hold radioactive iodine in the sump water.',
    ],
    figures: [['81', 'baskets per bay'], ['48 ft', 'basket height'], ['≤ 27 °F', 'bed temperature limit']],
    sources: ['mcguire-ufsar', 'cook-ufsar', 'sts-ice'],
    view: { az: 47, el: 6, dist: 54, target: polar(15.2, 44 * DEG, 22.0) },
    callouts: [
      ['iceBed', 'Ice baskets'],
      ['latticeFrame', 'Lattice frame'],
      ['midDeck', 'Intermediate deck'],
      ['lowerPlenum', 'Lower plenum'],
    ],
  },
  {
    id: 'doors',
    toggle: 'inletDoors',
    title: 'Lower inlet doors',
    body: [
      'Twenty-four pairs of insulated doors in the crane wall separate the warm lower compartment from the ice. They are designed to swing open on a pressure difference of only about one pound per square foot (48 Pa), so even a small break opens a path into the bed.',
      'Just inside, turning vanes redirect the incoming flow upward. Meltwater leaves through floor drains, and in a large break through the open doors as well, on its way to the containment sump.',
    ],
    figures: [['48', 'doors in 24 pairs'], ['≈ 1 lb/ft²', 'to open']],
    sources: ['mcguire-ufsar', 'catawba-ufsar', 'cook-ufsar'],
    view: { az: 45, el: 6, dist: 20, target: polar(14.6, 43 * DEG, 12.3) },
    callouts: [
      ['lowerDoor', 'Lower inlet doors'],
      ['vane', 'Turning vane'],
      ['accumulator', 'Accumulator'],
    ],
  },
  {
    id: 'plenum',
    toggle: 'deckDoors',
    title: 'The decks above the ice',
    body: [
      'Two more sets of doors close off the top of the bed. The intermediate deck is a floor of light, hinged, insulated panels lying across the baskets. McGuire has 192 of them, and crews walk on them to reach the equipment above.',
      'Over the plenum, the cold space that holds this equipment, the top deck is not rigid at all. It is made of flexible insulated blankets lying on a grating, each fastened along one edge so that a rush of air throws it open. Day to day, both decks keep warm, damp air away from the ice.',
    ],
    figures: [['192', 'intermediate deck doors, McGuire'], ['1 in', 'thick top deck blankets']],
    sources: ['mcguire-ufsar', 'cook-ufsar', 'cook-bases'],
    view: { az: 41, el: 8, dist: 19, target: polar(15.0, 39 * DEG, 32.2) },
    callouts: [
      ['topDeck', 'Top deck'],
      ['midDeck', 'Intermediate deck doors'],
      ['ahu', 'Air handling unit'],
    ],
  },
  {
    id: 'cold',
    title: 'Keeping it frozen',
    body: [
      'About thirty air handling units in the plenum, the space above the ice, chill the air and blow it down through ducts inside the hollow wall panels. It never blows over the ice itself, because moving air would slowly carry the ice away as vapour. The units are cooled by glycol, the base of car antifreeze, sent at about −5 °F (−21 °C) from chillers outside the containment.',
      'None of this is needed in an accident; it only keeps the ice ready. If every chiller and fan stopped, the insulation at McGuire is designed to hold off melting for at least seven days.',
    ],
    figures: [['10–20 °F', 'normal bed temperature'], ['50%', 'glycol in the coolant'], ['7 days', 'designed margin with no cooling']],
    sources: ['mcguire-ufsar', 'catawba-ufsar', 'cook-ufsar'],
    view: { az: 24, el: 5, dist: 19, target: polar(15.4, 41 * DEG, 32.6) },
    callouts: [
      ['ahu', 'Air handling unit'],
      ['glycol', 'Glycol headers'],
      ['wallPanel', 'Hollow wall panels'],
      ['iceTop', 'Top of the ice bed'],
    ],
  },
  {
    id: 'upkeep',
    title: 'Looking after the ice',
    body: [
      'Even well below freezing, ice slowly turns to vapour and settles again as frost where it is not wanted. So plants weigh baskets, top up the ice, inspect the flow passages and pull on the doors to a schedule set by the operating licence.',
      'Fresh ice is chopped to flakes and blown in through pipes on a stream of cold air. A small bridge crane runs round the space above the ice on two curved rails to reach the baskets. It is parked outside while the reactor is running.',
    ],
    figures: [['12 h', 'between temperature checks'], ['18 months', 'between ice weighings']],
    sources: ['sts-ice', 'mcguire-ufsar', 'cook-bases', 'tstf-ice-mass'],
    view: { az: 30, el: 13, dist: 15, target: polar(15.2, 42 * DEG, 31.2) },
    callouts: [
      ['bridgeCrane', 'Bridge crane'],
      ['midDeck', 'Intermediate deck doors'],
      ['iceTop', 'Ice baskets'],
    ],
  },
  {
    id: 'sequence',
    title: 'When a pipe breaks',
    body: ['An illustrative run of the first moments of a loss-of-coolant accident. Timing is compressed and the flow is schematic; this is not a simulation. Play it, drag the slider, or pick a step. The handbook chapter sets it against the calculated times.'],
    steps: [
      'Steam floods the lower compartment.',
      'Pressure pushes the lower inlet doors open.',
      'Steam rises through the bed and condenses on the ice.',
      'Air and leftover vapour lift the deck doors into the upper compartment.',
      'Meltwater, which has been draining all along, collects in the sump. After about two to ten minutes, depending on the plant, air return fans begin moving air from the upper compartment back to the lower one, so it rises through the ice again.',
    ],
    sequence: 'pipeBreak',
    sources: ['sts-ice', 'mcguire-ufsar', 'cook-bases'],
    view: { az: 25, el: 12, dist: 'fit', target: [0, 26.5, 0] },
    callouts: [
      ['breakPoint', 'Break in a coolant loop'],
      ['iceBed', 'Condensation'],
      ['upper', 'Upper compartment'],
    ],
  },
  {
    id: 'longterm',
    title: 'After the ice',
    body: [
      'The ice takes the first surge and goes on absorbing the reactor’s leftover heat until it has melted, between one hour and a little over two into the worst cases the plants calculate. From then on the sprays under the dome carry the load, with water collected in the sump and cooled. At D.C. Cook, Sequoyah and Watts Bar the sprays also run from the start, drawing first on a storage tank.',
      'Air return fans start after a delay and move air from the upper compartment back down to the lower one, so that it rises through the ice again.',
      'The spray and air paths are schematic. Timing is compressed.',
    ],
    toggle: 'cooling',
    figures: [['≈ 2–10 min', 'fan start delay, by plant'], ['2', 'air return fans']],
    sources: ['wbn1-ice-2001', 'cook1-ch14', 'wtsm-spray', 'cook-bases', 'catawba-ufsar'],
    view: { az: -14, el: 33, dist: 'fit', target: [0, 24, 0] },
    callouts: [
      ['spray', 'Spray headers'],
      ['airFan', 'Air return fan'],
      ['sump', 'Containment sump'],
      ['rwst', 'Water storage tank'],
    ],
  },
  {
    id: 'hydrogen',
    title: 'Burning hydrogen on purpose',
    body: [
      'If a core overheated, the metal tubes that hold the fuel would react with steam and give off hydrogen. That happened at Three Mile Island in 1979, and the hydrogen burned inside a much stronger building than this one.',
      'So U.S. rules require ice condenser plants to cope with the hydrogen from 75 percent of that metal. The answer is igniters: electric heaters, spread through every part of the building, that light the hydrogen while there is still only a little of it. The ice helps, because it takes out the steam that would otherwise smother the flame.',
    ],
    figures: [['70', 'igniters, McGuire and Catawba'], ['1,700 °F', 'igniter surface (930 °C)'], ['75%', 'of the metal, the amount to cope with']],
    sources: ['mcguire-bases', 'mcguire-ufsar', 'nureg-1150', 'gi-189-closure', 'cfr-50-44'],
    view: { az: 32, el: 24, dist: 66, target: [0, 24, 3] },
    callouts: [
      ['igniterUpper', 'Igniter, upper compartment'],
      ['igniterPlenum', 'Igniter above the ice'],
      ['iceBed', 'Steam condenses here'],
    ],
  },
  {
    id: 'tradeoffs',
    title: 'What the ice buys, and costs',
    body: [
      'Design pressure is about 11–15 psig (pounds per square inch above the air outside), against roughly 47–60 psig for a large dry containment. The space inside is about 1.2 million ft³ (34,000 m³) instead of 2 to 2.6 million (57,000 to 74,000 m³). The price is upkeep: refrigeration, ice weighing and door testing for the life of the plant. A smaller building also concentrates hydrogen sooner, which is why it needs the igniters.',
      'Ten U.S. units at five sites use the design: D.C. Cook, Sequoyah, McGuire, Catawba and Watts Bar. So do both units at Loviisa in Finland. Two more in Japan, Ohi 1 and 2, used it too. Their owner decided in 2017 to close them.',
    ],
    figures: [['≈ 11–15 psig', 'design pressure'], ['10', 'U.S. units, 5 sites']],
    sources: ['nureg-1150', 'wtsm-containment', 'sequoyah-ser', 'issue-189', 'nrc-units', 'loviisa', 'ohi'],
    links: [['plant/', 'Go on to the whole power plant']],
    view: { az: 12, el: 48, dist: 'fit', target: [0, 25, 0] },
    callouts: [
      ['topDeck', 'Top deck over the ice'],
      ['crane', 'Polar crane'],
      ['sgEnclosure', 'Steam generator enclosure'],
      ['refuel', 'Refuelling machine'],
      ['glycolRiser', 'Glycol lines'],
      ['valveRoom', 'Main steam valve room'],
    ],
  },
];

/**
 * Pipe-break sequence timeline, in seconds of (compressed) sequence time.
 * STEP_STARTS[i] is when step i becomes the current one; STEP_SEEK[i] is where
 * choosing that step moves the playhead, a moment into it.
 */
export const STEP_STARTS = [0, 1.4, 2.8, 5.6, PERIOD];
export const STEP_SEEK = [0.3, 1.7, 3.6, 6.2, PERIOD + 0.6];
export const SEQUENCE_LENGTH = 12;

// Most label anchors share their part key. Compartment labels describe
// spaces and deliberately have no selection target.
export const LABEL_PARTS = {
  iceBed: 'basket', deck: 'divider', hotLeg: 'rcsPipe', sgEnclosure: 'enclosure',
  crane: 'polarCrane', glycolRiser: 'glycol', iceTop: 'basket', igniterUpper: 'igniter', igniterPlenum: 'igniter',
  breakPoint: 'rcsPipe',
};

export const VIEW_LABELS = {
  front: [['crane', 'Polar crane'], ['iceBed', 'Ice baskets'], ['steamGen', 'Steam generator'], ['reactor', 'Reactor vessel'], ['rwst', 'Water storage tank']],
  above: [['shield', 'Shield building'], ['crane', 'Polar crane'], ['topDeck', 'Top deck'], ['crdm', 'Control rod drives'], ['rwst', 'Water storage tank']],
  exterior: [['stack', 'Vent stack'], ['hatch', 'Equipment hatch'], ['glycolRiser', 'Glycol lines'], ['chiller', 'Glycol chillers'], ['rwst', 'Water storage tank'], ['valveRoom', 'Steam valve room']],
};

/** One or two sentences for every identifiable part, keyed as in plant.js PARTS. */
export const PART_INFO = {
  basemat: 'The reinforced concrete slab the whole building stands on. The containment vessel and the interior concrete are anchored to it.',
  shield: 'A reinforced concrete cylinder and dome around the steel vessel. It shields against radiation and protects the vessel from weather and impacts. After an accident, fans hold the annulus between the two slightly below atmospheric pressure and pass what they draw out through filters, so leakage is collected. At Sequoyah and Watts Bar the annulus is kept below atmospheric pressure in normal running too. D.C. Cook is built differently: a single steel-lined concrete containment with no separate shell or annulus.',
  vessel: 'A free-standing welded steel shell that forms the leak-tight boundary. At Sequoyah the cylinder tapers from 1⅜ in (35 mm) at the bottom to ½ in (13 mm) where it meets the dome; it is drawn thicker here so it can be seen. Because the ice absorbs most of the energy, it is designed for only about 11–15 psig (75–105 kPa), counted from the pressure of the air outside. D.C. Cook has a steel lining on concrete instead.',
  spray: 'Rings of pipe (headers) under the dome with rows of nozzles. They spray cool water into the upper compartment to hold pressure and temperature down. At D.C. Cook, Sequoyah and Watts Bar they start automatically and work alongside the ice; at McGuire and Catawba they are started later. Once the ice has melted they do the job alone. D.C. Cook has sprays in the lower compartment as well.',
  craneWall: 'A thick concrete cylinder inside the vessel. It is the inner wall of the ice condenser, carries the polar crane on its top, and forms part of the divider barrier between the two compartments. The lower inlet doors are set into it.',
  divider: 'The operating deck. With the crane wall and the equipment enclosures it separates the lower compartment from the upper one, so that very little steam from a break can bypass the ice.',
  cavity: 'The primary shield wall around the reactor vessel. Above it is the refuelling cavity, which is flooded during refuelling so fuel can be moved under water.',
  iceFloor: 'The concrete floor of the ice condenser with its hard-wearing top slab, end walls and the support walls beneath. The floor is insulated and cooled, and drains through it lead back to the lower compartment.',
  reactor: 'The reactor pressure vessel, which holds the fuel. Coolant enters through the cold-leg nozzles, passes up through the core and leaves through the hot-leg nozzles to the steam generators.',
  crdm: 'Control rod drive mechanisms on the vessel head. They hold the control rods and step them in or out of the core; in a fast shutdown (a reactor trip) the rods are released and drop in under gravity.',
  steamGen: 'One of four vertical U-tube steam generators. Hot reactor coolant flows inside thousands of tubes and boils clean water on the outside, making the steam that drives the turbine.',
  enclosure: 'Concrete enclosures around the upper parts of the steam generators and the pressurizer. They are part of the divider barrier, so a break in this equipment still vents into the lower compartment and through the ice.',
  rcp: 'A reactor coolant pump: a vertical pump with a large electric motor above it, one per loop, circulating coolant between the reactor and its steam generator.',
  rcsPipe: 'Reactor coolant piping. Each loop has a hot leg from the reactor to the steam generator, a crossover (or intermediate) leg down to the pump, and a cold leg back to the reactor. A break here is the main event the ice condenser is designed for; a steam line break inside the containment is the other.',
  pressurizer: 'The pressurizer holds the coolant system at pressure using electric heaters and a water spray, with a cushion of steam at the top, about 40 percent of its volume at full power. A pipe called the surge line connects it to one hot leg, a pipe carrying hot water out of the reactor.',
  accumulator: 'A tank of borated water under nitrogen pressure, one per loop. If system pressure falls far enough, one-way valves open and it empties by itself into the cold leg, the pipe that brings water back to the reactor, to help refill it.',
  prt: 'The pressurizer relief tank. Steam from the pressurizer relief and safety valves is piped under water here and condensed.',
  airFan: 'One of two air return fans. They start some minutes after an accident signal (about nine or ten at most plants, about five at D.C. Cook Unit 1 and two at Unit 2) and move air from the upper compartment back to the lower one, so it circulates through the ice again. The same fans, or separate hydrogen skimmer fans at McGuire and Catawba, also draw air out of dead-end rooms so hydrogen does not collect there.',
  lowerSupport: 'The steel structure of columns and beams that carries the weight of the ice baskets and leaves the space below them, the lower plenum, open for incoming flow.',
  latticeFrame: 'Steel grids every 6 ft (1.8 m) up the bed, with their support columns. They hold the basket columns in line and resist sideways loads while leaving flow passages between baskets.',
  wallPanel: 'Insulated panels lining the ice condenser, with air ducts built in. Chilled air flows down the duct next to the ice and back up the outer one, so heat leaking in from the crane wall and the vessel is carried away before it reaches the ice.',
  vane: 'Curved turning vanes just inside the lower inlet doors, part of the lower support structure. They turn the incoming flow from horizontal to vertical and spread it across the bottom of the bed.',
  ahu: 'An air handling unit in the upper plenum, the space above the ice: fans and cooling coils fed with chilled glycol (antifreeze). Together the units, about thirty to a containment, keep the ice bed well below freezing.',
  glycol: 'The main supply and return pipes (headers) for the chilled glycol, an antifreeze mixture, that cools the air handling units. The chillers themselves are outside the containment.',
  drain: 'A floor drain from the ice condenser to the lower compartment, kept shut by a hinged flap until water pushes it open. Meltwater leaves this way, and in a large break through the open inlet doors too, and ends up in the containment sump.',
  basket: 'Ice baskets: perforated steel cylinders about 12 in (0.3 m) across, coupled end to end into columns 48 ft (14.6 m) tall and filled with flake ice made from a borated solution. There are 81 columns in each of 24 bays, 1,944 in all; this model shows the 20 bays behind the cut.',
  lowerDoor: 'Lower inlet doors, in pairs, with their frame. Insulated and normally closed, they swing open on a very small pressure difference to let steam and air into the bottom of the ice bed.',
  midDeck: 'Intermediate deck doors and their beams. These light hinged panels lie across the top of the baskets and lift when flow comes up through the bed.',
  topDeck: 'The top deck: flexible insulated blanket panels, with their beams, that roof the space above the ice (the upper plenum). They lift to release air into the upper compartment and otherwise keep warm, moist air off the ice.',
  bridgeCrane: 'A small bridge crane on circular rails in the space above the ice. It is used while the plant is shut down to reach, weigh and service the baskets and to load ice. While the reactor is running it is parked outside the ice condenser, and at D.C. Cook it now stays outside for good. It is drawn in place here so that it can be seen.',
  polarCrane: 'The polar crane, which rotates on a rail on top of the crane wall. It lifts off the reactor’s lid and inner structures during refuelling and handles heavy equipment.',
  hatch: 'The equipment hatch: a large opening, about 20 ft (6 m) across, closed by a bolted cover, for moving major components in and out while the plant is shut down. In a steel-shell plant it passes through both walls.',
  airlock: 'A personnel airlock with two interlocked doors, so people can enter and leave without opening the containment to the outside.',
  stack: 'The unit vent stack on the outside of the shield building, which discharges filtered ventilation air at height.',
  steamLine: 'A main steam line, carrying steam from the top of a steam generator out of the containment to the turbine. The routing here is simplified, and the two front lines stop at the cutaway.',
  igniter: 'A hydrogen igniter. These electric heaters are spread through the compartments and the space above the ice, and are hot enough to light hydrogen on contact. Operators switch them on early in an accident, so that any hydrogen burns at low concentration as it appears and cannot accumulate.',
  sump: 'The containment sump, the low point where meltwater and spilled coolant collect to be pumped back for long-term cooling and spray. Large strainers keep debris out of the suction pipes. Its position varies: at Catawba it lies outside the crane wall and the water reaches it through openings, and McGuire has strainers on both sides of that wall.',
  refuel: 'The refuelling machine: a bridge that travels over the flooded cavity and carries a mast for lifting fuel assemblies, the bundles of fuel rods, in and out of the reactor.',
  cableTray: 'Cable trays carrying power and instrument cables around the inside of the crane wall.',
  person: 'A figure 5 ft 11 in (1.8 m) tall, placed for scale. Most of these places are kept clear while the reactor is running, though at D.C. Cook the space above the ice can be entered for inspection.',
  rwst: 'The refuelling water storage tank, a large outdoor tank of borated water. It feeds the emergency core cooling pumps at first, and at D.C. Cook, Sequoyah and Watts Bar the containment sprays too. When it runs low, the pumps switch to recirculating water from the sump. McGuire and Catawba keep this water for the core and run the sprays from the sump only.',
  chiller: 'Glycol chiller packages and the supply and return lines that carry chilled glycol up to the air handling units in the ice condenser. They are drawn outdoors here so they can be seen; the refrigeration plant is outside the containment in any case.',
  recombiner: 'An electric hydrogen recombiner. It heats the air passing through it so that hydrogen and oxygen combine into water, a slow way of removing hydrogen alongside the igniters. A 2003 rule change removed the requirement to have them.',
  valveRoom: 'A concrete room outside the containment where a main steam line emerges. It houses the valve that can shut that line off (the isolation valve) and its safety valves, which vent through the stacks on its roof.',
  meltwater: 'Meltwater and condensed steam collecting on the lower compartment floor during the pipe-break sequence. It drains to the containment sump, from where it is pumped back for cooling and spray.',
};

/**
 * Where the camera goes to show each part, keyed as in plant.js PARTS and in
 * the same form as a tour stop's view. Of a part that occurs several times it
 * shows one. tests/views.test.mjs draws every view and fails if the part is
 * hidden, tiny or off to one side, so these follow the model when it changes.
 */
export const PART_VIEWS = {
  basemat: { az: 21, el: 35, dist: 'fit', target: [0, 2, 0] },
  shield: { az: 118, el: 18, dist: 'fit', target: [0, 26.5, 0] },
  vessel: { az: 40, el: 10, dist: 112, target: [5, 27, 2] },
  spray: { az: 0, el: 4, dist: 42, target: [0, 45, -8] },
  craneWall: { az: 34, el: 12, dist: 80, target: polar(12.4, -25 * DEG, 18) },
  divider: { az: 0, el: 52, dist: 46, target: [0, 15, 0] },
  cavity: { az: 0, el: 6, dist: 42, target: [0, 8.5, 0] },
  iceFloor: { az: 38, el: 22, dist: 30, target: polar(15, 40 * DEG, 10.5) },
  reactor: { az: 0, el: 5, dist: 40, target: [0, 7, 0] },
  crdm: { az: 0, el: 22, dist: 14, target: [0, 13, 0] },
  steamGen: { az: -24, el: 5, dist: 62, target: polar(7.6, 44 * DEG, 13) },
  enclosure: { az: -30, el: 42, dist: 40, target: polar(8.3, 140 * DEG, 21) },
  rcp: { az: -48, el: 24, dist: 17, target: polar(8.6, 98 * DEG, 9) },
  rcsPipe: { az: -24, el: 5, dist: 18, target: polar(5.8, 61 * DEG, 4.7) },
  pressurizer: { az: 0, el: 20, dist: 23, target: polar(7.2, 172 * DEG, 17) },
  accumulator: { az: 12, el: 6, dist: 34, target: polar(15.1, 38 * DEG, 4.5) },
  prt: { az: 12, el: 5, dist: 13, target: polar(10.2, 160 * DEG, 2.7) },
  airFan: { az: -20, el: 52, dist: 13, target: polar(10.1, 163 * DEG, 16.1) },
  lowerSupport: { az: 24, el: 4, dist: 22, target: polar(15, 40 * DEG, 12.9) },
  latticeFrame: { az: 46, el: 8, dist: 24, target: polar(16.5, 50 * DEG, 22) },
  wallPanel: { az: 20, el: 6, dist: 24, target: polar(15.4, 40 * DEG, 32) },
  vane: { az: 36, el: 20, dist: 12, target: polar(14, 40 * DEG, 11.6) },
  ahu: { az: 14, el: 5, dist: 17, target: polar(15.4, 43.75 * DEG, 33) },
  glycol: { az: 50, el: 2, dist: 12, target: polar(15.4, 34 * DEG, 33.5) },
  drain: { az: 24, el: 10, dist: 26, target: polar(13.2, 44 * DEG, 5) },
  basket: { az: 47, el: 6, dist: 44, target: polar(15.2, 44 * DEG, 22.3) },
  lowerDoor: { az: 45, el: 6, dist: 19, target: polar(13.6, 44 * DEG, 12.4) },
  midDeck: { az: 24, el: 14, dist: 17, target: polar(15.2, 44 * DEG, 30.1) },
  topDeck: { az: 14, el: 42, dist: 44, target: polar(15.2, 50 * DEG, 34.4) },
  bridgeCrane: { az: 14, el: 12, dist: 12, target: polar(15.2, 43.75 * DEG, 31.4) },
  polarCrane: { az: 14, el: 26, dist: 64, target: [0, 34, 0] },
  hatch: { az: 170, el: 12, dist: 44, target: polar(22, 176 * DEG, 14.5) },
  airlock: { az: 152, el: 6, dist: 19, target: polar(20.5, 162 * DEG, 17.2) },
  stack: { az: -150, el: 8, dist: 118, target: polar(18, -152 * DEG, 28) },
  steamLine: { az: -48, el: 10, dist: 34, target: polar(9.6, 48 * DEG, 22) },
  igniter: { az: 60, el: 10, dist: 9, target: polar(11.8, -40 * DEG, 28) },
  sump: { az: 12, el: 38, dist: 13, target: polar(9.6, 13 * DEG, 0.6) },
  refuel: { az: 14, el: 48, dist: 27, target: [0, 16.4, -0.5] },
  cableTray: { az: 60, el: 52, dist: 22, target: polar(11, 180 * DEG, 21.3) },
  person: { az: 48, el: 5, dist: 9, target: polar(15.9, 41 * DEG, 11.4) },
  rwst: { az: 84, el: 12, dist: 52, target: polar(28.4, 100 * DEG, 5) },
  chiller: { az: 132, el: 14, dist: 34, target: polar(27.5, 120 * DEG, 1) },
  recombiner: { az: -80, el: 22, dist: 15, target: polar(9.9, 90 * DEG, 16.4) },
  meltwater: { az: 14, el: 26, dist: 42, target: [0, 1, 3] },
  valveRoom: { az: 150, el: 20, dist: 50, target: polar(24.2, 137 * DEG, 6.3) },
};

/**
 * Layers that can be switched off to see inside. Each lists the parts (keys
 * from plant.js PARTS) it hides; a part belongs to at most one layer.
 */
export const LAYERS = [
  { id: 'shield', label: 'Shield building', parts: ['shield', 'stack', 'hatch', 'airlock'] },
  { id: 'vessel', label: 'Steel containment vessel', parts: ['vessel', 'spray'] },
  { id: 'concrete', label: 'Crane wall, decks and enclosures', parts: ['craneWall', 'divider', 'enclosure', 'cableTray', 'igniter'] },
  { id: 'baskets', label: 'Ice baskets', parts: ['basket'] },
  { id: 'iceStructure', label: 'Ice condenser structure', parts: ['latticeFrame', 'lowerSupport', 'wallPanel', 'vane', 'midDeck', 'topDeck', 'ahu', 'glycol', 'bridgeCrane', 'lowerDoor', 'drain'] },
  { id: 'crane', label: 'Polar crane', parts: ['polarCrane'] },
  { id: 'outdoor', label: 'Outdoor tank, chillers and valve rooms', parts: ['rwst', 'chiller', 'valveRoom'] },
];

export const NOTE = 'For fun and education only, not an authoritative source. Representative model: dimensions are approximate and thin steel is thickened for legibility.';

/**
 * Shown on a card every time the page is opened, and at the top of the Sources
 * panel. README.md carries the same advisory.
 */
export const ADVISORY = 'This cutaway is for fun and for education only. It is not an established or authoritative information source, and it must not be used for engineering, safety, operational or regulatory purposes. Every effort has been made to keep it accurate and to trace its figures to the public documents listed under Sources, but it is a simplified, representative model of no specific plant, the figures vary from unit to unit, and it may contain mistakes. Where accuracy matters, go to the sources.';

export { ANCHORS, DIM, SOURCES };
