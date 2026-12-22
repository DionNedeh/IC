// Text on the cooling tower, the river and the site: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  towerShell: 'The tall concrete shell of the cooling tower. It is a chimney for damp air. The water is cooled in the packing near the base, and the air that passes through comes out warm, moist and a little lighter than the air outside. It rises up the shell and draws fresh air in at the foot, so the tower needs no fans.',
  towerFill: 'The working part of the tower, low down inside the shell. Pipes spread the warm water from the condenser over the fill, a packing that gives it a very large surface, so that some of it evaporates and cools the rest. Drift eliminators, sets of shaped blades, catch as many as they can of the droplets that the rising air would otherwise carry away.',
  towerBasin: 'The pool beneath the tower. Cooled water falls into it from the fill, and the circulating water pumps draw from it to feed the condenser again. River water makes up for what evaporates. A little is let out all the time, because evaporation leaves impurities behind and they would otherwise build up.',
  circPump: 'The pumps that keep cooling water moving round between the tower and the condenser, the box of tubes under the turbine where spent steam turns back into water. They handle an immense flow but do not lift it very far, about 100 ft (30 m) at Watts Bar. That plant has four for each reactor, working side by side.',
  circPipe: 'The conduits, some round and some square, that carry cooling water to the condenser and bring it back warm. The water goes through the condenser’s tubes once and leaves about 38 °F (21 °C) warmer at Watts Bar, having picked up the heat that the turbine could not use.',
  intake: 'The building at the water’s edge where river water enters the plant. With a cooling tower it only has to replace what the tower loses, so it takes a small share of the river: about 0.3 percent for one reactor at Watts Bar. The service water pumps, which cool the safety equipment, stand here too.',
  screens: 'Two lines of defence against whatever the river brings. Fixed bars called trash racks stop the large pieces. Behind them are travelling screens, panels of mesh that catch smaller debris and marine life before they can reach the pumps. Jets of clean water wash the mesh clean, by the clock or whenever it begins to clog.',
  servicePump: 'Pumps that send river water to the equipment that keeps the plant safe, as well as to ordinary machinery. Among other things this water cools the emergency diesel generators and the closed loop that serves the reactor’s own systems. It has to flow every day and all through an accident. Watts Bar calls it essential raw cooling water.',
  river: 'The river is the last place that heat can go, or in the engineers’ phrase the ultimate heat sink. The main condenser and its tower are not needed to shut the reactor down safely, but a dependable supply of cool water is. The NRC asks for a source that can do the job for at least 30 days.',
  discharge: 'The place where used water goes back to the river. With a cooling tower most of it is blowdown, the water let out to stop impurities building up. It leaves through diffusers, large pipes on the river bed with a great many small holes, so that it mixes quickly with the river around it.',
  fence: 'The boundary of the protected area, the part of the site that people may enter only through controlled gates. The NRC describes it to the public as an area enclosed by physical barriers, such as one or more chain-link fences, which lies inside a wider zone where the plant’s owner is in charge. It is drawn here in the most general way.',
  gatehouse: 'The way in through the fence. Everybody who enters the protected area comes through controlled gates and entryways like this one. People who are to walk about inside without an escort must first pass checks on their background and behaviour, and take part in a programme that makes sure they are fit for work.',
  metTower: 'A slender open mast that measures the wind and the temperature at several heights. The readings show how air moves over the site and how quickly it mixes. From them the plant estimates radiation doses from its routine releases, and in an emergency they would help to show where a release was heading.',
  flexBuilding: 'A strong storehouse for portable pumps, hoses and generators, kept ready in case a natural disaster knocks out the plant’s own systems. The NRC ordered every American nuclear plant to have such equipment in March 2012, a year after the Fukushima accident in Japan. Watts Bar calls its store the Flexible Equipment Storage Building.',
  firePump: 'Pumps and tanks that exist only to fight fires. They feed hydrants around the site, sprinklers inside the buildings and sprays over the outdoor transformers. Some are driven by diesel engines, so that they still work if the electricity has failed. NRC rules ask older plants for two separate water supplies.',
  serviceBuilding: 'Offices, workshops and stores for the people who run and mend the plant. It also stands in here for the technical support centre, a room close to the control room where managers and engineers gather in an emergency. They support the operators, and take messages and other side duties off their hands.',
  auxBoiler: 'An ordinary oil-fired boiler that makes steam when the reactor cannot. A plant needs a little steam before it can start: to seal the turbine’s shaft and to suck the air out of the condenser. The training manual’s plant calls it the startup boiler, and also uses it to supply other equipment during shutdowns.',
  person: 'A figure 5 ft 11 in (1.8 m) tall, placed for scale. An NRC study of 1996 found that American nuclear sites typically had between 800 and 2,300 people at work while running normally. Several hundred more arrive when a reactor is stopped to be refuelled.',
};

