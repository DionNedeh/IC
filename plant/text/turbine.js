// Text on the steam side and the turbine hall, and the plant as a whole: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  valveVault: 'The concrete room just outside the containment where the main steam lines come out. It holds the valves that can shut the steam off, the spring-loaded safety valves and the relief valves that can let steam out to the sky. Plants give it different names. Watts Bar calls it a steam valve room, and McGuire and Catawba call it a doghouse.',
  isolationValve: 'Main steam isolation valves, one in each steam line, just outside the containment. They stand open while the plant runs. If a steam pipe breaks they shut within seconds, so that one break cannot empty all four steam generators. At Watts Bar compressed air holds them open and springs close them.',
  safetyValve: 'Spring-loaded valves on each main steam line that open by themselves if the pressure climbs too high, with one controllable relief valve beside them. They let steam escape to the air above the plant. The relief valve can also be opened on purpose, to carry heat away when the condenser is out of action.',
  steamLine: 'Four large pipes that carry steam from the steam generators, out through the containment wall and across to the turbine. The lines are joined on the way, so that pressure evens out between them. The steam in them is saturated, which means that it is at the same temperature as boiling water under the same pressure.',
  stopValve: 'Two sets of valves in front of the high-pressure turbine. The stop valves slam closed to cut off the steam when the turbine has to be stopped. The control valves next to them set how much steam gets through, and so how much power the turbine makes. High-pressure fluid opens them, and springs shut them.',
  hpTurbine: 'The high-pressure turbine, the first that the steam meets. The steam pushes round one row of blades after another and flows out towards both ends. This turbine shares a single shaft with the low-pressure turbines and the generator. By the time the steam leaves, it is cooler and part of it has turned back to water.',
  msr: 'Moisture separator reheaters: long steel drums between the high-pressure and low-pressure turbines. Steam arrives cooled and damp. Angled metal panels take the water out of it, and tubes filled with hotter steam warm it again. The low-pressure turbines then get dry steam, which wears their blades less and makes the plant more efficient.',
  lpTurbine: 'Three low-pressure turbines on the same shaft take the dried steam and draw more work out of it. The steam expands into the near vacuum of the condenser, taking up more and more room as it goes. That is why each row of blades is taller, and each wheel wider, than the one before it.',
  turbineBuilding: 'The hall that houses the turbine, the condenser and most of the pumps and heaters of the steam side. The training manual describes it as not safety related. Catawba’s safety report says the same thing another way: no equipment essential to the safety of the plant stands in its turbine building.',
  pedestal: 'The massive concrete table on which the turbine and the generator stand. It has a foundation of its own and carries their weight down to the ground. The floors of the hall are kept from bracing against it sideways, so that the vibration of the machine does not spread into the rest of the building.',
  turbineCrane: 'An overhead bridge crane for the heavy loads of the turbine hall. At Peach Bottom, a boiling water plant, the steel frame of the building carries two of them. At D.C. Cook the main crane’s larger hook is rated at 240 tons, and none of the cranes in the turbine room passes over equipment needed to shut the reactors down.',
  condenser: 'A huge box under the low-pressure turbines, filled with tens of thousands of thin tubes. Cooling water flows inside the tubes, and the spent steam turns back to water on the outside. That leaves a near vacuum, which lets the turbine take more energy out of the steam. The water collects in the hotwell at the bottom.',
  vacuumPump: 'Machines that draw out the air and other gases that get into the condenser. Steam turns to water there, but air does not. If it were left, it would blanket the tubes and spoil the vacuum. Some plants use motor-driven pumps for the job, and others use jets of steam that drag the air along.',
  steamDump: 'Valves that send steam past the turbine and straight into the condenser. They open when the turbine suddenly needs less steam than the reactor is making. The spare heat then goes into the cooling water, until the power of the reactor has come down to match what the turbine can use.',
  condensatePump: 'Upright pumps that draw water out of the hotwell, at the bottom of the condenser, and start it on its way back to the steam generators. They push it through the first of the heaters. At Watts Bar and McGuire two more sets of pumps follow, so that the pressure is raised in three steps.',
  polisher: 'Tanks that clean the condensate, the water made from spent steam. Inside are filters coated with a layer of resin. The filters catch solid particles, and the resin takes out what is dissolved by swapping it for other ions, or charged atoms. Clean water keeps dirt and salts from building up in the steam generators.',
  lpHeater: 'Low-pressure feedwater heaters. They warm the water on its way back to the steam generators, using steam drawn from the low-pressure turbines before it has finished its run. The water flows inside tubes and the steam condenses on the outside. The training manual reckons that preheating the water makes its plant about 15 percent more efficient.',
  feedPump: 'The main feedwater pumps, which drive water into the steam generators against the pressure of the steam inside. Each is turned by a small steam turbine of its own, so its speed can be varied. In the training manual’s plant each of the two can move up to 19,800 gallons (75,000 L) of water a minute.',
  hpHeater: 'High-pressure feedwater heaters, the last ones on the way back. They stand beyond the main feedwater pumps, so the water in their tubes is under high pressure. Steam from the high-pressure turbine warms it to about 440 °F (227 °C) in the training manual’s plant, and the reactor has that much less heating to do.',
  feedLine: 'The pipes that carry the heated water into the containment, one to each steam generator. A regulating valve on each line opens or closes a little at a time, to keep the water in its steam generator at the right level. Another valve just beyond it can cut the flow off altogether.',
  lubeOil: 'The tank, pumps and coolers that supply oil to the bearings of the turbine and generator. A pump on the turbine’s own shaft does the work at full speed, and pumps driven by motors take over when the shaft slows down. Cooling water carries away the heat that the oil picks up.',
};

