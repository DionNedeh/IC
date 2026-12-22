// Text on fuel, waste and ventilation: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  transferTube: 'A steel pipe that joins the flooded canal inside the containment to the pool side, so that fuel can pass through the building wall without leaving the water. Assemblies, the bundles of fuel rods, lie flat on a small car that runs on rails. A tilting frame at each end lays them down and stands them up again. Between refuellings the tube is sealed.',
  fuelPool: 'A deep basin of borated water, lined with stainless steel, where used fuel stands after it leaves the reactor. The water carries away the heat that the fuel goes on giving off, and it blocks the radiation. At Watts Bar one pool in the auxiliary building serves both reactors.',
  fuelRacks: 'Upright steel cells on the floor of the pool, each holding one used fuel assembly. Their spacing, and sheets of material that soaks up neutrons, make sure that no chain reaction can start among the stored fuel. Watts Bar’s racks have 1,386 places.',
  poolBridge: 'A walkway on wheels that spans the pool and carries a hoist. An operator standing on it moves fuel between the racks and the transfer system with a tool on the end of a long pole. Because the tool is long and the hoist’s travel is limited, the fuel always stays deep under water.',
  poolCooling: 'Pumps and heat exchangers that take heat out of the pool. Pool water flows through the inside of many tubes and gives up its heat to a second water loop, the component cooling water, on the outside. A side stream runs through a filter and a bed of resin beads, which keep the water pure and clear.',
  newFuel: 'A dry store for fuel that has not yet been in the reactor. The assemblies stand upright in widely spaced racks until the next refuelling, when they are lowered into the water and moved to the core. In the training manual’s plant it has room for 76 of them, about a third of a core.',
  caskCrane: 'The overhead crane of the auxiliary building. It lifts the heavy casks used for spent fuel, brings in new fuel and moves large equipment. Watts Bar’s has a main hoist for 125 tons (113 tonnes) and a small one for 10 tons. Stops keep heavy loads from passing over the spent fuel pool.',
  transferCask: 'A thick-walled container that holds a storage canister while it is filled with used fuel under water, lifted out, dried and sealed. It then carries the canister to its place in dry storage. The loading is done in a deep pit beside the pool, which a gate can separate from it.',
  dryCasks: 'Used fuel that has cooled in the pool for some years can be stored in sealed canisters inside thick shells of steel and concrete, standing on a concrete pad. Air drifts through each shell and takes the heat away, with no pumps or fans. Watts Bar has a store of this kind.',
  gasTanks: 'Steel tanks that hold radioactive gases taken out of the reactor’s water, mixed with much larger amounts of hydrogen and nitrogen. Short-lived radioactive atoms die away while the gas waits, for weeks or months. What is left is sampled, then reused or let out slowly past a radiation monitor.',
  wasteTanks: 'Tanks that gather water which may be radioactive, from equipment and floor drains, laboratories, laundry and showers. Different kinds of water are kept apart so that each can be cleaned in the way that suits it. Nothing is released until a sample has been analysed.',
  wasteTreatment: 'Equipment that takes radioactive material out of waste water. Filters catch particles, beds of resin beads catch dissolved material, and an evaporator boils the water and leaves the rest behind. Cleaned water is used again where that is practical. What was caught becomes solid waste.',
  wasteDrums: 'Steel drums and other packages of solid waste: used resin, filters, and dry items such as rags, clothing and tools. Wet waste has to be turned into a solid first, because disposal sites do not accept liquids. The packages wait in a store until they are shipped away for treatment or burial.',
  airFilters: 'Fans and filters that keep air moving through the auxiliary building, from clean areas towards those more likely to be contaminated. If monitors near the pool find too much radiation, the ordinary fans stop. A smaller system with fine particle filters and beds of carbon then takes over.',
  plantVent: 'The outlet for air from the auxiliary building. Fans draw the air out of the rooms, and it passes a radiation monitor on its way to the open. Gas from the decay tanks can leave by the same kind of route, slowly, and a valve shuts it off if the monitor reads too high.',
};