export const DETAIL = {
  towerShell: {
    specs: [
      ['Height, Watts Bar', '506 ft (154 m)', ['tva-wb2-stats']],
      ['Width at the ground, Watts Bar', '405 ft (123 m)', ['tva-wb2-stats']],
      ['Height and base, Callaway', '553 ft by 430 ft (169 by 131 m)', ['callaway-facts']],
      ['Height, Trojan (demolished)', '499 ft (152 m)', ['trojan-ceg']],
      ['Top and base width, Trojan', '250 ft and 385 ft (76 and 117 m)', ['trojan-ceg']],
    ],
    more: [
      ['A chimney run on damp air', 'The NRC’s training manual says that the tower works like an ordinary chimney, except that moisture does the job of heat. Air that has soaked up water from the spray is slightly lighter than the drier air outside. The heavier air slides in round the base and pushes it up. The difference is small, which is why the tower has to be so tall. It works best when the air is humid.', ['wtsm-circ@14.3-2', 'usgs-tower']],
      ['Why it has a waist', 'Air rushing in at the foot squeezes together into a narrower stream before it spreads out again. The designers taper the shell to follow it, which saves a good deal of concrete and money. The curve also stiffens the concrete against the wind. Another chapter of the same manual, about a different plant, says that its tower was given this shape for strength alone.', ['wtsm-circ@14.3-2', 'wtsm-circ-sim@14.7-2']],
      ['Gone in ten seconds', 'Trojan, a nuclear plant that has since been taken down, had a tower almost as tall as those at Watts Bar. It weighed about 42,000 tons (38,000 tonnes). When it was brought down with explosives, the fall took less than ten seconds. The tower at Callaway in Missouri is taller still, and only 77 ft (23 m) shorter than the Gateway Arch in St. Louis.', ['trojan-ceg', 'callaway-facts', 'tva-wb2-stats']],
    ],
    related: ['towerFill', 'towerBasin', 'circPump', 'condenser'],
    read: 'heatsink',
  },
  towerFill: {
    specs: [
      ['Kind, Watts Bar', 'film fill, air against water', ['wbn-ch10@10.4-12']],
      ['Cools water to, Watts Bar', '73.5 °F (23 °C) in average weather', ['wbn-ch10@10.4-12']],
      ['Water in and out, Callaway', '125 °F and 95 °F (52 and 35 °C)', ['callaway-facts']],
      ['Lost as vapour, Callaway', '15,000 gal (57,000 L) a minute', ['callaway-facts']],
    ],
    more: [
      ['Losing a little to cool the rest', 'Turning water into vapour takes a great deal of heat, and that heat comes out of the water left behind. At Callaway about 585,000 gallons (2.2 million litres) a minute pour through the tower and some 15,000 of them evaporate. By giving up one gallon in about forty, the rest is cooled by 30 °F (17 °C).', ['ap-42@13.4-1', 'callaway-facts']],
      ['Coolest meets coolest', 'In a counterflow tower, the kind at Watts Bar, the air climbs while the water falls. Water that has almost reached the bottom, and is already fairly cool, meets air that has only just come in and is cooler still. So the water goes on giving up heat all the way down, which makes good use of the tower.', ['wtsm-circ-sim@14.7-2', 'wbn-ch10@10.4-12']],
      ['Catching the drizzle', 'Rising air picks up fine droplets as well as vapour. This is called drift, and unlike vapour it carries whatever is dissolved in the water. So the air is made to turn sharply between blades set in a herringbone, a wave or a honeycomb. Air can take the bends. Most droplets cannot, and run back down.', ['ap-42@13.4-1', 'ap-42@13.4-2', 'ap-42@13.4-3']],
    ],
    related: ['towerShell', 'towerBasin', 'circPipe', 'condenser'],
    read: 'heatsink',
  },
  towerBasin: {
    specs: [
      ['Holds, Callaway', '11 million gal (41,600 m³)', ['callaway-facts']],
      ['Holds, training manual', '5.2 million gal (19,700 m³)', ['wtsm-circ-sim@14.7-2']],
      ['Depth under tower, Callaway', '12 ft (3.7 m)', ['callaway-facts']],
      ['Depth at the pumps, Callaway', '20 ft (6.1 m)', ['callaway-facts']],
      ['Top-up pumps, training manual', 'two, 18,000 gal (68,000 L) a minute each', ['wtsm-circ-sim@14.7-3']],
    ],
    more: [
      ['What the kettle leaves behind', 'When water evaporates, whatever was dissolved in it stays behind, like the scale in a kettle. At Watts Bar it was expected to become 1.9 times as strong as in the river. To hold it there, some water is let out all the time, which is called blowdown, and fresh water takes its place. The training manual’s plant also adds acid, to keep down scale.', ['wtsm-circ-sim@14.7-2', 'wtsm-circ-sim@14.7-3', 'wbn-fes-1978@3-1']],
      ['The river water’s second job', 'Watts Bar does not top up its towers straight from the river. River water first goes round the plant as service water, cooling the plant’s safety systems and other equipment. When it has done that work it is sent on to the towers to replace what they lose by evaporation, drift and blowdown.', ['wbn-ch10@10.4-13', 'wbn-ch1@1.2-8']],
      ['Not too cold either', 'In cold weather the tower can cool the water too well. At the training manual’s plant a bypass lets water return without being sprayed. It keeps the temperature up in winter, and helps to warm the system when the plant starts. The water leaves the basin through a double set of screens.', ['wtsm-circ-sim@14.7-3', 'wtsm-circ-sim@14.7-2']],
    ],
    related: ['towerFill', 'circPump', 'servicePump', 'discharge'],
    read: 'heatsink',
  },
  circPump: {
    specs: [
      ['Pumps, Watts Bar', '4 for each reactor', ['wbn-ch1@1.2-8']],
      ['Each pump, Watts Bar', '102,500 gal (388,000 L) a minute', ['wbn-ch10@10.4-12']],
      ['Designed to lift, Watts Bar', '103 ft (31 m)', ['wbn-ch10@10.4-12']],
      ['Each pump, training manual', '187,000 gal (708,000 L) a minute', ['wtsm-circ@14.3-1']],
      ['Speed, training manual', '250 turns a minute', ['wtsm-circ@14.3-1']],
    ],
    more: [
      ['A flood on demand', 'The four pumps that serve one reactor at Watts Bar move 410,000 gallons (1.55 million litres) a minute between them. That is about 6,800 gallons (26,000 litres) every second. They draw from the pool under the tower, send the water through the condenser and on up to the fill, where it starts its way down again.', ['wbn-ch10@10.4-11', 'wbn-ch1@1.2-8']],
      ['Slow and gentle', 'The pumps in the training manual turn only 250 times a minute, driven by motors of 1,750 horsepower (1.3 MW). They push the water only as hard as it takes to raise it 30 ft (9 m), because at that plant a second set of pumps lifts it to the towers. Even so, each one moves 187,000 gallons (708,000 litres) a minute.', ['wtsm-circ@14.3-1', 'wtsm-circ@14.3-2']],
      ['Never against a closed door', 'A pump that pushes against a shut valve gets nowhere, and its motor overheats. The training manual warns against more than a minute of it. So at that plant the start switch of each pump is linked to the valve beyond it, a disc 84 in (2.1 m) across that turns to open the pipe.', ['wtsm-circ@14.3-1', 'wtsm-circ@14.3-2']],
    ],
    related: ['circPipe', 'towerBasin', 'condenser', 'towerFill'],
    read: 'heatsink',
  },
  circPipe: {
    specs: [
      ['Pipe from each pump, manual', '84 in (2.1 m) across', ['wtsm-circ@14.3-1']],
      ['Main conduit, training manual', '13½ ft (4.1 m) square', ['wtsm-circ@14.3-1']],
      ['Warmed by, Watts Bar', '38 °F (21 °C)', ['wbn-ch10@10.4-11']],
      ['Warmed by, training manual', 'up to 29.5 °F (16 °C)', ['wtsm-circ@14.3-1']],
      ['Lake pipes, D.C. Cook', 'three, 16 ft (4.9 m) across', ['cook-seis@2-7']],
    ],
    more: [
      ['Scrubbed by sponge balls', 'The condenser’s tubes have to be kept clean, and that can be done without stopping the plant. Rubber sponge balls, slightly wider than the tubes, are pumped in with the water, forced through and caught in a trap at the far end. In the training manual each tube gets a ball about every five minutes. Watts Bar has the same kind of system.', ['wtsm-circ@14.3-3', 'wbn-ch10@10.4-12']],
      ['Out under the lake', 'D.C. Cook has no tower. It draws cold water from Lake Michigan through three buried steel pipes that run out to a point 2,250 ft (686 m) from the shore, where the lake is about 20 ft (6 m) deep. At full power the two reactors take in some 1.6 million gallons (6.1 million litres) a minute.', ['cook-seis@2-7']],
      ['Much water or much warming', 'The same heat can be carried off by a lot of water warmed a little, or by less water warmed more. Watts Bar sends 410,000 gallons (1.55 million litres) a minute through each condenser and warms it by 38 °F (21 °C). The training manual’s plant uses about 561,000 (2.1 million) and warms it by 29.5 °F (16 °C) at most.', ['wbn-ch10@10.4-11', 'wtsm-circ@14.3-1']],
    ],
    related: ['circPump', 'condenser', 'towerFill', 'intake'],
    read: 'heatsink',
  },
  intake: {
    specs: [
      ['Water taken, Watts Bar 1', 'about 73 ft³ (2.1 m³) a second in summer', ['wbn-intake-fish@1']],
      ['Share of the river, Watts Bar 1', '0.3%', ['wbn-intake-fish@1']],
      ['Water taken, McGuire', '2,530 million gal (9.6 million m³) a day', ['mcguire-seis@2-8']],
      ['Pump pits, training manual', '3, one for each pump', ['wtsm-circ@14.3-1']],
      ['Distance offshore, D.C. Cook', '2,250 ft (686 m)', ['cook-seis@2-7']],
    ],
    more: [
      ['A sip instead of a gulp', 'The size of an intake depends on whether the plant has a tower. McGuire has none. It passes lake water through its condensers once and gives it back, some 1,265 million gallons (4.8 million m³) a day for each reactor. Watts Bar 1 draws about 47 million (180,000 m³), roughly one part in 27 of that, to replace what its tower loses.', ['mcguire-seis@2-8', 'mcguire-seis@2-18', 'wbn-intake-fish@1']],
      ['Reaching down for cold water', 'Lakes are cooler lower down. McGuire has a second intake about 100 ft (30 m) below the surface of Lake Norman, used mostly in the hottest months. Sequoyah has a wall in front of its intake with an opening 550 ft (168 m) long but only 9.7 ft (3 m) high. It is placed to let in cooler water from the lower depths of the reservoir.', ['mcguire-seis@2-8', 'sqn-er@3-3']],
      ['Keeping the ice away', 'In winter the trouble can be the opposite one. D.C. Cook takes its water from Lake Michigan, through three steel frames with bars on every side, set in about 20 ft (6 m) of water. The plant has an extra outlet right beside them. Letting water out there in the winter months keeps the way in free of ice.', ['cook-seis@2-7']],
    ],
    related: ['screens', 'servicePump', 'river', 'circPipe'],
    read: 'heatsink',
  },
  screens: {
    specs: [
      ['Mesh, training manual', '3/8 in (10 mm) square', ['wtsm-circ@14.3-1']],
      ['Mesh, Sequoyah service water', '¼ in (6 mm)', ['sqn-er@3-7']],
      ['Screens, Watts Bar', '4 for the service water', ['wbn-ch1@1.2-8']],
      ['Washed, training manual', 'up to 48 times a day', ['wtsm-service-sim@14.6-6']],
      ['Flow through mesh, Watts Bar 1', 'about 0.6 ft (0.2 m) a second', ['wbn-intake-fish@1']],
    ],
    more: [
      ['Two reasons to wash', 'A timer in the training manual’s plant can start a wash every half hour. There is a second trigger as well. A clogged screen holds water back, so the level in front of it stands higher than the level behind. When the two differ by more than six inches (15 cm), the jets come on. They use water that has already been through the mesh.', ['wtsm-service-sim@14.6-6']],
      ['Counting the fish', 'For a year from March 2010, staff at Watts Bar collected the fish washed off the screens once a week. They found 1,939, almost all of them shad, and estimated 13,573 for the whole year. In 1996 and 1997 the estimate had been 161. The report puts most of the rise down to a cold winter.', ['wbn-intake-fish@3', 'wbn-intake-fish@4']],
      ['A rule about fish', 'Fish can be pinned against a screen, and eggs and young ones can be drawn through it. A federal rule of 2014 covers about 1,065 sites in the United States that take in large amounts of cooling water, and lets each choose among seven ways of meeting it.', ['epa-316b@1', 'epa-316b@2']],
    ],
    related: ['intake', 'servicePump', 'river'],
    read: 'heatsink',
  },
  servicePump: {
    specs: [
      ['Pumps, Watts Bar', '8, in two separate groups', ['wbn-ercw-2015@E1-7']],
      ['Each pump, Sequoyah', '11,000 gal (41,600 L) a minute', ['sqn-er@3-7']],
      ['Each pump, training manual', '21,750 gal (82,300 L) a minute', ['wtsm-service-sim@14.6-3']],
      ['Pumps needed, training manual', '1 of 3', ['wtsm-service-sim@14.6-1', 'wtsm-service-sim@14.6-3']],
      ['Strainers catch, manual', 'anything over 1/16 in (1.6 mm)', ['wtsm-service-sim@14.6-4']],
    ],
    more: [
      ['One pump is enough', 'The river plant in the training manual has three service water pumps, and any one of them can carry the whole load. Each stands in its own concrete cubicle on the river bank. The system behind them is split into two halves, called trains, that do the same job, so that a fault in one leaves the other untouched.', ['wtsm-service-sim@14.6-1', 'wtsm-service-sim@14.6-3', 'wtsm-service-sim@14.6-5', 'wtsm-service@14.2-3']],
      ['Everything that must not overheat', 'The list of customers shows why this water matters. It cools the emergency diesel generators, the rooms where safety pumps run, the air inside the containment and the air conditioning of the control building. It also cools the closed loop that in turn cools equipment close to the reactor.', ['wtsm-service@14.2-2']],
      ['A tank with no bottom', 'If the main supply of water to the steam generators is lost, the auxiliary feedwater pumps take over, so that the reactor still has somewhere to send its heat. They draw on a large tank first. Behind it, as a reserve for emergencies, stands the service water, which the training manual calls an unlimited supply.', ['wtsm-service@14.2-1', 'wtsm-afw@5.7-1', 'wtsm-afw@5.7-2']],
    ],
    related: ['intake', 'ccwHx', 'diesel', 'afwMotor', 'river'],
    read: 'heatsink',
  },
  river: {
    specs: [
      ['Average flow, Watts Bar', 'about 27,000 ft³ (760 m³) a second', ['wbn-intake-fish@1']],
      ['Warmest allowed, Sequoyah', '87 °F (31 °C) on average', ['sqn-ercw-2016@3']],
      ['Must last, NRC guide', 'at least 30 days', ['rg-1-27@10']],
      ['Sources, NRC guide', 'at least 2 should be considered', ['rg-1-27@6']],
    ],
    more: [
      ['Effectively infinite', 'That is how the NRC’s reviewers described the Tennessee River as a place for Sequoyah to send its heat. The river still has to be cool enough to do the job. The water that reaches the plant’s safety equipment may average no more than 87 °F (31 °C), and the plant has to verify that it does.', ['sqn-ercw-2016@3']],
      ['Thirty days to think', 'The NRC’s guide explains where the thirty days come from. The supply has to last long enough for people to find out what has gone wrong and to put it right, and a month is judged to be enough for that. The guide also suggests drawing on at least two sources of water.', ['rg-1-27@5', 'rg-1-27@6', 'rg-1-27@10']],
      ['A pond in reserve', 'A large river, a large lake or the sea can all serve, and so can a pair of ponds with sprays. McGuire and Catawba, which stand beside lakes, each keep a separate pond ready. Catawba’s is there in case the level of its lake should fall quickly.', ['rg-1-27@7', 'mcguire-ch1@1.2-1', 'catawba-seis@2-6']],
    ],
    related: ['intake', 'discharge', 'servicePump', 'ccwHx'],
    read: 'heatsink',
  },
  discharge: {
    specs: [
      ['Warmest allowed, Watts Bar', '95 °F (35 °C) at one outlet', ['wbn-eis-2007@26']],
      ['River needed, Watts Bar', 'at least 3,500 ft³ (99 m³) a second', ['wbn-eis-2007@23']],
      ['Diffuser pipes, Sequoyah', '16 and 17 ft (4.9 and 5.2 m) across', ['sqn-er@3-5']],
      ['Holes, Sequoyah', '17 to a foot, each 2 in (5 cm) wide', ['sqn-er@3-5']],
    ],
    more: [
      ['Thousands of small jets', 'Each of Sequoyah’s two diffusers has a perforated stretch 350 ft (107 m) long with 17 holes to every foot, which makes nearly 6,000. The pipes themselves are wide enough to drive a bus through. The holes are only 2 in (5 cm) across. Breaking one wide stream into thousands of small jets lets it mix rapidly with the river, and that is what the design is for.', ['sqn-er@3-5', 'sqn-er@3-6']],
      ['Shut by the dam upstream', 'Watts Bar may use its diffusers only while enough water is flowing past to dilute what comes out. A dam just upstream controls that flow, so the two are linked. When the dam lets through less than 3,500 ft³ (99 m³) a second, the diffusers shut automatically, and the water waits in a holding pond.', ['wbn-eis-2007@23', 'wbn-ch10@10.4-13']],
      ['Diluting the treated waste', 'Waste water that is slightly radioactive is treated until it is fit to be released. At Watts Bar this small stream is then mixed into the much larger flow of blowdown, which dilutes it on the way to the river. The training manual’s plant uses its circulating water for the same purpose.', ['wbn-ch1@1.2-6', 'wbn-ch1@1.2-8', 'wtsm-circ@14.3-1']],
    ],
    related: ['river', 'towerBasin', 'wasteTreatment', 'circPipe'],
    read: 'heatsink',
  },
  fence: {
    specs: [
      ['Barrier, in NRC’s words', 'one or more chain-link fences, for example', ['nrc-areas']],
      ['Zones, from outside in', 'exclusion, protected and vital areas', ['nrc-areas']],
    ],
    more: [
      ['Zones within zones', 'The outermost zone is called the exclusion area. There the plant’s owner decides who may be present and may ask anyone to leave. A public road, a railway or a river may still cross it, but homes are not normally allowed. The protected area lies inside it, behind the fence, and the vital areas lie further in again.', ['nrc-areas']],
      ['Layers', 'The NRC’s public account of security rests on one idea: protection comes in layers, with several methods at work at the same time. It names physical barriers and limits on who may enter among them. No single one is meant to do the whole job. How the layers are arranged is not something that this model tries to show.', ['nrc-security']],
    ],
    related: ['gatehouse', 'serviceBuilding', 'controlBuilding'],
    read: 'people',
  },
  gatehouse: {
    specs: [
      ['Way in', 'controlled gates and entryways', ['nrc-areas']],
      ['To walk unescorted', 'criminal record, background and behaviour checks', ['nrc-areas']],
    ],
    more: [
      ['Checked before the first day', 'Someone who is to work inside without an escort is looked into first. The NRC’s public description mentions criminal history, other background checks and checks on behaviour. One example of the last is a fitness-for-duty programme, which is meant to make sure that people are in a proper state to work.', ['nrc-areas']],
      ['A second permission further in', 'Passing the gate does not open every door. The equipment that matters most to safety is in vital areas, which have barriers and alarms of their own. Being allowed to walk about the site is not enough to go into one of those. A person needs a further permission for that.', ['nrc-areas']],
    ],
    related: ['fence', 'serviceBuilding', 'person'],
    read: 'people',
  },
  metTower: {
    specs: [
      ['Sensor heights, Sequoyah', '10, 46 and 91 m (33, 151, 299 ft)', ['sqn-effluent-2023@26']],
      ['Sensor heights, Watts Bar', '10 and 91 m (30 and 300 ft), in the 1970s', ['wbn-fes-1978@2-19']],
      ['Heights advised by the NRC', 'about 33 and 197 ft (10 and 60 m)', ['rg-1-23@8']],
      ['Readings kept, NRC guide', 'at least 90% over a year', ['rg-1-23@11']],
    ],
    more: [
      ['Two thermometers, one answer', 'The mast compares the temperature near the ground with the temperature higher up. The difference is a guide to how readily the air mixes. Together with the wind it is used to estimate how something released from a vent would spread. Watts Bar and Sequoyah have both sorted their weather records in this way.', ['wbn-fes-1978@2-19', 'sqn-effluent-2023@26', 'rg-1-23@6']],
      ['Kept clear of the tower', 'A large building disturbs the wind, and a cooling tower gives off heat and moisture. The mast should stand where neither spoils the readings. The NRC’s guide advises a distance of at least ten times the height of anything nearby that blocks the wind, and warns against cooling towers, ponds and even large car parks.', ['rg-1-23@10']],
      ['Every quarter of an hour', 'In an emergency the plant would need to know at once where the wind is blowing. So the NRC’s guide asks for the readings to be averaged over 15 minutes and shown live to the people who direct the response. In ordinary times the same record is used to estimate the doses from routine releases.', ['rg-1-23@11', 'rg-1-23@4', 'rg-1-23@6']],
    ],
    related: ['plantVent', 'towerShell', 'serviceBuilding'],
    read: 'people',
  },
  flexBuilding: {
    specs: [
      ['Ordered by the NRC', 'March 2012', ['nrc-fukushima']],
      ['Generators, Watts Bar', 'two of 3 MW, among other gear', ['wbn-flex-ise@6']],
      ['Stages of the plan', '3', ['wbn-flex-ise@review page 2', 'wbn-flex-ise@3']],
      ['Centres that send more', '2 in the United States', ['nrc-fukushima']],
    ],
    more: [
      ['Three stages', 'The plan runs in three steps. At first the crew makes do with what is built into the plant, such as its banks of batteries. Then they bring out the portable pumps, hoses and generators kept on the site. Last comes equipment from elsewhere, enough to keep things going for as long as it takes.', ['wbn-flex-ise@review page 2', 'wbn-flex-ise@3', 'nrc-fukushima']],
      ['Built for bad days', 'A store is no use if the disaster destroys it too. Watts Bar’s plan called for one new building, to protect its equipment from all the outside hazards that the plan considers. It was designed to stand up to stronger shaking than the ordinary American building standard asks for.', ['wbn-flex-ise@review page 6']],
      ['Enough for every reactor at once', 'At Fukushima three reactors overheated in the same disaster. The American order therefore asks for enough equipment to look after every reactor on a site together, following a natural disaster. The industry has also set up and stocked two centres elsewhere in the country, from which more can be delivered.', ['nrc-fukushima']],
    ],
    related: ['diesel', 'batteries', 'afwTurbine', 'cst'],
    read: 'blackout',
  },
  firePump: {
    specs: [
      ['High-pressure pumps, Watts Bar', '4, shared by both reactors', ['wbn-ch1@1.2-12']],
      ['Water supplies, NRC rule', '2, kept separate', ['app-r']],
      ['Each supply lasts', '2 hours at the greatest demand', ['app-r']],
      ['Tanks', 'hundreds of thousands of gallons at many plants', ['br-0522']],
      ['Fire brigade, NRC rule', 'at least 5 people on every shift', ['app-r']],
    ],
    more: [
      ['Two of everything that matters', 'The NRC’s rule for older plants asks for two separate water supplies, so arranged that a fault in one cannot take away the other. Each must be able to give the largest flow that a fire might call for, and keep it up for two hours. If a tank is shared with some other use, part of the water has to be kept back for fires.', ['app-r']],
      ['The fire that changed the rules', 'In March 1975 there was a fire at the Browns Ferry plant in Alabama. The NRC says that no other has affected the safe operation of an American reactor, and that this one led it to set new rules for fire protection. Each plant now has a trained fire brigade, and the rule for older plants asks for at least five members on every shift.', ['br-0522', 'app-r']],
      ['Water where it is wanted', 'At Watts Bar the pumps feed a network that reaches hydrants in the yard, sprinklers and hoses inside the buildings, and automatic sprays around the outdoor transformers. The NRC says that a plant’s fire pumps can deliver up to thousands of gallons of water a minute.', ['wbn-ch1@1.2-11', 'br-0522']],
    ],
    related: ['mainTransformer', 'cableRoom', 'intake', 'dieselFuel'],
    read: 'people',
  },
  serviceBuilding: {
    specs: [
      ['Support centre, NRC guide', 'room for at least 25 people', ['nureg-0696@10']],
      ['Walk to the control room', '2 minutes at most', ['nureg-0696@9']],
      ['Fully working within', '30 minutes', ['nureg-0696@9']],
      ['Staff, Watts Bar', 'about 1,000 full-time jobs', ['tva-wbn']],
    ],
    more: [
      ['Help next door, not in the way', 'In an emergency the operators need advice, but a crowd in the control room would get in their way. So the support centre is a separate room, no more than two minutes’ walk away. The people in it take over messages and other duties that have nothing to do with working the controls.', ['nureg-0696@8', 'nureg-0696@9']],
      ['Safe to stay in', 'The centre would be of little use if its staff had to leave. The NRC’s guide asks that people inside should be as well protected from radiation, during an accident, as the operators in the control room are. It should have about 75 square feet (7 m²) for each person.', ['nureg-0696@10', 'nureg-0696@11']],
    ],
    related: ['controlRoom', 'gatehouse', 'person', 'controlBuilding'],
    read: 'people',
  },
  auxBoiler: {
    specs: [
      ['Steam, training manual', '64,000 lb (29,000 kg) an hour', ['wtsm-steam@7.1-8']],
      ['Pressure, training manual', '150 psig (1.0 MPa)', ['wtsm-steam@7.1-8']],
      ['Oil burnt, training manual', '580 gal (2,200 L) an hour', ['wtsm-steam@7.1-8']],
    ],
    more: [
      ['Steam to make steam', 'Before the turbine can run, the condenser below it has to be emptied of air, and the gaps where the shaft passes through the casing have to be sealed. Both jobs are done with steam. Early in a start-up there is none from the reactor yet, so this boiler supplies it, and it can do so again while the plant is being shut down.', ['wtsm-steam@7.1-8', 'wtsm-turbine@7.3-4', 'wtsm-feedwater@7.2-7', 'wtsm-feedwater@7.2-8']],
      ['A spare for the rest of the year', 'Equipment in the auxiliary and fuel buildings needs steam too, above all the boric acid evaporators. While the plant is running, the turbine can spare some. During a shutdown it cannot, and the startup boiler takes over. It has its own tank of water to draw on.', ['wtsm-steam@7.1-8', 'wtsm-steam@7.1-9']],
    ],
    related: ['condenser', 'vacuumPump', 'hpTurbine', 'boricTank'],
    read: 'turbine',
  },
  person: {
    specs: [
      ['Staff, Watts Bar', 'about 1,000 full-time jobs', ['tva-wbn']],
      ['Staff, Catawba, 2002', 'about 1,218', ['catawba-seis@2-1']],
      ['Staff, D.C. Cook, 2005', 'about 1,200', ['cook-seis@2-1']],
      ['Extra in an outage, McGuire', 'up to 1,015', ['mcguire-seis@2-5']],
    ],
    more: [
      ['The busiest month', 'When a reactor stops for refuelling, the site fills up. D.C. Cook has brought in as many as 700 extra workers for about four weeks, and McGuire over a thousand for 30 to 40 days. When Watts Bar 1 was refuelled in 2017, some 800 more people joined the regular staff, with a list of over 10,000 jobs to do.', ['cook-seis@2-1', 'mcguire-seis@2-5', 'power-eng-wbn']],
      ['Small beside the tower', 'It would take a pile of about 85 people of this height, each standing on the head of the one below, to reach the top of a cooling tower at Watts Bar. The tower is 506 ft (154 m) tall. At its foot it is 405 ft (123 m) wide, so 68 people could lie head to toe across it.', ['tva-wb2-stats']],
    ],
    related: ['serviceBuilding', 'gatehouse', 'controlRoom', 'towerShell'],
    read: 'people',
  },
};