export const DETAIL = {
  valveVault: {
    specs: [
      ['Foundation walls, Watts Bar', '4 ft (1.2 m) thick', ['wbn-valve-room@3.8.5-3']],
      ['They reach down, Watts Bar', '39 ft (11.9 m), to solid rock', ['wbn-valve-room@3.8.5-3']],
      ['Gap to reactor building', '2 in (5 cm) at Watts Bar', ['wbn-valve-room@3.8.5-3']],
      ['Safety valves inside, Catawba', '20, five on each steam line', ['catawba-ch10@10.3-1']],
    ],
    more: [
      ['Sized for a burst pipe', 'Watts Bar’s north steam valve room had to be designed against being tipped over. Its foundation walls are sized for the worst that could happen at once: pressure inside the room from a broken steam pipe, the push of the jet from the break, and the strongest earthquake that the plant is designed to shut down safely after. The walls resist by bearing against the ground on either side.', ['wbn-valve-room@3.8.5-6']],
      ['Next door, but not joined', 'The room stands beside Watts Bar’s reactor building without touching it. A strip of fibreglass 2 in (5 cm) thick separates the foundations. Four walls run north to south, one wall running east to west ties them together, and the closed cells between them are filled with loose crushed stone.', ['wbn-valve-room@3.8.5-3']],
      ['Pipes on a short leash', 'McGuire puts its isolation valves as close to the containment as it can and builds reinforced concrete round them. The valves and pipes inside are held by restraints. If a steam pipe broke there, the escaping steam could make the loose end lash about. Engineers call this pipe whip, and the restraints are there to prevent the damage that it would do.', ['mcguire-ch10@10.3-2']],
    ],
    related: ['isolationValve', 'safetyValve', 'steamLine', 'steamGen', 'afwTurbine'],
    read: 'turbine',
  },
  isolationValve: {
    specs: [
      ['Closing time, training manual', 'within 5 seconds of the signal', ['wtsm-steam@7.1-7']],
      ['Closing time, Watts Bar', 'within 6 seconds', ['wbn-ch10@10.3-3']],
      ['Closing time, Catawba', '8 seconds or less', ['catawba-ch10@10.3-2']],
      ['Size, Watts Bar', '32 in (0.81 m)', ['wbn-ch10@10.3-3']],
      ['Size, training manual', '28 in (0.71 m)', ['wtsm-steam@7.1-7']],
    ],
    more: [
      ['Held open by air, shut by springs', 'Watts Bar’s valves need air pressure to stay open and close by the force of a spring. A valve built like this needs no motor and no power to do its safety job. Take away the air and it shuts. In the training manual’s plant, a small tank of compressed air can keep each valve open for 15 minutes after the main air supply is lost.', ['wbn-ch10@10.3-3', 'wtsm-steam@7.1-7']],
      ['A half-second pause', 'In the training manual’s plant a relay holds the closing signal back for half a second. If the signal clears in that time, the valves do not close. A real break keeps the signal there, and the steam is cut off within five seconds. The signs that can set it off include high steam flow in at least two of the four lines and high pressure in the containment.', ['wtsm-steam@7.1-7']],
      ['Four lines that must not empty together', 'The four steam lines are joined together before they reach the turbine. Without isolation valves, a break past that point would drain all four steam generators at once. With them, a break upstream of a valve costs the steam of one. A one-way valve on each line stands guard in case a break on that side comes together with an isolation valve that fails to shut.', ['wtsm-steam@7.1-2', 'wtsm-steam@7.1-7', 'wtsm-steam@7.1-8']],
    ],
    related: ['valveVault', 'steamLine', 'safetyValve', 'steamGen', 'stopValve'],
    read: 'turbine',
  },
  safetyValve: {
    specs: [
      ['Safety valves, Watts Bar', 'five for each steam generator', ['wbn-ch10@10.3-1']],
      ['Open at, training manual', '1,170–1,230 psig (8.1–8.5 MPa)', ['wtsm-steam@7.1-6']],
      ['Combined flow, training manual', '109% of full-power steam flow', ['wtsm-steam@7.1-6']],
      ['Relief valve, training manual', 'opens at 1,125 psig (7.8 MPa)', ['wtsm-steam@7.1-5']],
      ['All relief valves, McGuire', 'at least 10% of full steam flow', ['mcguire-ch10@10.3-2']],
    ],
    more: [
      ['One after another', 'The five valves on each line of the training manual’s plant are set to open at five different pressures. A small rise lifts one of them, and a larger rise brings in more. With all 20 open they can pass 16.5 million lb (7,470 tonnes) of steam an hour. That is a little more than the steam generators make at full power.', ['wtsm-steam@7.1-6']],
      ['Big enough, but not too big', 'A valve that stuck open would be a problem of its own, because escaping steam cools the reactor system. So Watts Bar sets an upper limit as well. No single safety valve or relief valve may pass more than 970,000 lb (440 tonnes) of steam an hour at 1,185 psig (8.2 MPa), a pressure counted from that of the air outside.', ['wbn-ch10@10.3-2', 'wtsm-steam@7.1-4']],
      ['The relief valve goes first', 'The training manual’s plant sets its relief valves lower than the safety valves, so that they lift before them. Operators can also work them from the control room. If the condenser cannot take steam, this is how they cool the plant down: water boils in the steam generators and the steam is let go. The exhaust stacks reach about 13 ft (4 m) above the roof of the turbine building.', ['wtsm-steam@7.1-5', 'wtsm-steam@7.1-6']],
    ],
    related: ['valveVault', 'isolationValve', 'steamGen', 'steamDump', 'afwMotor'],
    read: 'safety',
  },
  steamLine: {
    specs: [
      ['Steam flow, training manual', '15.07 million lb/h (1,900 kg/s)', ['wtsm-steam@7.1-1']],
      ['Pressure, training manual', '895 psig (6.2 MPa)', ['wtsm-steam@7.1-1']],
      ['Steam at Watts Bar', '542.9 °F (284 °C), 986 psia (6.8 MPa)', ['wbn-ch10@10.1-3']],
      ['Pipe size, training manual', '28 in (0.71 m)', ['wtsm-steam@7.1-1']],
      ['Joining pipe, McGuire', '48 in (1.2 m)', ['mcguire-ch10@10.3-1']],
    ],
    more: [
      ['A throat that limits a leak', 'Close to each steam generator the steam passes through a narrow throat, called a flow restrictor. In normal running it hardly slows the steam, and the small drop in pressure across it shows how much is flowing. If the pipe broke further on, the throat would hold the escape to 9.68 million lb (4,390 tonnes) an hour in the training manual’s plant. That is about two and a half times the normal flow in one line.', ['wtsm-steam@7.1-4', 'wtsm-steam@7.1-1']],
      ['Why a steam leak matters to the reactor', 'Steam that rushes out takes heat with it, so a broken steam line would chill the reactor’s own water. In a reactor of this type colder water speeds up the chain reaction, which nobody wants just then. Holding back the flow slows the cooling. It also lowers the force on the broken pipe, so that it is less likely to whip about.', ['wtsm-steam@7.1-4']],
      ['A branch for the backup pump', 'Not all the steam goes to the main turbine. In the training manual’s plant each line has a small branch, taken off ahead of the isolation valve, that can drive the steam-powered auxiliary feedwater pump. Four supplies make it dependable. At Watts Bar two of the four lines have such a branch.', ['wtsm-steam@7.1-1', 'wtsm-steam@7.1-3', 'wbn-ch10@10.3-2']],
    ],
    related: ['steamGen', 'valveVault', 'isolationValve', 'stopValve', 'afwTurbine'],
    read: 'turbine',
  },
  stopValve: {
    specs: [
      ['Stop valves shut in, Catawba', '0.12 seconds', ['catawba-ch10-tables@Table 10-3']],
      ['Control valves shut in, Catawba', '0.19 seconds', ['catawba-ch10-tables@Table 10-3']],
      ['Number, Catawba', 'four of each', ['catawba-ch10@10.2-1']],
      ['Size, training manual', '28 in (0.71 m) each', ['wtsm-ge-turbine@7.4-2', 'wtsm-ge-turbine@7.4-3']],
    ],
    more: [
      ['Let go, and it shuts', 'The control system uses fluid at high pressure to open the steam valves and hold them in place. To stop the turbine it drains the fluid out of them, and springs close the valves. No motor has to start. McGuire’s fluid is a phosphate ester, a liquid that resists fire, which is a useful property next to hot steam pipes.', ['wtsm-ehc@11.3-2', 'wtsm-ehc@11.3-3', 'mcguire-ch10@10.2-2']],
      ['Exercised on purpose', 'A valve that stands open for months still has to work when it is called on. Watts Bar tests its main turbine valves after each start-up and about every six months. They are also taken apart for inspection from time to time, the first time within 39 months of running for the valves in front of the high-pressure turbine. In the training manual’s plant power is brought down to about 75 percent for the test.', ['wbn-ch10@10.2-12', 'wtsm-ehc@11.3-3']],
      ['Two doors in a row', 'Either set of valves could stop the steam without the other. At Watts Bar each stop valve is paired with a control valve. When the turbine trips, meaning that it is shut down automatically, both sets close. The training manual gives the reason: closing the control valves as well is a second, independent way of cutting off the steam.', ['wbn-ch10@10.2-15', 'wtsm-ge-turbine@7.4-3']],
    ],
    related: ['steamLine', 'hpTurbine', 'steamDump', 'lubeOil', 'protection'],
    read: 'turbine',
  },
  hpTurbine: {
    specs: [
      ['Stages, training manual', 'six in each direction', ['wtsm-ge-turbine@7.4-2']],
      ['Steam in, Watts Bar', '985 psia (6.8 MPa), 0.39% water', ['wbn-ch10@10.2-1']],
      ['Steam out, training manual', '370 °F (188 °C), 12% water', ['wtsm-ge-turbine@7.4-11']],
      ['Speed, Watts Bar', '1,800 turns a minute', ['wbn-ch10@10.1-3']],
    ],
    more: [
      ['A fifth of the steam leaves early', 'About one fifth of the steam that enters this turbine at full power is drawn off part way through, in the training manual’s plant. It has three jobs to do elsewhere. It carries off moisture, it warms the water on its way back to the steam generators, and it reheats the steam that goes on to the low-pressure turbines.', ['wtsm-ge-turbine@7.4-2']],
      ['From a crawl to full speed', 'A turbine this size is not simply switched on. In the training manual’s plant it is rolled from about one turn a minute, the speed of the turning gear that keeps it moving when it is idle. The valves are opened by degrees until it reaches 1,700, and then 1,800. That is the speed at which the generator matches the 60 cycles a second of the grid.', ['wtsm-ehc@11.3-6', 'wtsm-ehc@11.3-7', 'wtsm-ehc@11.3-1']],
      ['Damp by the time it leaves', 'At Watts Bar at least 99.75 percent of what leaves a steam generator is steam, and the rest is water carried along with it. In the training manual’s plant the steam that comes out of the high-pressure turbine is 12 percent water. Droplets wear away turbine blades, so the next stop is a drier.', ['wbn-ch10@10.1-3', 'wtsm-ge-turbine@7.4-11']],
    ],
    related: ['stopValve', 'msr', 'lpTurbine', 'pedestal', 'hpHeater'],
    read: 'turbine',
  },
  msr: {
    specs: [
      ['Size, training manual', '74 ft (22.6 m) long, 12 ft (3.7 m) wide', ['wtsm-ge-turbine@7.4-11']],
      ['Size, Watts Bar', '51 ft 8¼ in (15.8 m) long', ['wbn-ch10@10.1-4']],
      ['How many, training manual', 'two', ['wtsm-ge-turbine@7.4-2']],
      ['How many, Watts Bar', 'six', ['wbn-ch10@10.1-4']],
      ['Steam in and out, manual', '370 to 504 °F (188 to 262 °C)', ['wtsm-ge-turbine@7.4-11']],
    ],
    more: [
      ['Water cannot take the corners', 'The damp steam enters at the bottom and has to find its way between panels folded into a zigzag, called chevrons. They make it change direction sharply. Steam can do that, but the heavier drops of water cannot, and they end up on the metal. The water runs down to the base of the drum and is drained away.', ['wtsm-ge-turbine@7.4-11']],
      ['Steam heated by steam', 'Above the panels lie two bundles of tubes. The first is fed with steam tapped from the high-pressure turbine, and the second with fresh steam from the main steam lines. In the training manual’s plant each first-stage bundle has 690 tubes, 1 in (25 mm) across, with straight runs of 58 ft (17.7 m).', ['wtsm-msr@11.4-1', 'wtsm-ge-turbine@7.4-12']],
      ['An hour to warm up', 'The low-pressure turbines have to be warmed with care. When the training manual’s plant starts up from cold, the operators leave the second bundle of tubes until power has reached 35 percent. They then press a button marked RAMP, and the valves that feed fresh steam to the tubes open little by little over an hour.', ['wtsm-msr@11.4-1']],
    ],
    related: ['hpTurbine', 'lpTurbine', 'hpHeater', 'feedPump'],
    read: 'turbine',
  },
  lpTurbine: {
    specs: [
      ['How many, training manual', 'three, each with steam both ways', ['wtsm-ge-turbine@7.4-1', 'wtsm-ge-turbine@7.4-3']],
      ['Last blades, training manual', '38 in (0.97 m) long', ['wtsm-ge-turbine@7.4-3']],
      ['Last blades, Watts Bar', '46 in (1.17 m) long', ['wbn-ch10@10.2-1']],
      ['Steam drawn off, manual', 'about a quarter', ['wtsm-ge-turbine@7.4-3']],
    ],
    more: [
      ['Discs that are meant to burst', 'The casing round the last blades is built for a near vacuum, not for pressure. If steam backed up under the turbine, something would have to give. Each exhaust hood at Watts Bar has four thin discs that burst at about 5 psi (34 kPa) above the pressure outside. The AP1000, a newer Westinghouse design, has them for the same reason: to keep the pressure in the casing from rising too far.', ['wbn-ch10@10.2-5', 'ap1000-ch10@10.2-16']],
      ['Rotors made in one piece', 'Some older low-pressure rotors were built from separate discs fitted tightly onto a shaft. NRC staff found that in Westinghouse turbines, cracks helped along by corrosion were the likelier way for one to fail at normal speed. Turbines without fitted discs were thought much less likely to throw out fragments. McGuire has since replaced its low-pressure rotors with ones described as fully integral.', ['gi-a37', 'mcguire-ch10@10.2-5']],
      ['Seven stages to a near vacuum', 'In the training manual’s plant each of these turbines has seven stages of blades in each direction, and most of the steam does work in all of them. The last blades are 38 in (0.97 m) long. The spent steam then drops into the condenser below, where it turns back to water.', ['wtsm-ge-turbine@7.4-3']],
    ],
    related: ['msr', 'condenser', 'generator', 'pedestal', 'lpHeater'],
    read: 'turbine',
  },
  turbineBuilding: {
    specs: [
      ['Plan, Peach Bottom', '600 × 150 ft (183 × 46 m), for two units', ['peach-bottom-ch12@12.2-3']],
      ['Walls, Peach Bottom', 'concrete below, metal siding above', ['peach-bottom-ch12@12.2-3']],
      ['Shielding, Catawba', 'none needed for the turbine', ['catawba-ch10@10.2-11']],
      ['Room for flood water, Catawba', '2.17 million ft³ (61,400 m³)', ['catawba-ch10@10.4-11']],
    ],
    more: [
      ['A place where people can walk about', 'The water that touches the fuel stays in a loop of its own, so the steam here carries little or no radioactive material. Catawba needs no shielding round its turbine, and people can reach the machinery at any time in normal running. Radioactivity could get in only through a leaking steam generator tube. Gas drawn from the condenser is monitored for signs of that.', ['pwr-primer@4-20', 'catawba-ch10@10.2-11']],
      ['Room for all the cooling water', 'Huge pipes bring cooling water into this building, so Catawba’s designers asked what would happen if the systems of both its units failed together and drained into the turbine and service buildings. The water would come to 2,069,000 ft³ (58,600 m³). The two buildings have room for 2,169,000 ft³, so they could hold it all.', ['catawba-ch10@10.4-11']],
      ['Concrete below, metal above', 'Peach Bottom, a boiling water plant, has a turbine building 600 ft (183 m) long that serves two units. Its outer walls are concrete up to the operating floor, the main working level of the hall. Above that comes a band of precast concrete panels 20 ft (6 m) high, and then metal siding. Steel frames hold up the whole of the upper part.', ['peach-bottom-ch12@12.2-3']],
    ],
    related: ['pedestal', 'turbineCrane', 'condenser', 'lpTurbine', 'auxBuilding'],
    read: 'turbine',
  },
  pedestal: {
    specs: [
      ['Length and width, Peach Bottom', '225 × 42 ft (69 × 13 m)', ['peach-bottom-ch12@12.2-3']],
      ['Height, Peach Bottom', '50 ft (15 m)', ['peach-bottom-ch12@12.2-3']],
      ['Stands on, Peach Bottom', 'a concrete mat on rock', ['peach-bottom-ch12@12.2-4']],
    ],
    more: [
      ['Kept at arm’s length', 'At Peach Bottom, a boiling water plant, the pedestal helps to hold up the floors around it. They rest on it for their weight only. Sideways there is a break between the two. The plant’s report gives two reasons: it leaves room for movement, and it stops the vibration of the turbine and generator from passing into the floors next to them.', ['peach-bottom-ch12@12.2-3']],
      ['A deck on springs', 'The AP1000, a newer Westinghouse design, goes a step further. The deck that carries its turbine and generator sits on springs. They isolate the machine from the rest of the structure when it is running, so that its vibration is kept to itself. A solid block of concrete is not the only way to give a big machine a quiet footing.', ['ap1000-ch10@10.2-2']],
    ],
    related: ['hpTurbine', 'lpTurbine', 'generator', 'turbineBuilding', 'condenser'],
    read: 'turbine',
  },
  turbineCrane: {
    specs: [
      ['Main crane, D.C. Cook', '240 and 50 ton hooks (218 and 45 tonnes)', ['cook-heavy-loads@item 2.1.2(a)']],
      ['Two smaller cranes, D.C. Cook', '10 and 4 tons (9 and 3.6 tonnes)', ['cook-heavy-loads@item 2.1.2(a)']],
      ['Cranes, Peach Bottom', 'two of 115 tons (104 tonnes) each', ['peach-bottom-ch12@12.2-3']],
    ],
    more: [
      ['Kept clear of what matters', 'In 1980 the U.S. regulator asked D.C. Cook’s owners to look at every crane from which something heavy could fall and damage safety equipment. Their answer of 1982 deals with the turbine room in a few lines. None of its cranes passes over anything needed to shut the reactors down or to remove the heat that they go on making afterwards.', ['cook-heavy-loads@item 2.1.1', 'cook-heavy-loads@item 2.1.2(a)']],
      ['When a lift goes wrong', 'In 2001 the turbine building crane at San Onofre Unit 3 was lifting a mobile crane that weighed about 37.5 tons (34 tonnes). The slings failed and it fell about 40 ft (12 m) to the floor. The material used to pad the slings was not good enough. An NRC survey found that in later years 70 to 80 percent of reported crane problems came down to how people did the work.', ['nureg-1774@25', 'nureg-1774@15', 'nureg-1774@xi']],
    ],
    related: ['turbineBuilding', 'lpTurbine', 'generator', 'polarCrane'],
    read: 'turbine',
  },
  condenser: {
    specs: [
      ['Tubes, Watts Bar', '27,410, each 114 ft 8½ in (35 m) long', ['wbn-ch10@10.1-6']],
      ['Tube surface, Watts Bar', '824,000 ft² (76,600 m²)', ['wbn-ch10@10.1-6']],
      ['Heat carried away, Watts Bar', '7.789 billion Btu/h (2,280 MW)', ['wbn-ch10@10.4-1']],
      ['Pressure inside, Watts Bar', '1.92–3.75 in Hg (6.5–12.7 kPa)', ['wbn-ch10@10.4-1']],
      ['Hotwell, Watts Bar', '56,000 gal (212,000 L)', ['wbn-ch10@10.1-6']],
    ],
    more: [
      ['Six hundred miles of tube', 'Laid end to end, the tubes in one Watts Bar condenser would stretch for nearly 600 miles (about 960 km). They are made of a kind of stainless steel called Sea-Cure. The condenser in the training manual uses about 60,000 titanium tubes instead, which it calls virtually impervious to corrosion.', ['wbn-ch10@10.1-6', 'wbn-ch10@10.4-4', 'wtsm-feedwater@7.2-7']],
      ['A trace of salt gives it away', 'Only a thin tube wall separates cooling water from the very pure water of the steam side. Watts Bar watches for leaks by measuring how well the condensate conducts electricity, at nine sampling points. Dissolved salts raise the reading, so a rise can mean that cooling water is getting in. The condenser is split into two sections, and one can be shut off if it leaks while the plant runs on the other.', ['wbn-ch10@10.4-3', 'wbn-ch10@10.4-4']],
      ['A few minutes in hand', 'The hotwell is also a buffer, because water has to be ready for the pumps at every moment. At full power Watts Bar’s holds about three and a half minutes’ worth, D.C. Cook’s about four, Catawba’s about seven and a half and McGuire’s about eight. A separate storage tank can top it up.', ['wbn-ch10@10.4-3', 'cook-ch10@10', 'catawba-ch10@10.4-1', 'mcguire-ch10@10.4-11']],
    ],
    related: ['lpTurbine', 'vacuumPump', 'condensatePump', 'steamDump', 'circPipe'],
    read: 'heatsink',
  },
  vacuumPump: {
    specs: [
      ['Number, Watts Bar', 'three, two of them enough', ['wbn-ch10@10.4-6']],
      ['Motor, Watts Bar', '100 hp (75 kW), 514 turns a minute', ['wbn-ch10@10.1-6']],
      ['Air each removes, Watts Bar', '15 ft³ (0.42 m³) a minute', ['wbn-ch10@10.1-6']],
      ['Air ejectors, D.C. Cook', 'four sets of two-stage steam jets', ['cook-ch10@11']],
    ],
    more: [
      ['Big gulps, then sips', 'Before the plant can start, the condenser is full of air. McGuire’s big vacuum pumps clear it first, down to a pressure at which its steam jets can take over and finish the job. At Catawba the pumps are used only during start-up. Watts Bar does both jobs with one kind of pump. Each shifts 800 ft³ (22.7 m³) a minute at first and only 15 in normal running.', ['mcguire-ch10@10.4-3', 'catawba-ch10@10.4-3', 'wbn-ch10@10.4-6', 'wbn-ch10@10.1-6']],
      ['An early warning in the exhaust', 'What the pumps blow out is a good place to look for trouble somewhere else. If a tube in a steam generator starts to leak, radioactive gas from the reactor’s water passes into the steam and ends up here. So the exhaust at Watts Bar is watched by radiation monitors, which give an early sign of such a leak.', ['wbn-ch10@10.4-6']],
      ['Keeping air out in the first place', 'A shaft has to pass through the turbine casing, and air would be drawn in round it. Watts Bar feeds the seals there with steam at about 16 psia (110 kPa), just above the pressure of the air. The joint between turbine and condenser is a rubber belt, kept flooded with water, so that water would leak in and not air.', ['wbn-ch10@10.4-7', 'wbn-ch10@10.4-3']],
    ],
    related: ['condenser', 'lpTurbine', 'steamGen', 'plantVent'],
    read: 'turbine',
  },
  steamDump: {
    specs: [
      ['Valves, Watts Bar', '12', ['wbn-ch10@10.4-9']],
      ['Capacity, Watts Bar', '40% of rated turbine flow', ['wbn-ch10@10.4-8']],
      ['Fully open in, Watts Bar', 'less than 3 seconds', ['wbn-ch10@10.1-7']],
      ['Valves, D.C. Cook', 'nine', ['cook-ch10@10']],
      ['Capacity, D.C. Cook', 'about 26–39% of full steam flow', ['cook-ch10@4']],
    ],
    more: [
      ['Losing half the load in a moment', 'If the grid suddenly takes less power, the turbine needs less steam, but a reactor cannot follow at once. By itself it can handle a sudden drop of 10 percent. In most Westinghouse plants the bypass takes another 40 percent. Together they let the plant lose half of its load without shutting the reactor down.', ['wtsm-dump@11.2-1']],
      ['A soft landing for steam', 'Steam that comes straight from the steam generators could damage the condenser’s tubes if it hit them as a jet. At Watts Bar it is let in through twelve perforated pipes, 10 in (25 cm) across. They spread it over all three zones of the condenser and are designed so that no fast jet can strike the tubes.', ['wbn-ch10@10.4-3']],
      ['Only when the condenser is ready', 'The valves are locked out unless the condenser can do its job. In the training manual’s plant it must have enough vacuum, and at least one of the big cooling water pumps must be running. If the condenser is not available, Watts Bar removes the heat by letting steam out to the air through its relief or safety valves.', ['wtsm-dump@11.2-6', 'wbn-ch10@10.4-5']],
    ],
    related: ['condenser', 'steamLine', 'safetyValve', 'stopValve', 'circPump'],
    read: 'turbine',
  },
  condensatePump: {
    specs: [
      ['Pumps, training manual', 'two, with eight stages each', ['wtsm-feedwater@7.2-8']],
      ['Flow of each, training manual', '11,000 gal (41,600 L) a minute', ['wtsm-feedwater@7.2-9']],
      ['Motor, training manual', '3,950 hp (2.9 MW)', ['wtsm-feedwater@7.2-8']],
      ['Flow of each, Catawba', '12,720 gal (48,200 L) a minute', ['catawba-ch10-tables@Table 10-11, sheet 1 of 4']],
      ['Speed, Catawba', '1,180 turns a minute', ['catawba-ch10-tables@Table 10-11, sheet 1 of 4']],
    ],
    more: [
      ['Three steps up', 'McGuire raises the pressure of the water in three stages. Hotwell pumps lift it out of the condenser, booster pumps push it on through more heaters, and the main feedwater pumps do the rest. There are three hotwell pumps and three booster pumps, each able to carry half of the full flow, so one of each can stand idle.', ['mcguire-ch10@10.1-1', 'mcguire-ch10@10.4-11']],
      ['Eight pumps in one', 'Each pump in the training manual’s plant is really eight pumps on a single upright shaft, and each stage adds to the push of the one before. The total is about 477 psi (3.3 MPa), enough to raise a column of water 1,100 ft (335 m) high. The motor that turns the shaft is rated at 3,950 horsepower.', ['wtsm-feedwater@7.2-8', 'wtsm-feedwater@7.2-9']],
    ],
    related: ['condenser', 'polisher', 'lpHeater', 'feedPump', 'cst'],
    read: 'turbine',
  },
  polisher: {
    specs: [
      ['Vessels, training manual', 'eight', ['wtsm-feedwater@7.2-2']],
      ['Filters in each, manual', '420, coated with resin', ['wtsm-feedwater@7.2-2']],
      ['Flow through each, manual', '4,317 gal (16,300 L) a minute', ['wtsm-feedwater@7.2-3']],
      ['Vessels, Catawba', 'five', ['catawba-ch10@10.4-12']],
      ['Vessels, McGuire', 'four', ['mcguire-ch10@10.4-13']],
    ],
    more: [
      ['A coat that wears out', 'The resin can take up only so much. As it is used up, the water in the vessel conducts electricity better and it takes more pressure to push water through. The spent coat is then washed off. At Catawba each backwash comes to about 5,000 gal (18,900 L), of which 16 ft³ (0.45 m³) is used resin.', ['wtsm-feedwater@7.2-3', 'catawba-ch10@10.4-13']],
      ['Behind two feet of concrete', 'There is normally nothing radioactive on the steam side of Catawba. If a steam generator tube leaked, though, the polishers would catch radioactive particles and hold on to them. The five vessels and the tanks that serve them stand behind concrete block 2 ft (0.6 m) thick, and the control panel is on the other side of the wall.', ['catawba-ch10@10.2-11']],
      ['Used when needed', 'Not every plant sends its water this way all the time. At Watts Bar the normal route goes straight on to the heaters. When the water needs cleaning, the flow is turned through the polishers first, and an extra set of pumps then helps it on its way.', ['wbn-ch10@10.1-1']],
    ],
    related: ['condensatePump', 'condenser', 'lpHeater', 'steamGen'],
    read: 'turbine',
  },
  lpHeater: {
    specs: [
      ['Water warmed, training manual', '120 to 360 °F (49 to 182 °C)', ['wtsm-feedwater@7.2-4']],
      ['Inside the condenser, manual', '12 heaters, two stages', ['wtsm-feedwater@7.2-3']],
      ['Heating stages in all, McGuire', 'seven', ['mcguire-ch10@10.1-1']],
      ['Gain in efficiency, manual', 'about 15%, all heaters together', ['wtsm-feedwater@7.2-4']],
    ],
    more: [
      ['Tucked under the turbine', 'The first two stages of heaters in the training manual’s plant are inside the condenser, in the upper part of each of its three shells. They are close to the turbine that supplies their steam. The arrangement saves floor space, needs less insulation and keeps the pipes short.', ['wtsm-feedwater@7.2-7', 'wtsm-feedwater@7.2-3']],
      ['Giving up steam to gain by it', 'It may seem wasteful to take steam out of a turbine before it has finished work. In the training manual’s plant about a quarter of what enters each low-pressure turbine is drawn off. But steam that reached the condenser would give its remaining heat to the cooling water and be of no more use. Here that heat goes back into the loop.', ['wtsm-ge-turbine@7.4-3', 'wtsm-feedwater@7.2-4', 'pwr-primer@4-20']],
      ['Nothing is thrown away', 'The heating steam turns to hot water in the shells of the heaters. In the training manual’s plant this is collected in tanks and pumped forward to join the main flow. At full power it makes up about one third of all the water that arrives at the main feedwater pumps.', ['wtsm-feedwater@7.2-5', 'wtsm-feedwater@7.2-4']],
    ],
    related: ['condensatePump', 'lpTurbine', 'condenser', 'feedPump', 'hpHeater'],
    read: 'turbine',
  },
  feedPump: {
    specs: [
      ['Flow, training manual', 'up to 19,800 gal (75,000 L) a minute', ['wtsm-feedwater@7.2-9']],
      ['Pumps, Watts Bar', 'two driven by steam, one by a motor', ['wbn-ch1@Table 1.3-2, sheet 1']],
      ['Power of each, Catawba', '9,250 hp (6.9 MW)', ['catawba-ch10-tables@Table 10-11, sheet 3 of 4']],
      ['Speed, Catawba', '5,200 turns a minute', ['catawba-ch10-tables@Table 10-11, sheet 3 of 4']],
    ],
    more: [
      ['Nearly three times as fast', 'Catawba’s feedwater pumps are designed for 5,200 turns a minute, while the main turbine makes 1,800. At that speed one pump can deliver 18,040 gal (68,300 L) a minute at a pressure that would raise a column of water 2,040 ft (622 m) high. Each takes 9,250 horsepower to turn, and there are two of them.', ['catawba-ch10-tables@Table 10-11, sheet 3 of 4', 'catawba-ch10-tables@Table 10-1', 'catawba-ch10@10.2-1']],
      ['Two diets of steam', 'The small turbines that drive the pumps can run on two kinds of steam. When the training manual’s plant is starting up they are fed from the main steam lines. Later they are switched to low-pressure steam from one of the moisture separator reheaters, steam that has already done work in the high-pressure turbine.', ['wtsm-feedwater@7.2-9', 'wtsm-ge-turbine@7.4-11']],
      ['Quick to stop', 'A pump this powerful has to protect itself and the pipes. In the training manual’s plant the pumps stop by themselves if the lubricating oil runs low on pressure, if they turn too fast, or if the pressure beyond them climbs above 1,850 psig (12.8 MPa). One pump alone can support up to 70 percent of the main turbine’s load.', ['wtsm-feedwater@7.2-10', 'wtsm-feedwater@7.2-9']],
    ],
    related: ['condensatePump', 'hpHeater', 'feedLine', 'msr', 'afwMotor'],
    read: 'turbine',
  },
  hpHeater: {
    specs: [
      ['Water leaves at, manual', '440 °F (227 °C)', ['wtsm-feedwater@7.2-4']],
      ['Water leaves at, Watts Bar', '441.6 °F (228 °C)', ['wbn-ch1@Table 1.3-2, sheet 2']],
      ['Built for, training manual', '1,700 psig (11.7 MPa) in the tubes', ['wtsm-feedwater@7.2-4']],
      ['How many, training manual', 'two rows of two', ['wtsm-feedwater@7.2-4']],
    ],
    more: [
      ['The last two steps', 'In the training manual’s plant the water arrives at 360 °F (182 °C). The first of these heaters brings it to 397 °F (203 °C) and the second to 440 °F (227 °C). By then seven stages of heating have raised it by 320 °F (178 °C) since it left the condenser, and most of that heat came from steam drawn off the turbines.', ['wtsm-feedwater@7.2-4']],
      ['One row can rest', 'Heaters are arranged in parallel rows so that one can be shut off for repair. In the training manual’s plant, taking out a row of high-pressure heaters means that power must first come down to 95 percent or less. Losing a row of low-pressure heaters costs more, and the limit is then 70 percent.', ['wtsm-feedwater@7.2-4', 'wtsm-feedwater@7.2-3']],
      ['Strong tubes, thinner skin', 'The two sides of a heater live at very different pressures. In the last heaters at Catawba the tubes, which hold the water, are designed for 1,385 psig (9.5 MPa). The shell around them, which holds the steam, is designed for 500 psig (3.4 MPa). Both figures count from the pressure of the air outside.', ['catawba-ch10-tables@Table 10-11, sheet 4 of 4']],
    ],
    related: ['feedPump', 'feedLine', 'hpTurbine', 'lpHeater', 'steamGen'],
    read: 'turbine',
  },
  feedLine: {
    specs: [
      ['Shared pipe, training manual', '30 in (0.76 m)', ['wtsm-feedwater@7.2-4']],
      ['Pipe to each, training manual', '14 in (0.36 m)', ['wtsm-feedwater@7.2-5']],
      ['Level kept, training manual', '44% on the gauge, at 20% power and up', ['wtsm-sg-level@11.1-2']],
      ['Isolation valves, manual', 'shut in 16 seconds at most', ['wtsm-feedwater@7.2-10']],
    ],
    more: [
      ['A level that points the wrong way', 'The controls watch three things: the water level, the flow of steam out and the flow of water in. The level alone would mislead them. In the training manual’s plant, when the turbine takes more steam, the level rises for a short time although water is being used up faster. The controls hold back on the level at first and let the flows decide.', ['wtsm-sg-level@11.1-3']],
      ['Not too fast', 'It might seem that a safety valve should shut as fast as it can. But stopping a heavy column of water in an instant sends a violent pulse of pressure along the pipe, called water hammer. McGuire’s main feedwater isolation valves therefore take at least 4.5 seconds to close.', ['mcguire-ch10@10.4-14']],
      ['Small valves for small flows', 'A valve 14 in (0.36 m) across is too coarse to control a trickle. In the training manual’s plant each one has a 6 in (0.15 m) valve beside it. Below about 20 percent power the operators use these small ones, by hand. Above that the large valves take over.', ['wtsm-sg-level@11.1-1', 'wtsm-feedwater@7.2-5']],
    ],
    related: ['feedPump', 'hpHeater', 'steamGen', 'isolationValve', 'afwMotor'],
    read: 'turbine',
  },
  lubeOil: {
    specs: [
      ['Tank, training manual', '10,000 gal (37,900 L)', ['wtsm-ge-turbine@7.4-8']],
      ['Usual fill, training manual', '7,450 gal (28,200 L)', ['wtsm-ge-turbine@7.4-8']],
      ['Coolers, Catawba', 'two, either one enough', ['catawba-ch10@10.2-3']],
      ['Turning gear, training manual', '1.5 turns a minute', ['wtsm-ge-turbine@7.4-10']],
    ],
    more: [
      ['Several pumps, one job', 'In the training manual’s plant a pump on the turbine’s own shaft supplies the oil, but only above about 1,350 turns a minute. Another pump covers starting up and slowing down. If all normal power is lost, a third runs on direct current, so that the shaft still has oil while it coasts to a stop.', ['wtsm-ge-turbine@7.4-7', 'wtsm-ge-turbine@7.4-8']],
      ['Turned slowly while it cools', 'A hot shaft left standing still would be distorted as it cooled. So a motor takes over when the turbine has slowed down, and keeps the shaft going round at 1.5 turns a minute. Before that, oil is pumped in under the shaft at high pressure. It lifts the whole shaft by two to five thousandths of an inch (0.05 to 0.13 mm), and the motor has less to fight against.', ['wtsm-ge-turbine@7.4-9', 'wtsm-ge-turbine@7.4-10']],
      ['Pipes inside pipes', 'Oil that sprayed onto a hot steam pipe could catch fire. In the training manual’s plant, any pressurised oil pipe near hot parts runs inside a larger pipe. If the inner one breaks, the oil stays inside the outer one and drains back to the tank.', ['wtsm-ge-turbine@7.4-7']],
    ],
    related: ['lpTurbine', 'hpTurbine', 'generator', 'stopValve', 'firePump'],
    read: 'turbine',
  },
};