export const DETAIL = {
  transferTube: {
    specs: [
      ['Tube, training manual', '20 in (0.51 m) stainless steel pipe', ['wtsm-fuel@17.1-9']],
      ['Car driven by, training manual', 'an underwater air motor', ['wtsm-fuel@17.1-12']],
      ['Car driven by, Watts Bar', 'a cable', ['wbn-ch9-fuel@9.1-18']],
      ['Sealed by, Watts Bar', 'a bolted plate and a gate valve', ['wbn-ch9-fuel@9.1-18']],
    ],
    more: [
      ['Standing, lying, standing', 'A fuel assembly is handled upright almost everywhere, but it goes through the tube lying down. In the training manual’s plant it is set into a container hinged at one end to the car. A frame called an upender swings the container flat, and the car rolls through the tube. On the pool side another upender stands it up again, so that the fuel can be lifted out.', ['wtsm-fuel@17.1-4', 'wtsm-fuel@17.1-12']],
      ['A rope for a stuck car', 'The car works under water, out of reach, so the designers planned for the day it might stop halfway. In the training manual’s plant an emergency cable stays attached to it, and the car can be pulled back with that. The frames that tilt the fuel are worked by cables too, driven by an electric winch.', ['wtsm-fuel@17.1-12', 'wtsm-fuel@17.1-13']],
      ['A hole that has to be closed', 'The tube is an opening through the wall that is meant to keep an accident in. At Watts Bar a plate called a blind flange is bolted over the end inside the containment and comes off only for refuelling. The end on the pool side has a gate valve, which closes like a sliding door.', ['wbn-ch9-fuel@9.1-13', 'wbn-ch9-fuel@9.1-18']],
    ],
    related: ['refuelMachine', 'fuelPool', 'poolBridge', 'cavity', 'vessel'],
    read: 'fuel',
  },
  fuelPool: {
    specs: [
      ['Size, training manual', '39 × 24 ft, 40 ft deep (12 × 7.3 × 12 m)', ['wtsm-pool@14.4-4']],
      ['Water, training manual', 'about 390,000 gal (1,480 m³)', ['wtsm-pool@14.4-4']],
      ['Water, Watts Bar', '372,460 gal (1,410 m³) with the cask pit', ['wbn-ch9-fuel@Table 9.1-1']],
      ['Water over fuel, Watts Bar', 'about 26 ft (7.9 m)', ['wbn-ch9-fuel@9.1-3']],
      ['Lining, training manual', '¼ in (6 mm) stainless steel', ['wtsm-fuel@17.1-6']],
    ],
    more: [
      ['Water as a wall', 'In the training manual’s plant at least 23 ft (7 m) of water stands over the stored fuel, and at least 9.5 ft (2.9 m) over an assembly on the move. That much water limits the dose rate at the surface to 2.5 millirem an hour. A chest x-ray gives about 10 millirem, so it would take four hours at the water’s edge, at that limit, to receive as much.', ['wtsm-pool@14.4-4', 'nrc-daily-dose']],
      ['No plug to pull', 'The training manual’s pool has no drain in the bottom, so nobody can empty it by mistake. Pipes that dip into the water could act as siphons, the way a hose empties a fish tank. A small hole in each one, high up, lets air in and breaks the flow. At Watts Bar the return pipe has such a hole near the surface.', ['wtsm-pool@14.4-5', 'wbn-ch9-fuel@9.1-6']],
      ['One pool for two reactors', 'Watts Bar’s pool is part of the auxiliary building, which is built to stand up to earthquakes, and Units 1 and 2 share it. The water holds at least 2,000 parts per million of boron, an element that absorbs neutrons and so works against a chain reaction. That is about 2 grams in every kilogram.', ['wbn-ch9-fuel@9.1-2', 'wbn-ch9-fuel@9.1-6']],
    ],
    related: ['fuelRacks', 'poolBridge', 'poolCooling', 'transferTube', 'auxBuilding'],
    read: 'fuel',
  },
  fuelRacks: {
    specs: [
      ['Places, Watts Bar', '1,386 in 24 racks', ['wbn-ch9-fuel@9.1-3']],
      ['Places, training manual', '1,408, about 7.3 cores', ['wtsm-fuel@17.1-6']],
      ['Spacing, training manual', '10.5 in (267 mm) between centres', ['wtsm-fuel@17.1-6']],
      ['Neutron absorber, Watts Bar', 'Boral, which contains boron carbide', ['wbn-ch9-fuel@9.1-4']],
    ],
    more: [
      ['Safe even in plain water', 'A chain reaction keeps going only if each round of splitting atoms sets off at least as many in the next. The training manual’s racks are spaced so that this ratio stays below 0.95, and any reaction dies out. That holds even if the pool were filled with water without boron. At Watts Bar the racks also contain Boral, a material with fine boron carbide in it, which absorbs neutrons.', ['wtsm-fuel@17.1-6', 'wbn-ch9-fuel@9.1-4']],
      ['Packed closer over the years', 'Pools were first designed to hold little more than one core’s worth of fuel, because used fuel was expected to go away for recycling. When that did not happen, owners fitted new racks with less space between the cells, which more than doubled the room. By the time the training manual was written, many had changed their racks twice.', ['wtsm-spent-fuel@17.2-1']],
    ],
    related: ['fuelPool', 'poolBridge', 'newFuel', 'dryCasks'],
    read: 'fuel',
  },
  poolBridge: {
    specs: [
      ['Hoist speeds, Watts Bar', '7 and 20 ft (2.1 and 6.1 m) a minute', ['wbn-ch9-fuel@9.1-17']],
      ['Bridge speeds, Watts Bar', '11 and 33 ft (3.4 and 10 m) a minute', ['wbn-ch9-fuel@9.1-17']],
      ['Fuel assembly, Watts Bar', 'about 1,600 lb (730 kg)', ['wbn-ch9-fuel@9.1-22']],
      ['Water over it, Watts Bar', 'at least 9.9 ft (3.0 m)', ['wbn-ch9-fuel@9.1-25']],
    ],
    more: [
      ['Fishing with a very long pole', 'The operator stands on the bridge and works a tool by hand on the end of a long pole that hangs from the hoist. Finding the right cell is a matter of lining things up. In the training manual’s plant, pointers on the bridge and the hoist line up with marks on the side of the pool, and the marks show which place is underneath.', ['wtsm-fuel@17.1-7']],
      ['Built so that it cannot lift too high', 'Used fuel has to stay well below the surface. At Watts Bar this is settled by the equipment itself: the hoist can travel only so far, and the tool is so long that the fuel is still deep when the hoist reaches its top. A device that senses weight also limits how hard the hoist can pull, in case something catches.', ['wbn-ch9-fuel@9.1-17', 'wbn-ch9-fuel@9.1-24']],
    ],
    related: ['fuelPool', 'fuelRacks', 'transferTube', 'refuelMachine', 'transferCask'],
    read: 'fuel',
  },
  poolCooling: {
    specs: [
      ['Pumps, Watts Bar', '3, each 2,300 gal (8,700 L) a minute', ['wbn-ch9-fuel@Table 9.1-2']],
      ['Heat exchangers, Watts Bar', '2, each designed for 3.5 MW', ['wbn-ch9-fuel@Table 9.1-2']],
      ['Pumps, training manual', '1,500 gal (5,700 L) a minute each', ['wtsm-pool@14.4-4']],
      ['Pool kept below, training manual', '140 °F (60 °C)', ['wtsm-pool@14.4-2']],
    ],
    more: [
      ['Through the walls of the tubes', 'Used fuel stays warm because its radioactive atoms go on decaying. At Watts Bar a pump sends pool water through a bundle of tubes, while component cooling water flows round the outside. Heat crosses the tube walls, but the two kinds of water stay apart. A third pump waits in reserve for the two in use.', ['wbn-ch9-fuel@9.1-7', 'wtsm-pool@14.4-1']],
      ['Room to spare, even boiling', 'The training manual also looks at the case where all pumped cooling is lost. Even if the pool came to the boil, it would lose only about 90 gal (340 L) of water a minute. An emergency supply from the service water system can add 200 gal (760 L), more than twice as much, so the level could be kept up.', ['wtsm-pool@14.4-4']],
      ['Clear enough to work by', 'People need to see what they are doing through many feet of water. In the training manual’s plant a small part of the flow passes through a tank of resin beads, which pick up dissolved radioactive material. Floating skimmers draw off the top layer and send it through a filter. Watts Bar has two of them.', ['wtsm-pool@14.4-3', 'wtsm-pool@14.4-4', 'wbn-ch9-fuel@9.1-8']],
    ],
    related: ['fuelPool', 'ccwHx', 'ccwPump', 'purification'],
    read: 'fuel',
  },
  newFuel: {
    specs: [
      ['Room, training manual', '76 assemblies, a third of a core', ['wtsm-fuel@17.1-5']],
      ['Spacing, Watts Bar', '21 in (0.53 m) between centres', ['wbn-ch9-fuel@9.1-1']],
      ['Kept, Watts Bar', 'dry', ['wbn-ch9-fuel@9.1-2']],
      ['Shipping box, training manual', '2 assemblies, about 4,800 lb (2,200 kg)', ['wtsm-fuel@17.1-7']],
    ],
    more: [
      ['Dry, but spaced for a flood', 'The room is meant to stay dry, but the designers did not count on it. Watts Bar’s racks leave at least 12 in (0.3 m) between one new assembly and the next. That is enough to rule out a chain reaction even if the building were flooded with plain water. The vault has a drain 3 in (76 mm) wide, and a cover protects the fuel from anything dropped on it.', ['wbn-ch9-fuel@9.1-1']],
      ['A box that remembers a bump', 'New fuel has to arrive undamaged. In the training manual’s plant each shipping container holds two assemblies and is filled with air at a slight pressure. Accelerometer balls, small devices meant to show whether the load has been jolted, ride along with them. When the fuel is unpacked, people look it over as a last check for damage.', ['wtsm-fuel@17.1-7', 'wtsm-fuel@17.1-8']],
      ['Down in an open box', 'New fuel reaches the bottom of the water by elevator. At Watts Bar this is a box, open at the top, into which one assembly is lowered. In the training manual’s plant it runs from the surface of the pool down to the level of the storage racks. There the long tool on the bridge can take hold of the fuel.', ['wtsm-fuel@17.1-7', 'wbn-ch9-fuel@9.1-18']],
    ],
    related: ['fuelPool', 'caskCrane', 'fuelRacks', 'core'],
    read: 'fuel',
  },
  caskCrane: {
    specs: [
      ['Main hoist, Watts Bar', '125 tons (113 tonnes)', ['wbn-crane@3.8.6-4']],
      ['Small hoist, Watts Bar', '10 tons (9 tonnes)', ['wbn-crane@3.8.6-4']],
      ['Span, Watts Bar', '77 ft (23.5 m)', ['wbn-crane@3.8.6-4']],
      ['Reactors served, Watts Bar', '2', ['wbn-crane@3.8.6-5']],
      ['Kept clear of the pool', 'loads over 2,059 lb (934 kg), Watts Bar', ['wbn-crane@3.8.6-8']],
    ],
    more: [
      ['Round the pool, not over it', 'At Watts Bar, apart from a few set exceptions, any load heavier than 2,059 lb has to be carried round the used fuel and not across it. The limit is set so that nothing passes over the pool that could strike harder than a fuel assembly itself. Electrical and mechanical stops hold the crane to its permitted route.', ['wbn-crane@3.8.6-8', 'wbn-ch9-fuel@9.1-3']],
      ['Two brakes on every hoist', 'Each hoist at Watts Bar has two brakes, and each brake works through its own set of gears, so one failure does not let the load go. Switches trip if the hook moves faster than 120 percent of its rated speed. The crane is also designed to go on holding its load through the strongest earthquake the plant was designed for.', ['wbn-crane@3.8.6-7']],
    ],
    related: ['transferCask', 'fuelPool', 'newFuel', 'dryCasks', 'auxBuilding'],
    read: 'fuel',
  },
  transferCask: {
    specs: [
      ['Canister holds, Watts Bar type', 'up to 37 assemblies', ['hi-storm-coc@1', 'wbn-isfsi-fr@27465']],
      ['Canister holds, training manual', '24 assemblies', ['wtsm-spent-fuel@17.2-2']],
      ['Cooling in the pool first', 'at least a year', ['nrc-dry-cask']],
      ['Gas sealed inside', 'helium', ['wtsm-spent-fuel@17.2-3']],
    ],
    more: [
      ['Packed under water', 'The training manual describes the order of work. The canister sits inside the transfer cask, both are filled with water, and they are lowered into the pool. Fuel is moved across from the racks and into the canister, one assembly at a time. When it is full, a plug that acts as a shield is set on top. All this happens under water, which protects the people working above.', ['wtsm-spent-fuel@17.2-2', 'wtsm-fuel@17.1-5', 'wtsm-fuel@17.1-1']],
      ['Dried out, then filled with helium', 'In the training manual’s plant the canister is emptied of water, dried with a vacuum pump and filled with helium. This gas is inert, which means that it hardly reacts with anything. The NRC describes the same routine in general terms: water and air are removed, an inert gas goes in, and the canister is welded or bolted shut.', ['wtsm-spent-fuel@17.2-3', 'nrc-cask-diagram', 'nureg-1350-waste@62']],
      ['A gate between pit and pool', 'At Watts Bar a gate can close the slot between the pool and the place where casks are loaded. In the training manual’s plant the cask is lowered into the deep part of that pit, and afterwards it goes to a room where it is washed down before it leaves.', ['wbn-ch9-fuel@9.1-16', 'wtsm-fuel@17.1-5']],
    ],
    related: ['caskCrane', 'dryCasks', 'fuelPool', 'poolBridge'],
    read: 'fuel',
  },
  dryCasks: {
    specs: [
      ['Fuel per cask, Watts Bar type', 'up to 37 assemblies', ['hi-storm-coc@1', 'wbn-isfsi-fr@27465']],
      ['Heat allowed, same type', '47 kW a canister, as first reviewed', ['hi-storm-ser@12']],
      ['First loaded in the U.S.', '1986', ['nrc-dry-cask-bg']],
      ['Where in the U.S.', '37 states', ['nureg-1350-waste@64']],
      ['Licence or certificate', 'up to 40 years, renewable', ['nrc-storage-faq']],
    ],
    more: [
      ['Cooled by a draught', 'The type of cask used at Watts Bar has openings at the bottom and the top of its shell. Air inside is warmed by the canister and rises out of the top, and cooler air is drawn in below, as in a chimney. Nothing has to be switched on. The regulator points out that dry storage works without fans or pumps.', ['hi-storm-coc@2', 'nrc-dry-cask-bg']],
      ['Metal, concrete, metal', 'Inside is a welded steel canister, with a honeycomb that holds each fuel assembly in its own cell. Round it goes the outer shell. In Watts Bar’s type its side wall is plain concrete held between two steel cylinders. The metal keeps the canister shut, and the concrete and steel round it block the radiation.', ['hi-storm-coc@1', 'hi-storm-coc@2', 'nrc-dry-cask']],
      ['Making room in the pool', 'Pools were filling up by the early 1980s, so owners looked for other places for old fuel. Moving it into casks also keeps space free. Watts Bar’s owner says it wants enough empty places in the pool to take a whole core at any time, in case the reactor has to be emptied.', ['nrc-dry-cask-bg', 'wbn-isfsi-fr@27465']],
    ],
    related: ['transferCask', 'caskCrane', 'fuelPool', 'fuelRacks'],
    read: 'fuel',
  },
  gasTanks: {
    specs: [
      ['Tanks, D.C. Cook', '8', ['cook-ch11@6']],
      ['Tanks, Watts Bar', '9', ['wbn-ch11-gas@11.3-1']],
      ['Typical tank, training manual', '600 ft³ (17 m³), 150 psig (1.0 MPa)', ['wtsm-gas-waste@15.3-6']],
      ['Room to hold gas for, Watts Bar', 'at least 60 days', ['wbn-ch11-letter@11.3-7']],
    ],
    more: [
      ['Waiting as a treatment', 'The gas is mostly hydrogen and nitrogen, with traces of radioactive gases made when uranium splits. Many of these do not last long. Holding the gas in a tank gives them time to die away by themselves. The ones that matter most are xenon-133 and krypton-85, the only ones left in any quantity.', ['wtsm-gas-waste@15.3-1', 'wtsm-gas-waste@15.3-8']],
      ['One fills while the others wait', 'At D.C. Cook one tank is filled while another stands ready to take over. When the first reaches 100 psig (690 kPa), the flow switches by itself. Before a tank is let out it is sampled, and the activity in it is measured and written down. If the gas on its way out turns out to be too radioactive, a valve in the line closes.', ['cook-ch11@6']],
      ['Why air must stay out', 'Hydrogen burns, and in the right mixture with oxygen it explodes. That is why the gas is kept free of air. The training manual warns what an air leak into the system could do. At D.C. Cook an analyser watches for oxygen, and it can shut off the tank that is being filled without waiting for anyone to act.', ['wtsm-gas-waste@15.3-2', 'cook-ch11@6']],
    ],
    related: ['volumeTank', 'plantVent', 'airFilters', 'wasteTreatment'],
    read: 'others',
  },
  wasteTanks: {
    specs: [
      ['Reactor-side water, Watts Bar', '24,700 gal (93,500 L) tank', ['wbn-ch11@Table 11.2-1']],
      ['Floor drain water, Watts Bar', '23,000 gal (87,100 L) tank', ['wbn-ch11@Table 11.2-1']],
      ['Monitor tank, Watts Bar', '20,462 gal (77,500 L)', ['wbn-ch11@Table 11.2-2']],
      ['Dilution needed, Watts Bar', '20,000 gal (75,700 L) a minute', ['wbn-ch11@11.2-15']],
    ],
    more: [
      ['Sorted at the source', 'At Watts Bar waste water is split into two kinds. One contains tritium, a radioactive form of hydrogen, and comes from the reactor side of the plant. The other comes mostly from floor drains. Wash water from the laundry and the showers goes to tanks of its own. Keeping them apart means that each can be treated in the way that suits it.', ['wbn-ch11@11.2-3', 'wbn-ch11@11.2-5', 'wbn-ch11@11.2-6']],
      ['Nothing leaves unread', 'Watts Bar releases water from these tanks only after a laboratory has analysed what is in them. It goes out through the pipe that carries water away from the cooling tower, which has to be running strongly enough to dilute it. A monitor reads the radiation, and a valve in the line shuts if the reading is too high.', ['wbn-ch11@11.2-15', 'wbn-ch11@11.2-19', 'wbn-ch11@11.2-2']],
      ['A lock on the last valve', 'In the training manual’s plant, water cannot be let out to the surroundings unless at least two valves are opened by hand. One of them is normally kept locked shut. The design is also meant to send as much of the water as is practical back for use in the plant.', ['wtsm-liquid-waste@15.1-1']],
    ],
    related: ['wasteTreatment', 'discharge', 'auxBuilding', 'towerBasin'],
    read: 'others',
  },
  wasteTreatment: {
    specs: [
      ['Resin system, Watts Bar', 'about 40 gal (150 L) a minute', ['wbn-ch11@11.2-9']],
      ['Evaporator, training manual', 'cuts activity 10,000 times or more', ['wtsm-liquid-waste@15.1-5']],
      ['Evaporator flow, training manual', '15 gal (57 L) a minute or less', ['wtsm-liquid-waste@15.1-5']],
      ['Resin, training manual', 'cuts activity up to 100 times', ['wtsm-liquid-waste@15.1-5']],
    ],
    more: [
      ['Three ways to clean water', 'A filter catches solid specks but lets dissolved material through. A demineralizer deals with that: its resin beads trap charged particles, called ions, and give harmless ones back in exchange. An evaporator boils the water. The training manual rates each by how many times it cuts the radioactivity. A filter gets almost no credit, a resin bed up to 100 and an evaporator 10,000 or more.', ['wtsm-liquid-waste@15.1-4', 'wtsm-liquid-waste@15.1-5']],
      ['Boil it and keep the steam', 'When waste water boils, the steam carries off almost nothing but water. Cooled, it is close to pure. Most of the radioactive material stays behind in a strong solution called the concentrate, which is usually sealed in drums. Gases that bubble out go to the waste gas system.', ['wtsm-liquid-waste@15.1-5', 'wtsm-liquid-waste@15.1-3']],
      ['Beads by the tankful', 'D.C. Cook sends its liquid waste through a demineralizer system, with resin that removes the radioactive material. Watts Bar uses a mobile demineralizer that takes out most of what is dissolved or floating in the water. When the resin is used up, it becomes solid waste itself.', ['cook-ch11@4', 'wbn-ch11@11.2-4', 'wtsm-solid-waste@15.2-2']],
    ],
    related: ['wasteTanks', 'wasteDrums', 'purification', 'gasTanks'],
    read: 'others',
  },
  wasteDrums: {
    specs: [
      ['Drum', '55 gal (208 L)', ['wtsm-solid-waste@15.2-10']],
      ['Drums a year, not reduced', 'about 4,500, training manual', ['wtsm-solid-waste@15.2-10']],
      ['Drums a year, reduced first', 'about 500, training manual', ['wtsm-solid-waste@15.2-10']],
      ['Least radioactive class', 'about 96% of U.S. low-level waste by volume', ['nureg-1350-waste@58']],
    ],
    more: [
      ['Gloves, rags and mops', 'Much of the waste is ordinary: shoe covers, clothing, wiping rags, mops, filters and tools that have picked up some radioactive material. Most plants have a press that squeezes loose dry waste to take up less room. The regulator sorts low-level waste into classes A, B and C, and class A is the least radioactive.', ['nureg-1350-waste@58', 'wtsm-solid-waste@15.2-2', 'wtsm-solid-waste@15.2-7']],
      ['Set hard before it leaves', 'No commercial burial site takes liquid. Used resin and other wet waste can be 85 percent water, so it has to be dried or made solid. Cement is the common choice, and the mixture sets hard in the package. Removing water beforehand makes a great difference to the number of drums, as the figures above show.', ['wtsm-solid-waste@15.2-1', 'wtsm-solid-waste@15.2-3', 'wtsm-solid-waste@15.2-5', 'wtsm-solid-waste@15.2-10']],
      ['Filled from a distance', 'In the training manual’s plant almost every step, from filling the drums to storing them, is done by remote control, because items such as used filters can be strongly radioactive. The capped drums wait in a temporary store until they are shipped for burial. The United States has four commercial sites that take low-level waste.', ['wtsm-solid-waste@15.2-7', 'wtsm-solid-waste@15.2-2', 'nureg-1350-waste@59']],
    ],
    related: ['wasteTreatment', 'wasteTanks', 'purification', 'serviceBuilding'],
    read: 'others',
  },
  airFilters: {
    specs: [
      ['Supply fans, Watts Bar', '4, each 100,000 ft³ (2,800 m³) a minute', ['wbn-ch9-air@9.4-14']],
      ['Exhaust fans, Watts Bar', '4, each 84,000 ft³ (2,400 m³) a minute', ['wbn-ch9-air@9.4-14']],
      ['Fans for the pool area', '2, each able to do the whole job, Watts Bar', ['wbn-ch9-air@9.4-9']],
    ],
    more: [
      ['From clean rooms to dirty ones', 'Air always travels with a purpose at Watts Bar. Fresh air is supplied to the clean areas, and from there it flows to rooms where contamination is more likely. The area round the fuel pool is kept at a slightly lower pressure than its surroundings. If a door or a joint leaks, air creeps in, not out.', ['wbn-ch9-air@9.4-9', 'wbn-ch9-air@9.4-12']],
      ['A curtain across the pool', 'The outgoing air from Watts Bar’s fuel area is drawn right across the surface of the pool. The plant’s safety report calls this an air curtain. The idea is that anything given off by the water is carried towards the exhaust and away from the people working beside it.', ['wbn-ch9-air@9.4-9']],
      ['When a monitor trips', 'If monitors find high radiation near the pool, Watts Bar’s ordinary fans shut down by themselves. A separate gas treatment system takes over and holds the area below outside pressure. Its air passes through heaters, coarse filters, fine particle filters and beds of carbon before it leaves.', ['wbn-ch9-air@9.4-12', 'wbn-ch9-air@9.4-9', 'wbn-ch9-air@9.4-14', 'wbn-ch9-air@9.4-11']],
    ],
    related: ['plantVent', 'fuelPool', 'auxBuilding', 'gasTanks'],
    read: 'others',
  },
  plantVent: {
    specs: [
      ['Shape, Watts Bar', '10 by 30 ft (3.0 by 9.1 m) across', ['wbn-ch11-letter@11.3-8']],
      ['Outlet, Watts Bar', 'about 106 ft (32 m) above the ground', ['wbn-ch11-letter@11.3-8']],
      ['Usual dose from air releases', '0.144 mrem in 2020, U.S. PWRs', ['effluents-2020@3-50']],
    ],
    more: [
      ['Watched on the way out', 'All the exhaust air from Watts Bar’s auxiliary building goes past a radiation monitor before it enters the vent. In the training manual’s plant one instrument draws the air through a moving strip of filter to catch particles, and through a fixed filter for iodine. The readings appear in the control room.', ['wbn-ch9-air@9.4-12', 'wtsm-radmon@16-6']],
      ['A valve that can stop a release', 'Gas from the decay tanks is let into the vent slowly, and only after it has been analysed. In the training manual’s plant, high activity in the vent shuts an automatic valve in the discharge line. The release stops by itself, and people then look for the cause.', ['wtsm-gas-waste@15.3-3', 'wtsm-radmon@16-8']],
      ['Too little to measure', 'The regulator reports each year what the most exposed person near each plant could have received. Such doses are too low to measure outdoors, so they are calculated. For air released by U.S. pressurized water reactors in 2020, the middle value was 0.144 millirem to any one organ. The same report notes that a week of skiing in the Rocky Mountains gives more than 1 millirem.', ['effluents-2020@3-50', 'effluents-2020@3-49', 'effluents-2020@2-4']],
    ],
    related: ['airFilters', 'gasTanks', 'shield', 'metTower'],
    read: 'people',
  },
};

