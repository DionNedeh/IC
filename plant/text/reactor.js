// Text on the containment, the reactor and its coolant loops: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  shield: 'The concrete outer building that stands round the steel containment vessel. It stops radiation, both from the running coolant system and after an accident, and keeps storms and wind-blown objects off the steel. The ice condenser page opens this building up in full.',
  vessel: 'A free-standing steel shell, the airtight inner layer of the containment. The reactor and its whole coolant system stand inside it, and whatever has to cross the wall does so through sealed, pressure-tight openings. It is the last of three barriers round the radioactive material in the fuel.',
  iceCondenser: 'A ring of tall baskets filled with ice, kept ready inside the containment. If a pipe full of hot, high-pressure water broke, the ice would take up the heat of the escaping steam and hold the pressure in the building down. The ice condenser page is about this system and covers the building in full.',
  reactorVessel: 'A thick steel pot with a bolted lid. It holds the fuel, the control rods and the water that flows between them, at about 150 times the pressure of the air outside. Water comes in near the top, runs down to the bottom and rises through the fuel, which heats it.',
  internals: 'The steel framework inside the reactor vessel. It carries the weight of the fuel, keeps the control rods lined up with it, and steers the water so that nearly all of it passes through the fuel. The upper part lifts out in one piece at refuelling.',
  core: 'The fuel itself: 193 square bundles of thin metal tubes, packed with uranium dioxide pellets and standing side by side in water. Splitting uranium atoms makes the pellets hot, and the water rushing up between the tubes carries the heat away. At Watts Bar Unit 1 that comes to 3,459 megawatts.',
  controlRods: 'Clusters of thin rods that soak up neutrons, the particles that keep the chain reaction going. Pushed into the fuel they slow the reaction, and drawn out they let it grow. In normal running they are almost fully out and ready to drop, while boron dissolved in the water makes the slow adjustments.',
  crdm: 'The machines on top of the reactor that lift and lower the control rods. Each is a sealed steel tube with magnet coils round the outside. Inside, latches climb a grooved shaft one small step at a time. Cut the current and the latches let go, so the rods fall into the fuel.',
  steamGen: 'A tall heat exchanger, one on each loop. Water from the reactor runs inside thousands of thin tubes, and clean water boils on the outside to make steam for the turbine. The tubes are the border between the radioactive half of the plant and the half that is not.',
  rcp: 'A large vertical pump with an electric motor on top, one on each loop. At Watts Bar Unit 1 it moves about 100,000 gallons (380,000 litres) of water a minute, so that heat is carried out of the fuel as fast as it is made.',
  loops: 'The wide steel pipes that join the reactor to its four steam generators and four pumps. In each loop a hot leg leads out of the reactor, an intermediate leg runs from steam generator to pump, and a cold leg leads back. All four stand inside the containment. Only their heat goes on to the turbine.',
  pressurizer: 'A tall tank joined to one of the loops, and the only place in the reactor’s water system where boiling is wanted. The lower part holds water and the upper part steam. Heating the water raises the pressure of the whole system, and spraying cooler water into the steam lowers it.',
  accumulator: 'A steel tank of water with boron in it, and nitrogen gas squeezed in above, one for each loop. It waits behind valves that the reactor’s own pressure keeps shut. If that pressure collapsed, the gas would push the water into the reactor by itself, before any pump had to run.',
  cavity: 'The deep concrete well the reactor stands in, and the steel-lined pool above it. The thick wall holds the vessel and stops its radiation. The pool is filled with borated water for refuelling, so that fuel can be lifted out of the open reactor without ever leaving the water.',
  refuelMachine: 'A bridge crane that travels over the flooded pool above the open reactor. A long mast reaches down into the water, and a gripper inside it takes hold of one fuel assembly at a time. The assembly stays well below the surface from the moment it leaves the core.',
  polarCrane: 'A bridge crane that turns on a circular rail high above the reactor. At each refuelling it lifts off the reactor’s lid and then the steel structures inside. It also handles other equipment in the containment. At Watts Bar the driver works from a cab slung below the bridge.',
};

