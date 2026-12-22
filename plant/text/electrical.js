// Text on electricity, the control building and the loss of off-site power: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  generator: 'The machine that turns motion into electricity. The turbine spins an electromagnet, called the rotor, inside a ring of fixed copper windings called the stator, and the moving magnetism makes current flow in them. Hydrogen gas and purified water carry away the heat. Everything the plant sends to the grid is made here.',
  exciter: 'A small generator driven by the same shaft as the big one. It supplies the direct current that turns the main rotor into an electromagnet. A regulator adjusts the exciter’s own magnetism, and in that way controls the voltage of the whole machine.',
  phaseBus: 'The heavy conductors that carry the generator’s entire output to the main transformers. The current comes in three phases, three streams that rise and fall one after another, and here each phase is kept isolated from the other two. A branch feeds the transformer that supplies the plant itself.',
  mainTransformer: 'The transformers that raise the generator’s voltage to the grid’s, from 22,000 to 230,000 volts in the NRC training manual’s plant. For the same power, a higher voltage means a smaller current, and so less heat lost in the lines. Each unit handles one of the three phases, so a full set has three.',
  unitTransformer: 'The unit auxiliary transformer takes a share of the generator’s own output and lowers its voltage to run the plant’s pumps and other equipment. This is the normal supply while the plant is making electricity. When the generator stops, the load moves over to the startup transformers, which are fed from the grid.',
  startupTransformer: 'A transformer that brings power in from the grid. It runs the plant’s equipment during start-up, before the generator is working, and takes over again when the generator stops. For the safety equipment the grid is the preferred supply, and the diesel generators stand behind it.',
  breakers: 'Heavy switches that can cut off a current while it is flowing. In the switchyard they connect the generator, the transmission lines and the startup transformers to the common buses, and isolate them when something goes wrong. Energy stored in a spring lets them open even if all power has been lost.',
  busbars: 'Buses are the long shared conductors of a switchyard, where lines, transformers and breakers meet like roads at a crossroads. The disconnect switches beside them are there for people’s safety. Once a breaker has stopped the current, a disconnect opens a gap in the circuit that workers can see.',
  pylon: 'Steel towers that carry the plant’s power away in bare wires, held clear of the steel by insulators. Each circuit needs three wires, or bundles of wires, one for each phase of the current. The same lines bring power in when the plant is not making its own.',
  switchgear: 'Metal cabinets holding the breakers that hand out power to the safety pumps and other emergency equipment. There are two independent sets, and either one can supply enough to shut the reactor down safely. If the grid fails, each set is fed by its own diesel generator.',
  batteries: 'Large lead-acid batteries that keep instruments, controls and breakers working when every other supply has gone. On an ordinary day chargers do the work and keep the batteries full. After a power cut the batteries may be needed only until the diesel generators have started, but they are sized to last for hours.',
  inverters: 'Two kinds of converter that work beside the batteries. Chargers turn alternating current into direct current, which feeds the direct-current circuits and keeps the batteries full. Inverters do the opposite. They take battery power and make a steady alternating supply for the instruments that watch over the reactor.',
  cableRoom: 'The room where cables from around the plant are spread out and sorted on their way to the control room. At Watts Bar it is called the spreading room, and it lies one floor below. A fire that began in a room like this at Browns Ferry in 1975 changed the fire rules for American plants.',
  controlBuilding: 'The building that holds the control room and the equipment that serves it. At Watts Bar the battery rooms are at the bottom, instrument and computer rooms come next, then the spreading room for cables, and the control room is above them. Its air supply is designed to keep people safe inside during an accident.',
  controlRoom: 'The place from which the plant is run. Boards carry the lamps, alarms and switches for its systems, and licensed operators are at the controls at all times. The fast work of shutting down in an emergency is done automatically, though an operator can also do it at any moment with one switch.',
  protection: 'Cabinets of instruments and logic that shut the reactor down by themselves if it strays outside safe limits. Four separate channels watch the most important readings. If any two of the four agree that a limit has been passed, the logic opens the reactor trip breakers and the control rods drop.',
  tripBreakers: 'Two breakers in a row on the power supply to the control rod drives. Opening either one cuts the current to the magnets that hold the rods up, and the rods fall into the core. A coil holds each breaker closed, so taking away the coil’s power opens the breaker.',
  dieselBuilding: 'A strong building for the emergency diesel generators, which have to work when power from outside has failed. Each engine has its own room, so that a fire or other trouble in one does not reach the next. At Watts Bar the main fuel tanks are built into the foundation underneath.',
  diesel: 'Engines that start by themselves when the grid fails and make enough electricity for the plant’s safety equipment. At Watts Bar there are four sets, each with two 16-cylinder engines driving one generator between them. They must be ready within ten seconds, and are tested at least once a month.',
  dieselFuel: 'Tanks that hold enough fuel to run each diesel generator for days without a delivery. Watts Bar keeps seven days’ worth for each one. A small tank mounted beside each engine feeds it directly, and is topped up from the larger ones. The fuel is checked for water every month.',
};