export const STOPS = {
  tower: {
    title: 'A chimney for damp air',
    body: [
      'Warm water from the condenser is sprayed over a packing low down in the tower. A little evaporates and takes heat with it, and the rest falls, cooler, into a pool below. At Callaway, a plant in Missouri, the tower cools 585,000 gallons (2.2 million litres) a minute and loses about one gallon in forty.',
      'The tall shell is a chimney. The air inside is warm and damp, which makes it lighter than the air outside. It rises by itself and draws more in at the foot, with no fans. The cloud at the top is water vapour, not smoke, and it is not radioactive.',
    ],
    figures: [['506 ft', 'tall at Watts Bar (154 m)'], ['405 ft', 'across at the ground, Watts Bar (123 m)'], ['410,000 gpm', 'of water cooled, gallons a minute, Watts Bar']],
    sources: ['tva-wb2-stats', 'callaway-facts', 'usgs-tower', 'wtsm-circ', 'reactor-concepts-1'],
    detail: {
      more: [
        ['How much goes up in cloud', 'The NRC’s 1978 study of Watts Bar put the evaporation from its two towers at 50 ft³ (1.4 m³) a second on average and 64 ft³ (1.8 m³) at most. That is only about three gallons in every hundred that go round, yet nearly all of the waste heat leaves this way.', ['wbn-fes-1978@3-1', 'wbn-eis-2007@23', 'wbn-ch10@10.4-11']],
        ['Why the cloud fades', 'Cool air can hold less water than warm air. When the damp air leaves the tower and meets cooler air above, the water that no longer fits turns into a visible cloud. As it drifts and mixes, the surrounding air soaks it up again and the cloud is gone.', ['reactor-concepts-1@1-22']],
        ['A layer that never meets the reactor', 'The water in the tower is river water that has been through the condenser’s tubes. It is there to turn the turbine’s steam back into water, and that steam was itself made in separate steam generators. In a plant like this one the reactor’s own water stays two steps away.', ['reactor-concepts-1@1-14', 'reactor-concepts-1@1-18']],
      ],
      read: 'heatsink',
    },
  },
  riverside: {
    title: 'The last place heat can go',
    body: [
      'River water enters through the intake station. Fixed bars stop the large pieces of debris, and travelling screens of fine mesh catch the small ones. At Watts Bar the water first cools equipment that must never overheat, such as the emergency diesel generators, and then goes on to top up the cooling towers.',
      'If everything else failed, this supply would still have to carry heat away from the stopped reactor. Engineers call the river the ultimate heat sink, and the NRC asks that such a source last at least 30 days. Used water goes back through pipes pierced with many small holes, which mix it with the river.',
    ],
    figures: [['0.3%', 'of the river taken in by Watts Bar 1'], ['8', 'service water pumps at Watts Bar'], ['30 days', 'that the supply must last, at least']],
    sources: ['wbn-intake-fish', 'wbn-ch1', 'rg-1-27', 'wtsm-service', 'sqn-er'],
    detail: {
      more: [
        ['A river called infinite', 'NRC reviewers wrote that the Tennessee River gives Sequoyah “an effectively infinite heat sink”. At Watts Bar about 27,000 ft³ (760 m³) flows past in an average second. One reactor with a cooling tower needs about 73 ft³ (2.1 m³) of that in summer.', ['sqn-ercw-2016@3', 'wbn-intake-fish@1']],
        ['Working twice', 'At Watts Bar the river water that has cooled the plant’s equipment is not sent straight back. It goes on to the cooling towers, where it makes up for what they lose. So the same water does two jobs before it evaporates or returns to the river. With a closed loop like this one, making up such losses is what the intake is for.', ['wbn-ch10@10.4-13', 'wbn-intake-fish@1']],
        ['Limits on what goes back', 'The river has its own protection. One of Watts Bar’s outlets may not release water warmer than 95 °F (35 °C). The diffusers on the river bed close automatically if the flow from the dam upstream falls below 3,500 ft³ (99 m³) a second, so that the discharge is always properly diluted.', ['wbn-eis-2007@23', 'wbn-eis-2007@26', 'wbn-ch10@10.4-13']],
      ],
      read: 'heatsink',
    },
  },
  site: {
    title: 'Once round the site',
    body: [
      'Watts Bar’s site covers 1,700 acres (690 hectares), and most of what stands on it is not a reactor. There are offices, workshops, stores, tanks and a slender mast that measures the wind. A fence encloses the inner part, which has controlled gates, and nobody goes about there unescorted without passing background checks.',
      'One building holds portable pumps and generators for the day when a disaster disables the plant’s own. The NRC ordered such equipment for every American plant in 2012, after the Fukushima accident. About 1,000 people have full-time jobs at Watts Bar, and hundreds more come when a reactor is stopped for refuelling.',
    ],
    figures: [['1,000', 'full-time jobs at Watts Bar, about'], ['1,700 acres', 'site area, Watts Bar (690 hectares)'], ['300 ft', 'top wind sensor, Watts Bar (91 m)']],
    sources: ['tva-wbn', 'nrc-areas', 'nrc-fukushima', 'wbn-fes-1978', 'wbn-ch1'],
    detail: {
      more: [
        ['Who works here', 'In 1996 the NRC reported that American nuclear sites typically had 800 to 2,300 people at work while running normally. A refuelling brings in another 200 to 900. When Watts Bar 1 was refuelled in 2017, about 800 extra people had more than 10,000 tasks to finish.', ['geis-1996', 'power-eng-wbn']],
        ['Water kept for fires', 'Fire pumps have a system of their own, and many plants keep hundreds of thousands of gallons in tanks for nothing else. Some of the pumps run on diesel engines. At Watts Bar four high-pressure pumps serve the hydrants, the sprinklers and the sprays around the transformers.', ['br-0522', 'wbn-ch1@1.2-11', 'wbn-ch1@1.2-12']],
        ['A mast for bad days and good', 'The weather mast at Sequoyah records the wind and the temperature at 10, 46 and 91 m (33, 151 and 299 ft). The readings are used every year to estimate radiation doses from routine releases. In an emergency they would help to show which way a release was going.', ['sqn-effluent-2023@26', 'rg-1-23@4', 'rg-1-23@6']],
      ],
      read: 'people',
    },
  },
};