export const STOPS = {
  overview: {
    title: 'The whole plant',
    body: [
      'Three separate loops of water work side by side here. The first runs round inside the containment, through the reactor and back. The second turns to steam, drives the turbine and comes back as water. The third carries the leftover heat away to the tower. Heat passes from one loop to the next through the walls of metal tubes.',
      'What comes out is one turning shaft and the electricity that it makes. The containment holds the reactor. The auxiliary building has pumps, tanks and the pool for used fuel, and the turbine building has the steam machinery. The rest is there to control the plant, cool it, supply it with power and send its electricity out.',
    ],
    figures: [['3', 'separate loops of water'], ['3,411 MW', 'heat made by the reactor, Watts Bar 2'], ['1,160 MW', 'electricity sent out, Watts Bar 2']],
    sources: ['wtsm-intro', 'pwr-primer', 'wbn-ch1'],
    detail: {
      more: [
        ['What each building is for', 'The training manual sorts the buildings by what they hold. The containment has the reactor and its coolant loops. Safety equipment, and systems that may carry radioactive water, go into the auxiliary building. The control building has the control room and the batteries. All three are designed to keep working through a strong earthquake. The turbine building is not counted as a safety building, and it holds most of the steam side.', ['wtsm-intro@1.2-4']],
        ['One shaft, four turbines', 'At Watts Bar a high-pressure turbine and three low-pressure turbines stand in line on a single shaft and turn the generator directly, 1,800 times a minute. Engineers call this a tandem compound machine. The electricity leaves the generator at 24,000 volts and has to be stepped up before it can travel far.', ['wbn-ch1@1.2-7', 'wbn-ch10@10.2-1']],
        ['A real site, for comparison', 'Watts Bar has two reactors of this kind. Its safety report lists the main structures as two reactor buildings, a turbine building, an auxiliary building and a control building, among others. Two natural draft cooling towers and a place to store used fuel complete the site. Each unit is a four-loop Westinghouse design like the one drawn here.', ['wbn-ch1@1.2-14', 'wbn-ch1@1.1-1']],
      ],
      read: 'energy',
    },
  },
  energy: {
    title: 'Follow the energy',
    body: [
      'The moving colours trace the path of the energy. Orange is hot water from the reactor, in the first loop. White is the steam that it raises in the second loop, and blue is the same water on its way back. Green-blue is the cooling water of the third loop. Yellow is electricity on its way out.',
      'The motion is schematic. It shows the order and direction of things, not real speeds or amounts. About a third of the heat leaves as electricity. The rest goes into the cooling water, because the steam has to be turned back into water before it can be pumped round again.',
    ],
    figures: [['about ⅓', 'of the heat becomes electricity'], ['2,280 MW', 'heat the condenser can carry off, Watts Bar'], ['410,000 gal', 'of cooling water a minute, Watts Bar']],
    sources: ['wbn-ch1', 'wbn-ch10', 'pwr-primer'],
    detail: {
      more: [
        ['The budget at Watts Bar', 'Watts Bar’s second reactor is rated at 3,411 MW of heat, and the work of its pumps adds 16 MW more. The generator makes 1,218 MW of electricity from this. The plant uses 58 MW of that itself and sends out 1,160. The cooling water, warmed by 38 °F (21 °C) on its way through the condenser, takes nearly everything else.', ['wbn-ch1@1.1-1', 'wbn-ch10@10.4-1']],
        ['Where the heat changes hands', 'Heat crosses from loop to loop in two places. In the steam generators, water from the reactor flows inside U-shaped tubes and boils the water outside them. In the condenser it is the cooling water that flows inside the tubes, and steam turns back to water on the outside. The waters themselves are kept apart by the metal.', ['wtsm-intro@1.2-2', 'pwr-primer@4-20']],
        ['Why the first loop is orange and not white', 'The water in the reactor is hotter than 500 °F (260 °C), far above the point at which water boils in an open pan. It stays liquid because the pressurizer keeps it under high pressure. Steam forms only in the second loop, where the pressure is lower.', ['wtsm-intro@1.2-1', 'wtsm-intro@1.2-2']],
      ],
      read: 'energy',
    },
  },
  steam: {
    title: 'Steam on its way out',
    body: [
      'Steam leaves the top of each steam generator and passes through the containment wall in a pipe of its own. Just outside, all four lines run through strong concrete rooms full of valves. Some of the valves can shut the line off. Others can let steam out to the sky if the pressure climbs too high.',
      'Beyond these rooms the lines are joined together, and the steam goes on to the turbine. In the training manual’s plant more than 4,000 pounds (1,900 kg) of it arrives every second. The last valves on its path decide how much the turbine gets, and can cut it off in a fraction of a second.',
    ],
    figures: [['895 psig', 'steam pressure, training manual (6.2 MPa)'], ['20', 'safety valves, five on each line'], ['0.12 s', 'for a stop valve to shut, Catawba']],
    sources: ['wtsm-steam', 'mcguire-ch10', 'catawba-ch10', 'catawba-ch10-tables'],
    detail: {
      more: [
        ['A valve room or a doghouse', 'Watts Bar has steam valve rooms next to its reactor building. McGuire and Catawba call theirs doghouses. At McGuire the isolation valves sit as close to the containment as possible, inside reinforced concrete, and the pipes are held so that a broken one could not whip about and do damage. The safety valves at Catawba are in the doghouses too.', ['wbn-valve-room@3.8.5-3', 'mcguire-ch10@10.3-2', 'catawba-ch10@10.3-1']],
        ['Three ways to use the steam', 'The training manual gives the main steam system three purposes. It carries steam to the turbine and to other machinery. It protects the steam generators from too much pressure. And it provides several different ways to get rid of the heat that a reactor goes on making after it has been shut down.', ['wtsm-steam@7.1-1']],
        ['Small valves to warm the pipes', 'Steam at full pressure is not let into cold pipes all at once. In the training manual’s plant each big isolation valve has a 3 in (76 mm) valve beside it. When the steam system is started up, these small ones warm the pipes beyond and even out the pressure before the big valves are opened.', ['wtsm-steam@7.1-1', 'wtsm-steam@7.1-8']],
      ],
      read: 'turbine',
    },
  },
  turbine: {
    title: 'The turbine hall',
    body: [
      'Steam enters the high-pressure turbine first. It comes out cooler and damp, so it is dried and reheated in long drums beside the machine. Then it goes through three low-pressure turbines and down into the condenser. All four turbines and the generator turn on one line of shafts, 1,800 times a minute.',
      'The shaft points at the containment for a reason. If a turbine wheel ever burst, the pieces would fly out mostly sideways. With the machine standing end-on to the reactor, they would miss it. Around the turbine are the heaters, pumps and oil tanks that keep it and the steam loop going.',
    ],
    figures: [['1,800', 'turns a minute'], ['46 in', 'last blades, Watts Bar (1.17 m)'], ['1,241 MW', 'rated output, Watts Bar 2']],
    sources: ['wbn-ch10', 'wtsm-ge-turbine', 'rg-1115', 'mcguire-ch10'],
    detail: {
      more: [
        ['Clear of the danger zone', 'The U.S. regulator’s guide says that fragments thrown straight out would land mostly within 25 degrees either side of the wheels. A plant with nothing essential in that zone is said to have a favourable turbine orientation. McGuire names the way its turbines are turned as one of its protections. The designers of the AP1000, a newer Westinghouse plant, say that a fragment would leave their turbine at a right angle to the safety buildings.', ['rg-1115@4', 'mcguire-ch10@10.2-5', 'ap1000-ch10@10.2-1']],
        ['Never quite at rest', 'When the turbine is stopped, a motor keeps the shaft turning at about 1.5 turns a minute in the training manual’s plant. A hot shaft that stood still would be distorted. Oil pumped in from below at high pressure lifts it by a few thousandths of an inch, so that the motor can move it.', ['wtsm-ge-turbine@7.4-9', 'wtsm-ge-turbine@7.4-10']],
        ['A hall without shielding', 'The steam comes from water that never touches the fuel. Catawba’s report says that there are no radioactive contaminants in the turbine and its steam equipment in normal running, that no shielding is needed, and that people can work there at any time.', ['catawba-ch10@10.2-11']],
      ],
      read: 'turbine',
    },
  },
  condenser: {
    title: 'Back to water',
    body: [
      'Spent steam falls from the turbines into the condenser and meets tens of thousands of cold tubes. It turns back to water at once and leaves a near vacuum behind. The vacuum matters, because the lower the pressure under the turbine, the more energy the steam gives up before it gets there.',
      'Air leaks in and has to be drawn out all the time, or it would blanket the tubes. The water gathers in the hotwell below, ready for the pumps. If the turbine stops suddenly, valves can send steam straight in here from the steam generators while the reactor is brought down.',
    ],
    figures: [['27,410', 'tubes, Watts Bar'], ['1.92 in Hg', 'lowest pressure, Watts Bar (6.5 kPa)'], ['3½ min', 'of water in the hotwell, Watts Bar']],
    sources: ['wbn-ch10', 'wtsm-feedwater', 'wtsm-dump', 'pwr-primer'],
    detail: {
      more: [
        ['How empty is it?', 'Air pushes on everything around us with a pressure of about 30 inches of mercury, the height of the column it can hold up. In the lowest of the three pressure zones of Watts Bar’s condenser there is less than 2. At Catawba an alarm sounds if the pressure rises to 5 inches, and at 7.5 the turbine is shut down automatically.', ['wbn-ch10@10.4-1', 'catawba-ch10@10.4-2']],
        ['Heat enough to notice', 'Watts Bar’s condenser is designed to take away 7.789 billion Btu an hour, or about 2,280 MW. To do it, 410,000 gallons (1.55 million L) of water a minute pass through the tubes, and come out 38 °F (21 °C) warmer than they went in.', ['wbn-ch10@10.4-1']],
        ['Oxygen out, too', 'The condenser also takes dissolved gas out of the water, because oxygen would corrode the pipes and steam generators. Watts Bar’s is designed to leave no more than 0.005 cubic centimetres of oxygen in a litre of water, at any load. Air that got in would undo this, so the shaft seals and the joint below the turbine are arranged to keep it out.', ['wbn-ch10@10.4-3', 'wbn-ch10@10.4-7', 'wbn-ch10@10.3-5']],
      ],
      read: 'heatsink',
    },
  },
  feedwater: {
    title: 'The way back',
    body: [
      'The steam is water again, but it is only warm and at almost no pressure. To get back into a steam generator it has to be pushed harder than the steam in there pushes out, and it should arrive hot. Sets of pumps raise its pressure in steps, and heaters between them raise its temperature.',
      'The heaters are fed with steam tapped from the turbines. In the training manual’s plant the water goes from 120 °F to 440 °F (49 °C to 227 °C) in seven stages. It may be cleaned on the way. At the end a valve on each line lets in just enough to keep the steam generator at the right level.',
    ],
    figures: [['7', 'stages of heating, training manual'], ['440 °F', 'on arrival, training manual (227 °C)'], ['about 15%', 'gained in efficiency by preheating']],
    sources: ['wtsm-feedwater', 'mcguire-ch10', 'wtsm-sg-level', 'wbn-ch10'],
    detail: {
      more: [
        ['A small power station inside the big one', 'Each main feedwater pump at Catawba takes 9,250 horsepower (6.9 MW) and is driven by a steam turbine of its own. Two run together. Each is designed to move 18,040 gallons (68,300 L) of water a minute at 5,200 turns a minute.', ['catawba-ch10-tables@Table 10-11, sheet 3 of 4', 'catawba-ch10-tables@Table 10-1']],
        ['Why keep it so clean', 'Water boils away in a steam generator, but what was dissolved in it stays behind. So even slight dirt builds up. In the training manual’s plant some of the water is drawn off to carry the dirt out, which is called blowdown. Polishers clean the water on its way back, and chemicals remove oxygen and keep the water from turning acid.', ['wtsm-feedwater@7.2-5', 'wtsm-feedwater@7.2-6']],
        ['Three signals, one valve', 'The valve on each line follows three measurements: the water level, the steam going out and the water coming in. The training manual’s plant aims to hold the level at 44 percent on the gauge whenever the reactor is above 20 percent power.', ['wtsm-sg-level@11.1-2', 'wtsm-sg-level@11.1-3']],
      ],
      read: 'turbine',
    },
  },
};