export const DETAIL = {
  generator: {
    specs: [
      ['Rating, training manual', '1,280,000 kVA at 22,000 volts', ['wtsm-electrical@6-30']],
      ['Rating, Watts Bar', '1,411,000 kVA', ['wbn-ch1-2014@1.2-6']],
      ['Speed, Watts Bar', '1,800 turns a minute', ['wbn-ch1-2014@1.2-6']],
      ['Hydrogen inside, training manual', '5,180 ft³ (147 m³)', ['wtsm-electrical@6-32']],
    ],
    more: [
      ['Filled with hydrogen', 'The training manual’s generator runs in hydrogen instead of air. Hydrogen does not corrode the metal, and it is so light that the spinning rotor wastes less effort stirring it. The casing is welded gas-tight to keep it in. Its normal pressure is 75 psig (517 kPa), counted from the pressure of the air outside, and it may not fall below 30 psig (207 kPa).', ['wtsm-electrical@6-30', 'wtsm-electrical@6-32']],
      ['Copper bars with water inside', 'The fixed windings are cooled in another way. Their copper bars are built up from hollow strands, and water from which the dissolved minerals have been removed flows through them. Each bar is wrapped in mica tape to insulate it. The iron core around the bars is a stack of thin steel sheets, because stray currents would circulate in a solid block and could overheat it.', ['wtsm-electrical@6-31', 'wtsm-electrical@6-32']],
      ['Joining the grid in step', 'A generator cannot simply be switched on to a live grid. Its voltage and its rhythm have to match. At the training manual’s plant an automatic relay closes the first breaker only when the two voltages are within 10,000 volts of each other and a dial that compares the two rhythms is turning slowly, at one to three turns a minute. The breaker closes as the needle passes zero.', ['wtsm-electrical@6-34']],
    ],
    related: ['exciter', 'phaseBus', 'lpTurbine', 'mainTransformer'],
    read: 'electricity',
  },
  exciter: {
    specs: [
      ['Type, training manual', 'four-pole generator with rectifiers', ['wtsm-electrical@6-32']],
      ['Cooling, training manual', 'air, through coolers on top', ['wtsm-electrical@6-32']],
      ['Control, training manual', 'electronic voltage regulator', ['wtsm-electrical@6-33']],
    ],
    more: [
      ['A generator for the generator', 'An electromagnet needs direct current, which always flows the same way. The training manual’s exciter makes alternating current, and a bank of rectifiers, devices that let current through in one direction only, turns it into direct current. Graphite brushes pass it to rings on the spinning shaft, and from there it runs to the coils wound round the rotor’s four poles.', ['wtsm-electrical@6-32']],
      ['Heat sets the limit', 'The heat made in a winding grows with the square of the current, so twice the current makes four times the heat. That is why the training manual’s operating limits are mainly about temperature. It is also why a generator’s size is given in kVA or MVA, which measure voltage times current, and not simply in kilowatts.', ['wtsm-electrical@6-36']],
      ['Switched off with the rest', 'When the training manual’s protective relays find a serious fault, one lockout signal trips several things together. It stops the turbine, opens the breakers between the generator and the grid, and opens the exciter’s breaker as well. Without current from the exciter, the rotor is no longer a strong magnet.', ['wtsm-electrical@6-35', 'wtsm-electrical@6-32']],
    ],
    related: ['generator', 'lpTurbine', 'lubeOil'],
    read: 'electricity',
  },
  phaseBus: {
    specs: [
      ['Voltage, training manual', '22,000 volts', ['wtsm-electrical@6-5']],
      ['Voltage, McGuire', '24,000 volts', ['mcguire-ch8@8.1-1']],
      ['One breaker pole, McGuire', '20,000 amps without fan cooling', ['mcguire-ch8@8.3-2']],
    ],
    more: [
      ['Big current, short run', 'At 22,000 volts a large plant’s output is an enormous current. For the training manual’s generator at full rating it works out at about 34,000 amperes in each phase, and current is what heats a conductor. So the voltage is raised as soon as possible. The manual lists one of the savings: at the higher voltage there is no need for costly systems to cool the bus.', ['wtsm-electrical@6-30', 'wtsm-electrical@6-35']],
      ['Breakers on the way', 'At McGuire the generator’s output goes to the transformers by way of two large breakers. Each is an assembly of three separate poles with its own plant for compressed air. A pole is designed to carry 20,000 amperes without a pause, even when the fans that blow cooling air through the bus are off.', ['mcguire-ch8@8.3-1', 'mcguire-ch8@8.3-2']],
      ['A way in as well as out', 'Some links in the training manual’s bus can be taken out. With the ones next to the generator removed, power can flow the other way. It comes in from the 230,000 volt grid, passes backwards through the main transformer and reaches the transformer that feeds the plant. The generator is cut off, yet the plant still has a supply.', ['wtsm-electrical@6-8']],
    ],
    related: ['generator', 'mainTransformer', 'unitTransformer'],
    read: 'electricity',
  },
  mainTransformer: {
    specs: [
      ['Voltage, training manual', '22,000 to 230,000 volts', ['wtsm-electrical@6-35']],
      ['Voltage, McGuire Unit 2', '24,000 to 525,000 volts', ['mcguire-ch8@8.1-1']],
      ['Set, training manual', 'two banks of three single-phase units', ['wtsm-electrical@6-35']],
      ['Weight, large transformers', 'about 100 to 400 tons (91 to 363 tonnes)', ['doe-transformers@vi']],
    ],
    more: [
      ['Why bother with high voltage?', 'Every wire resists the current in it and turns some of the power into heat. A transformer trades current for voltage: raise one and the other falls. From 22,000 to 230,000 volts the current drops to about a tenth, so the losses shrink and the lines cost less to build. American transmission lines run at 69,000 to 765,000 volts.', ['wtsm-electrical@6-35', 'wtsm-electrical@6-36', 'doe-primer@12', 'doe-primer@13']],
      ['Room for one to be out of service', 'The training manual’s plant has two sets of transformers side by side, sharing the load. Either set could carry two-thirds of the station’s full output by itself. The units are filled with oil and stand outdoors, and overhead lines take the power on from them to the switchyard.', ['wtsm-electrical@6-35']],
      ['Built to order, moved with care', 'The U.S. Department of Energy calls large power transformers custom-designed equipment. In 2010 American factories took five to twelve months to deliver one. The heaviest weigh as much as 410 tons (372 tonnes). Loads like that can travel by rail on a special wagon called a Schnabel car, and there are only about 30 of those in North America.', ['doe-transformers@vi', 'doe-transformers@7', 'doe-transformers@9', 'doe-transformers@10']],
    ],
    related: ['phaseBus', 'unitTransformer', 'breakers', 'pylon'],
    read: 'electricity',
  },
  unitTransformer: {
    specs: [
      ['Voltage, training manual', '22,000 to 12,470 volts', ['wtsm-electrical@6-9']],
      ['Output windings, training manual', 'two, called X and Y', ['wtsm-electrical@6-9']],
      ['Rating, McGuire', 'up to 100 MVA each, two per reactor', ['mcguire-ch8@8.1-1']],
    ],
    more: [
      ['The plant is its own customer', 'The training manual’s transformer feeds two 12,470 volt buses. A bus is a heavy conductor that many circuits share. These two supply the largest motors, such as the ones that drive the reactor coolant pumps, the pumps that send cooling water through the condenser, and the pumps that draw the condensed steam out of it.', ['wtsm-electrical@6-9']],
      ['Thirty seconds of grace', 'When the turbine trips, the generator has to be disconnected too. After some kinds of trip the training manual’s plant waits 30 seconds before doing so. For that half minute the spinning generator goes on feeding the reactor coolant pumps, so that water keeps moving fast through the core while its heat falls.', ['wtsm-electrical@6-34']],
      ['One would be enough', 'McGuire gives each reactor two of these transformers, and either is large enough to carry all the auxiliary load of its unit. Before the generator has started, power for the same equipment comes in from the grid along both of the unit’s usual connections, while the generator’s own breakers stay open.', ['mcguire-ch8@8.3-2', 'mcguire-ch8@8.2-3']],
    ],
    related: ['phaseBus', 'startupTransformer', 'rcp', 'circPump', 'condensatePump'],
    read: 'electricity',
  },
  startupTransformer: {
    specs: [
      ['Voltage, training manual', '230,000 to 12,470 volts', ['wtsm-electrical@6-8']],
      ['Number, training manual', 'two, each on a separate grid bus', ['wtsm-electrical@6-6', 'wtsm-electrical@6-8']],
      ['Supply, Watts Bar', 'two 161,000 volt lines', ['wbn-ch8@8.2-2']],
    ],
    more: [
      ['Already awake', 'The training manual’s startup transformers are kept live all the time, even while the plant feeds itself. If the turbine and generator trip, the plant’s equipment switches over to them automatically in what the manual calls a fast transfer. In a planned start or stop the operators do it by hand. For a moment both supplies are connected, so that there is no gap.', ['wtsm-electrical@6-8', 'wtsm-electrical@6-9']],
      ['Two roads from a dam', 'Watts Bar’s safety equipment normally runs on power from outside. It arrives from the switchyard of the Watts Bar Hydro Plant over two overhead lines about 1.5 miles (2.4 km) long. They stand on separate towers, placed so that the failure of a tower in one line would not endanger the other.', ['wbn-ch8@8.2-1', 'wbn-ch8@8.2-2']],
      ['Big enough for both jobs', 'In the training manual’s plant these transformers are sized for all the equipment needed in a normal start-up, and also for all the safety equipment in an emergency. They are the preferred supply during the worst accident the plant is designed for. The diesel generators are there in case that supply fails.', ['wtsm-electrical@6-3', 'wtsm-electrical@6-8']],
    ],
    related: ['unitTransformer', 'switchgear', 'breakers', 'diesel'],
    read: 'electricity',
  },
  breakers: {
    specs: [
      ['Generator breaker, manual', '3,000 amps', ['wtsm-electrical@6-7']],
      ['Line breaker, training manual', '2,000 amps', ['wtsm-electrical@6-7']],
      ['Arrangement, McGuire', 'breaker and a half', ['mcguire-ch8@8.1-1']],
      ['Arrangement, Watts Bar 500 kV', 'two breakers and two buses', ['wbn-ch8@8.1-1']],
    ],
    more: [
      ['Compressed air to close, a spring to open', 'The training manual’s breakers use compressed air to close and a spring to open. The spring holds its energy in readiness, so a breaker can still open after a loss of power. A cut-off that needed electricity in order to work would be no use in a power failure.', ['wtsm-electrical@6-7']],
      ['Putting out the arc', 'When two contacts part under load, the current tries to jump the gap as an arc, a continuous bright spark. The startup transformers in the training manual’s plant have a relative of the breaker called a circuit switcher. It breaks the circuit in a chamber filled with gas, which helps to stop the arc, and it opens rapidly if the transformer develops a fault.', ['wtsm-electrical@6-6', 'wtsm-electrical@6-7']],
      ['One can always be spared', 'Breakers need maintenance, and a plant would rather not lose a line each time. McGuire and Catawba use a layout called breaker and a half, in which any one breaker can be isolated without cutting off a transmission line. Watts Bar’s 500,000 volt yard goes further, with two breakers and two buses.', ['mcguire-ch8@8.2-1', 'catawba-ch8@8.2-1', 'wbn-ch8@8.1-1']],
    ],
    related: ['busbars', 'mainTransformer', 'startupTransformer', 'pylon'],
    read: 'electricity',
  },
  busbars: {
    specs: [
      ['Buses, training manual', 'west and east, 230,000 volts', ['wtsm-electrical@6-5']],
      ['Lines, Watts Bar 500 kV yard', 'five', ['wbn-ch8@8.1-1']],
      ['Lines, Watts Bar Hydro yard', 'six at 161,000 volts', ['wbn-ch8@8.1-1']],
    ],
    more: [
      ['A gap you can see', 'Someone about to work on a high-voltage part needs to be sure that it is cut off. In the training manual’s switchyard the disconnect switches provide an air gap that is plain to see. They are worked by hand, on the spot, and are not made to be opened while current is flowing. So the breaker always opens first, and the disconnects on either side of it follow.', ['wtsm-electrical@6-7', 'wtsm-electrical@6-8']],
      ['Tied to the ground', 'When work is to be done on a line at the training manual’s plant, another switch connects its end of the line to the ground. This switch and the line’s own disconnect are linked mechanically, so that both can never be closed together. That would connect the live switchyard straight to earth.', ['wtsm-electrical@6-8']],
      ['Two buses, free choice', 'At Watts Bar both reactors’ generators and all five 500,000 volt lines can be connected to either bus or to both. A second yard, at the nearby Watts Bar Hydro Plant, ties together six 161,000 volt lines and five water-driven generators. The nuclear plant’s safety equipment draws on that one.', ['wbn-ch8@8.1-1', 'wbn-ch8@8.2-1']],
    ],
    related: ['breakers', 'pylon', 'startupTransformer'],
    read: 'electricity',
  },
  pylon: {
    specs: [
      ['Line voltages, United States', '69,000 to 765,000 volts', ['doe-primer@12']],
      ['Two-circuit 500 kV tower', '150 to over 200 ft (46 to 61 m)', ['tower-sheet']],
      ['Lines, McGuire', 'five at 230 kV, four at 525 kV', ['mcguire-ch8@8.1-1']],
      ['Lines, Catawba', 'six, each with two circuits', ['catawba-ch8@8.2-1']],
    ],
    more: [
      ['Bare metal, insulated by air', 'Transmission wires have no covering. The air around them is the insulation, and strings of porcelain, glass or polymer hold them away from the tower. The wire is usually aluminium over a steel core that gives it strength. Above 200,000 volts each phase is often a bundle of two or more wires held apart by spacers, which carries more current and wastes less.', ['line-sheet']],
      ['Taller for a reason', 'The higher the voltage, the farther apart the three phases must hang, or current could arc from one to another. So towers for higher voltages are taller and have wider arms. The wires strung along the very top are different. They carry none of the plant’s power and are there to protect the line from lightning.', ['tower-sheet', 'line-sheet']],
      ['Lightning, and room to fall', 'Between 1986 and 1990 lightning caused almost all of the trips on the power lines that Catawba’s report looked at. Falling towers are guarded against too. The lines that link McGuire’s two reactors to their switchyards stand more than a tower’s height from each other, so one that toppled could not reach the next.', ['catawba-ch8@8.2-6', 'mcguire-ch8@8.2-2']],
    ],
    related: ['busbars', 'breakers', 'mainTransformer'],
    read: 'electricity',
  },
  switchgear: {
    specs: [
      ['Safety buses, training manual', 'two, at 4,160 volts', ['wtsm-electrical@6-11']],
      ['Safety boards, Watts Bar', '6,900 volts', ['wbn1-dg@E-6']],
      ['Called lost, training manual', 'below 2,560 volts for 1 second', ['wtsm-electrical@6-13']],
    ],
    more: [
      ['Two sets that never meet', 'The two safety buses in the training manual’s plant are never fed from the same source at the same time. McGuire’s report says that its two sets are not tied together electrically at any time, and Catawba puts them in separate rooms. One fault should never be able to take away both.', ['wtsm-electrical@6-12', 'mcguire-ch8@8.3-3', 'catawba-ch8@8.3-7']],
      ['Weak power counts as no power', 'The grid does not have to vanish to cause trouble. Its voltage can also sag. So the training manual’s safety buses are watched for both, and the diesel generators are the answer to both. If the voltage drops below 2,560 volts for a second, or stays below 3,850 volts for more than 55 seconds, the diesel generator for that bus is started.', ['wtsm-electrical@6-13']],
      ['Everything lets go first', 'When a safety bus loses its supply, the switchgear disconnects the large motors from it. A diesel generator could be overloaded if it had to start all of them at once. It begins with nothing to drive, and the loads are then connected again in a set order, a few seconds apart.', ['wtsm-electrical@6-12', 'wtsm-electrical@6-17', 'wtsm-electrical@6-18', 'wbn2-bases@B 3.8-2']],
    ],
    related: ['diesel', 'startupTransformer', 'siPump', 'rhrPump', 'batteries'],
    read: 'blackout',
  },
  batteries: {
    specs: [
      ['Cells, training manual', '60 in a row, giving 125 volts', ['wtsm-electrical@6-30']],
      ['Main safety batteries, Watts Bar', 'four, with a fifth to stand in', ['wbn2-bases@B 3.8-50', 'wbn2-bases@B 3.8-51']],
      ['In a station blackout, Watts Bar', 'at least 4 hours', ['wbn2-bases@B 3.8-51']],
      ['Without chargers, Catawba', '2 hours, or 4 in a blackout', ['catawba-ch8@8.1-2']],
    ],
    more: [
      ['Even a diesel needs a battery', 'In the training manual’s plant direct current from the batteries is what opens and closes the large breakers, and it serves the reactor trip breakers too. It also helps to start the diesel generators. It opens their starting-air valves, runs their controls and gives the generator its first touch of magnetism.', ['wtsm-electrical@6-28']],
      ['Rooms that have to breathe', 'Lead-acid batteries give off hydrogen, most of all while they are being charged, and hydrogen can burn. Each of the training manual’s batteries has a room of its own with an exhaust system that never stops. If it did stop, it would still take about 15 days for the gas to reach a hazardous level.', ['wtsm-electrical@6-29', 'wtsm-electrical@6-30']],
      ['How long is long enough?', 'It depends on what else has failed. At Watts Bar each main safety battery must last 30 minutes in an accident made worse by one other failure, and at least four hours if the plant loses all its alternating current. After that the plan is to bring the chargers back to life with small generators kept on the site for such a day.', ['wbn2-bases@B 3.8-51', 'wbn-flex@7']],
    ],
    related: ['inverters', 'switchgear', 'diesel', 'tripBreakers', 'flexBuilding'],
    read: 'blackout',
  },
  inverters: {
    specs: [
      ['Charger, training manual', '480 volts AC to 125 volts DC', ['wtsm-electrical@6-27']],
      ['Inverter, training manual', '125 volts DC to 120 volts AC', ['wtsm-electrical@6-25']],
      ['Instrument supplies, Watts Bar', 'eight, at 120 volts', ['wbn-ch8@8.1-2']],
      ['Battery chargers, Watts Bar', 'six, two of them spare', ['wbn2-bases@B 3.8-50']],
    ],
    more: [
      ['Current that goes the long way round', 'It looks wasteful to turn alternating current into direct current and then back again. The reason is the battery in the middle. The training manual’s instruments normally draw their power through an inverter fed from a direct-current bus, and a battery is always connected to that bus. When the grid fails, the battery is already there.', ['wtsm-electrical@6-24', 'wtsm-electrical@6-25', 'wtsm-electrical@6-27']],
      ['A switch that will not switch back', 'If an inverter in the training manual’s plant fails, an electronic switch moves its load to another supply by itself. When the inverter is healthy again the switch does not go back. A person has to do that. One automatic change keeps the instruments alive, and the way back can wait until somebody has looked into the fault.', ['wtsm-electrical@6-25', 'wtsm-electrical@6-26']],
      ['Four colours', 'The instrument supplies in the training manual’s plant belong to four channels, each with a colour. One and three are red and blue, and two and four are white and yellow. Each feeds one of the four channels that watch over the reactor, so losing one supply can blind only one of them.', ['wtsm-electrical@6-23', 'wtsm-rps@12.1-4']],
    ],
    related: ['batteries', 'protection', 'switchgear', 'controlRoom'],
    read: 'blackout',
  },
  cableRoom: {
    specs: [
      ['Name at Watts Bar', 'the spreading room', ['wbn-hvac@9.4-6']],
      ['Browns Ferry fire, 1975', 'burned for almost 8 hours', ['fire-history@3']],
      ['Cables damaged in it', 'over 1,600', ['fire-history@3']],
    ],
    more: [
      ['A candle in a draught', 'On March 22, 1975, a worker at the Browns Ferry plant used a lit candle to look for air leaks where cables passed through a wall. The draught pulled the flame into a temporary plastic foam seal, which caught fire. The flames spread to the cables on both sides of the wall and damaged over 1,600 of them. All of Unit 1’s emergency core cooling systems stopped working, and many of Unit 2’s.', ['browns-ferry@3', 'fire-history@3']],
      ['Water, in the end', 'The Browns Ferry fire burned for almost eight hours. The operators were reluctant to use water, for fear of short-circuiting vital equipment, but once it was used the fire was quickly under control. The operators did bring the reactors to a safe shutdown, but only with difficulty, and with a number of recovery actions that had never been tested.', ['fire-history@3', 'fire-history@4']],
      ['Rules written afterwards', 'The NRC’s fire rules grew out of that day. The best-known part, called Appendix R, asks for duplicate safety equipment to be kept apart. One accepted way is 20 ft (6.1 m) of space with nothing in it that can burn, together with automatic detection and fire-fighting equipment. It also asks for a shutdown station that does not depend on the main control room.', ['fire-history@4']],
    ],
    related: ['controlRoom', 'controlBuilding', 'protection', 'firePump'],
    read: 'control',
  },
  controlBuilding: {
    specs: [
      ['Temperature kept, Watts Bar', '60 to 104 °F (16 to 40 °C)', ['wbn-hvac@9.4-1']],
      ['Air pressure, Watts Bar', 'at least ⅛ in of water (31 Pa)', ['wbn-hvac@9.4-4']],
      ['Spreading room fans, Watts Bar', 'two, either one enough', ['wbn-hvac@9.4-6']],
    ],
    more: [
      ['Leaks that go outwards', 'No room is perfectly sealed. The air in Watts Bar’s control room is therefore kept at a slightly higher pressure than the air outdoors and in the rooms next to it, by at least an eighth of an inch of water (31 Pa). Whatever leaks there are carry air out, and smoke or other contamination is not drawn in.', ['wbn-hvac@9.4-1', 'wbn-hvac@9.4-4']],
      ['Shut off by the same alarm', 'The signal that starts the emergency cooling pumps also isolates Watts Bar’s control room from the outside air. High radiation or smoke at the intake can do the same. The air inside is then sent round through fine filters and beds of charcoal, so that people can stay and work through an accident and the recovery after it.', ['wbn-hvac@9.4-1']],
      ['A floor for each job', 'Watts Bar’s report gives each floor of the building an elevation in feet. The battery rooms are at 692 ft (211 m), the computer and instrument rooms at 708, the spreading room at 729 and the control room at 755. From bottom to top that is 63 ft (19 m), about the height of a six-storey house.', ['wbn-hvac@9.4-3', 'wbn-hvac@9.4-4', 'wbn-hvac@9.4-6']],
    ],
    related: ['controlRoom', 'cableRoom', 'batteries', 'protection'],
    read: 'control',
  },
  controlRoom: {
    specs: [
      ['Licensed staff, one unit running', 'at least four on each shift', ['cfr-50-54']],
      ['At the controls', 'a licensed operator at all times', ['cfr-50-54']],
      ['Manual trip switches', 'two, and either is enough', ['wtsm-trips@12.2-2']],
      ['An operator’s licence lasts', 'six years', ['operator-licensing']],
    ],
    more: [
      ['Two kinds of licence', 'The NRC licenses the people as well as the plant. A reactor operator may work the controls, and a senior reactor operator may also direct others. With one reactor running, the rules ask for two of each on every shift. One of the seniors must be in the control room, and someone with a licence must be at the controls at all times.', ['cfr-50-54', 'operator-licensing']],
      ['Rehearsed on a copy', 'To earn a licence a candidate takes a written test, then walks through the plant and shows what they can do on the plant’s reactor simulator. The learning never ends. A round of retraining has to be completed every 24 months, with a written exam, and there is an operating test every year.', ['operator-licensing']],
      ['Either switch will do', 'The training manual’s control room has two switches for tripping the reactor by hand. Either one sets off both halves of the protection system, and the turbine is tripped as well. The manual lists this as a backup to every automatic trip, for any condition that seems to the operator to need it.', ['wtsm-trips@12.2-2', 'wtsm-trips@12.2-18', 'wtsm-rps@12.1-10']],
    ],
    related: ['protection', 'tripBreakers', 'cableRoom', 'controlBuilding', 'person'],
    read: 'control',
  },
  protection: {
    specs: [
      ['Channels, training manual', 'four, numbered I to IV', ['wtsm-rps@12.1-3']],
      ['Logic trains, training manual', 'two, each able to act alone', ['wtsm-rps@12.1-2', 'wtsm-rps@12.1-3']],
      ['Power limit, training manual', '109% of full power', ['wtsm-trips@12.2-15']],
      ['Votes needed for that trip', 'two of four', ['wtsm-trips@12.2-15']],
    ],
    more: [
      ['Why two out of four?', 'If one faulty instrument could trip the reactor, the plant would stop for no good reason. If all had to agree, one failure could block a trip that was needed. Asking for two out of four avoids both. A channel can even be tested while the plant runs. It is set to vote for a trip, and then any one of the other three is enough.', ['wtsm-rps@12.1-6', 'wtsm-rps@12.1-11']],
      ['Silence means danger', 'Each channel ends in an electronic switch called a bistable, which compares the reading with a limit. While all is well it is on. When the limit is reached it turns off. A blown fuse or a lost supply looks just the same, so the most likely failure of the equipment pushes the reactor towards a trip and not away from it.', ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-5']],
      ['Look, but do not touch', 'Some of the protection system’s readings are useful for everyday control as well. In the training manual’s plant they pass through isolation amplifiers, which work in one direction only. A fault on the control side cannot travel back and disturb the protection side, and nothing that has left the protection cabinets is ever sent back into them.', ['wtsm-rps@12.1-4']],
    ],
    related: ['tripBreakers', 'controlRoom', 'inverters', 'controlRods', 'crdm'],
    read: 'control',
  },
  tripBreakers: {
    specs: [
      ['Number, training manual', 'two, one after the other', ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-8']],
      ['Power to the rods, manual', '260 volts, from two motor-generators', ['wtsm-rods@8.1-12']],
      ['Bypass breakers, manual', 'one beside each, for tests', ['wtsm-rps@12.1-8']],
      ['Rod drop assumed, Watts Bar', '2.7 s for about 85% of the travel', ['wbn-ch15@15.1-5']],
    ],
    more: [
      ['Held closed, not pushed open', 'In the training manual’s plant a small coil keeps each trip breaker closed. The logic does its work by taking the coil’s power away. Each breaker answers to its own half of the protection system, and they are connected one after the other, like two taps on one pipe. Either of them alone can cut off the rods.', ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-8', 'wtsm-rods@8.1-12']],
      ['Fed by spinning machines', 'The rods’ power in the training manual’s plant comes from two generators, each turned by a 150 horsepower electric motor. The motors run on ordinary supplies, not on the ones reserved for safety equipment. Nothing needs to keep the rods up in an emergency. If this supply is lost the magnets let go and the rods fall under their own weight.', ['wtsm-rods@8.1-4', 'wtsm-rods@8.1-12']],
      ['Tested while the plant runs', 'A spare breaker sits beside each trip breaker. With the spare closed, the main breaker can be opened for a test without dropping the rods. Later equipment checks its logic with fast electrical pulses instead, so the spare breaker does not have to be used at every test.', ['wtsm-rps@12.1-6', 'wtsm-rps@12.1-7', 'wtsm-rps@12.1-8']],
    ],
    related: ['protection', 'crdm', 'controlRods', 'batteries'],
    read: 'control',
  },
  dieselBuilding: {
    specs: [
      ['Walls between engines, Catawba', 'reinforced concrete', ['catawba-ch8@8.3-11']],
      ['Average room limit, Watts Bar', '120 °F (49 °C)', ['wbn-hvac@9.4-29']],
      ['Exhaust fans, Watts Bar', 'two for each engine room', ['wbn-hvac@9.4-29']],
      ['Fuel tanks, Watts Bar', 'four to a generator, in the foundation', ['wbn2-bases@B 3.8-40']],
    ],
    more: [
      ['A room for each engine', 'A spare engine is no help if the same accident can reach both. McGuire’s diesel generators stand in separate rooms, protected against tornadoes, flying debris and earthquakes. Fire walls and fire doors keep a fire in one room from spreading to the next, and each engine has its own supporting equipment beside it.', ['mcguire-ch8@8.3-9']],
      ['Fans that start with the engine', 'A large diesel gives off a great deal of heat. At Watts Bar an exhaust fan starts by itself as soon as the engine does. Each engine room has a ventilation system of its own with two fans, designed to keep the average temperature of the room no higher than 120 °F (49 °C).', ['wbn-hvac@9.4-29', 'wbn-hvac@9.4-30']],
      ['Fuel under the floor', 'Each of Watts Bar’s generators has four connected tanks set into the building’s foundation. Together they hold enough for seven days at the heaviest load expected after an accident. The first week’s fuel is therefore already in the building, and nobody has to bring it in from outside.', ['wbn2-bases@B 3.8-40']],
    ],
    related: ['diesel', 'dieselFuel', 'switchgear', 'servicePump'],
    read: 'blackout',
  },
  diesel: {
    specs: [
      ['Rating, Watts Bar', '4,400 kW each', ['wbn1-dg@E-7']],
      ['Engines, Watts Bar', 'two of 16 cylinders, 900 turns a minute', ['wbn1-dg@E-7']],
      ['Time to be ready, Watts Bar', '10 seconds', ['wbn1-dg@E-32']],
      ['Rating, Catawba', '7,000 kW each', ['catawba-ch8@8.3-11']],
      ['Time to take load, Catawba', '11 seconds', ['catawba-ch8@8.3-11']],
    ],
    more: [
      ['Started by a blast of air', 'An engine cannot begin to run until something else turns its crankshaft. Here it is compressed air, kept in tanks at a typical pressure of about 250 psig (1.7 MPa). In some engines the air is blown straight into the cylinders, and in others it spins an air motor. Watts Bar’s tanks must hold enough for five starts without being refilled.', ['edg-start@7-2', 'edg-start@7-3', 'edg-start@7-28', 'wbn2-bases@B 3.8-42']],
      ['One thing at a time', 'A motor draws a rush of current as it starts, and several at once could damage the generator. So timers bring the pumps back one by one. In the training manual’s sequence for a lost grid, a charging pump starts after 2 seconds, a component cooling pump after 6.5 and a service water pump after 11.', ['wtsm-electrical@6-17', 'wtsm-electrical@6-18']],
      ['Practice every month', 'Watts Bar’s generators are tested at least once every 31 days, and each test runs for at least an hour so that the engine reaches a steady temperature. Every 18 months each has to run for at least 24 hours without a stop. McGuire’s aim is that its diesels should work at least 95 times in 100.', ['wbn2-bases@B 3.8-16', 'wbn2-bases@B 3.8-25', 'wbn2-bases@B 3.8-32', 'mcguire-ch8@8.3-7']],
    ],
    related: ['dieselFuel', 'dieselBuilding', 'switchgear', 'batteries', 'servicePump'],
    read: 'blackout',
  },
  dieselFuel: {
    specs: [
      ['For each generator, Watts Bar', 'at least 56,754 gal (214,800 L)', ['wbn2-bases@B 3.8-45']],
      ['How long it lasts, Watts Bar', '7 days', ['wbn2-bases@B 3.8-40']],
      ['Day tank, Watts Bar', 'about 550 gal (2,080 L) per engine', ['wbn2-bases@B 3.8-40']],
      ['How long it lasts, McGuire', 'at least 5 days', ['mcguire-ch8@8.3-8']],
    ],
    more: [
      ['Living things in the fuel', 'Diesel fuel can spoil in the tank. Bacteria grow where there is a little water, and Watts Bar’s rules call this a major cause of bad fuel. The remedy is to take away the water. It is removed from the small tanks beside the engines, and from the large storage tanks too, once every 31 days.', ['wbn2-bases@B 3.8-17', 'wbn2-bases@B 3.8-48']],
      ['The sum behind seven days', 'Watts Bar’s figure assumes hard work. For the first two hours the generator is taken to run at 4,840 kW, ten percent over its normal rating, and for the other 166 hours of the week at its full 4,400 kW. The minimum of 56,754 gallons then comes to about 340 gallons (1,280 L) an hour.', ['wbn1-dg@E-21', 'wbn2-bases@B 3.8-45']],
      ['Tanks that feed tanks', 'Fuel moves in stages at Watts Bar. A storage tank out in the yard refills the seven-day tanks in the diesel building. Those keep up the small day tank on each engine’s own frame. A day tank holds enough for about two hours at full load. Its level switches start and stop the pumps that refill it, and an alarm sounds when about an hour’s fuel is left.', ['wbn1-dg@E-17', 'wbn2-bases@B 3.8-40']],
    ],
    related: ['diesel', 'dieselBuilding', 'flexBuilding'],
    read: 'blackout',
  },
};

export const STOPS = {
  generator: {
    title: 'Where motion becomes electricity',
    body: [
      'The turbine’s shaft carries on into the generator. There it spins an electromagnet, the rotor, inside a ring of fixed copper windings, the stator. As the magnetism sweeps past, it drives current through the windings. Watts Bar’s shaft turns 1,800 times a minute. A small generator on the same shaft, the exciter, supplies the current that magnetises the rotor.',
      'The heat has to be carried away. In the NRC training manual’s plant the windings of the stator are cooled by purified water and everything else by hydrogen gas. The current leaves at 22,000 volts through heavy, separate conductors, one for each of its three phases, on its way to the main transformers.',
    ],
    figures: [['1,800', 'turns a minute, Watts Bar'], ['22,000 V', 'at the generator, training manual'], ['5,180 ft³', 'of hydrogen inside, training manual (147 m³)']],
    sources: ['wtsm-electrical', 'wbn-ch1-2014', 'eia-generation'],
    detail: {
      more: [
        ['Sixty swings a second', 'The training manual’s rotor has four magnetic poles, so each turn gives the current two full swings, back and forth. American power runs at 60 swings a second. A four-pole machine has to turn 30 times a second to match it, and that is 1,800 times a minute, the speed of Watts Bar’s shaft.', ['wtsm-electrical@6-30', 'wbn-ch1-2014@1.2-6']],
        ['A magnet that can be adjusted', 'A permanent magnet would always give the same strength. The rotor’s magnetism comes from a current, so it can be turned up or down. A regulator does this all the time by adjusting the exciter, which keeps the generator’s voltage where it should be.', ['wtsm-electrical@6-32', 'wtsm-electrical@6-33', 'wtsm-electrical@6-36']],
        ['Why hydrogen?', 'It does not corrode the metal, it conducts heat well and it is very light, so the rotor does not waste much effort stirring it. The training manual’s casing is welded gas-tight, and the gas inside is kept at 98 percent purity.', ['wtsm-electrical@6-30', 'wtsm-electrical@6-32']],
      ],
      read: 'electricity',
    },
  },
  grid: {
    title: 'Out to the grid, and back',
    body: [
      'The main transformers raise the voltage, to 230,000 volts in the training manual’s plant. More voltage means less current for the same power, and less heat lost on the way. In the switchyard the generator, the transmission lines and the plant’s own supply meet on shared conductors called buses, with circuit breakers between them.',
      'Power flows both ways. A plant that is starting up, or has just stopped, draws electricity from the grid through its startup transformers. That is also the preferred supply for the safety equipment. Diesel generators stand by in case the grid fails.',
    ],
    figures: [['230,000 V', 'on the lines, training manual'], ['9', 'lines from McGuire’s two switchyards'], ['410 tons', 'a very large transformer (372 tonnes)']],
    sources: ['wtsm-electrical', 'mcguire-ch8', 'wbn-ch8', 'doe-transformers'],
    detail: {
      more: [
        ['A tenth of the current', 'Between 22,000 and 230,000 volts the current falls to about a tenth. Heat in a wire goes with the square of the current, so in the same wire the loss would fall to about a hundredth. That is why the voltage is raised before the power sets off across country.', ['wtsm-electrical@6-35', 'wtsm-electrical@6-36']],
        ['Which way is the power going?', 'It depends on the day. While the training manual’s plant is running, it feeds itself from its own generator through one transformer. If the generator trips, automatic switches change over to the startup transformers, and the plant becomes a customer of the grid.', ['wtsm-electrical@6-6', 'wtsm-electrical@6-8']],
        ['Five lines to choose from', 'Watts Bar sends power out on five 500,000 volt lines, and either reactor can use any of them. Its safety equipment is fed from another place altogether, the 161,000 volt switchyard of a dam about 1.5 miles (2.4 km) away.', ['wbn-ch8@8.1-1', 'wbn-ch8@8.2-1', 'wbn-ch8@8.2-2']],
      ],
      read: 'electricity',
    },
  },
  controlroom: {
    title: 'People, and automatic guards',
    body: [
      'The plant is run from this room. With one reactor running, American rules ask for at least four licensed operators on each shift, and one of them must be at the controls at all times. The boards show the state of every main system, and alarms call attention to anything unusual.',
      'Behind the operators stands an automatic system. Four channels of instruments watch the reactor. If two of the four agree that a limit has been passed, two breakers cut the power to the control rods and the rods drop. The breakers also open if their own power is lost.',
    ],
    figures: [['2 of 4', 'channels must agree'], ['2.7 s', 'for most of the rod drop, Watts Bar’s safety analysis'], ['4', 'licensed operators at least, one unit running']],
    sources: ['wtsm-rps', 'wtsm-trips', 'wbn-ch15', 'cfr-50-54'],
    detail: {
      more: [
        ['Why power off means stop', 'The protection system is arranged so that its most likely failure, a loss of its own supply, looks like danger. Its switches turn off, the coils that hold the trip breakers closed lose their current, and the reactor trips. Nothing has to be switched on for the rods to fall.', ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-5', 'wtsm-rps@12.1-8']],
        ['The same air, cleaned again', 'If there is an accident, or smoke or radiation outside, Watts Bar’s control room shuts itself off from the outdoors. Its air is then sent round and round through filters and charcoal, so that the operators can stay at their posts.', ['wbn-hvac@9.4-1']],
        ['Practice on a copy', 'Operators earn their licences partly on a simulator of their own plant’s reactor, and are tested on how they work every year after that. A licence lasts six years, and it ends if the person leaves the job.', ['operator-licensing']],
      ],
      read: 'control',
    },
  },
  diesels: {
    title: 'Ready in ten seconds',
    body: [
      'If the grid fails, these engines start by themselves. Compressed air sets them turning, and within ten seconds Watts Bar’s must be up to speed and making electricity. Each of its four sets has two 16-cylinder engines with one generator between them, rated at 4,400 kW.',
      'They do not run the whole plant. They feed the safety equipment, above all the pumps that keep the reactor cool. The pumps are switched on one after another, so that the engine is never asked to start several at once. Watts Bar’s building holds seven days’ fuel for each set.',
    ],
    figures: [['10 s', 'to be ready, Watts Bar'], ['4,400 kW', 'from each set'], ['7 days', 'of fuel for each set']],
    sources: ['wbn1-dg', 'wbn2-bases', 'wtsm-electrical', 'edg-start'],
    detail: {
      more: [
        ['Three ways to wake them', 'The training manual’s diesels start if the safety buses lose their voltage, if the startup transformer that feeds them does, or if a signal calls for emergency core cooling. In the last case they start even though the grid is healthy, and wait, running, in case it fails.', ['wtsm-electrical@6-13', 'wtsm-esf@12.3-4']],
        ['Kept warm, day and night', 'An engine that may be called on at any moment cannot be left to go cold and dry. Watts Bar’s stand ready with coolant and oil being pumped round them all the time, so that they need no warming up or oiling before they start.', ['wbn2-bases@B 3.8-14']],
        ['Two of everything', 'The safety equipment is divided into two sets, each with its own diesel power, and either is enough to shut the training manual’s reactor down safely. At Catawba reinforced concrete walls stand between the engines, so that trouble in one room stays there.', ['wtsm-electrical@6-11', 'wtsm-electrical@6-14', 'catawba-ch8@8.3-11']],
      ],
      read: 'blackout',
    },
  },
  blackout: {
    title: 'When the grid fails',
    body: [
      'This sequence is an illustration with its timing compressed, not a simulation, and it shows a loss of off-site power, not a complete station blackout. The difference is that here the diesel generators start and feed the safety equipment, while in a station blackout they fail as well, and only the batteries and the steam-driven pump are left.',
    ],
    steps: [
      'The connection to the grid is lost, the switchyard breakers open, and the large pumps that run on ordinary supplies, including the reactor coolant pumps, begin to slow down.',
      'The control rods drop into the core, taking 2.7 seconds for most of the way in Watts Bar’s safety analysis, the chain reaction stops, and the turbine’s steam valves shut.',
      'The diesel generators start by themselves, ready within 10 seconds in the training manual’s plant, and pick up the safety equipment one load after another over about the next 11 seconds.',
      'Within a minute the auxiliary feedwater pumps, one of them driven by steam, are feeding the steam generators at full flow, and the steam they make leaves through relief valves to the open air.',
      'With the big pumps stopped, hot water still rises to the steam generators and cooler water sinks back, so coolant keeps moving through the core by itself.',
      'Hours later, about four after a normal shutdown, the reactor’s water is down to about 350 °F (177 °C), cool enough for the residual heat removal pumps to take over.',
    ],
    figures: [['10 s', 'for the diesels to be ready'], ['1 min', 'to full auxiliary feedwater flow'], ['about 4 h', 'to the residual heat pumps, normal shutdown']],
    sources: ['wtsm-electrical', 'wtsm-afw', 'wtsm-rhr', 'cook-ch4', 'wbn-ch15'],
    detail: {
      more: [
        ['What stops, and what starts', 'The reactor coolant pumps, the pumps for the condenser and the condensate pumps all run on ordinary buses. The diesels are not meant for them. They take over the safety buses, and for a plain loss of the grid the training manual’s timers start charging, component cooling and service water pumps in turn.', ['wtsm-electrical@6-9', 'wtsm-electrical@6-18', 'wtsm-rcs@3.2-16']],
        ['The pump that needs no plug', 'One of the training manual’s three auxiliary feedwater pumps is turned by a small steam turbine. Its steam comes from the very steam generators it feeds, and its controls run on battery power. If the diesels failed too, this pump would still have what it needs.', ['wtsm-afw@5.7-2', 'wtsm-afw@5.7-3', 'wtsm-afw@5.7-5']],
        ['A wheel that keeps on turning', 'Each reactor coolant pump in the training manual’s plant has a flywheel of 13,200 lb (6 tonnes) on its shaft. When the power goes, the wheel’s momentum keeps the pump turning for a while, so that the flow through the core dies away gently as the reactor’s heat falls.', ['wtsm-rcs@3.2-16', 'wtsm-rcs@3.2-21']],
        ['Planned for 40 times', 'D.C. Cook’s designers did not treat a lost grid as a once-in-a-lifetime disaster. They checked that the pipes and vessels of the reactor system could go through such an upset 40 times over the life of the plant.', ['cook-ch4@page 8 of 12']],
      ],
      read: 'blackout',
    },
  },
};

export const CHAPTERS = [
  {
    id: 'electricity',
    title: 'Out to the grid',
    lead: 'The whole plant exists to push electric current down a wire. This chapter follows that current from the spinning magnet that makes it to the lines that carry it away, and explains why a nuclear plant also needs electricity to come back.',
    blocks: [
      { p: 'In 1831 Michael Faraday found that moving a magnet inside a coil of wire makes a current flow in the wire. A power station’s generator uses the same effect on a grand scale. Its magnet is the rotor, a shaft machined from a single piece of forged steel, with coils on it that turn it into an electromagnet. Round it stands the stator, a fixed cylinder of insulated windings. The turbine spins the rotor, the magnetism sweeps past the windings, and current flows.', cite: ['eia-generation', 'wtsm-electrical@6-31'] },
      { p: 'The speed matters. The NRC, the American nuclear regulator, has a training manual that describes one plant in detail. Its generator has four magnetic poles, so the current in each winding swings back and forth twice in every turn. American electricity swings 60 times a second. To keep that rhythm a four-pole machine has to turn 30 times a second, or 1,800 times a minute, which is the speed of the shaft at Watts Bar.', cite: ['wtsm-electrical@6-30', 'wbn-ch1-2014@1.2-6'] },
      { figures: [['1,280 MVA', 'rating of the training manual’s generator', 'wtsm-electrical@6-30'], ['1,411 MVA', 'rating at Watts Bar', 'wbn-ch1-2014@1.2-6'], ['22,000 V', 'at the terminals, training manual', 'wtsm-electrical@6-30'], ['98%', 'purity of the hydrogen inside, training manual', 'wtsm-electrical@6-32']] },
      { h: 'Cooled by gas and by water' },
      { p: 'Twice the current makes four times the heat, so a large generator’s operating limits are mostly about temperature. The training manual’s machine is filled with hydrogen at 75 psig (517 kPa) to carry the heat away. Hydrogen seems a strange choice, since it burns, but it conducts heat well, does not corrode metal and is so light that the rotor spins in it with less drag. The casing is welded gas-tight to hold it in. One part is cooled in another way. The copper bars of the stator are hollow, and purified water runs through them.', cite: ['wtsm-electrical@6-30', 'wtsm-electrical@6-31', 'wtsm-electrical@6-32', 'wtsm-electrical@6-36'] },
      { p: 'The rotor’s magnetism needs a steady current of its own. A smaller generator on the same shaft, the exciter, makes it, and a regulator adjusts the exciter to hold the voltage of the big machine where it should be. The training manual’s exciter passes its current to the spinning rotor through graphite brushes that ride on rings.', cite: ['wtsm-electrical@6-32', 'wtsm-electrical@6-33', 'wtsm-electrical@6-36'] },
      { p: 'Before a generator is connected to the grid it has to be in step with it, like someone stepping on to a moving walkway. The voltages must be nearly the same and the swings must line up. At the training manual’s plant a relay lets the first breaker close only if the voltages are within 10,000 volts of each other and the generator is running very slightly fast, so that the two rhythms drift slowly into line.', cite: ['wtsm-electrical@6-34'] },
      { show: [['stop', 'generator', 'Tour: the generator'], ['part', 'exciter', 'Show the exciter']] },
      { h: 'Trading current for voltage' },
      { p: 'Electric power is voltage multiplied by current. The same power can travel as a large current at a low voltage or a small current at a high one, and the small current wastes far less as heat. At full rating the training manual’s generator works out at about 34,000 amperes in each of its three phases, the three currents that take turns to rise and fall. After the main transformers have raised the voltage to 230,000 volts, only about 3,200 amperes are needed.', cite: ['wtsm-electrical@6-30', 'wtsm-electrical@6-35', 'wtsm-electrical@6-36'] },
      { p: 'Transformers for this work are huge. The U.S. Department of Energy puts large ones at about 100 to 400 tons (91 to 363 tonnes) and calls them custom-designed. In its 2014 report the wait for a new one could stretch beyond 20 months. The training manual’s plant has two sets working side by side, either of which can carry two-thirds of the output.', cite: ['doe-transformers@vi', 'wtsm-electrical@6-35'] },
      { p: 'Not all of the power leaves. Before the main transformers a branch goes to another one, the unit auxiliary transformer, which lowers the voltage for the plant’s own equipment. More transformers step it down again and again, because a big pump and a small instrument need very different supplies. The table follows the voltage up to the grid and down to the last sensor.', cite: ['wtsm-electrical@6-6', 'wtsm-electrical@6-9', 'wtsm-electrical@6-21'] },
      {
        table: {
          caption: 'Voltages from the generator to the grid, and down to the instruments',
          head: ['Where', 'Training manual’s plant', 'McGuire'],
          rows: [
            ['Generator', ['22,000 V', 'wtsm-electrical@6-5'], ['24,000 V', 'mcguire-ch8@8.1-1']],
            ['Transmission lines', ['230,000 V', 'wtsm-electrical@6-5'], ['230,000 V for Unit 1, 525,000 V for Unit 2', 'mcguire-ch8@8.1-1']],
            ['Largest motors, such as the reactor coolant pumps', ['12,470 V', 'wtsm-electrical@6-9'], ['6,900 V', 'mcguire-ch8@8.1-2']],
            ['Safety buses, fed by the diesels if the grid fails', ['4,160 V', 'wtsm-electrical@6-13'], ['4,160 V', 'mcguire-ch8@8.1-2']],
            ['Smaller motors and equipment', ['480 V', 'wtsm-electrical@6-20'], ['600 V', 'mcguire-ch8@8.3-5']],
            ['Instruments and controls', ['120 V AC', 'wtsm-electrical@6-22'], ['120 V AC', 'mcguire-ch8@8.1-2']],
            ['Batteries', ['125 V DC', 'wtsm-electrical@6-27'], ['125 V and 250 V DC', 'mcguire-ch8@8.1-2']],
          ],
        },
      },
      { note: 'AC is alternating current, which swings back and forth. DC is direct current, which always flows one way, as it does from a battery.' },
      { h: 'A crossroads for power' },
      { p: 'Beside the plant is its switchyard. The heavy conductors that everything there connects to are called buses. The transmission lines meet them, and so do the lines from the plant’s own transformers. Between them stand circuit breakers, which can cut a circuit while current is flowing, and disconnect switches, which cannot, but which leave a visible gap that people can trust while they work.', cite: ['wtsm-electrical@6-5', 'wtsm-electrical@6-7', 'wtsm-electrical@6-8'] },
      {
        list: [
          ['Watts Bar connects its two reactors to five 500,000 volt lines through a yard with two buses. Any line or generator can use either bus, or both.', ['wbn-ch8@8.1-1']],
          ['McGuire has two yards. Unit 1 feeds a 230,000 volt network over five double lines, and Unit 2 a 525,000 volt network over four single ones.', ['mcguire-ch8@8.1-1']],
          ['Catawba is joined to the grid by six lines, each with two circuits. Any one of its breakers can be taken out for work without cutting off a line.', ['catawba-ch8@8.2-1']],
        ],
      },
      { h: 'A plant that needs the grid' },
      { p: 'A nuclear plant is also a customer. The generator can supply the plant’s own needs only while it is running. When the plant starts up or shuts down, or trips without warning, its equipment is fed from the grid. In the training manual’s plant two startup transformers do this. They are kept live all the time, and if the generator trips they take over automatically.', cite: ['wtsm-electrical@6-6', 'wtsm-electrical@6-8', 'wtsm-electrical@6-9'] },
      { p: 'The need does not end when the reactor stops, because its fuel goes on giving off heat and pumps must take that heat away. So the grid is the preferred supply for the safety equipment as well, and it has to arrive by two independent routes. Watts Bar’s two lines stand far enough apart that a falling tower on one could not reach the other.', cite: ['iaea-decay@42', 'wtsm-electrical@6-2', 'wbn-ch8@8.2-2'] },
      { p: 'Even so, the grid does fail now and then. An NRC study of American plants between 1986 and 2004 put the chance at about 3.6 percent for each year that a reactor runs, or once in about 28 years. The chapter on losing the grid looks at what happens next.', cite: ['nureg-cr-6890@xi'] },
      { show: [['stop', 'grid', 'Tour: out to the grid'], ['part', 'startupTransformer', 'Show the startup transformer'], ['stop', 'blackout', 'Tour: when the grid fails']] },
    ],
  },
  {
    id: 'control',
    title: 'Running it: the control room and automatic protection',
    lead: 'People run the plant, but they are not asked to be faster than a machine. This chapter is about the crew in the control room and the automatic system behind them, which can stop the reactor in seconds without asking anyone.',
    blocks: [
      { p: 'While an American reactor is running, its control room is never empty. With one reactor running, the rules ask for at least two senior reactor operators and two reactor operators on each shift. One of the seniors has to be in the control room, and in addition someone with a licence must be at the controls at all times.', cite: ['cfr-50-54'] },
      { p: 'Each of those licences belongs to a person and comes from the regulator, the NRC. Candidates bring several years of related experience and then train in classrooms, on the job and on a simulator. The examination has a written part, and a practical part in which they walk through the plant and show what they can do on its simulator.', cite: ['operator-licensing'] },
      {
        figures: [['6 years', 'before a licence expires', 'operator-licensing'], ['24 months', 'to complete each round of retraining', 'operator-licensing'], ['Every year', 'an operating test for each operator', 'operator-licensing']],
      },
      { p: 'The room is built to be lived in through an accident. Watts Bar’s is kept at a slightly higher pressure than the air around it, so that leaks go outwards. If the emergency cooling starts, or radiation or smoke is found in the air coming in, the room closes itself off and cleans its own air through filters and charcoal.', cite: ['wbn-hvac@9.4-1', 'wbn-hvac@9.4-4'] },
      { p: 'At Watts Bar the cables for the control room are spread out and sorted in a room one floor below. Another plant, Browns Ferry, showed in 1975 how much depends on such a place. A worker’s candle set fire to a cable seal there, and the fire burned for almost eight hours and damaged over 1,600 cables. The rules written afterwards ask for duplicate equipment to be kept apart, and for a way of shutting down that does not depend on the main control room.', cite: ['wbn-hvac@9.4-3', 'wbn-hvac@9.4-6', 'fire-history@3', 'fire-history@4'] },
      { show: [['stop', 'controlroom', 'Tour: the control room'], ['part', 'controlBuilding', 'Show the control building'], ['part', 'cableRoom', 'Show the cable room']] },
      { h: 'Two out of four' },
      { p: 'Behind the boards a second set of eyes is always open. The reactor protection system reads pressures, temperatures, flows, water levels and the power of the reactor itself. If any of them goes past its limit, the system trips the reactor, which means that it drops the control rods and stops the chain reaction. No one has to decide anything.', cite: ['wtsm-rps@12.1-1', 'wtsm-rps@12.1-3', 'wtsm-rods@8.1-12'] },
      { p: 'It must never miss a real danger, and it should not stop the plant for a false one. In the NRC training manual’s plant the most important readings are therefore taken by four separate channels, each with its own instruments, cable routes and power supply. Any two of the four must agree. One broken channel can neither cause a trip nor prevent one. When a channel is being tested it is set to vote for a trip, and one of the other three is then enough.', cite: ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-4', 'wtsm-rps@12.1-6', 'wtsm-rps@12.1-11'] },
      {
        table: {
          caption: 'Some of the signals that trip the reactor in the training manual’s plant',
          head: ['Signal', 'Limit', 'How many must agree', 'What it guards against'],
          rows: [
            ['Reactor power too high', ['109% of full power', 'wtsm-trips@12.2-15'], ['2 of 4', 'wtsm-trips@12.2-15'], ['Too much heat for the fuel', 'wtsm-trips@12.2-3']],
            ['Coolant pressure too low', ['1,865 psig (12.9 MPa)', 'wtsm-trips@12.2-16'], ['2 of 4', 'wtsm-trips@12.2-16'], ['Steam forming in the core', 'wtsm-trips@12.2-6']],
            ['Coolant pressure too high', ['2,385 psig (16.4 MPa)', 'wtsm-trips@12.2-16'], ['2 of 4', 'wtsm-trips@12.2-16'], ['Damage to pipes and vessels', 'wtsm-trips@12.2-6']],
            ['Coolant flow too low', ['90% of normal in a loop', 'wtsm-trips@12.2-16'], ['2 of 3', 'wtsm-trips@12.2-16'], ['Fuel losing its cooling', 'wtsm-trips@12.2-6']],
            ['Voltage at the coolant pumps too low', ['68.6% of normal', 'wtsm-trips@12.2-16'], ['1 of 2 on each of two buses', 'wtsm-trips@12.2-16'], ['Loss of flow, before it happens', 'wtsm-trips@12.2-6']],
            ['Water in a steam generator too low', ['11.5% on the narrow gauge', 'wtsm-trips@12.2-17'], ['2 of 3 on any one', 'wtsm-trips@12.2-17'], ['Nowhere for the heat to go', 'wtsm-trips@12.2-7']],
            ['An operator decides', 'none', ['Either of 2 switches', 'wtsm-trips@12.2-2'], ['Anything else', 'wtsm-trips@12.2-18']],
          ],
        },
      },
      { p: 'The operators can always act first. Either of two switches in the training manual’s control room trips the reactor and the turbine. The manual also gives a reason for having so many signals. More than one of them protects the plant against the same event, so if one failed to notice, another would.', cite: ['wtsm-trips@12.2-2'] },
      { h: 'Off means stop' },
      { p: 'Each channel ends in a bistable, an electronic switch that is on while its reading is safe and turns off when the limit is reached. The logic downstream reads “off” as a vote to trip. A blown fuse or a dead cable gives the same answer as a real danger. The designers chose it that way because losing power is the most likely way for such equipment to fail, and it should fail safely.', cite: ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-5', 'wtsm-rps@12.1-6'] },
      { p: 'The last step is the reactor trip breakers. Two of them stand one after the other on the supply to the control rod drives, and each is held closed by a coil that needs current. The logic is built twice, in two independent trains, and each train takes the current from its own breaker’s coil. If just one breaker opens, the magnets that hold the rods up lose their power and the rods fall into the core. Watts Bar’s safety analysis allows 2.7 seconds for the first 85 percent or so of the drop.', cite: ['wtsm-rps@12.1-2', 'wtsm-rps@12.1-3', 'wtsm-rps@12.1-8', 'wtsm-rods@8.1-12', 'wbn-ch15@15.1-5'] },
      { p: 'All of this can be tested while the plant runs. A spare breaker beside each trip breaker is closed first, so that the main one can open without dropping the rods. The protection system is also shielded from the everyday controls. Where both need the same reading, it passes through an amplifier that works in one direction only, and a fault in the controls cannot travel back.', cite: ['wtsm-rps@12.1-3', 'wtsm-rps@12.1-4', 'wtsm-rps@12.1-6', 'wtsm-rps@12.1-8'] },
      { show: [['part', 'tripBreakers', 'Show the trip breakers'], ['part', 'protection', 'Show the protection cabinets']] },
      { h: 'Starting things as well as stopping them' },
      { p: 'A second family of signals starts the equipment that deals with an accident. The most important is the safety injection signal, which calls for emergency cooling of the core. In the training manual’s plant it is given when the coolant’s pressure falls to 1,807 psig (12.5 MPa), or when the pressure inside the containment building reaches 3.5 psig (24 kPa), a sign that something is leaking there. Two of three channels have to agree. Operators can also give it by hand.', cite: ['wtsm-esf@12.3-3', 'wtsm-esf@12.3-10'] },
      {
        list: [
          ['The reactor is tripped, if it has not tripped already.', ['wtsm-esf@12.3-4']],
          ['The pumps that force emergency cooling water into the reactor are started, and a first group of the pipes that pass through the containment wall is closed off.', ['wtsm-esf@12.3-4']],
          ['The ordinary feedwater is cut off, and auxiliary feedwater takes its place in the steam generators.', ['wtsm-esf@12.3-4']],
          ['The diesel generators start, even if the grid is working normally.', ['wtsm-esf@12.3-4']],
        ],
      },
      { p: 'Here the logic is turned round. Tripping happens by taking power away, but a pump can only be started by giving it power, so these signals switch relays on. The operators cannot interrupt the sequence until a timer of about a minute has run and the trip has been confirmed. After that they may reset the signal and take over, one piece of equipment at a time.', cite: ['wtsm-esf@12.3-1', 'wtsm-esf@12.3-5', 'wtsm-esf@12.3-6'] },
      { note: 'The limits in this chapter are those of the plant in the training manual. Real plants have their own, set out in their licences.' },
    ],
  },
  {
    id: 'blackout',
    title: 'When the grid goes away',
    lead: 'A reactor can be stopped in seconds, but its heat cannot. The pumps that carry the heat away need electricity, so losing the connection to the grid is one of the things that plants prepare for most carefully. Here is what happens, step by step.',
    blocks: [
      { p: 'Engineers call it a loss of off-site power. An NRC study counted such events at American plants from 1986 to 2004 and found a rate of about 3.6 for every hundred years that a reactor runs. Just over half were caused by trouble on the grid itself, 29 percent by faults in the switchyard, 13 percent by the weather and 6 percent by something inside the plant. Failures of the grid lasted 2.4 hours on average. On August 14, 2003, a single blackout cut off nine plants at once.', cite: ['nureg-cr-6890@xi', 'nureg-cr-6890@xii'] },
      { p: 'What stops is all the heavy equipment on ordinary supplies: the reactor coolant pumps, the pumps for the condenser and the condensate pumps. The reactor trips, and so does the turbine. What must go on is the removal of heat, and that now depends on the diesel generators and on steam.', cite: ['wtsm-electrical@6-9', 'wtsm-trips@12.2-6', 'cook-ch4@page 7 of 12'] },
      {
        timeline: {
          title: 'A lost grid against the clock',
          sub: 'Times that plants allow for or plan on. The scale is stretched so that seconds and days both fit.',
          from: 0.5,
          to: 1000000,
          ticks: [[1, '1 s'], [10, '10 s'], [60, '1 min'], [600, '10 min'], [3600, '1 h'], [86400, '1 day'], [604800, '1 week']],
          events: [
            { t: 0, when: '0', title: 'The grid is lost', text: 'Voltage falls on every bus in the plant that is not backed by a battery. The reactor coolant pumps begin to slow, with heavy flywheels to keep them turning for a while.', cite: ['cook-ch4@page 7 of 12', 'wtsm-rcs@3.2-16'], show: ['stop', 'blackout', 'Watch the sequence'] },
            { t: 1.5, title: 'The low voltage trips the reactor', text: 'Watts Bar’s safety analysis allows this long between low voltage at the coolant pumps and the release of the rods.', cite: ['wbn-ch15@15.1-23'], show: ['part', 'tripBreakers', 'Show the trip breakers'] },
            { t: 4.2, title: 'The rods are most of the way in', text: 'The same analysis allows another 2.7 seconds for them to fall about 85 percent of the way. In such analyses this is the part of the drop that counts.', cite: ['wbn-ch15@15.1-5', 'wbn-ch15@15.1-23'] },
            { t: 10, title: 'The diesel generators are ready', text: 'In the training manual’s plant they must be running and feeding their safety buses within ten seconds of the signal to start. Watts Bar’s have the same limit, and Catawba’s have eleven.', cite: ['wtsm-electrical@6-12', 'wbn1-dg@E-32', 'catawba-ch8@8.3-11'], show: ['part', 'diesel', 'Show the diesels'] },
            { t: 21, title: 'The last timer runs out', text: 'The training manual’s timers have started a charging pump after 2 seconds, a component cooling water pump after 6.5 and a service water pump after 11.', cite: ['wtsm-electrical@6-18'] },
            { t: 60, title: 'Auxiliary feedwater at full flow', text: 'The training manual’s three pumps are delivering their rated flow within a minute of the signal. Two have electric motors, and the third is driven by steam.', cite: ['wtsm-afw@5.7-2'], show: ['part', 'afwTurbine', 'Show the steam-driven pump'] },
            { t: 8640, title: 'The grid is back, on average', text: 'The NRC study’s mean for a failure of the grid itself is 2.4 hours. For one that starts inside the plant it is 1.7.', cite: ['nureg-cr-6890@xii'] },
            { t: 14400, title: 'The residual heat pumps can take over', text: 'In an ordinary shutdown at the training manual’s plant this comes about four hours after the reactor stops, at about 350 °F (177 °C) and 425 psig (2.9 MPa).', cite: ['wtsm-rhr@5.1-4'], show: ['part', 'rhrPump', 'Show the pumps'] },
            { t: 72000, title: 'The reactor is cool', text: 'With both sets of equipment running, the training manual’s plant is designed to go from 350 to 140 °F (177 to 60 °C) in another 16 hours.', cite: ['wtsm-rhr@5.1-4'] },
            { t: 604800, title: 'The fuel tanks need filling', text: 'Watts Bar keeps seven days’ fuel in the diesel building for each generator. By now more must have been brought in, if the grid is still down.', cite: ['wbn2-bases@B 3.8-40'], show: ['part', 'dieselFuel', 'Show the fuel tanks'] },
          ],
          note: 'The times come from several plants and kinds of analysis, so read them as a guide to the order of things. After a real loss of the grid the cooling down may be slower than in an ordinary shutdown.',
        },
      },
      { p: 'The control room does not go dark in the ten seconds before the diesels are ready. Instruments, controls and the coils of the breakers run from batteries, which are always connected. The diesels need them as well, to open their starting-air valves and to give their generators a first touch of magnetism. Then the large pumps come back one at a time, because several starting together could damage the generator.', cite: ['wtsm-electrical@6-18', 'wtsm-electrical@6-24', 'wtsm-electrical@6-27', 'wtsm-electrical@6-28'] },
      { h: 'Heat that will not switch off' },
      { p: 'Splitting uranium leaves fragments that are themselves radioactive, and as they decay they give off heat. It falls quickly at first, because the shortest-lived fragments go first, and then ever more slowly. For a reactor that has run for a long time at 3,000 MW of heat, the International Atomic Energy Agency’s teaching notes give 185 MW after one second, 38 MW after an hour and 13 MW after a day.', cite: ['iaea-decay@41', 'iaea-decay@42'] },
      {
        line: {
          title: 'Heat from the fuel after the reactor stops',
          sub: 'Percent of full power, after a long period of operation',
          from: 1,
          to: 2592000,
          max: 12,
          unit: '% of full power',
          levels: [0, 3, 6, 9, 12],
          ticks: [[1, '1 s'], [60, '1 min'], [3600, '1 h'], [86400, '1 day'], [604800, '1 week']],
          points: [[1, 6.2], [60, 3.6], [3600, 1.3], [28800, 0.6], [86400, 0.4], [604800, 0.2], [2592000, 0.1]],
          limit: { v: 10, label: 'Steam the relief valves can let out, about 10%' },
          marks: [{ t: 1, v: 6.2, label: '6.2% after 1 s' }, { t: 3600, v: 1.3, label: '1.3% after 1 h' }, { t: 86400, v: 0.4, label: '0.4% after 1 day' }],
          note: 'The line joins seven values from one table, the last of them at one month. The relief valves are those of the training manual’s plant, where each of the four can pass about 2.5 percent of the full steam flow.',
          cite: ['iaea-decay@42', 'wtsm-steam@7.1-5'],
        },
      },
      { h: 'Carried by rising water' },
      { p: 'The steam generators stand higher than the reactor. Water heated in the core rises to them, gives up its heat, grows denser and sinks back to the core. This natural circulation needs no pump. It is far too weak for a reactor at power, but enough for one that has been shut down, as long as the steam generators are supplied with water and their steam can escape. The condenser cannot be used without its cooling water pumps, so the steam goes to the open air through relief valves. It comes from the side of the plant that is kept separate from the reactor’s own water, and holds little or no radioactive material.', cite: ['wtsm-rcs@3.2-26', 'cook-ch4@page 7 of 12', 'cook-ch4@page 8 of 12', 'wtsm-dump@11.2-6', 'pwr-primer@4-20', 'pwr-primer@4-22'] },
      { show: [['stop', 'blackout', 'Play the sequence'], ['stop', 'diesels', 'Tour: the diesel generators']] },
      { h: 'If the diesels fail as well' },
      { p: 'That is a station blackout: no grid, no diesels, and only batteries and steam to work with. It has happened. In March 1990 a truck knocked over a tower beside a transformer at the Vogtle plant while one of Unit 1’s diesels was in pieces for maintenance. The other did not start at once, and the unit was without alternating current for 36 minutes. The plant had been shut down for some time, so there was not much heat to remove.', cite: ['wtsm-electrical@6-4', 'sbo-manual@4.8-3', 'sbo-manual@4.8-10'] },
      { p: 'The feedwater pump driven by steam keeps working in a blackout, with battery power for its controls. The clock is set by the batteries, and by the seals of the reactor coolant pumps, which can begin to leak once they lose their cooling. In 1988 the NRC made a rule that every plant must be able to live through a station blackout for a set time and recover from it. The time depends on how often the plant is likely to lose the grid and how good its diesels are. In practice plants made sure of four or eight hours, and some added another source of power.', cite: ['wtsm-afw@5.7-5', 'sbo-manual@4.8-4', 'sbo-manual@4.8-8', 'cfr-50-63'] },
      { p: 'The rule may have paid off already. Turkey Point added two diesel generators because of it. When Hurricane Andrew struck in 1992 the plant came through. An NRC training text says that without the two new machines it might have lost all alternating current for two and a half hours, a few days after the storm.', cite: ['sbo-manual@4.8-10'] },
      { h: 'Fukushima, and what came after' },
      { p: 'On March 11, 2011, a magnitude 9.0 earthquake cut Japan’s Fukushima Dai-ichi plant off from the grid. The running reactors shut down and the diesels started, as designed. Less than an hour later a tsunami about 46 to 49 ft (14 to 15 m) high flooded the diesels or their switchgear, and Units 1, 2 and 4 lost their batteries’ power as well. A single air-cooled diesel survived, at Unit 6. Three reactors were left without enough cooling, and their cores were badly damaged.', cite: ['fukushima-manual@7.1-18', 'fukushima-manual@7.1-5', 'fukushima-5-years'] },
      { p: 'The lesson was to plan for losing everything at once, and for longer. American plants must now have ways to cool the core, the containment and the spent fuel pool when all alternating current is gone. The industry’s answer is called FLEX. It relies on portable pumps, generators and battery chargers, kept safe on the site, and on two national centres that can send more to any plant within 24 hours.', cite: ['cfr-50-155', 'fukushima-5-years', 'fukushima-lessons@3', 'fukushima-lessons@4', 'fukushima-lessons@5'] },
      {
        list: [
          ['Within an hour, by Watts Bar’s plan, valves are opened to let steam out and begin a slow, controlled cooling.', ['wbn-flex@6']],
          ['Small generators recharge the batteries, so that the instruments stay alive.', ['wbn-flex@7']],
          ['At about 5 hours a large extra generator is connected, and at about 8.5 hours extra pumps can put water into the reactor system.', ['wbn-flex@6']],
          ['The tank that supplies the steam-driven pump holds about 15 hours’ water, and after that other sources are lined up.', ['wbn-flex@6']],
        ],
      },
      { show: [['part', 'flexBuilding', 'Show the FLEX building'], ['part', 'batteries', 'Show the batteries']] },
    ],
  },
];

export const GLOSSARY = [
  ['Bistable', 'An electronic switch that compares a reading with a limit and turns off when the limit is reached. The protection system counts these switches to decide whether to trip the reactor.'],
  ['Breaker and a half', 'A switchyard layout in which any one circuit breaker can be taken out of use without cutting off a transmission line.'],
  ['Bus', 'A heavy conductor that several lines, transformers or machines share, like a crossroads for electric power.'],
  ['Channel', 'One of several separate sets of instruments that measure the same thing. Each has its own sensors, cable route and power supply.'],
  ['Disconnect switch', 'A switch that opens a visible gap in a high-voltage circuit so that people can work safely. It is not made to be opened while current is flowing.'],
  ['Exciter', 'A small generator that supplies the direct current for the rotor of the main generator, which turns the rotor into an electromagnet.'],
  ['FLEX', 'The American nuclear industry’s plan for a long loss of all alternating current, built around portable pumps, generators and battery chargers.'],
  ['Inverter', 'A device that turns direct current from a battery into alternating current for instruments and controls.'],
  ['Loss of off-site power', 'The loss of a plant’s connection to the grid. The emergency diesel generators then supply the safety equipment.'],
  ['MVA, kVA', 'Mega- and kilovolt-ampere: voltage multiplied by current. They are used for the size of generators and transformers, whose limits are set by heating and so by current.'],
  ['Natural circulation', 'The movement of water round the reactor system without pumps. Hot water rises to the steam generators, cools there and sinks back to the core.'],
  ['Station blackout', 'The loss of all alternating current from the grid and from the emergency diesel generators at the same time. Batteries and the supplies they feed are left.'],
  ['Stator', 'The part of a generator that stands still: a ring of windings in which the spinning rotor makes current flow.'],
  ['Switchgear', 'Metal cabinets that hold circuit breakers and hand out power to pumps and other equipment.'],
  ['Train', 'One of two complete and independent sets of safety equipment, each able to do the job alone.'],
];