export const CHAPTERS = [
  {
    id: 'heatsink',
    title: 'Where the waste heat goes',
    lead: 'A nuclear plant turns about a third of its heat into electricity and has to get rid of the rest, every second that it runs. This chapter follows that heat to the river and the sky, and asks what happens when water is warm or scarce.',
    blocks: [
      { p: 'The average American nuclear plant uses 10,443 Btu of heat to make a kilowatt-hour of electricity, which is worth only 3,412 Btu itself. (A Btu is a small unit of heat, a little over a thousand joules.) So about 33 percent of the heat ends up as electricity. The rest is not lost through carelessness. Any plant that runs on steam, whatever its fuel, has to turn the spent steam back into water before it can be used again, and that means taking heat out of it.', cite: ['eia-heat-rates', 'eia-efficiency', 'reactor-concepts-1@1-18'] },
      { p: 'The NRC lists Watts Bar Unit 1 with a reactor that makes 3,459 MW of heat and a net output of 1,123 MW of electricity. The plant’s safety report says that the condenser, the great box of tubes under the turbine where the steam turns back into water, has to shed 7.8 billion Btu an hour. That is about 2,300 MW, twice as much as leaves on the power lines.', cite: ['digest-appendix-a@97', 'wbn-ch10@10.4-11'] },
      { h: 'Once through, or round and round' },
      {
        list: [
          ['Once-through cooling borrows water from a river, a lake or the sea, sends it through the condenser once and gives it back warmer. It needs an enormous flow. D.C. Cook’s two reactors draw about 1.6 million gallons (6.1 million litres) a minute from Lake Michigan.', ['geis-1996', 'cook-seis@2-7']],
          ['Closed-cycle cooling sends the same water round again and again. A tower or a pond gives up the heat to the air, mostly by evaporation, and only what is lost has to be replaced.', ['geis-1996']],
          ['Some plants can do either. Sequoyah returns its water straight to the river when it may. When the river is too warm or too low, it sends the water over cooling towers first.', ['sqn-er@3-3', 'sqn-er@3-4']],
        ],
      },
      { p: 'In 1996 the NRC counted 70 American reactors with once-through cooling and 48 with a closed cycle. The choice affects the river in two different ways, so there are two figures to look at. Water withdrawn is all that is taken out, most of which may go straight back. Water consumed is the part that evaporates and does not return.', cite: ['geis-1996', 'nrel-2012@2'] },
      {
        bars: {
          title: 'Water taken from a river or lake',
          sub: 'Gallons for each megawatt-hour, nuclear plants, U.S. Geological Survey model for 2015',
          rows: [
            { label: 'Once through, fresh water', values: [{ v: 39000, text: '39,000', cite: 'usgs-2019@11' }] },
            { label: 'Closed cycle, pond or lake', values: [{ v: 480, text: '480', cite: 'usgs-2019@11' }] },
            { label: 'Closed cycle, tower', values: [{ v: 700, text: '700', cite: 'usgs-2019@11' }] },
          ],
          note: 'A megawatt-hour is a thousand kilowatt-hours. A thousand gallons is 3.8 m³.',
        },
      },
      {
        bars: {
          title: 'Water used up by evaporation',
          sub: 'The same plants and units, but a very different scale',
          rows: [
            { label: 'Once through, fresh water', values: [{ v: 400, text: '400', cite: 'usgs-2019@11' }] },
            { label: 'Closed cycle, pond or lake', values: [{ v: 480, text: '480', cite: 'usgs-2019@11' }] },
            { label: 'Closed cycle, tower', values: [{ v: 500, text: '500', cite: 'usgs-2019@11' }] },
          ],
        },
      },
      { p: 'A once-through plant takes over fifty times as much water as a plant with a tower, yet it is the tower that uses up more. Its loss can be seen as a cloud. The other kind of loss is out of sight: the river, warmed by the discharge, evaporates a little faster downstream. Estimates differ. A review published in 2012 put the middle values at 672 gallons consumed for towers and 269 for once-through cooling.', cite: ['usgs-2019@11', 'usgs-2019@2', 'nrel-2012@6'] },
      { h: 'How the tower works' },
      { p: 'Warm water from the condenser is sprayed over a packing called the fill, low down inside the tower. A little of it evaporates, and evaporation takes a great deal of heat with it, so the rest cools and falls into a pool at the bottom. The air that passes through comes out warm and damp, and that makes it lighter than the air outside. The tall shell above is a chimney for it. As the light air rises, heavier air slides in round the foot to take its place, without any fan.', cite: ['ap-42@13.4-1', 'usgs-tower', 'wtsm-circ@14.3-2', 'wtsm-circ-sim@14.7-2', 'reactor-concepts-1@1-21'] },
      { p: 'Callaway, in Missouri, shows the arithmetic. Its tower cools 585,000 gallons (2.2 million litres) a minute from 125 to 95 °F (52 to 35 °C) and loses 15,000 of them. With an output of 1,190 MW, that comes to some 760 gallons (2,900 L) for each megawatt-hour, rather more than either estimate above. The cloud that people see is water vapour. The NRC’s teaching notes put the next sentence in capitals: it is not radioactive.', cite: ['callaway-facts', 'reactor-concepts-1@1-22'] },
      {
        table: {
          caption: 'Cooling water sent through the condensers',
          head: ['Plant', 'Main cooling', 'Pumps', 'Flow, gallons a minute'],
          rows: [
            ['Watts Bar, each reactor', ['natural-draft tower', 'wbn-ch10@10.4-12'], ['4', 'wbn-ch1@1.2-8'], ['410,000', 'wbn-ch10@10.4-11']],
            ['Callaway, one reactor', ['cooling tower', 'callaway-facts'], 'not found', ['585,000', 'callaway-facts']],
            ['Sequoyah, both reactors', ['river, with towers to help', 'sqn-er@3-4'], ['6', 'sqn-er@3-3'], ['about 1,120,000', 'sqn-er@3-3']],
            ['D.C. Cook, both reactors', ['Lake Michigan, once through', 'cook-seis@2-7'], ['7', 'cook-seis@2-7'], ['1,600,000', 'cook-seis@2-7']],
            ['Training manual’s plant', ['towers, or straight to the river', 'wtsm-circ@14.3-3'], ['3', 'wtsm-circ@14.3-1'], ['about 561,000', 'wtsm-circ@14.3-1']],
          ],
        },
      },
      { show: [['stop', 'tower', 'Tour: the cooling tower'], ['part', 'towerFill', 'Show the fill'], ['part', 'circPump', 'Show the pumps']] },
      { h: 'The last place heat can go' },
      { p: 'All that machinery exists to make electricity. Watts Bar’s safety report says that the towers and the big pumps are not needed to shut the plant down safely. A smaller system, called essential service water, looks after the equipment on which a stopped reactor depends. The place where its heat finally goes is the ultimate heat sink. The NRC asks that it be able to cool the plant for at least 30 days, long enough for people to find out what is wrong and put it right.', cite: ['wbn-ch10@10.4-13', 'wtsm-service@14.2-2', 'rg-1-27@4', 'rg-1-27@5', 'rg-1-27@10'] },
      { p: 'A large river, a large lake, the sea or a pair of spray ponds can all serve. NRC reviewers called the Tennessee River “an effectively infinite heat sink” for Sequoyah. Others keep something in reserve. McGuire has a pond of 32.9 acres (13.3 hectares), designed to survive an earthquake. Catawba has one in case the level of its lake should fall quickly.', cite: ['rg-1-27@7', 'sqn-ercw-2016@3', 'mcguire-ch1@1.2-1', 'mcguire-seis@2-23', 'catawba-seis@2-6'] },
      { show: [['stop', 'riverside', 'Tour: down at the river'], ['part', 'servicePump', 'Show the service water pumps']] },
      { h: 'What the river can bear' },
      { p: 'Two limits apply when the water is warm. One protects the plant: Sequoyah’s safety equipment may not be fed with water that averages more than 87 °F (31 °C). The other protects the river: one of Watts Bar’s outlets may not release water above 95 °F (35 °C). Three examples from a government report of 2013 show that these limits matter in practice.', cite: ['sqn-ercw-2016@3', 'wbn-eis-2007@26', 'doe-2013@2', 'doe-2013@10'] },
      {
        list: [
          ['Browns Ferry in Alabama had to cut its output in 2007, 2010 and 2011, in some cases for nearly two months. The Tennessee River had passed 90 °F (32 °C), and the discharge would have broken its limit.', ['doe-2013@2', 'doe-2013@10']],
          ['Millstone in Connecticut stopped a reactor for two weeks in August 2012, because the sea water it draws in was too warm. That cost 255,000 MWh of electricity.', ['doe-2013@2']],
          ['D.C. Cook stopped a reactor in July 2006, when summer heat took the air inside its containment above 120 °F (49 °C).', ['doe-2013@2']],
        ],
      },
      { p: 'Living things are protected too. Fish can be pinned against the screens of an intake, and eggs and young ones can be drawn through the plant. A federal rule of 2014 covers about 1,065 sites, and lets each choose among seven ways to meet it. A tower helps by keeping the intake small: Watts Bar 1 takes in about 0.3 percent of the river. What goes back leaves through diffusers, pipes with a great many small holes, so that it mixes quickly.', cite: ['epa-316b@1', 'epa-316b@2', 'wbn-intake-fish@1', 'wbn-eis-2007@23', 'sqn-er@3-6'] },
    ],
  },
  {
    id: 'others',
    title: 'Other plants, other choices',
    lead: 'The plant in this model is one design among many. This chapter sets it beside the others: the five real ice condenser sites and the waters that cool them, the reactors that boil their own water, and newer designs that lean on gravity instead of pumps.',
    blocks: [
      { p: 'The model is closest to Watts Bar in Tennessee, but it is nobody’s portrait. Each of the five American ice condenser sites has two reactors, ten in all, where the model has one. At Watts Bar the pair share a turbine building, an auxiliary building, a control building and a service building, and each has its own cooling tower. The real site also has things that the model leaves out. There is a pond where discharge water can wait for the river to rise, and a second supply of cool water, drawn from above the dam upstream, that helps the towers.', cite: ['digest-appendix-a@97', 'digest-appendix-a@94', 'digest-appendix-a@95', 'digest-appendix-a@90', 'digest-appendix-a@87', 'digest-appendix-a@85', 'wbn-ch1@1.2-14', 'wbn-ch1@1.2-8', 'wbn-ch10@10.4-12', 'wbn-ch10@10.4-13', 'wbn-eis-2007@23'] },
      { note: 'In the model the buildings stand in a row and are cut open along the front, so that each can be seen. A real plant packs them more tightly. A few things have been moved, enlarged or simplified.' },
      { h: 'Ninety-five reactors, two kinds' },
      {
        figures: [
          ['95', 'power reactors licensed to operate in the United States, October 2026', 'nrc-reactors'],
          ['64', 'pressurized water reactors, like this one', 'nrc-reactors'],
          ['31', 'boiling water reactors', 'nrc-reactors'],
          ['20%', 'of the country’s electricity comes from them, about', 'nrc-reactors'],
        ],
      },
      { p: 'The two kinds differ in where the water boils. In a pressurized water reactor the steam is made outside the reactor, in tall vessels called steam generators. In a boiling water reactor it is made inside the reactor itself, as very pure water flows up through the core, and it goes straight to the turbine. Such a core is made up of 370 to 800 bundles of fuel. After the turbine the two kinds are alike: the steam is turned back into water in a condenser, warmed and pumped back, and the waste heat still has to go to a river, a lake, the sea or the sky.', cite: ['reactor-concepts-1@1-14', 'reactor-concepts-1@1-13', 'nrc-bwr'] },
      { h: 'Room, ice or water' },
      { p: 'If a pipe breaks, the building round the reactor has to deal with a rush of steam. A large dry containment, the commonest kind, simply holds it, and so has to be roomy and strong. Boiling water reactors lead the steam into a pool, where it turns back to water. An ice condenser passes it through ice. Among pressurized water reactors it is the only kind that relies mainly on such a passive way of keeping the pressure down.', cite: ['sandia-overview@7', 'sandia-overview@10'] },
      {
        table: {
          caption: 'American containments by type, as counted in 2006',
          head: ['Type', 'Reactors', 'What it does with the steam'],
          rows: [
            ['Large dry', ['53', 'sandia-overview@7'], ['Holds it, in a large and strong building', 'sandia-overview@7']],
            ['Subatmospheric', ['7', 'sandia-overview@7'], ['Holds it, starting from about 5 psi (35 kPa) below the pressure outside', 'sandia-overview@7']],
            ['Ice condenser', ['9', 'sandia-overview@7'], ['Condenses it on ice', 'sandia-overview@7']],
            ['Boiling water, three types', ['34', 'sandia-overview@7'], ['Condenses it in a pool', 'sandia-overview@10']],
          ],
        },
      },
      { note: 'Watts Bar’s second reactor was not yet running in 2006, so the list has nine ice condensers where there are now ten. The country had 103 reactors then and has 95 today.' },
      {
        bars: {
          title: 'The pressure each building was designed for',
          sub: 'Pounds per square inch above the outside air (psig)',
          rows: [
            { label: 'Zion, large dry', values: [{ v: 47, text: '47', cite: 'sandia-overview@29' }] },
            { label: 'Surry, subatmospheric', values: [{ v: 45, text: '45', cite: 'sandia-overview@29' }] },
            { label: 'Sequoyah, ice condenser', values: [{ v: 11, text: '11', cite: 'sandia-overview@29' }] },
            { label: 'Peach Bottom, boiling water', values: [{ v: 56, text: '56', cite: 'sandia-overview@29' }] },
            { label: 'Grand Gulf, boiling water', values: [{ v: 15, text: '15', cite: 'sandia-overview@29' }] },
          ],
          note: 'Ten psi is 69 kPa. At Grand Gulf a smaller space close round the reactor is designed for 30 psi, and the bar shows the larger building outside it.',
        },
      },
      { p: 'Ice lets the building be smaller as well as weaker. Sequoyah’s encloses 1.2 million cubic feet (34,000 m³), and Zion’s 2.6 million (74,000 m³). The large dry containment in the training manual is a cylinder 124 ft (38 m) wide and 203 ft (62 m) high inside, designed for 60 psig (414 kPa). Watts Bar’s steel vessel, 115 ft by 197 ft (35 by 60 m), is designed for 15 (103 kPa). In return, somebody has to look after a great store of ice for as long as the plant runs, which is the subject of the page about that building.', cite: ['sandia-overview@25', 'sandia-overview@29', 'wtsm-containment@5.3-10', 'tva-wb2-stats'] },
      { show: [['stop', 'containment', 'Tour: the containment'], ['part', 'iceCondenser', 'Show the ice condenser']] },
      { h: 'Same kind of reactor, different water' },
      {
        table: {
          caption: 'The five American ice condenser sites and their cooling water',
          head: ['Site', 'Water from', 'How the condensers are cooled', 'Flow per reactor, 1996 list, gallons a minute', 'Last resort for heat'],
          rows: [
            ['Watts Bar', ['Tennessee River (Chickamauga Lake)', 'geis-1996'], ['A natural-draft tower for each reactor', 'wbn-ch10@10.4-12'], ['410,000', 'geis-1996'], ['The river', 'wbn-ercw-2015@E1-4']],
            ['Sequoyah', ['Tennessee River (Chickamauga Lake)', 'geis-1996'], ['Once through, with natural-draft towers to help', 'sqn-er@3-4'], ['522,000', 'geis-1996'], ['The river', 'sqn-ercw-2016@3']],
            ['McGuire', ['Lake Norman', 'geis-1996'], ['Once through', 'mcguire-seis@2-18'], ['675,000', 'geis-1996'], ['A pond kept ready', 'mcguire-ch1@1.2-1']],
            ['Catawba', ['Lake Wylie', 'geis-1996'], ['Six mechanical-draft towers for the site', 'catawba-seis@2-6'], ['660,000', 'geis-1996'], ['A pond kept ready', 'catawba-seis@2-6']],
            ['D.C. Cook', ['Lake Michigan', 'geis-1996'], ['Once through', 'cook-seis@2-7'], ['800,000', 'geis-1996'], ['The lake', 'cook-seis@2-8']],
          ],
        },
      },
      { p: 'The reactor does not explain these differences. McGuire and Catawba belong to the same company, Duke Energy, and have the same type of reactor and containment. One returns its water to a lake. The other uses mechanical-draft towers, in which large electric fans move the air. Watts Bar and Sequoyah have the same owner too, and stand on the same reservoir. Watts Bar gives nearly all its waste heat to the air, while Sequoyah sends its own to the river when it can and lets its towers help when the river is too warm or too low. It could run on its towers alone, but does not, because it would lose too much power. D.C. Cook, on the shore of one of the Great Lakes, sends almost twice as much water through each reactor’s condensers as Watts Bar does. The choice seems to belong to the place and not to the reactor.', cite: ['digest-appendix-a@90', 'digest-appendix-a@85', 'mcguire-ch1@1.2-4', 'catawba-seis@2-6', 'reactor-concepts-1@1-20', 'geis-1996', 'wbn-eis-2007@23', 'sqn-er@3-3', 'sqn-er@3-4'] },
      { h: 'Cooling without pumps' },
      { p: 'The newest large reactors in the country, Vogtle Units 3 and 4, are of a design called the AP1000. Its containment is a steel vessel inside a concrete building, and the gap between the two is always open to the air. After an accident, water from a tank above runs down over the steel by gravity alone and forms a thin film. Air rises past it, warmed and dampened, and leaves by a chimney at the top. It is a cooling tower wrapped round a containment.', cite: ['nrc-ap1000-2026', 'ap1000-dcd-3@3.1-8', 'ap1000-dcd-6@6.2-20', 'ap1000-dcd-6@6.2-22', 'ap1000-dcd-6@6.2-23'] },
      { p: 'No pump is needed, and the design counts on no action by the operators for 72 hours. The valves that hold the water back open by themselves if they lose their air supply or their electricity, so a power failure starts the cooling instead of stopping it. The NRC renewed its certificate for the AP1000 in October 2026, with lessons learned from building and running the pair at Vogtle. It now lasts through 2066.', cite: ['ap1000-dcd-3@3.1-24', 'ap1000-dcd-6@6.2-18', 'ap1000-dcd-6@6.2-20', 'nrc-ap1000-2026'] },
      { h: 'Smaller reactors' },
      { p: 'Small modular reactors are built up from units with a fraction of the output of this one. The NRC certified a first design by NuScale in 2023 and approved a second in May 2025, with six units of 77 MW each. In September 2026 it gave the Tennessee Valley Authority, which runs Watts Bar and Sequoyah, a permit to build a 300 MW boiling water reactor at Clinch River in Tennessee. That is leave to build only. Before fuel can be loaded, the plant will need a separate licence to operate.', cite: ['nuscale-2025', 'clinch-2026', 'digest-appendix-a@97'] },
      { show: [['stop', 'overview', 'Back to the whole plant'], ['stop', 'tower', 'Tour: the cooling tower'], ['stop', 'site', 'Tour: once round the site']] },
    ],
  },
];