export const STOPS = {
  refuelling: {
    title: 'Changing the fuel',
    body: [
      'This sequence shows how used fuel leaves the reactor and where it goes. It is an illustration with compressed timing. The steps up to the storage rack take days or weeks in a real plant, and years pass before the last one. The order follows the NRC’s training manual, and details differ from plant to plant.',
    ],
    steps: [
      'The reactor is shut down and cooled below 140 °F (60 °C). The studs that hold its lid are loosened, and the polar crane lifts the lid away.',
      'The space above the open vessel is flooded with borated water. In the training manual’s plant the water follows close beneath the lid as the lid goes up.',
      'The refuelling machine, a bridge with a long mast, draws a used assembly up out of the core. At least 9.5 ft (2.9 m) of water stays above the fuel.',
      'A tilting frame lays the assembly flat on a small car, which rides on rails through the transfer tube, out of the containment to the pool side.',
      'A second frame stands the assembly upright again. A hoist on a bridge over the pool then carries it to a storage rack and sets it down.',
      'Years later, when the fuel has cooled, it is loaded under water into a canister. This is dried, sealed and taken inside a heavy cask to the storage pad.',
    ],
    figures: [['100 h', 'least wait after shutdown, training manual'], ['34 days', 'average U.S. refuelling outage, 2024'], ['9.5 ft', 'least water over moving fuel']],
    sources: ['wtsm-fuel', 'wtsm-spent-fuel', 'eia-outages-2024', 'nrc-dry-cask-bg'],
    detail: {
      more: [
        ['Four days before the first move', 'In the training manual’s plant no fuel may be moved until the reactor has been shut down for 100 hours. That gives the shortest-lived radioactive atoms time to die away. The rules for Sequoyah Unit 1 set the same 100 hours. Meanwhile the reactor is cooled to below 140 °F (60 °C), and the studs that hold its lid are loosened.', ['wtsm-fuel@17.1-3', 'wtsm-fuel@17.1-2', 'tva-decay-time@3.9.8-1']],
        ['The lid and the water rise together', 'The steps in the picture are shown one after another, but in the training manual’s plant the first two overlap. The lid is raised about a foot (0.3 m). Then the lid and the water come up together, with the water kept just below it. By the time the crane carries the lid away, the shield of water is already in place.', ['wtsm-fuel@17.1-3']],
        ['Why everything stays under water', 'Water lets people see what they are doing while it blocks radiation and keeps the fuel cool. The dose rate at the surface is meant to stay below 2.5 millirem an hour while fuel is moved. Stops on the machine keep the top of the fuel from coming within 10 ft (3 m) of the surface.', ['wtsm-fuel@17.1-1', 'wtsm-fuel@17.1-8', 'wtsm-fuel@17.1-14']],
        ['Old fuel moves inwards or out', 'Only part of the core is replaced each time. Assemblies that still have some use in them are moved to new places in the core, which is called shuffling. At Watts Bar Unit 1 in late 2024, 92 of the 193 were exchanged for new ones.', ['wtsm-fuel@17.1-4', 'appa-wbn-outage']],
      ],
      read: 'fuel',
    },
  },
  pool: {
    title: 'The spent fuel pool',
    body: [
      'Used fuel is still hot and strongly radioactive when it leaves the reactor. It is stood in racks at the bottom of a deep pool, where water does two jobs at once. It carries the heat away, and it is a shield thick enough for people to work at the edge.',
      'Watts Bar’s pool serves two reactors and has room for 1,386 fuel assemblies. About 26 ft (7.9 m) of water stands above them. Pumps send the water through heat exchangers and a cleaning system, and a crane on a bridge moves the fuel.',
    ],
    figures: [['1,386', 'places in the racks, Watts Bar'], ['26 ft', 'of water over the fuel, Watts Bar'], ['3', 'cooling pumps, one a spare, Watts Bar']],
    sources: ['wbn-ch9-fuel', 'wtsm-pool', 'nrc-pools', 'nrc-storage-bg'],
    detail: {
      more: [
        ['A strong box with a steel skin', 'The NRC describes these pools as robust, with very thick walls of reinforced concrete and a lining of stainless steel. Every reactor site has at least one. At least 20 ft (6 m) of water stands over the fuel, to shield anyone near the pool. The NRC may also allow a plant to fit closer racks, within the limits set by the size of the pool.', ['nrc-storage-bg', 'nrc-pools']],
        ['The heat fades fast at first', 'In the training manual’s plant a nearly full pool that has just taken in fuel from a refuelling gives off about 20 million Btu an hour (5.9 MW). Eleven days later the figure is 13 million (3.8 MW). The longer fuel waits, the less heat there is to carry away, which is why the oldest is the first to be moved to dry casks.', ['wtsm-pool@14.4-2', 'wtsm-spent-fuel@17.2-1']],
        ['Still not harmless after ten years', 'Ten years out of the reactor, the surface of a typical used assembly still gives off more than 10,000 rem an hour. About 500 rem received at once is enough to kill. That is why it is handled from a distance, under water or behind thick shields.', ['nrc-waste-bg']],
      ],
      read: 'fuel',
    },
  },
  waste: {
    title: 'Waste, filtered and watched',
    body: [
      'A running plant makes some radioactive gas, water and solid waste. Gases wait in tanks until the short-lived atoms have died away. Water is cleaned with filters, resin and sometimes boiling, and used again where practical. What the cleaning takes out is dried or set solid in packages.',
      'Air and water leave only through known routes, past instruments that can shut a valve. At Watts Bar a laboratory analyses each tank of waste water before it is let out. Used fuel is kept apart from all this, first in the pool and later in dry casks.',
    ],
    figures: [['60 days', 'or more that gas can be held, Watts Bar'], ['106 ft', 'height of the air outlet, Watts Bar'], ['96%', 'of low-level waste is the mildest class']],
    sources: ['wbn-ch11', 'wbn-ch11-letter', 'wtsm-liquid-waste', 'wtsm-gas-waste', 'nureg-1350-waste'],
    detail: {
      more: [
        ['Three kinds, one habit', 'Gas, water and solid waste go through separate systems, but the pattern is the same each time: collect it, treat it, measure it, then store it or let it go. In the training manual’s plant the monitors on the gas and water lines do not wait for a person. If the reading is too high they close the valve themselves.', ['wtsm-radmon@16-8', 'wtsm-liquid-waste@15.1-1', 'wtsm-gas-waste@15.3-3']],
        ['What the word low covers', 'Low-level waste is mostly things that have picked up radioactive material: clothing, rags, mops, filters and residues from cleaning water. It is sorted into three classes. The least radioactive, class A, makes up about 96 percent of the volume. Used fuel is not in this group. It is high-level waste and is stored quite differently.', ['nureg-1350-waste@58', 'nrc-waste-bg']],
        ['Metal and concrete, and no pumps', 'Used fuel that has cooled for some years can leave the pool for dry casks. The heat goes off into the air without fans or pumps. The NRC says that no release affecting the public has come from dry storage since the first casks were loaded in 1986.', ['nrc-dry-cask-bg']],
      ],
      read: 'others',
    },
  },
};