export const CHAPTERS = [
  {
    id: 'energy',
    title: 'From heat to a light switch',
    lead: 'A nuclear power station is a way of boiling water. Everything after that, from the steam pipes to the wires on the pylons, turns heat into motion and motion into electricity. This chapter follows the energy and counts how much of it reaches you.',
    blocks: [
      { p: 'Inside the reactor, uranium atoms split. This is called fission, and it gives off heat, which warms the water flowing past the fuel. In a plant of the kind drawn here that water never boils. The pressurizer holds it at such a high pressure that it stays liquid even above 500 °F (260 °C). Its job is to carry heat to the steam generators, where other water boils to make the steam that spins the turbine.', cite: ['eia-plants', 'wtsm-intro@1.2-1', 'wtsm-intro@1.2-2'] },
      { h: 'Three loops that never mix' },
      {
        list: [
          ['The first loop is the reactor’s own water. It goes round through the reactor and the steam generators, and all of it is inside the containment.', ['wtsm-intro@1.2-1', 'wtsm-intro@1.2-4']],
          ['The second loop is the steam side. Water boils in the steam generators, drives the turbine, turns back to water in the condenser and is pumped round again. At Watts Bar the way back takes three stages of pumping and seven stages of heating.', ['wtsm-intro@1.2-2', 'pwr-primer@4-2', 'wbn-ch1@1.2-7']],
          ['The third loop is cooling water. At Watts Bar it runs from the basin of a cooling tower through the condenser and back to the tower, 410,000 gallons (1.55 million L) of it every minute.', ['wbn-ch1@1.2-8', 'wbn-ch10@10.4-1']],
        ],
      },
      { p: 'At each meeting point only heat crosses over, through the wall of a metal tube. This is what keeps the turbine building ordinary. The water that touches the fuel is physically separate from the water that becomes steam, so the steam carries little or no radioactive material unless a tube leaks.', cite: ['pwr-primer@4-20', 'catawba-ch10@10.2-11'] },
      { show: [['stop', 'energy', 'Tour: follow the energy'], ['part', 'steamGen', 'Show a steam generator']] },
      { h: 'A budget of 3,400 megawatts' },
      { p: 'A megawatt is a million watts, about what a thousand small room heaters use. The core of Watts Bar’s second reactor is rated at 3,411 MW of heat, and the work of the pumps adds 16 MW more. From this the generator makes 1,218 MW of electricity. The plant keeps 58 MW of that for its own use, and 1,160 MW go out on the wires. For every three units of heat from the fuel, about one leaves as electricity and two leave as warmth. The other plants in the chart come out much the same.', cite: ['wbn-ch1@1.1-1'] },
      {
        stack: {
          title: 'Where the heat goes',
          sub: 'Megawatts, at full power',
          series: ['Sent out as electricity', 'Used by the plant itself', 'Left over as heat'],
          rows: [
            { label: 'Watts Bar 2', total: '3,427 MW', cite: 'wbn-ch1@1.1-1', parts: [[1160, '1,160'], [58, '58'], [2209, '2,209']] },
            { label: 'McGuire', total: '3,469 MW', cite: 'mcguire-ch1@1.1-1', parts: [[1185, '1,185'], [0, 'not found'], [2284, '2,284']] },
            { label: 'D.C. Cook 1', total: '3,304 MW', cite: 'cook-ch10@1', parts: [[1114, '1,114'], [0, 'not found'], [2190, '2,190']] },
            { label: 'D.C. Cook 2', total: '3,468 MW', cite: 'cook-ch10@1', parts: [[1220, '1,220'], [0, 'not found'], [2248, '2,248']] },
          ],
          note: 'Totals and electricity are from the plants’ safety reports. The heat left over is our own subtraction. For McGuire and D.C. Cook it includes what the plant uses itself, because the reports opened here give only the electricity sent out. Watts Bar’s total counts the heat of the pumps.',
        },
      },
      { h: 'Why two thirds leaves as heat' },
      { p: 'The answer is in the condenser. To go round again the steam has to become water, and to do that it has to give up a great deal of heat to something colder. That heat is spread through a vast amount of cooling water that ends up only a little warmer, too cool to drive a turbine. Watts Bar’s condenser is designed to take away 7.789 billion Btu an hour, about 2,280 MW, and it warms the cooling water by 38 °F (21 °C).', cite: ['pwr-primer@4-2', 'pwr-primer@4-20', 'wbn-ch10@10.4-1'] },
      { p: 'Where the heat goes next depends on the site. Watts Bar’s cooling water goes round and round through a tower. D.C. Cook stands beside a lake instead. Its two units together pump about 1,600,000 gallons (6.1 million L) of lake water a minute through their condensers and send it back to the lake.', cite: ['wbn-ch1@1.2-8', 'cook-ch10@18'] },
      { p: 'Nuclear plants are not alone in this. Engineers compare power stations by the heat they use for each kilowatt-hour, the amount of electricity that runs a 1,000 watt heater for an hour. Turned entirely into heat, one kilowatt-hour is 3,412 Btu. The average American nuclear plant uses about three times that, and so does the average coal plant. Designers claw back what they can. In the training manual’s plant, warming the water with used steam on its way back to the steam generators makes the whole cycle about 15 percent more efficient.', cite: ['eia-heat-rates', 'wtsm-feedwater@7.2-4'] },
      {
        bars: {
          title: 'Heat used to make one kilowatt-hour',
          sub: 'U.S. averages for 2025, Btu',
          rows: [
            { label: 'Nuclear', values: [{ v: 10443, text: '10,443', cite: 'eia-heat-rates' }] },
            { label: 'Coal', values: [{ v: 10647, text: '10,647', cite: 'eia-heat-rates' }] },
            { label: 'Oil', values: [{ v: 10969, text: '10,969', cite: 'eia-heat-rates' }] },
            { label: 'Natural gas', values: [{ v: 7781, text: '7,781', cite: 'eia-heat-rates' }] },
          ],
          note: 'Less is better. A plant that wasted nothing would need 3,412 Btu. By our own sum these averages mean that nuclear plants turn about 33 percent of their heat into electricity, and gas plants about 44 percent.',
        },
      },
      { h: 'What a megawatt is worth' },
      { p: 'An average American household bought 10,791 kilowatt-hours of electricity in 2022. Spread over the year that is a steady 1.2 kilowatts, so one megawatt kept up day and night is enough for about 810 homes. A unit like Watts Bar 2, sending out 1,160 MW and running as much as the average American reactor, would make enough for some 860,000. Homes are only one kind of customer, of course. Shops, offices and factories draw on the same wires, so this is a way to picture the size and not a list of who is supplied.', cite: ['eia-homes', 'wbn-ch1@1.1-1', 'eia-mer-nuclear@197'] },
      { p: 'No plant runs flat out all year. The capacity factor compares what a plant really made with what it could have made at full power the whole time. For American reactors it was 91.1 percent in 2025. The average is this high in part because stops for refuelling and maintenance have become shorter over the years. That year reactors made about 18 percent of the country’s electricity. Fossil fuels made about 58 percent and renewable sources about 24.', cite: ['eia-us-electricity', 'eia-mer-nuclear@197', 'eia-fleet'] },
      {
        figures: [
          ['94', 'reactors running in the United States in 2025', 'eia-mer-nuclear@197'],
          ['17.7%', 'of U.S. electricity came from them that year', 'eia-mer-nuclear@197'],
          ['91.1%', 'their average capacity factor', 'eia-mer-nuclear@197'],
          ['785 billion', 'kilowatt-hours made', 'eia-mer-nuclear@197'],
        ],
      },
      { h: 'The last step, to the switch' },
      { p: 'At the end of the shaft the generator turns motion into electricity. At McGuire it does so at 24,000 volts, and the shaft makes 1,800 turns a minute, or 30 a second. Each turn gives two complete cycles, which makes the 60 cycles a second that an American wall socket delivers. The current in a kitchen keeps time with the turbine.', cite: ['mcguire-ch10@10.2-1'] },
      { show: [['stop', 'turbine', 'Tour: the turbine hall'], ['part', 'generator', 'Show the generator'], ['stop', 'grid', 'Tour: out to the grid']] },
      { note: 'The numbers of homes, percentages and leftover heat are simple sums made for this page from the figures cited beside them. They are rounded.' },
    ],
  },
  {
    id: 'turbine',
    title: 'The steam side',
    lead: 'Between the steam generators and the condenser lies a loop of water and steam that never stops. This chapter follows it round once, from high pressure to a near vacuum and back, and looks at what protects the machine that it turns.',
    blocks: [
      { p: 'In the plant described by the training manual, four steam generators send out 15.07 million lb of steam an hour at full power. That is more than 4,000 lb (1,900 kg) every second. It leaves at 895 psig (6.2 MPa), a pressure counted from that of the air outside. Each pound of it will be back in a steam generator before long, as water.', cite: ['wtsm-steam@7.1-1'] },
      { h: 'Once round the loop' },
      {
        list: [
          ['The steam passes the isolation valves and enters the high-pressure turbine, where it does its first work.', ['wtsm-intro@1.2-2']],
          ['It comes out damp. Moisture separator reheaters dry it and warm it up again.', ['wtsm-intro@1.2-2', 'wtsm-ge-turbine@7.4-11']],
          ['Three low-pressure turbines take what is left, as the steam expands into the vacuum of the condenser.', ['wtsm-ge-turbine@7.4-1']],
          ['In the condenser it turns back to water. Condensate pumps send the water through filters and low-pressure heaters.', ['wtsm-intro@1.2-2', 'wtsm-feedwater@7.2-2', 'wtsm-feedwater@7.2-3']],
          ['The main feedwater pumps raise it to its highest pressure, and high-pressure heaters give it a last warming.', ['wtsm-intro@1.2-2', 'wtsm-feedwater@7.2-4']],
        ],
      },
      {
        table: {
          caption: 'Conditions round the loop at full power',
          head: ['Where', 'Training manual', 'Watts Bar'],
          rows: [
            ['Leaving the steam generators', ['895 psig (6.2 MPa)', 'wtsm-steam@7.1-1'], ['986 psia (6.8 MPa), 542.9 °F (284 °C)', 'wbn-ch10@10.1-3']],
            ['Entering the turbine', 'not found', ['985 psia (6.8 MPa), 0.39% water', 'wbn-ch10@10.2-1']],
            ['Leaving the high-pressure turbine', ['370 °F (188 °C), 12% water', 'wtsm-ge-turbine@7.4-11'], 'not found'],
            ['Leaving the reheaters', ['504 °F (262 °C)', 'wtsm-ge-turbine@7.4-11'], 'not found'],
            ['In the condenser', ['3.30, 4.00 and 5.11 in Hg (11.2 to 17.3 kPa)', 'wtsm-feedwater@7.2-7'], ['1.92, 2.70 and 3.75 in Hg (6.5 to 12.7 kPa)', 'wbn-ch10@10.4-1']],
            ['Entering the first heater', ['120 °F (49 °C)', 'wtsm-feedwater@7.2-4'], 'not found'],
            ['Entering the high-pressure heaters', ['360 °F (182 °C)', 'wtsm-feedwater@7.2-4'], 'not found'],
            ['On its way into the steam generators', ['440 °F (227 °C)', 'wtsm-feedwater@7.2-4'], ['441.6 °F (228 °C)', 'wbn-ch1@Table 1.3-2, sheet 2']],
          ],
        },
      },
      { note: 'Psia counts from a perfect vacuum and psig from the pressure of the air, which is about 14.7 psi higher. “In Hg” is inches of mercury, and ordinary air pressure is about 30. The training manual describes more than one make of turbine, so read its column as typical and not as the balance sheet of one plant.' },
      { show: [['stop', 'steam', 'Tour: steam on its way out'], ['part', 'msr', 'Show the reheaters']] },
      { h: 'Wet steam and long blades' },
      { p: 'Steam from a steam generator is saturated, which means that it is exactly as hot as boiling water under the same pressure. It has no heat to spare, so it starts turning back to water as it works. In the training manual’s plant it leaves the first turbine with 12 percent of its weight as water. Droplets wear away the blades, and drying the steam halfway protects them and gets more work out of it.', cite: ['wtsm-intro@1.2-2', 'wtsm-ge-turbine@7.4-11'] },
      { p: 'As its pressure drops the steam also takes up more room. So the blades get taller and the wheels wider from one stage to the next. The last blades are 38 in (0.97 m) long in the training manual’s plant and 46 in (1.17 m) at Watts Bar. These are large and rather slow machines. Turbines for reactors cooled by ordinary water typically make 1,800 turns a minute.', cite: ['wtsm-ge-turbine@7.4-3', 'wbn-ch10@10.2-1', 'rg-1115@4'] },
      { h: 'Spending steam to save heat' },
      { p: 'A surprising amount of steam never reaches the end. In the training manual’s plant about a fifth is drawn off part way through the high-pressure turbine and about a quarter of the rest part way through the low-pressure ones. Much of it goes to warm the water on its way back. That costs some power from the turbine, but the heat stays in the loop and is not lost to the cooling water. The manual puts the gain in efficiency at about 15 percent.', cite: ['wtsm-ge-turbine@7.4-2', 'wtsm-ge-turbine@7.4-3', 'wtsm-feedwater@7.2-4'] },
      { h: 'Keeping the vacuum, and the water, clean' },
      { p: 'Air is an enemy on this side of the plant. In the condenser it blankets the tubes and spoils the vacuum, so pumps or steam jets draw it out all the time. If the pressure at Catawba creeps up to 7.5 inches of mercury the turbine shuts down. In the water, oxygen would corrode metal. Watts Bar adds hydrazine, which reacts with oxygen, and ammonia, which makes the water alkaline.', cite: ['wtsm-feedwater@7.2-7', 'catawba-ch10@10.4-2', 'wbn-ch10@10.3-4', 'wbn-ch10@10.3-5'] },
      { p: 'Purity matters because boiling leaves dirt behind. The training manual calls each steam generator a chemical concentrator. Polishers filter the water before it gets there, and a small flow called blowdown is drawn off from the steam generators to carry away what collects. At Watts Bar this is at least 5 gallons (19 L) a minute from each, and up to about 87.5 gallons (331 L).', cite: ['wtsm-feedwater@7.2-6', 'wbn-ch10@10.3-4'] },
      { h: 'A machine that must not run away' },
      { p: 'The pull of the grid is what holds a turbine back. If the generator is cut off suddenly, the steam has nothing to push against and the shaft speeds up. The answer is to shut off the steam at once, and Catawba’s stop valves do it in 0.12 seconds. Several devices can give the order. One in the training manual is purely mechanical: a weight inside the shaft, held in by a spring, that is flung outwards if the shaft turns too fast and trips a trigger.', cite: ['wtsm-ehc@11.3-4', 'catawba-ch10-tables@Table 10-3', 'wtsm-ehc@11.3-6'] },
      {
        bars: {
          title: 'How fast is too fast?',
          sub: 'Percent of normal speed',
          rows: [
            { label: 'Normal running, Watts Bar', values: [{ v: 100, text: '100 (1,800 rpm)', cite: 'wbn-ch10@10.1-3' }] },
            { label: 'Control valves shut, Watts Bar', values: [{ v: 103, text: '103', cite: 'wbn-ch10@10.2-4' }] },
            { label: 'Mechanical trip, Watts Bar', values: [{ v: 110, text: '110', cite: 'wbn-ch10@10.2-4' }] },
            { label: 'Electrical trip, Watts Bar', values: [{ v: 111, text: 'about 111', cite: 'wbn-ch10@10.2-5' }] },
            { label: 'Meant never to pass, Watts Bar', values: [{ v: 120, text: '120', cite: 'wbn-ch10@10.2-4' }] },
            { label: 'Salem 2, in 1991', values: [{ v: 160, text: '160', cite: 'rg-1115@3' }] },
            { label: 'Wheels likely to fail, McGuire', values: [{ v: 170, text: '170 to 180', cite: 'mcguire-ch10@10.2-5' }] },
          ],
          note: 'Rpm means turns a minute. A trip is an automatic shutdown.',
        },
      },
      { p: 'It has gone wrong once in the United States. At Salem Unit 2 in 1991 a turbine reached 160 percent of its rated speed and failed. It did not throw out the large pieces of disc or rotor that might have damaged safety equipment. The U.S. regulator still calls it the only destructive overspeed failure at an American nuclear plant.', cite: ['rg-1115@3'] },
      { p: 'Shutting off the turbine leaves a reactor with nowhere to send its heat, so a second path opens as the first one closes. Twelve bypass valves at Watts Bar open fully in under three seconds and pass up to 40 percent of the rated steam flow straight to the condenser. If the condenser is not available, relief and safety valves let the steam out to the air.', cite: ['wbn-ch10@10.4-9', 'wbn-ch10@10.1-7', 'wbn-ch10@10.4-8', 'wbn-ch10@10.4-5'] },
      { h: 'Why the shaft points at the reactor' },
      { p: 'If a wheel did burst, its pieces would fly out sideways and not along the shaft. The regulator’s guide expects them to land within a band that opens 25 degrees either side of the wheels. Pointing the shaft at the containment keeps the reactor out of that band, which the guide calls a favourable orientation. It prefers this to other kinds of protection because less about it is uncertain. Not every plant is laid out this way. Where a turbine stands side-on to buildings that matter, the guide allows it only a tenth of the chance of ever throwing out a fragment.', cite: ['rg-1115@4', 'rg-1115@5'] },
      { show: [['stop', 'turbine', 'Tour: the turbine hall'], ['part', 'lpTurbine', 'Show the low-pressure turbines'], ['stop', 'feedwater', 'Tour: the way back']] },
    ],
  },
];