export const DETAIL = {
  shield: {
    specs: [
      ['Wall, Watts Bar', '3 ft (0.91 m) of concrete', ['wbn2-fsar3@3.8.1-1']],
      ['Width inside, Watts Bar', '125 ft 1 in (38.1 m)', ['wbn2-fsar3@3.8.1-1']],
      ['Wall height, Watts Bar', 'about 150 ft (46 m), to the dome', ['wbn2-fsar3@3.8.1-1']],
    ],
    more: [
      ['At work every day', 'Watts Bar’s safety report gives this building three jobs. Two are for bad days: to shield people from radiation after an accident, and to protect the steel vessel from the weather and from objects flung by a tornado. The third goes on whenever the reactor runs. The concrete screens off radiation from parts of the coolant system inside.', ['wbn2-fsar3@3.8.1-1']],
      ['A shell round a shell', 'At Watts Bar the steel vessel is 115 ft (35.1 m) wide inside and the concrete round it 125 ft 1 in (38.1 m), which leaves a gap of about 5 ft (1.5 m) all the way round. McGuire, built on the same plan, has fans that collect and filter whatever leaks into the gap in an accident. The ice condenser page shows all of this in detail.', ['wbn2-fsar3@3.8.1-1', 'wbn2-fsar3@3.8.2-1', 'mcguire-ch1@1.2-2']],
    ],
    related: ['vessel', 'iceCondenser', 'plantVent', 'airFilters'],
    read: 'safety',
  },
  vessel: {
    specs: [
      ['Width inside, Watts Bar', '115 ft (35.1 m)', ['wbn2-fsar3@3.8.2-1']],
      ['Straight wall, Watts Bar', '114 ft 8⅝ in (35.0 m) high', ['wbn2-fsar3@3.8.2-1']],
      ['Design pressure, Watts Bar', '13.5 psig (93 kPa)', ['wbn2-fsar3@3.8.2-5']],
    ],
    more: [
      ['The last of three walls', 'The U.S. regulator’s training manual counts three barriers between the radioactive material in the fuel and the outdoors. The first is the metal tube round each fuel rod. The second is the steel of the coolant system. The containment is the third, and it is the only one of the three that is a building.', ['wtsm-rcs@3.2-2', 'wtsm-rcs@3.2-3']],
      ['Less to hold back', 'Watts Bar’s vessel is designed for 13.5 psig, which means 13.5 pounds on every square inch above the pressure of the air outside. A plant without ice, described in the training manual, is designed for 60 psig (414 kPa). The ice makes the difference, because it takes up the energy of the steam. The ice condenser page covers the building in full.', ['wbn2-fsar3@3.8.2-5', 'wtsm-containment@5.3-10', 'mcguire-ch1@1.2-2']],
    ],
    related: ['shield', 'iceCondenser', 'reactorVessel', 'polarCrane'],
    read: 'safety',
  },
  iceCondenser: {
    specs: [
      ['Baskets, standard design', '1,944', ['sts-ice@B 3.6-150']],
      ['Ice, standard rules’ example', '2,721,600 lb (1,234 tonnes)', ['sts-ice@3.6-54']],
    ],
    more: [
      ['Kept for one bad day', 'On an ordinary day the ice does nothing to help make electricity. The standard rules for such plants give its main purpose as a large heat sink, which means something that can swallow a great deal of heat, in case hot water and steam escape from the coolant system. Holding the pressure down also weakens the push that could drive radioactive material out of the building.', ['sts-ice@B 3.6-150', 'mcguire-ch1@1.2-2']],
      ['The steam opens the doors', 'Doors at the bottom of the ice are pushed open by the rise in pressure when steam escapes into the lower part of the building. They need no command from the rest of the plant. The ice condenser page takes this building apart in full, from its doors and baskets to the tests that keep it ready.', ['sts-ice@B 3.6-150']],
    ],
    related: ['vessel', 'loops', 'sprayPump', 'accumulator'],
    read: 'safety',
  },
  reactorVessel: {
    specs: [
      ['Pressure inside, Watts Bar', '2,235 psig (15.4 MPa)', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Water in and out, Watts Bar 1', '557.3 and 619.1 °F (292 and 326 °C)', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Heat made, Watts Bar 1', '3,459 megawatts', ['wbn-ufsar4@Table 4.1-1, sheet 1']],
      ['Stainless lining, manual', '0.156 in (4 mm) thick', ['wtsm-reactor@3.1-25']],
      ['Rim for the lid, manual', '32.5 in (0.83 m) wide', ['wtsm-reactor@3.1-4']],
    ],
    more: [
      ['Down before up', 'Water does not go straight from the inlet pipes into the fuel. It runs down a gap between the vessel wall and a steel barrel, turns at the bottom and only then rises through the fuel. So it is the coolest water in the loop that washes the wall on its way down, and the hottest that leaves for the steam generators.', ['wtsm-reactor@3.1-2', 'wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Fifty-eight holes in the floor', 'The bottom of the vessel in the training manual has 58 small openings. Thin, dry steel tubes come up through them into 58 of the fuel assemblies. Neutron detectors on the end of long cables can be pushed up the tubes and through the fuel, to measure how evenly the power is shared out. Before refuelling the tubes are pulled back out of the way.', ['wtsm-reactor@3.1-4', 'wtsm-reactor@3.1-10', 'wtsm-incore@9.2-1', 'wtsm-incore@9.2-2']],
      ['The lid eaten from outside', 'In March 2002 workers at the Davis-Besse plant found a large cavity in the reactor’s lid. Water carrying boric acid had leaked through cracks round a control rod nozzle and corroded the steel away. In the worst place only the stainless lining was left, about ⅜ in (9.5 mm) thick. The plant was allowed to restart about two years later, with a list of conditions.', ['nureg-km5@4', 'nureg-km5@12']],
    ],
    related: ['internals', 'core', 'crdm', 'loops', 'cavity'],
    read: 'core',
  },
  internals: {
    specs: [
      ['Core barrel, manual', '147.25 in (3.74 m) wide, 330.75 in (8.40 m) long', ['wtsm-reactor@3.1-6']],
      ['Plate under the fuel, manual', '18 in (457 mm) thick', ['wtsm-reactor@3.1-7']],
      ['Water through the fuel, manual', '93.5 percent of the flow', ['wtsm-reactor@3.1-23']],
      ['Outlet thermometers, manual', '65', ['wtsm-reactor@3.1-10']],
    ],
    more: [
      ['A barrel hung from the rim', 'The fuel does not stand on the bottom of the vessel. It stands on a thick plate welded to the foot of a steel barrel, and the barrel hangs from a ledge at the vessel’s rim. The top half of the framework comes out at every refuelling. The barrel and plate normally come out only when the vessel wall itself is to be inspected.', ['wtsm-reactor@3.1-7', 'wtsm-reactor@3.1-6']],
      ['Every stray stream counted', 'Water that misses the fuel carries no heat away, so the designers account for all of it. In the training manual’s plant 6.5 percent goes astray. Most of that, 3.85 percent, slips up the tubes the control rods slide in. Another 1.84 cools the plates round the fuel, 0.68 leaks straight from inlet to outlet, and 0.13 is sent to cool the lid.', ['wtsm-reactor@3.1-23']],
      ['A catch underneath', 'If the framework ever dropped, a second support below it would stop the fall. It has four columns made to absorb energy, and it leaves so little room to fall that the plate above the fuel would still hold the tops of the assemblies in line.', ['wtsm-reactor@3.1-7']],
    ],
    related: ['reactorVessel', 'core', 'controlRods', 'polarCrane'],
    read: 'core',
  },
  core: {
    specs: [
      ['Fuel height, Watts Bar', '143.7 in (3.65 m)', ['wbn-ufsar4@Table 4.1-1, sheet 4']],
      ['Width across, Watts Bar', '132.7 in (3.37 m)', ['wbn-ufsar4@Table 4.1-1, sheet 4']],
      ['Heat per foot of rod, Unit 1', '5.52 kW on average (18.1 kW/m)', ['wbn-ufsar4@Table 4.1-1, sheet 1']],
      ['Water speed, Watts Bar', '14.7 ft (4.5 m) a second', ['wbn-ufsar4@Table 4.1-1, sheet 1']],
      ['Fuel weight, Watts Bar', '222,645 lb (101 tonnes)', ['wbn-ufsar4@Table 4.1-1, sheet 2']],
    ],
    more: [
      ['Limited by the foot', 'Nobody can put a thermometer inside a fuel pellet while the reactor runs. So the limit is set as heat per foot of rod, which can be worked out. Uranium dioxide melts at about 5,000 °F (2,760 °C), and the reactor is made to shut itself down before the heat per foot reaches its limit.', ['nrc-reactor-tech@1-12']],
      ['Poison on purpose', 'A fresh core has fuel for many months ahead and would be too lively without something to hold it back. Boron in the water does part of the work. The core in the training manual also has 1,440 rods of glass containing boron. Substances like this are called burnable poisons, because taking in neutrons slowly uses them up.', ['wtsm-physics@2.1-18', 'wtsm-reactor@3.1-17', 'wtsm-reactor@3.1-27', 'wtsm-reactor@3.1-22']],
      ['A third at a time', 'Every 18 to 24 months about a third of the fuel in a reactor is taken out and replaced. The rest is moved to new places. One way to lay it out is to put old fuel round the edge, where it sends fewer neutrons into the vessel wall, and new fuel towards the middle.', ['nrc-fuel', 'wtsm-reactor@3.1-2']],
    ],
    related: ['internals', 'controlRods', 'reactorVessel', 'newFuel', 'fuelPool'],
    read: 'core',
  },
  controlRods: {
    specs: [
      ['Clusters, Watts Bar', '57', ['wbn-ufsar4@Table 4.1-1, sheet 3']],
      ['One step, manual', '⅝ in (16 mm)', ['wtsm-rods@8.1-5']],
      ['Speed, manual', '8 to 72 steps a minute', ['wtsm-rods@8.1-5']],
      ['Longest fall, Watts Bar 2', '2.7 seconds, to the slow zone', ['wbn2-ts@3.1-9']],
    ],
    more: [
      ['Two teams', 'Some clusters are kept for shutting down. They stay fully out while the reactor runs and go in only when it trips, which means shuts down at once. The others, the control banks, make adjustments. Four to nine clusters move together as a bank, and the banks are drawn out in turn, A, B, C and D, each starting before the last has finished.', ['wtsm-reactor@3.1-16', 'wtsm-rods@8.1-2', 'wtsm-rods@8.1-8']],
      ['Taking orders from the turbine', 'In automatic, the rods follow a thermometer. A target temperature for the water is worked out from the power of the turbine and compared with the real one. Within 1.5 °F (0.8 °C) of the target nothing moves. At 5 °F (2.8 °C) or more the rods run at full speed, 72 steps a minute, which is 45 in (1.1 m).', ['wtsm-rods@8.1-7', 'wtsm-rods@8.1-8', 'wtsm-rods@8.1-5']],
      ['In is always allowed', 'Several interlocks can stop the rods from being pulled out. One acts when power passes 103 percent, and another when the last bank is nearly all the way out already. None of them stops the rods from going in. The training manual says that they can always be inserted, by hand or by the automatic system.', ['wtsm-rods@8.1-14', 'wtsm-rods@8.1-15']],
    ],
    related: ['crdm', 'core', 'tripBreakers', 'boricTank', 'controlRoom'],
    read: 'core',
  },
  crdm: {
    specs: [
      ['Built for, manual', '650 °F and 2,485 psig (343 °C, 17.1 MPa)', ['wtsm-reactor@3.1-20']],
      ['Coils on each, manual', '3', ['wtsm-reactor@3.1-20']],
      ['Grooves on the shaft, manual', 'every ⅝ in (16 mm)', ['wtsm-reactor@3.1-21']],
      ['Power supply, manual', '260 volts from two generators', ['wtsm-rods@8.1-12']],
    ],
    more: [
      ['A power supply of their own', 'The drives get their current from generators of their own. In the training manual’s plant two electric motors of 150 horsepower (112 kW) each turn a generator, and the pair feeds all the drives through two switches in a row, the reactor trip breakers. Opening either switch cuts the current, and every rod falls.', ['wtsm-rods@8.1-12', 'wtsm-rps@12.1-3']],
      ['From hand to hand', 'Each drive has two sets of latches. One holds the rod still. To climb, the second set grips the shaft and lifts it by ⅝ in (16 mm), and the first takes hold again one groove lower. The first set can move only 1/16 in (1.6 mm), just enough to pass the weight from one set to the other.', ['wtsm-reactor@3.1-21']],
      ['Magnets that need a breeze', 'The coils stand on top of a very hot vessel, and the tubes they surround are full of the reactor’s own water. Fans keep them cool by blowing air down the outside of the stack. In the training manual’s plant the fans must be running whenever the reactor’s water is above 350 °F (177 °C).', ['wtsm-reactor@3.1-20', 'wtsm-reactor@3.1-21']],
    ],
    related: ['controlRods', 'reactorVessel', 'tripBreakers', 'protection'],
    read: 'core',
  },
  steamGen: {
    specs: [
      ['Steam made, Watts Bar 1', '548.2 °F at 1,030 psia (287 °C, 7.1 MPa)', ['wbn-ufsar5@Table 5.1-1, sheet 1', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['Reactor water, Watts Bar 1', 'in at 619.1 °F, out at 557.0 °F (326 and 292 °C)', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Feedwater in, Watts Bar 1', '441.8 °F (228 °C)', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Leak allowed, standard rules', '150 gallons (570 L) a day each', ['sts-leak@3.4.13-1']],
      ['Largest in the U.S.', 'up to 70 ft (21 m), 800 tons (726 tonnes)', ['nrc-sg']],
    ],
    more: [
      ['Alarms on the clean side', 'If a tube leaks, radioactivity turns up where there should be none. A little water is drawn off from the steam generators all the time to keep them clean, and it passes a radiation monitor. So does the air pumped out of the condenser, where the steam ends up. Chemists test samples of the water as well.', ['wtsm-rcs@3.2-14', 'wtsm-rcs@3.2-23']],
      ['Better metal the second time', 'Many plants have had to replace their steam generators because the tubes, made of an alloy called 600, cracked under stress and corrosion. Most replacements built since 1989 use alloy 690, which has more chromium. By the regulator’s count 73 percent of American plants of this type now have it. A tube that is found to be flawed is usually plugged and left in place.', ['nrc-sg']],
      ['Eleven that burst', 'An NRC training manual lists eleven burst tubes, from 1975 to 2000. The largest leak was at Ginna in 1982, 760 gallons (2,880 L) a minute, where loose parts had worn the metal. McGuire Unit 1 lost 500 gallons (1,890 L) a minute in 1989. The first step in recovery is to shut off the steam and feedwater of the damaged steam generator.', ['wtsm-sgtr@4.6-34', 'wtsm-sgtr@4.6-6']],
    ],
    related: ['steamLine', 'feedLine', 'rcp', 'loops', 'isolationValve'],
    read: 'primary',
  },
  rcp: {
    specs: [
      ['Flow, Watts Bar 1', '101,100 gallons (383 m³) a minute', ['wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['Head, Watts Bar 1', '280.4 ft (85.5 m) of water', ['wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['Pressure it adds', 'about 90 psi (620 kPa)', ['pwr-primer@4-15']],
      ['Motor, U.S. plants', '6,000 to 10,000 horsepower (4.5 to 7.5 MW)', ['pwr-primer@4-15']],
      ['Safe overspeed, manual', 'up to 125 percent of normal speed', ['wtsm-rcs@3.2-17']],
    ],
    more: [
      ['A small push on a huge flow', 'The pumps do not create the great pressure in the loops. That is the pressurizer’s work. A pump adds only about 90 psi (620 kPa) to water that is already above 2,200. All of that is used up in pushing the water round. At Watts Bar Unit 1 the reactor takes 46.9 psi of it and the steam generator 35.3.', ['pwr-primer@4-15', 'nrc-reactor-tech@1-7', 'wbn-ufsar5@Table 5.1-1, sheet 1', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['How the plant is warmed up', 'Before a reactor is started, the pumps heat the water by stirring it. In the training manual’s plant they and the leftover heat of the fuel warm it by about 50 °F (28 °C) an hour. The chain reaction may not be started until it reaches 551 °F (288 °C). From 160 °F (71 °C) that works out at nearly eight hours.', ['wtsm-operations@19-3', 'wtsm-operations@19-4', 'wtsm-operations@19-7', 'wtsm-operations@19-12']],
      ['Too little flow, no reactor', 'Fuel rods at power need fast water. If the flow falls too far, a layer of steam can form on the rods and act like a blanket, and the metal overheats. So at high power the training manual’s plant shuts its reactor down if the flow in even one loop drops below 90 percent of its rated value.', ['wtsm-trips@12.2-16', 'wtsm-trips@12.2-6', 'nrc-reactor-tech@1-10']],
    ],
    related: ['loops', 'steamGen', 'switchgear', 'chargingPump', 'ccwPump'],
    read: 'primary',
  },
  loops: {
    specs: [
      ['Hot leg inside, Watts Bar', '29 in (737 mm)', ['wbn-ufsar5@5.1-3']],
      ['Cold leg inside, Watts Bar', '27.5 in (699 mm)', ['wbn-ufsar5@5.1-3']],
      ['Pipe to the pump, Watts Bar', '31 in (787 mm)', ['wbn-ufsar5@5.1-3']],
      ['Whole system, Watts Bar 1', '12,708 ft³ (360 m³)', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Wall of the hot leg, manual', '2.84 in (72 mm)', ['wtsm-rcs@3.2-29']],
    ],
    more: [
      ['Once round in 13 seconds', 'At Watts Bar Unit 1 the four pumps together move 404,400 gallons (1,530 m³) a minute, and the system holds 12,022 ft³ (340 m³) of water. Divide one by the other and the whole of it passes through the reactor about every 13 seconds, day and night.', ['wbn-ufsar5@Table 5.1-1, sheet 1', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['Widest before the pump', 'The three pipes in a loop are not the same width. The one that leads to the pump is the widest, and Watts Bar’s report says this is to lose less pressure and give the pump a smoother supply. The care pays off. At Unit 1 all the piping in a loop costs only 7.9 psi (54 kPa) of the pump’s push.', ['wbn-ufsar5@5.1-3', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
      ['One gallon a minute', 'The standard rules let the loops lose 10 gallons (38 L) a minute through places that are known, but only 1 gallon (3.8 L) from an unknown place. That is about the smallest leak that can reasonably be detected. A leak through the metal itself is not allowed at all.', ['sts-leak@3.4.13-1', 'sts-leak@B 3.4.13-3']],
    ],
    related: ['reactorVessel', 'steamGen', 'rcp', 'pressurizer', 'purification'],
    read: 'primary',
  },
  pressurizer: {
    specs: [
      ['Boiling point inside', 'about 653 °F (345 °C) at 2,250 psia', ['nrc-reactor-tech@1-7']],
      ['Water at full power, manual', '1,080 of 1,800 ft³ (31 of 51 m³)', ['wtsm-rcs@3.2-29']],
      ['Level, idle to full power', '25 to 61.5 percent, manual', ['wtsm-pzr-level@10.3-4']],
      ['Heaters, Watts Bar', '1,800 kilowatts', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
      ['Strongest spray, Watts Bar', '900 gallons (3,400 L) a minute', ['wbn-ufsar5@Table 5.1-1, sheet 1']],
    ],
    more: [
      ['Held to about one percent', 'The aim in the training manual’s plant is 2,235 psig (15.4 MPa). Just 15 psi below that the first heaters are fully on, and at 25 below the rest join them. At 25 above, the spray begins to open. These swings are about one percent of the pressure, so it is held by small and steady corrections.', ['wtsm-pzr-pressure@10.2-1', 'wtsm-pzr-pressure@10.2-6', 'wtsm-pzr-pressure@10.2-7']],
      ['A level that is meant to move', 'Water swells as it warms. As the training manual’s plant goes from idle to full power, its reactor water warms on average from 557 to 584.7 °F (292 to 307 °C). The level in this tank is allowed to rise with it, from 25 to 61.5 percent. Holding it still would mean draining water away and putting it back every time the power changed.', ['wtsm-pzr-level@10.3-2', 'wtsm-pzr-level@10.3-4']],
      ['Too full or too empty', 'The level is a quick check on how much water the reactor has. In the training manual’s plant, above 92 percent the reactor shuts down, before the steam space can fill up. At 17 percent the heaters switch off, so that they are not left dry, and the pipe that lets water out for cleaning is closed.', ['wtsm-pzr-level@10.3-4', 'wtsm-pzr-level@10.3-5', 'wtsm-trips@12.2-6']],
    ],
    related: ['loops', 'reactorVessel', 'chargingPump', 'letdownHx', 'volumeTank'],
    read: 'primary',
  },
  accumulator: {
    specs: [
      ['Tank, manual', '10,100 gallons (38,200 L)', ['wtsm-eccs@5.2-18']],
      ['Water in it, manual', 'at least 6,500 gallons (24,600 L)', ['wtsm-eccs@5.2-18']],
      ['Gas pressure, manual', '650 psig (4.5 MPa) normally', ['wtsm-eccs@5.2-18']],
      ['Boron, manual', 'at least 1,900 parts per million', ['wtsm-eccs@5.2-18']],
    ],
    more: [
      ['Unplugged so that it stays open', 'A motor-driven valve stands between each tank and the reactor. While the plant runs it is left open and the electricity to its motor is taken away, so no stray signal can close it. When the plant is cooled down on purpose, the power is restored for a while. The valve is shut before the reactor’s pressure falls below the tank’s, or the tank would empty itself.', ['wtsm-eccs@5.2-5']],
      ['Topping up', 'The tanks are filled from the big refuelling water storage tank, by one of the safety injection pumps, and the gas comes from the plant’s nitrogen supply. An alarm watches the level, because a little reactor water can seep back past the valves. A tank in that state still works, but its level may have to be put right.', ['wtsm-eccs@5.2-5', 'wtsm-eccs@5.2-6']],
      ['It brings its own boron', 'The water carries about 2,000 parts per million of boron, much the same as the storage tank. That is about one part in five hundred. Boron soaks up neutrons, so water that arrives in an emergency helps to keep the chain reaction stopped as well as cooling the fuel.', ['wtsm-eccs@5.2-5', 'nrc-reactor-tech@1-6']],
    ],
    related: ['loops', 'siPump', 'rwst', 'reactorVessel'],
    read: 'safety',
  },
  cavity: {
    specs: [
      ['Wall round it, Watts Bar', '8½ ft (2.6 m) of concrete', ['wbn2-fsar3@3.8.3-2']],
      ['Well inside, Watts Bar', '17 ft (5.2 m) wide', ['wbn2-fsar3@3.8.3-2']],
      ['Refuelling depth, Watts Bar', 'about 35 ft (10.7 m) over the canal floor', ['wbn2-fsar3@3.8.3-3']],
    ],
    more: [
      ['Lid and water rise together', 'To open the reactor, the lid is first raised about a foot (0.3 m). Borated water from the storage tank is then pumped into the reactor until it wells up over the rim and fills the pool. The lid goes up with the water just beneath it. Once the water is deep enough to be a good shield, the lid is taken away to its stand.', ['wtsm-fuel@17.1-3']],
      ['A ring to keep the well dry', 'The pool’s floor and the vessel’s rim do not touch. The gap between them is closed with a clamped seal ring before the pool is flooded. Without it, refuelling water would run down into the ventilation space round the vessel and the area under the reactor, instead of staying above the fuel.', ['wtsm-fuel@17.1-9']],
      ['A lid over the lid', 'While the reactor runs, the space above it at Watts Bar is closed off by a cover of concrete and steel called the missile shield. In plant language a missile is any object flung out at speed, from inside or outside. The containment has to protect against both.', ['wbn2-fsar3@3.8.3-2', 'wtsm-containment@5.3-1']],
    ],
    related: ['reactorVessel', 'refuelMachine', 'polarCrane', 'transferTube', 'rwst'],
    read: 'fuel',
  },
  refuelMachine: {
    specs: [
      ['Water over the fuel, manual', 'at least 9.5 ft (2.9 m)', ['wtsm-fuel@17.1-14']],
      ['Turn of the mast, manual', '300 degrees, by hand', ['wtsm-fuel@17.1-10']],
      ['Wait after shutdown, manual', '100 hours', ['wtsm-fuel@17.1-3']],
      ['Stress allowed, manual', 'one fifth of breaking strength', ['wtsm-fuel@17.1-13']],
      ['At the water surface, manual', 'under 2.5 milliroentgens an hour', ['wtsm-fuel@17.1-8']],
    ],
    more: [
      ['It takes effort to let go', 'The gripper’s fingers are worked by compressed air, and the air is needed to open them, not to close them. If the supply failed, the machine would keep its hold on the fuel. Every part that grips or carries an assembly is also built with plenty in hand: it may be stressed to no more than a fifth of what would break it.', ['wtsm-fuel@17.1-9', 'wtsm-fuel@17.1-13']],
      ['A mast that cannot wander', 'Inside the mast the gripper tube is guided by seven sets of three rollers. Interlocks tie the travel of the bridge to the movement of the hoist, so that an assembly cannot be damaged or strike the fuel still in the vessel. In an emergency the whole machine can be moved by hand.', ['wtsm-fuel@17.1-9', 'wtsm-fuel@17.1-10']],
      ['A stop near the surface', 'The machine cannot lift fuel out of the water. Fixed stops keep the top of an assembly at least 10 ft (3.0 m) below the normal surface. The depth cools the used fuel and shields the crew, who can still see what they are doing.', ['wtsm-fuel@17.1-14', 'wtsm-fuel@17.1-1']],
    ],
    related: ['cavity', 'transferTube', 'core', 'polarCrane', 'fuelPool'],
    read: 'fuel',
  },
  polarCrane: {
    specs: [
      ['Main hoist, Watts Bar', '175 tons (159 tonnes)', ['wbn-crane@3.8.6-1']],
      ['Second hoist, Watts Bar', '35 tons (32 tonnes)', ['wbn-crane@3.8.6-1']],
      ['Circular rail, Watts Bar', '86 ft (26.2 m) across', ['wbn-crane@3.8.6-1']],
    ],
    more: [
      ['Held on in an earthquake', 'Watts Bar’s crane hangs above the reactor, so it must not come down in an earthquake. Its brakes lock two of the wheels whenever the drive is stopped, and lugs reach under the head of the rail. If the rail itself gave way, blocks on the bottom of each girder would come up against the wall and hold the bridge.', ['wbn-crane@3.8.6-2', 'wbn-crane@3.8.6-3']],
      ['Two of everything that matters', 'Each hoist on Watts Bar’s crane has two separate sets of gears. The ropes are arranged so that either one can hold the load level if the other breaks. It will not hoist more than its rated load. If the power fails, the load stays on the brakes and can be let down by hand.', ['wbn-crane@3.8.6-3', 'wbn-crane@3.8.6-4']],
    ],
    related: ['cavity', 'reactorVessel', 'refuelMachine', 'vessel'],
    read: 'fuel',
  },
};

export const STOPS = {
  containment: {
    title: 'The building round the reactor',
    body: [
      'Everything that holds the reactor’s own water loops stands in this one building: the reactor, four steam generators, four pumps, the pressurizer and the pipes between them. A steel vessel keeps it airtight, and a concrete shield stands round that. Steam leaves for the turbine, but the loops stay inside.',
      'It is narrower than the containment of a similar plant without ice, and built for much less pressure. If a pipe broke, the ring of ice would turn the escaping steam back into water, so the walls have less to withstand. The main page of this site opens this building up and follows that accident step by step.',
    ],
    figures: [['115 ft', 'steel vessel, width inside, Watts Bar (35 m)'], ['13.5 psig', 'its design pressure (93 kPa)'], ['60 psig', 'design pressure without ice, training manual (414 kPa)']],
    sources: ['wbn2-fsar3', 'wtsm-containment', 'wtsm-intro', 'mcguire-ch1', 'sts-ice'],
    detail: {
      more: [
        ['What crosses the wall', 'A containment is airtight, but the plant cannot work without holes in it. Pipes, cables, people, large equipment and used fuel all have to get through. Every one of these openings, called penetrations, is made pressure resistant and leak tight. The training manual’s plant also has a hatch 19 ft (5.8 m) wide for equipment and two airlocks for people, each about 10 ft (3 m) across.', ['wtsm-containment@5.3-5', 'wtsm-containment@5.3-3']],
        ['Two buildings compared', 'The training manual’s plant has four loops like the one here, but no ice. Its containment is 124 ft (38 m) wide and 203 ft (62 m) high inside, with a design pressure of 60 psig. Watts Bar’s steel vessel is 115 ft (35 m) wide. Its wall and domed roof together work out at about 172 ft (52 m) high, and its design pressure is 13.5 psig.', ['wtsm-containment@5.3-10', 'wtsm-intro@1.2-1', 'wbn2-fsar3@3.8.2-1', 'wbn2-fsar3@3.8.2-5']],
        ['When people go in', 'During a shutdown for maintenance and refuelling there may be many people in the building at once. The training manual’s plant has an alarm there that tells everyone to leave, and radiation monitors in the areas most likely to need them.', ['wtsm-containment@5.3-9', 'wtsm-containment@5.3-8']],
      ],
      read: 'safety',
    },
  },
  core: {
    title: 'A steady chain reaction',
    body: [
      'The heat starts here. A neutron, a tiny particle, splits a uranium atom in the fuel. That gives off heat and more neutrons, about 2.4 on average. Water between the fuel rods slows them down so that they can split more atoms. Power is steady when each generation of neutrons is as large as the last.',
      'Two things soak up neutrons. Boron dissolved in the water is adjusted slowly as the fuel is used. Control rods act faster, and for a sudden stop the current that holds them is cut and they fall in. That stops the chain reaction, though the fuel goes on giving off some heat for a long time.',
    ],
    figures: [['3,459 MW', 'of heat at full power, Watts Bar 1'], ['57', 'control rod clusters, Watts Bar'], ['2.7 s', 'longest fall allowed to the slow zone, Watts Bar 2']],
    sources: ['wtsm-physics', 'wtsm-reactor', 'wbn-ufsar4', 'wbn2-ts', 'doe-heat'],
    detail: {
      more: [
        ['A crowd kept level', 'The training manual follows 1,000 neutrons. Extra splits by fast neutrons bring them to 1,175. Some leak out of the core and many are swallowed by other materials, and in the end 488 are absorbed by the fuel. The atoms those split give off 1,000 new neutrons, and the round begins again. A little more or less at any stage, and the power would rise or fall.', ['wtsm-physics@2.1-26', 'wtsm-physics@2.1-6']],
        ['It steadies itself', 'If the fuel grows hotter, it captures more neutrons before they can split an atom. If the water grows warmer it thins out, and fewer neutrons are slowed. Both bring the power back down with nobody touching a control. The training manual calls this pair of effects the reason the core runs stably.', ['wtsm-physics@2.1-10', 'wtsm-physics@2.1-12']],
        ['The latecomers that matter', 'Fewer than one neutron in a hundred is born late, about 13 seconds after the split that led to it. Those few set the pace. With them, a generation takes on average about a tenth of a second. Without them it would take a ten-thousandth, and the training manual says that the reactor would be uncontrollable.', ['wtsm-physics@2.1-21', 'wtsm-physics@2.1-22']],
      ],
      read: 'core',
    },
  },
  steamgen: {
    title: 'Where two waters meet',
    body: [
      'Water heated by the reactor flows round four loops. In each, a pump drives it through a steam generator and back. The pressurizer, a tank joined to one loop, keeps the water under so much pressure that it stays liquid, although at Watts Bar Unit 1 it leaves the reactor at 619 °F (326 °C).',
      'In each steam generator the reactor’s water runs inside thousands of thin tubes, and separate, clean water boils round them. That steam goes to the turbine. The tubes let heat across and keep the two waters apart. They are watched closely, because a leak would carry radioactivity to the clean side.',
    ],
    figures: [['4', 'coolant loops'], ['3,388', 'tubes in each steam generator, training manual'], ['0.050 in', 'thickness of a tube wall (1.3 mm)']],
    sources: ['wtsm-rcs', 'wbn-ufsar5', 'pwr-primer', 'nrc-reactor-tech', 'nrc-sg'],
    detail: {
      more: [
        ['Heat runs downhill', 'Heat crosses the tubes only because one side is hotter. At Watts Bar Unit 1 the reactor’s water arrives at 619.1 °F (326 °C) and leaves at 557.0 °F (292 °C). The water outside boils at 548.2 °F (287 °C). When the turbine needs more power, that gap in temperature has to widen, so the reactor’s water is allowed to run warmer.', ['wbn-ufsar5@Table 5.1-1, sheet 1', 'wtsm-intro@1.2-8']],
        ['Which way a leak would go', 'The reactor’s water is at 2,235 psig and the steam at 1,030 psia, less than half as much. So if a tube fails, water passes from the radioactive side to the clean one, not the other way. That is why the steam side carries radiation monitors.', ['wbn-ufsar5@Table 5.1-1, sheet 1', 'wbn-ufsar5@Table 5.1-1, sheet 2', 'wtsm-rcs@3.2-14', 'wtsm-rcs@3.2-23']],
        ['Why four of them', 'A plant’s size goes with its number of loops. In the NRC’s introduction for students, Westinghouse plants with two loops make about 500 megawatts of electricity. Those with three make from almost 700 to more than 900, and those with four from 950 to 1,250. Each loop adds one more pump and one more steam generator.', ['pwr-primer@4-4', 'pwr-primer@4-5', 'pwr-primer@4-6']],
      ],
      read: 'primary',
    },
  },
};

export const CHAPTERS = [
  {
    id: 'core',
    title: 'The reactor: a controlled chain reaction',
    lead: 'A nuclear power station boils water with the heat of splitting atoms. This chapter follows that heat from a pellet the size of a pencil eraser to a core that gives off more than three thousand megawatts, and shows how it is held steady and stopped.',
    blocks: [
      { p: 'The fuel is uranium dioxide, a ceramic, made into small pellets. Each has a slight hollow in both ends, so that the hot middle has room to swell. The pellets are stacked in a long tube of a metal called Zircaloy, with a spring on top to stop them shifting. Room is left inside for the gases that splitting atoms give off. The tube is filled with helium under pressure, so that the water outside does not crush it flat.', cite: ['nrc-fuel', 'wtsm-reactor@3.1-2', 'wtsm-reactor@3.1-11', 'wtsm-reactor@3.1-12'] },
      { p: 'A filled tube is a fuel rod. An assembly is a square bundle of 264 of them, with 24 empty tubes for control rods to slide in and one for instruments in the middle. Springy grids hold the rods apart, and small vanes on the grids stir the water as it goes by.', cite: ['wtsm-reactor@3.1-11', 'wtsm-reactor@3.1-14'] },
      {
        table: {
          caption: 'From pellet to core: the pellet from the NRC training manual, the rest from Watts Bar Unit 1. “About” marks an average worked out from the others',
          head: ['', 'How many', 'Size', 'What it gives or holds'],
          rows: [
            ['Pellet', ['about 270 in a rod', ['wtsm-reactor@3.1-26', 'wbn-ufsar4@Table 4.1-1, sheet 4']], ['0.3225 in across, 0.53 in long (8.2 × 13.5 mm)', 'wtsm-reactor@3.1-26'], ['about 240 watts of heat', ['wtsm-reactor@3.1-26', 'wbn-ufsar4@Table 4.1-1, sheet 1']]],
            ['Fuel rod', ['264 in an assembly, 50,952 in the core', 'wbn-ufsar4@Table 4.1-1, sheet 2'], ['0.374 in (9.5 mm) across, 143.7 in (3.65 m) of fuel', ['wbn-ufsar4@Table 4.1-1, sheet 2', 'wbn-ufsar4@Table 4.1-1, sheet 4']], ['5.52 kilowatts for every foot of its length (18.1 kW/m)', 'wbn-ufsar4@Table 4.1-1, sheet 1']],
            ['Assembly', ['193', 'wbn-ufsar4@Table 4.1-1, sheet 2'], ['17 places by 17', 'wtsm-reactor@3.1-11'], ['about 1,150 lb (520 kg) of fuel', 'wbn-ufsar4@Table 4.1-1, sheet 2']],
            ['Core', '1', ['132.7 in (3.37 m) across, 143.7 in (3.65 m) tall', 'wbn-ufsar4@Table 4.1-1, sheet 4'], ['3,459 megawatts of heat', 'wbn-ufsar4@Table 4.1-1, sheet 1']],
          ],
        },
      },
      { show: [['part', 'core', 'Show the core'], ['stop', 'core', 'Tour: a steady chain reaction']] },
      { h: 'Splitting atoms' },
      { p: 'When the nucleus of a uranium-235 atom, the dense speck at its centre, takes in a neutron, a particle with no electric charge, it can split in two. This is fission. The two halves fly apart, and their motion is most of the heat: 165 parts out of about 207. Each split also throws out neutrons, 2.43 on average, which can go on to split more atoms. The U.S. Department of Energy says that a lump of uranium fuel the size of an egg holds as much energy as 88 tons (80 tonnes) of coal.', cite: ['wtsm-physics@2.1-2', 'wtsm-physics@2.1-25', 'doe-fission'] },
      { p: 'New neutrons move too fast to be good at splitting uranium-235. They have to be slowed by knocking into something light. Hydrogen does it in fewer collisions than heavier atoms, because it is so light, and water is full of hydrogen. So the water in the reactor does two jobs. It carries the heat away, and it keeps the reaction going.', cite: ['wtsm-physics@2.1-3', 'wbn-ufsar5@5.1-5'] },
      {
        bars: {
          title: 'A thousand neutrons, once round',
          sub: 'Number at each stage in the training manual’s typical example',
          rows: [
            { label: 'Set free by slow neutrons', values: [{ v: 1000, text: '1,000', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'With those from fast splits', values: [{ v: 1175, text: '1,175', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'Left after fast ones leak out', values: [{ v: 1151, text: '1,151', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'Slowed without being captured', values: [{ v: 1001, text: '1,001', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'Left after slow ones leak out', values: [{ v: 981, text: '981', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'Absorbed by the fuel', values: [{ v: 488, text: '488', cite: 'wtsm-physics@2.1-26' }] },
            { label: 'Set free by the next splits', values: [{ v: 1000, text: '1,000', cite: 'wtsm-physics@2.1-26' }] },
          ],
          note: 'The 488 are fewer than half, but each gives rise to 2.05 new neutrons on average, which brings the number back to 1,000.',
        },
      },
      { p: 'The round ends with as many neutrons as it began with, so the power neither grows nor fades. Engineers call that state critical. The word sounds alarming, but it is simply how a reactor runs. With fewer neutrons each time round it is subcritical and dying away. With more it is supercritical, and the power is rising.', cite: ['wtsm-physics@2.1-5', 'wtsm-physics@2.1-6'] },
      { h: 'Holding it steady' },
      { p: 'Most neutrons live for about a ten-thousandth of a second. No control could keep up with a reaction that quick. But about 0.7 percent of those from uranium-235 come late, around 13 seconds after the split, because the fragment that gives them off has to decay first. They stretch the average time between generations to about a tenth of a second, and that is slow enough to control.', cite: ['wtsm-physics@2.1-21', 'wtsm-physics@2.1-22'] },
      { p: 'The core also resists change by itself. When the fuel gets hotter it captures more neutrons, and when the water gets warmer it thins out and slows fewer. Both push the power back down. It works the other way too. If the turbine takes more steam, the water returns to the reactor cooler and denser, and the power rises to match. The effect of the water can reverse when a great deal of boron is dissolved in it.', cite: ['wtsm-physics@2.1-10', 'wtsm-physics@2.1-12', 'wtsm-physics@2.1-13', 'wtsm-physics@2.1-14'] },
      { p: 'Two things are used to soak up neutrons on purpose. Boron dissolves in the water, so it works evenly through the whole core. It takes care of slow changes, above all the using up of the fuel. As there is less fuel to hold back, boron is taken out. Water let out of the training manual’s plant carries 2,000 parts per million of boron just after refuelling and almost none when the fuel is due to be changed again.', cite: ['wtsm-physics@2.1-13', 'wtsm-physics@2.1-18', 'wtsm-reactor@3.1-22', 'wtsm-cvcs@4.1-5'] },
      { p: 'The other is the control rods, which take care of quick changes. In the training manual’s plant the automatic system can handle a sudden change of a tenth in the turbine’s load, or a steady one of 5 percent a minute. The rods are kept nearly all the way out when the reactor is at power, so they have a long way to fall if they are needed.', cite: ['wtsm-reactor@3.1-24', 'wtsm-rods@8.1-2', 'wtsm-operations@19-10'] },
      { h: 'Bringing it to life' },
      {
        list: [
          ['Warm up. The coolant pumps and leftover heat in the fuel bring the water to at least 551 °F (288 °C) before the chain reaction is started.', ['wtsm-operations@19-3', 'wtsm-operations@19-7']],
          ['Predict. The crew works out beforehand what it will take to go critical. After a recent stop they have to allow for xenon, a gas that fission leaves behind and that absorbs neutrons very strongly. It builds up for eight or nine hours and takes about three days to fade away.', ['wtsm-operations@19-7', 'wtsm-operations@19-8', 'wtsm-physics@2.1-15', 'wtsm-physics@2.1-17']],
          ['Pull. Rods are drawn out until the count of neutrons goes on climbing with nobody moving anything. That is the sign.', 'wtsm-operations@19-8'],
          ['Raise. The power is brought up to about one percent, the point at which the reaction begins to add heat.', 'wtsm-operations@19-8'],
          ['Load. The turbine is brought up to speed at 10 to 15 percent power, and the generator is joined to the grid.', 'wtsm-operations@19-9'],
          ['Climb. Boron is slowly diluted to make up for the effects that resist rising power. That limits the pace to one or two percent a minute.', 'wtsm-operations@19-10'],
        ],
      },
      { h: 'Stopping, and the heat that stays' },
      { p: 'A fast shutdown is called a trip. Instruments compare pressures, flows and power with set limits. Pressure, for example, is measured by four of them, and any two that agree are enough. The signal opens switches that cut the current to the control rod drives, and the rods fall in. At Watts Bar Unit 2 each may take no more than 2.7 seconds to reach the slow zone near the bottom.', cite: ['wtsm-trips@12.2-6', 'wtsm-rps@12.1-6', 'wtsm-rps@12.1-3', 'wbn2-ts@3.1-9'] },
      {
        table: {
          caption: 'Some of the limits that trip the reactor, training manual',
          head: ['What is watched', 'Limit', 'What it guards against'],
          rows: [
            ['Power', ['above 109 percent', 'wtsm-trips@12.2-3'], ['Damage to the fuel and its tubes', 'wtsm-trips@12.2-15']],
            ['Pressure, high', ['above 2,385 psig (16.4 MPa)', 'wtsm-trips@12.2-6'], ['Bursting the coolant system', 'wtsm-trips@12.2-6']],
            ['Pressure, low', ['below 1,865 psig (12.9 MPa)', 'wtsm-trips@12.2-6'], ['Too much steam among the rods', 'wtsm-trips@12.2-6']],
            ['Pressurizer level', ['above 92 percent', 'wtsm-trips@12.2-6'], ['Pressure rising as water swells', 'wtsm-trips@12.2-6']],
            ['Flow in a loop, at high power', ['below 90 percent', 'wtsm-trips@12.2-16'], ['Steam forming a blanket on the rods', ['wtsm-trips@12.2-6', 'nrc-reactor-tech@1-10']]],
            ['The operators’ judgement', ['either of two switches', 'wtsm-trips@12.2-2'], ['A backup to all the other trips', 'wtsm-trips@12.2-18']],
          ],
        },
      },
      { p: 'The trip ends the chain reaction, but the fragments of split atoms are radioactive and go on giving off heat as they decay. Nothing can switch that off. By a rule of thumb in a U.S. Department of Energy handbook, it starts at about 7 percent of the power before the trip and falls to about 1 percent within a day. In a large reactor even 1 percent is a great deal, which is why a plant has several systems for cooling a reactor that has stopped.', cite: ['nrc-decay', 'doe-heat@volume 2, page 52'] },
      {
        bars: {
          title: 'Heat from the core after a trip',
          sub: 'Megawatts, for a reactor that was making 3,459',
          rows: [
            { label: 'Full power', values: [{ v: 3459, text: '3,459', cite: 'wbn-ufsar4@Table 4.1-1, sheet 1' }] },
            { label: 'Just after the trip', values: [{ v: 242, text: 'about 240', cite: ['doe-heat@volume 2, page 52', 'wbn-ufsar4@Table 4.1-1, sheet 1'] }] },
            { label: 'After an hour', values: [{ v: 69, text: 'about 70', cite: ['doe-heat@volume 2, page 52', 'wbn-ufsar4@Table 4.1-1, sheet 1'] }] },
            { label: 'After a day', values: [{ v: 35, text: 'about 35', cite: ['doe-heat@volume 2, page 52', 'wbn-ufsar4@Table 4.1-1, sheet 1'] }] },
          ],
          note: 'Worked out from the handbook’s rough fractions of 7, 2 and 1 percent and the power of Watts Bar Unit 1. The real amount depends on how long the reactor had been running, and how hard.',
        },
      },
      { show: [['part', 'controlRods', 'Show the control rods'], ['part', 'crdm', 'Show the rod drives'], ['stop', 'emergency', 'Tour: cooling in an emergency']] },
    ],
  },
  {
    id: 'primary',
    title: 'The first loop: carrying heat out of the core',
    lead: 'The water that touches the fuel never goes near the turbine. It runs in a closed circuit under great pressure, picks up heat in the reactor and hands it on through thin metal tubes. This chapter goes once round that circuit.',
    blocks: [
      { p: 'The circuit is called the primary, or the reactor coolant system. At its centre is the reactor vessel, and four loops of pipe start and end there. In each, hot water flows to a steam generator, gives up its heat, passes on to a pump and is driven back to the reactor. A single pressurizer, joined to one of the loops, sets the pressure for all four. The whole circuit stands inside the containment.', cite: ['wtsm-rcs@3.2-2', 'wtsm-rcs@3.2-7', 'wtsm-intro@1.2-1'] },
      {
        figures: [['404,400', 'gallons a minute through the reactor, Watts Bar 1 (1,530 m³)', 'wbn-ufsar5@Table 5.1-1, sheet 2'], ['12,708 ft³', 'room in the whole circuit, Watts Bar 1 (360 m³)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['2,235 psig', 'normal pressure, Watts Bar (15.4 MPa)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['61.8 °F', 'picked up in each pass, Watts Bar 1 (34 °C)', 'wbn-ufsar4@Table 4.1-1, sheet 1']],
      },
      { p: 'On each pass through the reactor the water warms by only 61.8 °F (34 °C). It carries away 3,459 megawatts all the same, because there is so much of it and it moves so fast. Between the fuel rods it travels at 14.7 ft (4.5 m) a second.', cite: ['wbn-ufsar4@Table 4.1-1, sheet 1', 'wbn-ufsar5@Table 5.1-1, sheet 2'] },
      { show: [['stop', 'steamgen', 'Tour: where two waters meet'], ['part', 'loops', 'Show the coolant loops']] },
      { h: 'Once round the loop' },
      {
        table: {
          caption: 'Temperatures and pressures round a loop, Watts Bar Unit 1 at full power',
          head: ['Where', 'Temperature', 'Pressure'],
          rows: [
            ['Going into the reactor', ['557.3 °F (292 °C)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['Highest, just after the pump', 'pwr-primer@4-15']],
            ['Coming out of the reactor', ['619.1 °F (326 °C)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['47 psi (323 kPa) lower', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
            ['In the pressurizer', ['about 653 °F (345 °C)', 'nrc-reactor-tech@1-7'], ['2,235 psig (15.4 MPa)', 'wbn-ufsar5@Table 5.1-1, sheet 1']],
            ['Coming out of the steam generator', ['557.0 °F (292 °C)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['About 37 psi (252 kPa) lower again', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
            ['Clean side: water coming in', ['441.8 °F (228 °C)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], 'Not listed'],
            ['Clean side: steam going out', ['548.2 °F (287 °C)', 'wbn-ufsar5@Table 5.1-1, sheet 1'], ['1,030 psia (7.1 MPa)', 'wbn-ufsar5@Table 5.1-1, sheet 2']],
          ],
        },
      },
      { p: 'Pressures marked psig are counted up from the pressure of the outside air, and those marked psia from a vacuum, which makes them about 15 psi higher. Look closely at the temperatures and the water enters the reactor 0.3 °F (0.2 °C) warmer than it left the steam generator. Between the two is the pump. Pushing water hard warms it a little, and the same effect is used to heat the whole circuit before a reactor is started.', cite: ['wbn-ufsar5@Table 5.1-1, sheet 1', 'wtsm-operations@19-3'] },
      {
        bars: {
          title: 'Where the pump’s push is spent',
          sub: 'Pressure lost in each part of a loop, psi, Watts Bar Unit 1',
          rows: [
            { label: 'Reactor vessel', values: [{ v: 46.9, text: '46.9', cite: 'wbn-ufsar5@Table 5.1-1, sheet 2' }] },
            { label: 'Steam generator', values: [{ v: 35.3, text: '35.3', cite: 'wbn-ufsar5@Table 5.1-1, sheet 2' }] },
            { label: 'Cold leg', values: [{ v: 3.4, text: '3.4', cite: 'wbn-ufsar5@Table 5.1-1, sheet 2' }] },
            { label: 'Pipe to the pump', values: [{ v: 3.2, text: '3.2', cite: 'wbn-ufsar5@Table 5.1-1, sheet 2' }] },
            { label: 'Hot leg', values: [{ v: 1.3, text: '1.3', cite: 'wbn-ufsar5@Table 5.1-1, sheet 2' }] },
          ],
          note: 'They add up to 90.1 psi (621 kPa). An NRC introduction for students gives the push of such a pump as about 90 psi.',
        },
      },
      { h: 'Hot, but not boiling' },
      { p: 'Water boils when it is hot enough for the pressure on it, and the higher the pressure, the hotter it has to be. At the pressure in these loops that means about 653 °F (345 °C), some 30 to 40 °F (17 to 22 °C) hotter than the hottest pipe. That margin matters, because a layer of steam on a fuel rod works like insulation, and the metal under it can overheat. The pressurizer keeps the margin. It is the one place where the water is allowed to boil. Electric heaters hold it at the boiling point, and the steam above it presses on the whole circuit through one pipe. If the pressure sags, more heat makes more steam. If it climbs, a spray of cooler water condenses some of it.', cite: ['nrc-reactor-tech@1-7', 'wbn-ufsar5@Table 5.1-1, sheet 1', 'nrc-reactor-tech@1-10', 'wtsm-rcs@3.2-7'] },
      {
        table: {
          caption: 'What happens as the pressure strays, training manual',
          head: ['Pressure', 'Response'],
          rows: [
            ['2,485 psig', ['Three safety valves open', 'wtsm-rcs@3.2-30']],
            ['2,385 psig', ['The reactor trips', 'wtsm-pzr-pressure@10.2-4']],
            ['2,335 psig', ['A relief valve opens', 'wtsm-pzr-pressure@10.2-3']],
            ['2,310 psig', ['The spray is fully open', 'wtsm-pzr-pressure@10.2-6']],
            ['2,260 psig', ['The spray begins to open', 'wtsm-pzr-pressure@10.2-6']],
            ['2,235 psig', ['Nothing. This is the target', 'wtsm-pzr-pressure@10.2-1']],
            ['2,210 psig', ['All the heaters are on', 'wtsm-pzr-pressure@10.2-7']],
            ['1,865 psig', ['The reactor trips', 'wtsm-pzr-pressure@10.2-4']],
            ['1,807 psig', ['Emergency cooling water is called for', 'wtsm-pzr-pressure@10.2-4']],
          ],
        },
      },
      { show: [['part', 'pressurizer', 'Show the pressurizer'], ['part', 'rcp', 'Show a coolant pump']] },
      { h: 'Handing the heat over' },
      { p: 'In a steam generator the reactor’s water runs up and down inside thousands of tubes shaped like an upside-down U, and the clean water boils outside them. The training manual’s plant has 3,388 tubes in each, with walls 0.050 in (1.3 mm) thick. The steam leaves at 895 psig (6.2 MPa), with no more than a quarter of one percent of water in it by weight.', cite: ['wtsm-rcs@3.2-12', 'wtsm-rcs@3.2-31', 'nrc-reactor-tech@1-4'] },
      { p: 'How much heat crosses depends on the difference in temperature, since the area of the tubes is fixed. To send more to the turbine, that difference has to grow. Most Westinghouse plants share the change between the two sides. As the load rises the reactor’s water is run hotter, commonly from 547 or 557 °F (286 or 292 °C) when idle, and the pressure of the steam is allowed to drop.', cite: ['wtsm-intro@1.2-6', 'wtsm-intro@1.2-8', 'wtsm-intro@Figure 1.2-5'] },
      { h: 'The metal that holds it in' },
      { p: 'Hot water with boric acid in it is hard on metal. Everything it touches is made of, or lined with, something that resists corrosion: stainless steel for the pipes and the lining of the vessel, and an alloy called Inconel for the tubes of the training manual’s steam generators. The chemistry of the water is kept within strict limits as well. The Davis-Besse plant showed what the acid can do to ordinary steel. In 2002 it was found that water leaking from cracks round a control rod nozzle had eaten a cavity into the reactor’s lid, 4 to 5 in (10 to 13 cm) across at its widest. Only the stainless lining, about ⅜ in (9.5 mm) thick, was left to hold the pressure there.', cite: ['wtsm-rcs@3.2-3', 'wtsm-rcs@3.2-13', 'wtsm-rcs@3.2-24', 'wtsm-rcs@3.2-25', 'wtsm-reactor@3.1-3', 'nureg-km5@4', 'nrc-davis-besse'] },
      {
        list: [
          ['From an unknown place, the standard rules allow 1 gallon (3.8 L) a minute. Known leaks may add up to 10 gallons (38 L).', 'sts-leak@3.4.13-1'],
          ['Through the metal of the pipes or vessel, no leak at all is allowed, since it could make its own hole bigger.', ['sts-leak@3.4.13-1', 'sts-leak@B 3.4.13-2']],
          ['From one side of a steam generator to the other, 150 gallons (570 L) a day is the most. That is about a tenth of a gallon a minute.', 'sts-leak@3.4.13-1'],
          ['If a leak goes over the 1 gallon or 10 gallon limit, the crew has four hours to put it right. Otherwise the reactor must be shut down within six more.', 'sts-leak@3.4.13-1'],
        ],
      },
      { p: 'The clean side has its own watchers. Radiation monitors look at the water drawn off from the steam generators and at the air pumped from the condenser, because that is where a leaking tube would show first. Tubes are examined on a set programme, and one with a serious flaw is plugged, so that no more water runs through it.', cite: ['wtsm-rcs@3.2-14', 'wtsm-rcs@3.2-23', 'nrc-sg'] },
      { h: 'If the pumps stop' },
      { p: 'The pumps matter so much that at high power the reactor trips if even one loop loses its flow. After that, the circuit can keep moving without them. The steam generators stand higher than the reactor, so hot water rises to them, cools and sinks back, as long as steam is let off on the other side. This is enough to carry off the heat that remains in a stopped reactor. It would not do for one at power.', cite: ['wtsm-trips@12.2-6', 'wtsm-rcs@3.2-26'] },
      { show: [['part', 'steamGen', 'Show a steam generator'], ['stop', 'steam', 'Tour: follow the steam']] },
    ],
  },
];

export const GLOSSARY = [
  ['Fission', 'The splitting of an atom’s nucleus into two smaller ones. It gives off heat and a few neutrons.'],
  ['Neutron', 'A particle from the nucleus of an atom, with no electric charge. Neutrons carry the chain reaction from one split atom to the next.'],
  ['Moderator', 'The material that slows neutrons down so that they are more likely to split uranium-235. In this kind of reactor it is the cooling water itself.'],
  ['Critical', 'The state of a reactor whose chain reaction exactly keeps itself going. Every reactor running at steady power is critical.'],
  ['Delayed neutrons', 'The small share of neutrons that appear seconds after an atom has split, not at once. They make the reaction slow enough to control.'],
  ['Boron', 'An element that absorbs neutrons. It is dissolved in the reactor’s water as boric acid, in amounts counted in parts per million.'],
  ['Burnable poison', 'An absorber of neutrons built into a fresh core, which is used up as the fuel is.'],
  ['Control bank', 'A group of control rod clusters that move together to adjust the power. Shutdown banks are kept out of the fuel until the reactor has to be stopped.'],
  ['Reactor trip', 'A fast shutdown. The current to the control rod drives is cut and the rods fall into the fuel.'],
  ['Decay heat', 'The heat that radioactive material in the fuel goes on giving off after the chain reaction has stopped.'],
  ['Primary and secondary', 'The two separate water circuits of the plant. The primary goes through the reactor, and the secondary makes the steam for the turbine.'],
  ['Saturation', 'The state of water at its boiling point for the pressure it is under. The pressurizer is kept at saturation, and the rest of the reactor’s water is kept cooler.'],
  ['Natural circulation', 'Flow without pumps. Hot water rises to the steam generators, cools there and sinks back to the reactor.'],
];