const HOUR = 3600, DAY = 86400, YEAR = 31557600;

export const CHAPTERS = [
  {
    id: 'fuel',
    title: 'The life of the fuel',
    lead: 'A bundle of nuclear fuel makes heat for about five years and has to be looked after for very much longer. This chapter follows it from uranium ore to a cask on a concrete pad, and ends with what the United States plans to do next.',
    blocks: [
      { p: 'Uranium ore is turned into a powder called yellowcake. Less than 1 percent of natural uranium is the kind that splits easily, uranium-235. So the yellowcake is made into a gas, and spinning machines called centrifuges raise that share to about 4 to 5 percent. The result becomes a powder, uranium dioxide, which is pressed into ceramic pellets about the size of a fingertip.', cite: ['fuel-brochure@2', 'fuel-brochure@3', 'fuel-brochure@4', 'fuel-brochure@5'] },
      { p: 'The pellets are loaded into long metal rods, and the rods are gathered into a bundle called an assembly. In the training manual’s plant one assembly has 264 rods, and 193 assemblies make up the core, the part of the reactor where the heat is made.', cite: ['fuel-brochure@5', 'wtsm-reactor@3.1-11', 'wtsm-reactor@3.1-26'] },
      {
        figures: [
          ['0.53 in', 'length of a pellet (13.5 mm), training manual', 'wtsm-reactor@3.1-26'],
          ['264', 'fuel rods in an assembly, training manual', 'wtsm-reactor@3.1-11'],
          ['1,600 lb', 'weight of an assembly (730 kg), Watts Bar', 'wbn-ch9-fuel@9.1-22'],
          ['193', 'assemblies in the core, training manual', 'wtsm-reactor@3.1-26'],
        ],
      },
      { p: 'New fuel arrives in metal shipping containers, two assemblies to each in the training manual’s plant. It is inspected for damage and then stored dry, in racks spaced so widely that no chain reaction could start even in a flood. When it is needed, a small elevator takes it down into the pool.', cite: ['wtsm-fuel@17.1-7', 'wtsm-fuel@17.1-8', 'wtsm-fuel@17.1-5'] },
      { h: 'A third at a time' },
      { p: 'A reactor is not refuelled like a car. It runs for a year or two, then stops, and about a third of its fuel is exchanged. The rest is moved to new places. Watts Bar Unit 1 runs for 18 months between refuellings, and in late 2024 it took in more than the usual share, 92 new assemblies out of 193.', cite: ['eia-fuel-cycle', 'wtsm-fuel@17.1-4', 'appa-wbn-outage'] },
      { p: 'Owners usually plan these stops, called outages, for spring and autumn, because demand for electricity is highest in summer and winter. Changing the fuel can take as few as 10 days. The outage as a whole is usually longer, since machines are repaired and inspected at the same time. In the United States the average for 2024, counted up to the end of July, was 34 days.', cite: ['eia-outages-2024', 'eia-outages-2023'] },
      { h: 'The move, under water all the way' },
      {
        list: [
          ['The reactor cools, its lid comes off and the space above it is flooded with borated water. No fuel moves until 100 hours after shutdown in the training manual’s plant.', ['wtsm-fuel@17.1-3']],
          ['A machine on a bridge lifts one assembly at a time and lowers it into a container on a small car.', ['wtsm-fuel@17.1-3', 'wtsm-fuel@17.1-4']],
          ['The container is tipped flat, and the car carries it through a tube in the containment wall.', ['wtsm-fuel@17.1-4']],
          ['On the other side it is stood up, lifted out and set in a rack in the spent fuel pool.', ['wtsm-fuel@17.1-4']],
        ],
      },
      { show: [['stop', 'refuelling', 'Watch the fuel move'], ['part', 'transferTube', 'Show the transfer tube']] },
      { h: 'Why the pool is so deep' },
      { p: 'Fresh from the reactor, an assembly is hot and gives off enough radiation to kill a person who stood beside it. Water solves both problems. It takes the heat away, and a deep enough layer blocks the radiation. Watts Bar keeps about 26 ft (7.9 m) of it above the stored fuel. The dose rate allowed at the bridge where people stand to move the fuel is 2.5 millirem an hour or less.', cite: ['nrc-waste-bg', 'nrc-storage-bg', 'wbn-ch9-fuel@9.1-3', 'wbn-ch9-fuel@9.1-25'] },
      { h: 'Fading, fast and then slowly' },
      { p: 'Used fuel holds many kinds of radioactive atom, and each kind dies away at its own pace. Some decay within hours or even minutes. Strontium-90 and caesium-137 take about 30 years to fall by half, and plutonium-239 takes 24,000. This time is called a half-life. The heat follows the same pattern, dropping steeply in the first days and then ever more gently, so the oldest fuel in a pool is the easiest to move somewhere else.', cite: ['nrc-waste-bg', 'wtsm-pool@14.4-2', 'wtsm-spent-fuel@17.2-1'] },
      {
        timeline: {
          title: 'From shutdown to the far future',
          sub: 'Time since the reactor stopped. The scale is stretched so that days and millennia both fit.',
          from: DAY,
          to: 30000 * YEAR,
          ticks: [[7 * DAY, '1 week'], [30 * DAY, '1 month'], [YEAR, '1 year'], [10 * YEAR, '10 years'], [100 * YEAR, '100 years'], [1000 * YEAR, '1,000 years'], [10000 * YEAR, '10,000 years']],
          events: [
            { t: 0, when: '0', title: 'The reactor is shut down', text: 'The chain reaction stops, but the fuel goes on giving off heat. The reactor is cooled and opened.', cite: 'wtsm-fuel@17.1-2' },
            { t: 100 * HOUR, when: '100 hours', title: 'Fuel may be moved', text: 'The earliest moment for the first assembly in the training manual’s plant. The shortest-lived atoms have had time to die away.', cite: 'wtsm-fuel@17.1-3', show: ['stop', 'refuelling', 'Watch the fuel move'] },
            { t: 11 * DAY, when: 'after 11 days', title: 'The pool’s heat has dropped by a third', text: 'In the training manual’s example it falls from about 20 to 13 million Btu an hour (5.9 to 3.8 MW).', cite: 'wtsm-pool@14.4-2', show: ['part', 'poolCooling', 'Show the pool cooling'] },
            { t: 34 * DAY, when: '34 days', title: 'The reactor is back at work', text: 'This was the average length of a U.S. refuelling outage in 2024, up to the end of July.', cite: 'eia-outages-2024' },
            { t: YEAR, when: 'from 1 year', title: 'Dry storage becomes possible', text: 'The NRC says that fuel must cool in the pool for at least a year first. In practice it is usually several.', cite: ['nrc-dry-cask', 'nrc-storage-faq'], show: ['part', 'dryCasks', 'Show the dry casks'] },
            { t: 10 * YEAR, when: '10 years', title: 'Still far too strong to approach', text: 'The surface of a typical assembly gives off more than 10,000 rem an hour. About 500 rem at once is fatal.', cite: 'nrc-waste-bg' },
            { t: 30 * YEAR, when: 'about 30 years', title: 'Two important atoms are half gone', text: 'Strontium-90 and caesium-137 have fallen to half of what they were. In another 30 years they halve again.', cite: 'nrc-waste-bg' },
            { t: 40 * YEAR, when: 'up to 40 years', title: 'A cask’s first licence ends', text: 'Dry casks are licensed or certified for up to 40 years, and the period can be renewed for up to 40 more.', cite: 'nrc-storage-faq' },
            { t: 24000 * YEAR, when: '24,000 years', title: 'Plutonium-239 is half gone', text: 'The law calls for used fuel to be buried deep underground in the end. No such place is ready yet.', cite: ['nrc-waste-bg', 'nureg-1350-waste@63'] },
          ],
          note: 'The first events come from different plants and documents, so read them as a guide to the order of things.',
        },
      },
      { h: 'Out of the water' },
      { p: 'Pools were filling up by the early 1980s, so owners looked for more room, and many turned to dry storage for their oldest fuel. The fuel is loaded under water into a canister, which is then emptied, dried, filled with helium and sealed. A thick shell goes round it, and the finished cask stands on a concrete pad at the plant. It needs no pumps, no fans and no pool. The first casks in the United States were loaded in 1986, and the NRC says that no release from dry storage has affected the public since.', cite: ['nrc-dry-cask-bg', 'wtsm-spent-fuel@17.2-1', 'wtsm-spent-fuel@17.2-3', 'nrc-dry-cask'] },
      {
        table: {
          caption: 'Two ways to keep used fuel',
          head: ['What', 'In the pool', 'In a dry cask'],
          rows: [
            ['Carries the heat away', ['Pumped water, Watts Bar', 'wbn-ch9-fuel@9.1-7'], ['Air, moving by itself, Watts Bar type', 'hi-storm-coc@2']],
            ['Blocks the radiation', ['About 26 ft (7.9 m) of water, Watts Bar', 'wbn-ch9-fuel@9.1-3'], ['Steel, concrete or similar material', 'nrc-dry-cask']],
            ['Room for', ['1,386 assemblies, Watts Bar', 'wbn-ch9-fuel@9.1-2'], ['Up to 37 in each, Watts Bar type', 'hi-storm-coc@1']],
            ['Keeps the fuel in', ['Steel-lined concrete walls', 'nrc-storage-bg'], ['A steel cylinder, welded or bolted shut', 'nrc-dry-cask']],
          ],
        },
      },
      { h: 'What happens next' },
      { p: 'The law says that this fuel will go to a deep underground store, but none exists. By the Department of Energy’s count U.S. plants have produced about 90,000 metric tons since the 1950s, and it is kept at more than 70 sites in 35 states. The country does not recycle it at present, though more than 90 percent of the energy is still there.', cite: ['nureg-1350-waste@63', 'nrc-waste-bg', 'doe-spent-fuel'] },
      { p: 'In 2026 the Department began a new effort. It asked states to come forward as partners for campuses that could make fuel, reprocess used fuel and deal with the waste. Its own page, last updated in October 2026, lists six states that signed memorandums of understanding, which are statements of intent. The American Nuclear Society reported on 2 December that the Department would draft host agreements with Utah, Oklahoma and Tennessee. Talks go on, and no site has been settled. For now the fuel stays where it is, in pools and casks.', cite: ['doe-campuses', 'ans-campuses'] },
      { show: [['stop', 'pool', 'Tour: the spent fuel pool'], ['part', 'dryCasks', 'Show the dry casks']] },
    ],
  },
  {
    id: 'people',
    title: 'Running the plant',
    lead: 'A power station of this size is a workplace for hundreds of people, and somebody is on duty at every hour. This chapter looks at who they are, the rules they work by, how much radiation they and their neighbours receive, and who checks up on them.',
    blocks: [
      { p: 'An average American nuclear plant employs between 500 and 800 people. Those who work the reactor’s controls, or direct that work, need a personal licence from the regulator, the Nuclear Regulatory Commission (NRC).', cite: ['doe-neighbour', 'operator-licensing'] },
      { h: 'A licence for one plant only' },
      { p: 'There are two kinds of licence. A reactor operator works the controls, and a senior reactor operator supervises. Before applying, a person needs several years of related experience. The exam has a written part and an operating part, which includes a walk through the plant and a test on its simulator, a working copy of the control room. The licence is valid only at the plant where the person trained, and it runs out after six years. In between, operators have to complete further training every 24 months and see a doctor every two years.', cite: ['operator-licensing'] },
      { h: 'Never an empty chair' },
      { p: 'Somebody has to be there day and night. While the reactor is running, a senior operator must be in the control room at all times, and a licensed operator must be at the controls. Other rules limit working hours, to keep people from becoming too tired.', cite: ['cfr-50-54', 'cfr-26-205'] },
      {
        table: {
          caption: 'Some of the federal rules on who is there and for how long',
          head: ['Rule', 'Limit', 'What it covers'],
          rows: [
            ['Senior operators on site', ['at least 2', 'cfr-50-54'], 'One reactor, running'],
            ['Other licensed operators on site', ['at least 2', 'cfr-50-54'], 'One reactor, running'],
            ['Longest work in a day', ['16 hours in any 24', 'cfr-26-205'], 'Staff covered by the fatigue rule'],
            ['Longest work in a week', ['72 hours in any 7 days', 'cfr-26-205'], 'Staff covered by the fatigue rule'],
            ['Rest between work periods', ['at least 10 hours', 'cfr-26-205'], 'The usual case'],
            ['Longer break', ['34 hours in any 9 days', 'cfr-26-205'], 'Staff covered by the fatigue rule'],
          ],
        },
      },
      { h: 'When the plant fills up' },
      { p: 'The busiest weeks come when the reactor is off. For a refuelling at Watts Bar Unit 2 in 2019, about 900 extra workers joined the regular staff, and nearly 10,000 jobs were planned. At Unit 1 in 2024 the count of finished jobs passed 12,000. Some tests and inspections can be done at no other time, because the reactor has to be off.', cite: ['power-eng-wbn2', 'appa-wbn-outage', 'power-eng-wbn1'] },
      { show: [['stop', 'refuelling', 'Watch a refuelling'], ['stop', 'controlroom', 'Tour: the control room']] },
      { h: 'Measuring radiation in people' },
      { p: 'Radiation dose is counted in rem, or in thousandths of a rem, called millirem. Everybody receives some. In the United States the average is about 620 millirem a year. Half of it is natural, mostly from radon, a gas in the air, and most of the rest comes from medicine. A chest x-ray gives about 10. The NRC says that a yearly dose of 620 millirem has not been shown to cause people any harm.', cite: ['nrc-daily-dose', 'nrc-bio'] },
      { p: 'High doses may cause cancer. For doses below about 10,000 millirem there are no data that establish a firm link, but the rules take the careful view that any amount may carry some risk. That is why there are limits both for workers and for the public.', cite: ['nrc-bio'] },
      {
        bars: {
          title: 'A year’s radiation, side by side',
          sub: 'Millirem. 100 millirem is 1 millisievert.',
          rows: [
            { label: 'U.S. average, all sources', values: [{ v: 620, text: '620', cite: 'nrc-bio' }] },
            { label: 'U.S. average, natural sources', values: [{ v: 310, text: '310', cite: 'nrc-bio' }] },
            { label: 'Limit for the public, from a licensed site', values: [{ v: 100, text: '100', cite: 'nrc-bio' }] },
            { label: 'Average PWR worker with a measurable dose, 2024', values: [{ v: 80, text: '80', cite: 'nureg-0713@4-6' }] },
            { label: 'One chest x-ray', values: [{ v: 10, text: '10', cite: 'nrc-daily-dose' }] },
            { label: 'Most exposed neighbour, air releases, middle PWR, 2020', values: [{ v: 0.144, text: '0.144', cite: 'effluents-2020@3-50' }] },
          ],
          note: 'A PWR is a pressurized water reactor, the type shown here. The worker and public figures come on top of the natural dose. The last figure is a calculated dose to one organ, not to the whole body. The limit for workers, 5,000 millirem a year, would not fit on this chart.',
        },
      },
      { p: 'Workers who may be exposed are monitored one by one, and the NRC publishes the results. In 2024 the reports from U.S. power reactors covered 122,389 people, and 52,082 of them had a dose large enough to measure. The average for those was 0.09 rem, or 90 millirem, against a limit of 5,000. Another way to keep score is to add up the doses of everybody at a reactor, which gives a figure in person-rem. For American pressurized water reactors it is now less than a quarter of what it was in 1994.', cite: ['nureg-0713@3-2', 'nrc-bio', 'nureg-0713@4-6'] },
      {
        bars: {
          title: 'All the workers’ doses added up',
          sub: 'Average per pressurized water reactor in the U.S., person-rem a year',
          rows: [
            { label: '1994', values: [{ v: 137, text: '137', cite: 'nureg-0713@4-6' }] },
            { label: '2000', values: [{ v: 95, text: '95', cite: 'nureg-0713@4-6' }] },
            { label: '2010', values: [{ v: 55, text: '55', cite: 'nureg-0713@4-6' }] },
            { label: '2020', values: [{ v: 31, text: '31', cite: 'nureg-0713@4-6' }] },
            { label: '2024', values: [{ v: 32, text: '32', cite: 'nureg-0713@4-6' }] },
          ],
        },
      },
      { h: 'What reaches the neighbours' },
      { p: 'Plants do release small amounts of radioactive gas and water, on purpose and under control. At Watts Bar waste water is analysed in a laboratory before it goes, and a monitor can stop the flow. The dose to the most exposed person near each American plant is worked out every year. It is too small to detect outdoors, so it has to be calculated. For air releases from pressurized water reactors in 2020 the middle value was about a seventh of 1 millirem. A week’s skiing in the Rocky Mountains gives more than 1.', cite: ['effluents-2020@3-50', 'effluents-2020@2-4', 'effluents-2020@3-49', 'wbn-ch11@11.2-15', 'wbn-ch11@11.2-2'] },
      { h: 'Planning for a bad day' },
      {
        list: [
          ['Within about 10 miles (16 km) of a plant, the plans are mainly about radioactive material that people could breathe in. They may be asked to leave or to stay indoors.', ['nrc-ep']],
          ['Out to about 50 miles (80 km), the plans are about food and drink that could become contaminated.', ['nrc-ep']],
          ['In the inner zone people may also be advised to take potassium iodide, a tablet that keeps radioactive iodine out of the thyroid gland. It does not protect against other radioactive material.', ['nrc-ep']],
          ['Four levels of alarm, from an unusual event to a general emergency, tell everyone how serious things are.', ['nrc-ep']],
          ['The plant’s staff recommend what to do, but state or local officials decide.', ['nrc-ep']],
          ['Each plant rehearses its plan with the outside authorities at least once every two years. The NRC inspects the exercise, and the federal emergency agency FEMA evaluates it.', ['nrc-ep']],
        ],
      },
      { h: 'The inspector down the corridor' },
      { p: 'The NRC does not rely on visits alone. Since 1978 it has based its own inspectors at the plants, at least two at each. They go into the control room, read the operators’ logbooks, look over the equipment, and sometimes turn up at night or at weekends. When something goes wrong, theirs is the NRC’s first assessment. To keep their distance, they may stay at one plant for no more than seven years and are discouraged from joining the staff’s social life. In all, the NRC spent about 5,960 hours on inspecting and assessing each running reactor in the 2024 financial year.', cite: ['nrc-residents', 'nureg-1350-numbers@xii'] },
      { show: [['part', 'plantVent', 'Show the plant vent'], ['stop', 'waste', 'Tour: waste, filtered and watched'], ['part', 'controlRoom', 'Show the control room']] },
    ],
  },
];