export const GLOSSARY = [
  ['Blowdown, cooling tower', 'Water let out of the cooling loop all the time, so that the impurities left behind by evaporation do not build up.'],
  ['Circulating water', 'The great flow of cooling water that goes through the condenser and on to the cooling tower, or back to the river.'],
  ['Closed-cycle cooling', 'Cooling that sends the same water round again and again and gives up its heat to the air, usually in a tower. Only what evaporates or is let out has to be replaced.'],
  ['Diffuser', 'A pipe on a river bed pierced with many holes, through which used water leaves in small jets so that it mixes quickly.'],
  ['Drift', 'Fine droplets of water carried out of a cooling tower by the rising air. Shaped blades called drift eliminators catch most of them.'],
  ['Essential service water', 'Water from a river, lake or pond that cools the equipment on which safety depends. Watts Bar and Sequoyah call it essential raw cooling water.'],
  ['Fill', 'The packing inside a cooling tower. It spreads the water over a large surface so that some of it evaporates quickly.'],
  ['FLEX', 'The name of the programme of portable pumps, generators and other gear that American plants keep in case a natural disaster disables the equipment built into them.'],
  ['Impingement', 'The pinning of fish against the screens of a water intake by the flow.'],
  ['Make-up water', 'Fresh water added to replace what a system loses.'],
  ['Natural draft', 'A flow of air that rises by itself because it is lighter than the air around it. A tall cooling tower works in this way and needs no fans.'],
  ['Once-through cooling', 'Cooling that takes water from a river, lake or sea, passes it through the condenser once and returns it warmer.'],
  ['Protected area', 'The part of a nuclear site inside the security fence, entered only through controlled gates.'],
  ['Travelling screen', 'A panel or belt of mesh at a water intake that catches debris and is washed clean by jets of water.'],
  ['Ultimate heat sink', 'The body of water, or water and air, that takes the last of the heat when a plant is shut down or in trouble. The NRC asks that it last at least 30 days.'],
];