export const GLOSSARY = [
  ['Bearing', 'A support in which a turning shaft runs. In a big turbine the shaft rides on a film of oil that is pumped in all the time.'],
  ['Blowdown', 'A small flow of water drawn off from a steam generator to carry away the salts and dirt that boiling leaves behind.'],
  ['Btu', 'British thermal unit, a small amount of heat. One kilowatt-hour of electricity equals 3,412 Btu.'],
  ['Capacity factor', 'What a power station made over a period, compared with what it could have made at full power the whole time.'],
  ['Condensate', 'The water that forms when spent steam cools in the condenser. Once it is on its way into the steam generators it is called feedwater.'],
  ['Extraction steam', 'Steam drawn off part way through a turbine, before it has done all its work, to heat the water going back to the steam generators.'],
  ['Hotwell', 'The bottom of the condenser, where the water from spent steam collects before the pumps take it away.'],
  ['Inches of mercury', 'A unit of low pressure: the height of a column of mercury that the pressure can hold up. Ordinary air holds up about 30.'],
  ['Isolation valve', 'A valve whose job is to close completely and cut off a pipe, not to adjust the flow.'],
  ['Moisture separator reheater', 'A drum between the turbines in which damp steam is dried and then warmed by hotter steam. Often shortened to MSR.'],
  ['Overspeed', 'A turbine turning faster than it should. Several independent devices cut off the steam before the speed becomes dangerous.'],
  ['psia and psig', 'Pounds per square inch, counted from a perfect vacuum (a, absolute) or from the pressure of the air around us (g, gauge). The first is about 14.7 higher.'],
  ['Saturated steam', 'Steam that is at the same temperature as boiling water under the same pressure. It starts turning back to water as soon as it loses heat.'],
  ['Turbine bypass', 'Pipes and valves that lead steam past the turbine and straight into the condenser. Also called the steam dump.'],
  ['Turning gear', 'A motor that keeps a turbine shaft going round slowly when it is not running, so that it does not bend as it heats or cools.'],
];