export const GLOSSARY = [
  ['Blind flange', 'A plain plate bolted over the end of a pipe to close it. One seals the fuel transfer tube on the containment side except during refuelling.'],
  ['Boral', 'A material made with fine particles of boron carbide, which absorb neutrons. Sheets of it are built into some storage racks for used fuel.'],
  ['Cask pit', 'A deep, water-filled place beside the spent fuel pool where casks are loaded. A gate can close it off from the pool.'],
  ['Decay heat', 'The heat that nuclear fuel goes on giving off after the reactor has stopped, because its radioactive atoms are still decaying. It falls quickly at first and then slowly.'],
  ['Decontamination factor', 'How many times a treatment cuts the radioactivity in a stream of water: what goes in divided by what comes out. A factor of 100 leaves one hundredth.'],
  ['Demineralizer', 'A tank of resin beads that takes dissolved material out of water by swapping charged particles for harmless ones.'],
  ['Dry cask', 'A sealed metal container for used fuel, inside a thick shell of steel, concrete or similar material. It stands in the open and is cooled without pumps or fans.'],
  ['Fuel assembly', 'A bundle of fuel rods that is handled as one piece. In the training manual’s plant it has 264 rods, and 193 assemblies make up the core.'],
  ['Half-life', 'The time in which half the atoms of one radioactive kind decay. For strontium-90 it is about 30 years, for plutonium-239 it is 24,000.'],
  ['Low-level waste', 'Radioactive waste other than used fuel and similar strong material: clothing, rags, filters, tools and residues from cleaning water. In the U.S. it is sorted into classes A, B and C.'],
  ['Millirem', 'A thousandth of a rem, the American unit of radiation dose. The average person in the U.S. receives about 620 a year from all sources. 100 millirem is 1 millisievert.'],
  ['Outage', 'A planned stop of the plant, for changing fuel, repairs and inspections.'],
  ['Resident inspector', 'An inspector of the Nuclear Regulatory Commission who works at one plant all the time. Each plant has at least two.'],
  ['Shuffling', 'Moving partly used fuel assemblies to new places in the core during a refuelling.'],
  ['Upender', 'A frame that tips a fuel assembly from upright to flat, so that it can pass through the transfer tube, and stands it up again on the other side.'],
];
