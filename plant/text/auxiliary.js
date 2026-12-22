// Text on the auxiliary and safety systems: part descriptions, tour stops,
// handbook chapters and glossary. A citation names a document in ../sources.js and
// the page number printed on its page, as 'wtsm-steam@7.1-3'.

export const INFO = {
  auxBuilding: 'A strong building, normally placed between the containment and the turbine building, for the systems that clean and adjust the reactor’s water and for the pumps that would refill the reactor in an accident. Some of what they carry is radioactive, so the building is designed to stay in working order through an earthquake, and its air is filtered on the way out.',
  chargingPump: 'A high-pressure pump that pushes cleaned water back into the reactor system and feeds the shaft seals of the reactor coolant pumps. One runs all the time. In an accident the same pumps become the high-pressure stage of emergency cooling, and take their water from the big outdoor storage tank.',
  volumeTank: 'The volume control tank. Water let out of the reactor system for cleaning collects here before the charging pumps send it back, so the tank evens out small differences between the two flows. It is kept under hydrogen gas, which dissolves in the water and mops up stray oxygen in the reactor core.',
  purification: 'Tanks of resin beads, called demineralizers, and the filter that follows them. A small stream of the reactor’s water passes through to be stripped of dissolved impurities, radioactive ones among them. The filter behind them catches any fragments of broken bead before the water goes on to the volume control tank.',
  boricTank: 'Boric acid tanks. They hold a strong solution of boric acid, ready to be mixed into the reactor’s water. The boron in it absorbs neutrons, so adding more slows the nuclear reaction and diluting it lets the reaction pick up. The solution has to be kept warm enough for the acid to stay dissolved.',
  letdownHx: 'The heat exchangers that cool water drawn from the reactor system before it is cleaned. The first, called regenerative, passes the heat to the water on its way back in, so that little is wasted. The second brings the water down to a temperature that the cleaning resin can stand.',
  rhrPump: 'A residual heat removal pump. A shut-down reactor goes on giving off heat, and these large, low-pressure pumps move water through the core and a heat exchanger to carry it away. After a pipe break they become the low-pressure stage of emergency cooling, and can draw water from the containment floor.',
  rhrHx: 'A residual heat removal heat exchanger. Reactor water flows inside bent tubes while clean cooling water flows round the outside, and heat crosses the metal between them without the two ever mixing. There are two, one for each pump. If one were out of use the plant could still cool down safely, but more slowly.',
  siPump: 'A safety injection pump. It stands idle until an accident signal starts it. It then sends borated water from the outdoor storage tank into the reactor system, at a pressure between that of the charging pumps and that of the residual heat removal pumps. There are two, in separate rooms at Watts Bar.',
  sprayPump: 'A containment spray pump. If pressure in the containment climbs too high after a pipe break, two of these pumps send water to rings of nozzles in the top of the building. The cool spray condenses the steam and brings the pressure down, and it washes radioactive iodine out of the air.',
  ccwPump: 'A component cooling water pump. It drives clean water round a closed loop that picks up heat from pumps, coolers and heat exchangers holding radioactive water. In the training manual’s plant there are three: one runs for each of the two trains, or independent sets of equipment, and the third is a spare that can serve either.',
  ccwHx: 'A component cooling water heat exchanger. Here the clean closed loop gives up its heat to service water, which plants take from a nearby river, lake or ocean. The service water runs through straight tubes and the loop’s water flows round them the other way. The two do not mix.',
  ccwSurge: 'The surge tank of the component cooling water system. It keeps the closed loop full and gives the water room to swell as it warms. It also keeps the pumps supplied, softens sudden changes of pressure and, through its level gauge, shows how much water is in the system. Each train has its own.',
  afwMotor: 'An auxiliary feedwater pump driven by an electric motor. When the main feedwater supply is lost, it keeps water flowing to the steam generators, so that they can go on taking heat from the reactor. There are two, each feeding two of the four steam generators, and each has its own emergency power supply.',
  afwTurbine: 'An auxiliary feedwater pump driven by a small steam turbine instead of a motor. Its steam comes from the steam generators it feeds, so it can still run when every alternating-current supply in the plant has failed. It has about twice the flow of a motor-driven pump and serves all four steam generators.',
  rwst: 'The refuelling water storage tank, a very large tank of borated water. It has two uses. During refuelling its water fills the pool above the open reactor so that fuel can be moved under water. In an accident it is the first supply for the emergency pumps, which later turn to water collected on the containment floor.',
  cst: 'The condensate storage tank, a large outdoor tank that tops up the turbine’s condenser. It is also the normal supply for the auxiliary feedwater pumps, and part of its contents is kept back for them alone. If it ever ran out, those pumps could take water from the plant’s service water system instead.',
};

export const DETAIL = {
  auxBuilding: {
    specs: [
      ['Base slab, Watts Bar', '7 ft (2.1 m) thick', ['wbn-foundations@3.8.5-2']],
      ['Laid on, Watts Bar', 'rock, at three levels', ['wbn-foundations@3.8.5-2']],
      ['Lowest point, Salem', 'the residual heat pump rooms', ['salem-flood@3.4-2']],
      ['Exhaust fans, Watts Bar', 'four, on the roof', ['wbn-hvac@9.4-15']],
    ],
    more: [
      ['Air that flows towards the dirt', 'At Watts Bar fresh air is blown into the clean parts of the building first, and leaves through rooms where contamination is more likely. Those rooms are kept at a slightly lower pressure, so that air leaks into them and not out. A safety signal stops the everyday fans. The air then goes through a separate set of fine filters and beds of carbon.', ['wbn-hvac@9.4-13']],
      ['A room for every pump', 'Each residual heat removal pump in the training manual’s plant stands in its own shielded room. Watts Bar gives separate rooms, each with its own air cooler, to its residual heat, safety injection, spray and charging pumps. Water detectors in the emergency cooling pumps’ rooms tell operators which one has a leak. A leak of 50 gallons (190 L) a minute in the largest of them can be found within half an hour.', ['wtsm-rhr@5.1-7', 'wbn-hvac@9.4-33', 'wbn-hvac@9.4-34', 'wbn-eccs@6.3-20']],
      ['Why the big pumps sit low', 'A pump that sucks on hot water can make it turn to vapour at the inlet. The bubbles then collapse with enough force to damage the blades, which engineers call cavitation. A good height of water above the pump helps to prevent it. Watts Bar’s analysis for water drawn from the containment floor counts how high that water stands above the pumps. At Salem, their rooms are the lowest point of the building.', ['pump-air-study@10', 'wbn-eccs@6.3-22', 'salem-flood@3.4-2']],
    ],
    related: ['rhrPump', 'chargingPump', 'ccwPump', 'airFilters', 'fuelPool'],
    read: 'auxiliary',
  },
  chargingPump: {
    specs: [
      ['Pumps, training manual', 'three: two centrifugal, one piston', ['wtsm-cvcs@4.1-15']],
      ['Normal flow, training manual', '87 gallons (330 L) a minute', ['wtsm-cvcs@4.1-4']],
      ['Top pressure, training manual', '2,670 psig (18.4 MPa)', ['wtsm-eccs@5.2-18']],
      ['Motor, Watts Bar', '600 hp, later 720 (450, 540 kW)', ['wbn-eccs@6.3-33']],
      ['Up to speed, Watts Bar', 'within 5 seconds', ['wbn-eccs@6.3-33']],
    ],
    more: [
      ['An everyday pump with a second job', 'In the training manual’s plant one centrifugal pump, which works by spinning the water outwards, normally does the everyday duty. A safety injection signal starts both centrifugal pumps. Valves move their supply to the big outdoor tank and send their output straight into the pipes that lead to the reactor. They are the only emergency pumps that can push water in while the reactor is still near its normal pressure.', ['wtsm-cvcs@4.1-3', 'wtsm-esf@12.3-4', 'wtsm-eccs@5.2-18', 'wtsm-eccs@5.2-19', 'wtsm-cvcs@4.1-6']],
      ['Where 87 gallons go', 'Every minute 55 gallons (208 L) go straight back to the reactor system. The other 32 (121 L) are shared equally between the seals of the four reactor coolant pumps, 8 to each. Of those 8, 5 pass into the reactor system and 3 come back to be used again. So 75 gallons a minute return to the reactor, exactly the amount taken out for cleaning.', ['wtsm-cvcs@4.1-4', 'wtsm-cvcs@4.1-17']],
      ['The piston pump’s retirement', 'The third pump in the training manual’s plant is a reciprocating one. It pushes the water with parts that move back and forth, at a speed that can be varied. D.C. Cook has one too, but its centrifugal pumps can deliver more and now do the everyday work. At Catawba the reciprocating pumps have been abandoned where they stand.', ['wtsm-cvcs@4.1-15', 'cook-ch9@section 9.2, page 17 of 31', 'catawba-9a@Table 9-22, page 6 of 8']],
    ],
    related: ['volumeTank', 'siPump', 'rcp', 'rwst', 'letdownHx'],
    read: 'auxiliary',
  },
  volumeTank: {
    specs: [
      ['Volume, Catawba and McGuire', '400 ft³ (11 m³)', ['catawba-9a@Table 9-22, page 4 of 8', 'mcguire-9a@Table 9-32, page 4 of 5']],
      ['Relief valve, training manual', 'opens at 75 psig (520 kPa)', ['wtsm-cvcs@4.1-10']],
      ['Hydrogen in water, D.C. Cook', '25 to 50 cm³ in each kilogram', ['cook-ch9@section 9.2, page 17 of 31']],
    ],
    more: [
      ['Hydrogen on purpose', 'Free oxygen is not wanted in the reactor’s water, so the plant keeps some hydrogen dissolved there to meet it. The space above the water in this tank is filled with hydrogen gas, and some goes into solution. In the core, radiation makes the hydrogen join with any free oxygen, and the result is simply more water.', ['wtsm-cvcs@4.1-3', 'wtsm-cvcs@4.1-9']],
      ['A tank that keeps its own level', 'If the level falls to a set point, a ready-mixed blend of boric acid and pure water is added automatically. If it rises too far, a valve sends part of the incoming stream away to holding tanks. Should the level ever run low, other valves open and let the charging pumps draw on the big outdoor storage tank instead.', ['wtsm-cvcs@4.1-13', 'wtsm-cvcs@4.1-9', 'wtsm-cvcs@4.1-15']],
      ['A way out for gases', 'Radioactive gases that come out of the water gather in the space at the top of the tank, together with the hydrogen. A vent leads them to the waste gas system. Opening it and letting the pressure in the tank fall is also the way in which the whole reactor system is freed of gas.', ['wtsm-cvcs@4.1-10']],
    ],
    related: ['chargingPump', 'purification', 'boricTank', 'gasTanks', 'rwst'],
    read: 'auxiliary',
  },
  purification: {
    specs: [
      ['Main beds, training manual', 'two, one working and one spare', ['wtsm-cvcs@4.1-8']],
      ['Resin in each, training manual', '30 ft³ (0.85 m³)', ['wtsm-cvcs@4.1-8']],
      ['Resin in third bed, Catawba', '20 ft³ (0.57 m³)', ['catawba-9a@Table 9-22, page 5 of 8']],
      ['Radioactivity, by design', 'cut to a tenth or less', ['wtsm-cvcs@4.1-8']],
    ],
    more: [
      ['Beads that hold on to impurities', 'The tanks are ion exchangers. Impurities that carry an electric charge in the water, called ions, stay behind on beads of resin. The beds in the training manual’s plant are designed to cut the radioactivity of what passes through to a tenth or less. D.C. Cook’s design asks for the same, even with flaws in one percent of its fuel.', ['wtsm-cvcs@4.1-3', 'wtsm-cvcs@4.1-8', 'cook-ch9@section 9.2, page 16 of 31']],
      ['A third bed for lithium and caesium', 'When boron catches a neutron it leaves lithium behind. A little lithium is wanted, and is even added, to control how acid the water is. Too much makes the water too alkaline. A separate bed is switched in when needed to take out the surplus. It can also catch caesium, one of the radioactive products of the fuel.', ['cook-ch9@section 9.2, page 7 of 31', 'wtsm-cvcs@4.1-15', 'wtsm-cvcs@4.1-8', 'wtsm-cvcs@4.1-9']],
      ['Resin does not like heat', 'Hot water makes the resin less effective and shortens its life. In the training manual’s plant a valve lets water into the beds only while it is below 137 °F (58 °C). If the cooler ahead of them falls short, the stream goes round the beds instead.', ['wtsm-cvcs@4.1-8']],
    ],
    related: ['letdownHx', 'volumeTank', 'wasteTreatment', 'wasteDrums', 'core'],
    read: 'auxiliary',
  },
  boricTank: {
    specs: [
      ['Tanks, training manual', 'two of 24,228 gal (91,700 L)', ['wtsm-cvcs@4.1-10']],
      ['Tank, Catawba', '46,000 gal (174,000 L)', ['catawba-9a@Table 9-22, page 4 of 8']],
      ['Strength, training manual', '4% by weight, 7,000 ppm of boron', ['wtsm-cvcs@4.1-10']],
      ['Strength, Watts Bar 2', '6,120 to 6,990 ppm of boron', ['wbn2-trm-bases@B 3.1-18']],
    ],
    more: [
      ['Kept from turning to crystals', 'Like sugar in cooling tea, boric acid comes out of solution if the water gets too cold. In the training manual’s plant it is enough to keep the room above 65 °F (18 °C). D.C. Cook uses heaters to hold its tanks between 105 and 120 °F (41 and 49 °C), although a 4 percent solution would stay clear down to 58 °F (14 °C).', ['wtsm-cvcs@4.1-10', 'cook-ch9@section 9.2, page 20 of 31']],
      ['Enough to hold the reactor down', 'The training manual’s plant must always keep at least 15,900 gallons (60,200 L) ready, enough to keep the reactor safely shut down as it cools and as xenon, a neutron absorber that builds up in used fuel, fades away. D.C. Cook has three tanks for its two reactors. One tank is enough for a hot shutdown, even if the most effective control rod does not go in.', ['wtsm-cvcs@4.1-11', 'wtsm-physics@2.1-15', 'wtsm-physics@2.1-17', 'cook-ch9@section 9.2, page 19 of 31']],
      ['The slow way to steer', 'Changing the boron in the reactor’s water takes time, so it suits changes that are gradual. In the training manual’s plant the water let out just after refuelling holds about 2,000 parts of boron in a million. By the end of the fuel cycle there is almost none. It is taken out little by little as the fuel is used up, and the control rods can stay almost fully withdrawn.', ['wtsm-operations@19-10', 'wtsm-cvcs@4.1-5', 'wtsm-physics@2.1-18']],
    ],
    related: ['chargingPump', 'volumeTank', 'controlRods', 'rwst', 'core'],
    read: 'auxiliary',
  },
  letdownHx: {
    specs: [
      ['Normal flow, training manual', '75 gallons (284 L) a minute', ['wtsm-cvcs@4.1-4']],
      ['First cooling, training manual', '550 to 290 °F (288 to 143 °C)', ['wtsm-cvcs@4.1-6']],
      ['Water warmed on its way back', '130 to 500 °F (54 to 260 °C)', ['wtsm-cvcs@4.1-6']],
      ['Second cooling, training manual', 'to 120 °F (49 °C)', ['wtsm-cvcs@4.1-7']],
    ],
    more: [
      ['Heat that is handed back', 'Sending hot reactor water straight to a cooler would waste its heat. In the regenerative heat exchanger, outgoing and returning water flow on two sides of the same metal walls, so the one warms the other. In the training manual’s plant the water goes back only about 50 °F (28 °C) cooler than it came out, although it was cooled, cleaned and stored in between.', ['wtsm-cvcs@4.1-2', 'wtsm-cvcs@4.1-6']],
      ['A pipe built to be slow', 'Water fresh from the core carries nitrogen-16, which is highly radioactive but fades very quickly. So the outgoing pipe has a long, wide section where the flow takes its time. By the time the water leaves the containment, most of the nitrogen has decayed. The equipment outside, and the people who look after it, are spared the strongest of the radiation.', ['wtsm-cvcs@4.1-6']],
      ['Down in steps, never boiling', 'The water starts at 2,235 psig (15.4 MPa). Narrow openings called orifices take off most of that pressure. Three are fitted: two let through 75 gallons a minute each and one 45. A valve further on holds the pressure at 340 psig (2.3 MPa), high enough to keep the still-hot water from flashing into steam before the second cooler has done its work.', ['wtsm-cvcs@4.1-6', 'wtsm-cvcs@4.1-2', 'wtsm-cvcs@4.1-3']],
    ],
    related: ['purification', 'volumeTank', 'chargingPump', 'ccwHx', 'loops'],
    read: 'auxiliary',
  },
  rhrPump: {
    specs: [
      ['Pumps, Catawba and McGuire', 'two for each reactor', ['catawba-5a@Table 5-30', 'mcguire-5a@Table 5-42']],
      ['Design flow, Catawba, McGuire', '3,000 gal (11,400 L) a minute', ['catawba-5a@Table 5-30', 'mcguire-5a@Table 5-42']],
      ['Design lift, Catawba, McGuire', '375 ft (114 m) of water', ['catawba-5a@Table 5-30', 'mcguire-5a@Table 5-42']],
      ['Starts pushing, D.C. Cook', 'below about 210 psig (1.4 MPa)', ['cook-ch6@page 12 of 47']],
    ],
    more: [
      ['Two jobs at low pressure', 'About four hours after a normal shutdown, when the steam generators have brought the water down to around 350 °F (177 °C), these pumps take over the cooling. The same two pumps are the last stage of emergency cooling. Their pressure is low, but once the reactor’s pressure has fallen they can pour in several thousand gallons a minute.', ['wtsm-rhr@5.1-4', 'wtsm-rhr@5.1-1', 'wtsm-eccs@5.2-11']],
      ['Moving the refuelling water', 'Before fuel is changed, both pumps in the training manual’s plant fill the pool above the reactor from the outdoor storage tank. When the work is done they send the water back again. In between they stay in service, because used fuel in the open reactor still has to be cooled.', ['wtsm-rhr@5.1-6']],
      ['Built for a long shift', 'A 1982 study for the U.S. regulator compared the emergency pumps. Spray pumps might be needed for 800 hours or less. Residual heat removal pumps could have to run for 10,000 hours or more, well over a year without a break. The study’s main concern was air drawn in with the water. It found that a pump hardly notices while bubbles make up less than 2 percent of the flow.', ['pump-air-study@27', 'pump-air-study@i']],
    ],
    related: ['rhrHx', 'auxBuilding', 'rwst', 'siPump', 'loops'],
    read: 'auxiliary',
  },
  rhrHx: {
    specs: [
      ['Number, training manual', 'two', ['wtsm-eccs@5.2-18']],
      ['Design duty, Catawba, each', '31 million Btu/h (9.1 MW)', ['catawba-5a@Table 5-30']],
      ['Reactor water, Catawba', '140 °F in, 119 °F out (60, 48 °C)', ['catawba-5a@Table 5-30']],
      ['Cooling water, Catawba', '105 °F in, 117.5 °F out (41, 47 °C)', ['catawba-5a@Table 5-30']],
    ],
    more: [
      ['How long a reactor takes to cool', 'With both pumps and both heat exchangers at work, the training manual’s plant is designed to go from 350 °F to 140 °F (177 to 60 °C) in 16 hours. That is counted from the moment they start. D.C. Cook’s newer analysis counts from shutdown and gets below 140 °F within 24.4 hours. If a pump or a heat exchanger is out of use the job still gets done safely, only later.', ['wtsm-rhr@5.1-4', 'cook-ch9@section 9.3, page 1 of 22', 'wtsm-rhr@5.1-2']],
      ['Twenty hours on, still a furnace', 'Used fuel goes on giving off heat because the atoms left over from splitting uranium are themselves breaking down. For Catawba, the heat 20 hours after shutdown is put at 78.2 million Btu an hour. That is about 23 megawatts, from a reactor in which the chain reaction stopped the day before.', ['gdc', 'catawba-5a@Table 5-29']],
      ['Holding a steady rate', 'Cooling too fast would strain thick metal parts. In the training manual’s plant operators set how much water goes through the heat exchanger and how much goes round it. The total flow stays constant, while the share that is cooled decides how quickly the temperature falls.', ['wtsm-rhr@5.1-4', 'wtsm-rhr@5.1-5']],
    ],
    related: ['rhrPump', 'ccwPump', 'ccwHx', 'loops'],
    read: 'auxiliary',
  },
  siPump: {
    specs: [
      ['Pumps, training manual', 'two', ['wtsm-eccs@5.2-19']],
      ['Design flow, training manual', '425 gal (1,610 L) a minute', ['wtsm-eccs@5.2-19']],
      ['Top pressure, training manual', '1,520 psig (10.5 MPa)', ['wtsm-eccs@5.2-19']],
      ['Top pressure, D.C. Cook', 'about 1,560 psig (10.8 MPa)', ['cook-ch6@page 12 of 47']],
      ['Motor, Watts Bar', '400 hp (300 kW)', ['wbn-eccs@6.3-34']],
    ],
    more: [
      ['The middle rung', 'A pump can push water into the reactor only when the reactor’s pressure is below its own. These pumps cannot overcome normal pressure, so in the first moments they turn without delivering. They are for leaks of small to middling size, when the pressure has dropped part of the way. The nearer the reactor’s pressure is to zero, the more they deliver.', ['wtsm-eccs@5.2-2', 'wtsm-eccs@5.2-9', 'wtsm-eccs@5.2-19']],
      ['Seventeen seconds after the alarm', 'D.C. Cook’s analysis assumes that the grid fails at the same moment as the pipe. The emergency diesel generators have ten seconds to start. The pumps are then switched on one kind after another: charging pumps at 13 seconds, these pumps at 17 and residual heat removal pumps at 21. By about 25 seconds the whole system is working.', ['cook-ch6@page 8 of 47', 'cook-ch6@page 32 of 47']],
      ['Ready, and checked for it', 'At Watts Bar 2 one of the two sets of emergency cooling equipment may be out of use for no more than 72 hours before the reactor has to start shutting down. Every 31 days the pipes are checked to be full of water. At least every 18 months the pumps have to prove that they start by themselves on the safety signal.', ['wbn2-eccs-ts@3.5-3', 'wbn2-eccs-ts@3.5-4']],
    ],
    related: ['chargingPump', 'rhrPump', 'accumulator', 'rwst', 'protection'],
    read: 'safety',
  },
  sprayPump: {
    specs: [
      ['Pumps, training manual', 'two, each enough alone', ['wtsm-spray@5.4-10']],
      ['Flow each, training manual', '2,800 gal (10,600 L) a minute', ['wtsm-spray@5.4-11']],
      ['Pressure, training manual', 'about 200 psig (1.4 MPa)', ['wtsm-spray@5.4-11']],
      ['Starts at, training manual', '30 psig (207 kPa), a plant without ice', ['wtsm-spray@5.4-13']],
    ],
    more: [
      ['Hard to start by accident', 'The designers wanted to make an accidental soaking of the containment unlikely. In the training manual’s plant two of four pressure sensors must agree before the spray signal is given. An operator who wants to start it by hand has to turn two switches together. Even then the pumps wait until a safety injection signal is present as well.', ['wtsm-spray@5.4-13', 'wtsm-esf@12.3-6']],
      ['Washing the air', 'Radioactive iodine is one of the substances that damaged fuel could release into the air. In the training manual’s plant caustic soda is mixed into the spray, because alkaline water takes up iodine better. Keeping the water on the floor alkaline as well stops the iodine from coming out again.', ['wtsm-spray@5.4-10']],
      ['Proved without getting wet', 'A pipe leads from each pump back to the storage tank, so the pump can be run and measured while the nozzles stay dry. The hand-worked valves in that pipe are locked shut at other times. The tank serves both ends of the test: water leaves it, passes through the pump and comes back.', ['wtsm-spray@5.4-11']],
    ],
    related: ['rwst', 'rhrPump', 'vessel', 'iceCondenser'],
    read: 'safety',
  },
  ccwPump: {
    specs: [
      ['Flow each, training manual', 'up to 11,500 gal (43,500 L) a minute', ['wtsm-ccw@14.5-3']],
      ['Lift, training manual', '140 ft (43 m) of water', ['wtsm-ccw@14.5-3']],
      ['Pumps and flow, Catawba', 'four, 3,760 gal (14,200 L) a minute', ['catawba-9a@Table 9-8, page 1 of 2']],
      ['Pumps and flow, McGuire', 'four, 3,500 gal (13,200 L) a minute', ['mcguire-9a@Table 9-21, page 1 of 2']],
    ],
    more: [
      ['A clean loop in the middle', 'Reactor water never meets river water directly. Between them runs this closed loop, which gives heat to the river side and is watched for radioactivity all the time. If a cooler sprang a leak, whatever got through would stay in the loop, and the monitors would raise an alarm.', ['wtsm-ccw@14.5-1', 'wtsm-ccw@14.5-5']],
      ['Who gets the water', 'The list is long. It includes the residual heat removal heat exchangers, the seals of several emergency pumps, the reactor coolant pumps, the letdown cooler and the coolers of the used fuel pool. When a safety injection signal comes, valves split the system into two separate trains and cut off the users that are not needed in an emergency.', ['wtsm-ccw@14.5-2']],
      ['Moderate force, a lot of water', 'Emergency injection pumps are narrow and strong. These are the opposite. Each moves many times more water than an injection pump, but lifts it only as high as a building of a dozen floors or so. That is all it takes to push water round a loop that ends where it began.', ['wtsm-ccw@14.5-3', 'wtsm-eccs@5.2-19']],
    ],
    related: ['ccwHx', 'ccwSurge', 'servicePump', 'rhrHx', 'poolCooling'],
    read: 'auxiliary',
  },
  ccwHx: {
    specs: [
      ['Number, training manual', 'two', ['wtsm-ccw@14.5-4']],
      ['Heat moved, training manual', '175 million Btu/h (51 MW) each', ['wtsm-ccw@14.5-4']],
      ['Loop water, training manual', '153 to 120 °F (67 to 49 °C)', ['wtsm-ccw@14.5-4']],
      ['Service water, training manual', '75 to 95 °F (24 to 35 °C)', ['wtsm-ccw@14.5-4']],
    ],
    more: [
      ['Last stop before the river', 'Heat from a pump’s seals or a cooling reactor reaches the outside world in steps. It crosses one metal wall into the clean loop and a second wall, here, into the service water. Only then does it leave the plant. Two walls would have to leak before reactor water could get out this way.', ['wtsm-ccw@14.5-1', 'wtsm-intro@1.2-4']],
      ['Opposite directions', 'The two streams run against each other, an arrangement called counterflow. The warmest loop water meets service water that is already warm, and the coolest meets it fresh. In that way there is a difference in temperature to drive the heat across along the whole length of the tubes.', ['wtsm-ccw@14.5-4']],
      ['Busiest just after shutdown', 'At Catawba the loop carries about 57 million Btu an hour (17 MW) while the reactor runs. Four hours after a normal shutdown, when the residual heat removal system joins in, the figure is 272 million (80 MW), nearly five times as much. Most of that, 234 million, comes from the used fuel by way of the residual heat removal heat exchangers.', ['catawba-9a@Table 9-6, page 5 of 16', 'catawba-9a@Table 9-6, page 4 of 16', 'catawba-9a@Table 9-6, page 6 of 16']],
    ],
    related: ['ccwPump', 'servicePump', 'ccwSurge', 'rhrHx', 'river'],
    read: 'auxiliary',
  },
  ccwSurge: {
    specs: [
      ['Tanks, training manual', 'two of 2,000 gal (7,570 L)', ['wtsm-ccw@14.5-5']],
      ['Normal level, training manual', '45 to 60 percent full', ['wtsm-ccw@14.5-5']],
      ['Tanks, Catawba', 'two of 3,925 gal (14,900 L)', ['catawba-9a@Table 9-8, page 1 of 2', 'catawba-9a@Table 9-8, page 2 of 2']],
      ['Tank, McGuire', '7,100 gal (26,900 L)', ['mcguire-9a@Table 9-21, page 2 of 2']],
    ],
    more: [
      ['Room to breathe', 'Water swells as it warms, and in a pipe system filled to the brim it would have nowhere to go. A tank that is only half full solves this. The same tank keeps the loop under pressure, so that the water does not boil at its highest points, and makes sure that the pumps always have water at their inlets.', ['wtsm-ccw@14.5-5']],
      ['A gauge that tells tales', 'The loop is closed, so its level should hardly change. The training manual’s plant watches the level in the tank, and radiation detectors in each train sound an alert at one and a half times the natural background. One reading shows how much water there is, and the other whether any of it came from the reactor.', ['wtsm-ccw@14.5-5']],
      ['A valve that shuts itself', 'In each reactor coolant pump, only a small cooler separates this low-pressure loop from water at reactor pressure. If one leaked badly, the flow coming back from it would jump. In the training manual’s plant a valve then closes by itself once the flow reaches 100 gallons (380 L) a minute, and protects the loop.', ['wtsm-ccw@14.5-2']],
    ],
    related: ['ccwPump', 'ccwHx', 'rcp', 'letdownHx'],
    read: 'auxiliary',
  },
  afwMotor: {
    specs: [
      ['Pumps, training manual', 'two with motors, one with a turbine', ['wtsm-afw@5.7-2']],
      ['Flow each, training manual', '440 gal (1,670 L) a minute', ['wtsm-afw@5.7-3']],
      ['Pressure, training manual', 'about 1,300 psig (9.0 MPa)', ['wtsm-afw@5.7-3']],
      ['Flow needed, Watts Bar 1', '470 gal (1,780 L) a minute', ['wbn-afw-1991@4']],
    ],
    more: [
      ['A minute to be ready', 'If the main feedwater pumps stop, the steam generators are no longer topped up, and the reactor would lose its normal way of shedding heat. In the training manual’s plant all three auxiliary pumps deliver their full flow within a minute of the signal. Low water in any one steam generator is enough to start these two.', ['wtsm-afw@5.7-1', 'wtsm-afw@5.7-2', 'wtsm-afw@5.7-3']],
      ['Other alarms that call them', 'Low water is only one of the triggers. The motor-driven pumps also start if both main feedwater pumps are lost, if one is lost while the plant is above 80 percent power, on a safety injection signal, or when the emergency electrical system loses its supply.', ['wtsm-afw@5.7-3']],
      ['A normal part of cooling down', 'The first stage of an ordinary cooldown relies on this system too. Its pumps feed the steam generators, whose steam carries the heat away. After some hours the reactor’s water is cool enough for the residual heat removal system to take over, and these pumps can rest.', ['wtsm-rhr@5.1-1', 'wtsm-afw@5.7-1']],
    ],
    related: ['afwTurbine', 'cst', 'steamGen', 'diesel', 'servicePump'],
    read: 'safety',
  },
  afwTurbine: {
    specs: [
      ['Flow, training manual', '880 gal (3,330 L) a minute', ['wtsm-afw@5.7-3']],
      ['Pressure, training manual', 'about 1,200 psig (8.3 MPa)', ['wtsm-afw@5.7-3']],
      ['Turbine, training manual', '1,100 hp (820 kW)', ['wtsm-afw@5.7-3']],
      ['Steam range, training manual', '1,275 down to 100 psig', ['wtsm-afw@5.7-3']],
      ['Rated flow, Watts Bar 1', '940 gal (3,560 L) a minute', ['wbn-afw-1991@10']],
    ],
    more: [
      ['A pump that needs no socket', 'In a station blackout, when the grid and the emergency diesels have both failed, every other way of carrying off the reactor’s heat fails in the training manual’s plant except this pump. Steam drives it, and batteries run its controls. They are fed from a different battery channel from the ones that serve the motor-driven pumps.', ['wtsm-afw@5.7-5', 'wtsm-afw@5.7-6']],
      ['Works on fading steam', 'As the reactor cools, its steam gets weaker, so the turbine is designed for a wide range of pressure. In the training manual’s plant the steam comes from two of the four steam generators. It is tapped before the valves that shut the main steam lines, so it stays available when they are closed. The spent steam blows off into the open air.', ['wtsm-afw@5.7-3']],
      ['Kept warm for a cold start', 'Steam that hits a cold pipe turns to water, and slugs of water can wreck a turbine. At the plant copied by the training centre’s simulator, a trickle of steam, about 500 lb (230 kg) an hour, is let through all the time. It keeps the supply lines warm and dry, ready for a start without warning.', ['wtsm-afw-sim@5.8-7']],
    ],
    related: ['afwMotor', 'steamGen', 'cst', 'batteries', 'isolationValve'],
    read: 'safety',
  },
  rwst: {
    specs: [
      ['Volume, training manual', '438,000 gal (1,660 m³)', ['wtsm-eccs@5.2-19']],
      ['Volume, McGuire', '395,000 gal (1,500 m³)', ['mcguire-9a@Table 9-25, page 1 of 2']],
      ['Must hold, Watts Bar 2', 'at least 370,000 gal (1,400 m³)', ['wbn2-eccs-ts@3.5-9']],
      ['Boron, Watts Bar 2', '3,100 to 3,300 ppm', ['wbn2-eccs-ts@3.5-9']],
    ],
    more: [
      ['Not too hot, not too cold', 'Watts Bar 2’s safety analysis counts on water between 60 and 105 °F (16 and 41 °C). Warmer water would cool the core less well. On days when the air is outside that range, the tank’s temperature is checked every 24 hours. D.C. Cook’s tank has heating designed to cope with air at −22 °F (−30 °C).', ['wbn2-eccs-ts@3.5-9', 'wbn2-eccs-bases@B 3.5-27', 'cook-ch6@page 18 of 47']],
      ['When it runs low', 'In the training manual’s plant the residual heat removal pumps stop by themselves when its level gauge falls to 48 percent, and are then lined up to draw from the pit in the containment floor. The water there is what came out of the broken pipe, mixed with what the pumps have already put in. It is cooled and sent round again.', ['wtsm-eccs@5.2-9', 'wtsm-eccs@5.2-11', 'wtsm-eccs@5.2-13']],
      ['A tank with its own armour', 'At Watts Bar the tank stands on compacted fill over firm natural soil. Its base has keys that grip the ground so that it cannot slide, and an apron of concrete shields the foundation from flying objects. The training manual’s tank is likewise built to come through an earthquake.', ['wbn-foundations@3.8.5-3', 'wtsm-eccs@5.2-8']],
    ],
    related: ['siPump', 'sprayPump', 'rhrPump', 'chargingPump', 'refuelMachine'],
    read: 'safety',
  },
  cst: {
    specs: [
      ['Kept back, training manual', 'at least 280,000 gal (1,060 m³)', ['wtsm-afw@5.7-8']],
      ['Reserve, Watts Bar 1', '200,000 gal (757 m³)', ['wbn-afw-1991@4']],
      ['Each tank, Sequoyah', 'at least 240,000 gal (908 m³)', ['sequoyah-flex@E-15']],
      ['Similar tank, McGuire', '300,000 gal (1,140 m³)', ['mcguire-ch10@10.4-20']],
    ],
    more: [
      ['How long it lasts', 'Watts Bar 1’s reserve is meant to cover two hours of holding the reactor hot, followed by a cooldown of 50 °F (28 °C) an hour. Sequoyah works out that one of its tanks would keep the turbine-driven pump of one reactor supplied for about 10 hours.', ['wbn-afw-1991@4', 'sequoyah-flex@E-15']],
      ['A pipe that cannot take it all', 'The tank also tops up the turbine’s condenser, and that must never leave the safety pumps without water. In the training manual’s plant the condenser’s supply line begins with a standpipe, an upright pipe inside the tank. Once the level has dropped to its mouth nothing more can leave that way, and the rest belongs to the auxiliary feedwater pumps.', ['wtsm-afw@5.7-4']],
      ['The river as a last resort', 'The tank is the first choice and not the only one. If the pressure at the pumps’ inlets falls too low, valves in the training manual’s plant open by themselves and bring in service water, which plants take from a river, a lake or the sea. Watts Bar has such a backup too, and its supply is described as unlimited.', ['wtsm-afw@5.7-2', 'wtsm-intro@1.2-4', 'wbn-afw-1991@5']],
    ],
    related: ['afwMotor', 'afwTurbine', 'condenser', 'servicePump', 'river'],
    read: 'safety',
  },
};

export const STOPS = {
  chemistry: {
    title: 'Keeping the water clean',
    body: [
      'Day and night a small stream is let out of the reactor system, 75 gallons (284 L) a minute in the training manual’s plant. It is cooled, passed through beds of resin that take out impurities, and collected in a tank. A charging pump sends it back, with more or less boron in it as the reactor needs.',
      'The equipment that handles this water has to be cooled in turn. That is the job of a separate closed loop of clean water, which carries the heat to a second set of heat exchangers and gives it to the river side. Nothing radioactive should ever get into that loop, and monitors watch it for the least trace.',
    ],
    figures: [['75 gal/min', 'let out, cleaned and returned'], ['a tenth', 'or less of the radioactivity passes the resin, by design'], ['120 °F', 'before it meets the resin (49 °C)']],
    sources: ['wtsm-cvcs', 'wtsm-ccw', 'wtsm-intro', 'catawba-9a'],
    detail: {
      more: [
        ['Follow the letdown', 'Water leaves the reactor system at 550 °F (288 °C) and first gives up heat to the water going back in. Narrow openings take down its pressure, and a second heat exchanger cools it to about 120 °F (49 °C). Then come the resin beds, a filter and the volume control tank. The charging pumps start it on its way home.', ['wtsm-cvcs@4.1-6', 'wtsm-cvcs@4.1-7', 'wtsm-cvcs@4.1-8', 'wtsm-cvcs@4.1-3']],
        ['Boron up, boron down', 'Operators choose between settings called borate and dilute. The first adds boric acid to the stream and the second adds pure water. In a third, automatic setting, any shortage in the volume control tank is made up by itself with a blend of acid and pure water chosen beforehand, so nobody has to stand over it.', ['wtsm-cvcs@4.1-12', 'wtsm-cvcs@4.1-13']],
        ['Clean water for the seals', 'The shaft of each reactor coolant pump has to leave a system at very high pressure. The charging pump sends its seals about 8 gallons (30 L) of filtered water a minute, so that grit in the reactor’s water cannot reach them. The filters in the training manual’s plant stop particles down to 5 thousandths of a millimetre.', ['wtsm-cvcs@4.1-17', 'wtsm-cvcs@4.1-16', 'cook-ch9@section 9.2, page 7 of 31']],
      ],
      read: 'auxiliary',
    },
  },
  emergency: {
    title: 'The pumps that wait',
    body: [
      'Many of the pumps in this building spend their lives standing still. If a coolant pipe broke, they would refill the reactor. Charging pumps can work against high pressure, safety injection pumps against middling pressure, and residual heat removal pumps deliver a flood once the pressure is low. Spray pumps would cool the containment.',
      'Another set, the auxiliary feedwater pumps, keeps the steam generators supplied if the main feedwater stops. The emergency systems come in two separate sets called trains, and either one alone can do the job. The low-pressure pumps are best placed at the bottom of the building, so that water runs down to them.',
    ],
    figures: [['2', 'separate trains, each enough alone'], ['2,670 psig', 'highest pump pressure, training manual (18.4 MPa)'], ['25 s', 'from signal to all pumps running, D.C. Cook']],
    sources: ['wtsm-eccs', 'wtsm-afw', 'wbn2-eccs-bases', 'salem-flood', 'cook-ch6'],
    detail: {
      more: [
        ['Three pressures, one leak', 'A pump can only push water in while its own pressure is the higher. For a slowly growing leak in the training manual’s plant the systems therefore take turns as the pressure falls. The charging pumps come first, then the safety injection pumps, then the nitrogen-driven accumulator tanks inside the containment, and last the residual heat removal pumps.', ['wtsm-eccs@5.2-14']],
        ['Two of everything', 'The rule is that a safety system must still do its work if any single part of it fails. So Watts Bar 2’s emergency cooling has two trains, and either can supply all the flow that the accident calculations call for. The trains are kept physically apart, so that a disaster in one does not take the other with it.', ['wbn2-eccs-bases@B 3.5-10', 'gdc', 'wtsm-esf-intro@5.0-5']],
        ['One that runs on steam', 'Of the three auxiliary feedwater pumps in the training manual’s plant, two have electric motors. The third has a small steam turbine, fed by the very steam generators it supplies. If every source of alternating current failed, it is the one pump that could still carry the reactor’s heat away.', ['wtsm-afw@5.7-2', 'wtsm-afw@5.7-3', 'wtsm-afw@5.7-6']],
        ['Why down here', 'Late in an accident the pumps draw on water lying on the containment floor. It is warm and under little pressure, so the pumps depend on the height of that water above them to feed them properly. At Salem the residual heat removal pump rooms are the lowest point of the whole auxiliary building.', ['wbn-eccs@6.3-22', 'salem-flood@3.4-2']],
      ],
      read: 'safety',
    },
  },
};

export const CHAPTERS = [
  {
    id: 'auxiliary',
    title: 'The auxiliary building: housekeeping for hot water',
    lead: 'A reactor’s cooling water has to be kept clean, topped up and mixed just so. The machinery that does this fills a building of its own. It is the least famous part of a nuclear plant and one of the busiest.',
    blocks: [
      { p: 'The auxiliary building normally stands between the containment and the turbine building. It holds two kinds of equipment. Some of it works round the clock, looking after the reactor’s water. The rest waits for an emergency. This chapter is about the first kind, and about the chain of cooling loops that both depend on.', cite: ['wtsm-intro@1.2-4'] },
      { h: 'A stream that goes round and round' },
      { p: 'To keep the reactor’s water clean, a little of it is always being let out and treated. Engineers call this the letdown. In the plant described by the regulator’s training manual it is normally 75 gallons (284 L) a minute. The same amount goes back in, a flow known as charging.', cite: ['wtsm-cvcs@4.1-4'] },
      { p: 'The water comes out at 550 °F (288 °C) and at more than 2,200 psi, far too hot for the equipment that cleans it. First it passes through a heat exchanger that hands much of its heat to the water on its way back. A long, wide piece of pipe slows it down, so that the most fiercely radioactive part, nitrogen-16, has mostly faded before the water leaves the containment. Narrow openings take down its pressure, and a second cooler brings it to about 120 °F (49 °C).', cite: ['wtsm-cvcs@4.1-6', 'wtsm-cvcs@4.1-7'] },
      { p: 'Next come tanks full of resin beads, which hold back impurities dissolved in the water. Each bed is designed to let through a tenth or less of the radioactivity that enters it. A filter catches any broken beads. The water then gathers in the volume control tank, under a blanket of hydrogen, until a charging pump sends it back.', cite: ['wtsm-cvcs@4.1-8', 'wtsm-cvcs@4.1-3'] },
      {
        figures: [
          ['75 gal', 'let down each minute, training manual (284 L)', 'wtsm-cvcs@4.1-4'],
          ['30 ft³', 'of resin in each main bed, training manual (0.85 m³)', 'wtsm-cvcs@4.1-8'],
          ['400 ft³', 'volume control tank, Catawba (11 m³)', 'catawba-9a@Table 9-22, page 4 of 8'],
          ['46,000 gal', 'boric acid tank, Catawba (174,000 L)', 'catawba-9a@Table 9-22, page 4 of 8'],
        ],
      },
      { p: 'Water that is not needed goes to holding tanks, still carrying its boron. It is not simply thrown away. An evaporator boils it and parts it in two. What stays behind is strong boric acid, which can go back to the boric acid tanks. The steam is turned back into water, and that can be used to top up the system again.', cite: ['wtsm-cvcs@4.1-5', 'wtsm-cvcs@4.1-6', 'wtsm-cvcs@4.1-10'] },
      { show: [['stop', 'chemistry', 'Tour: keeping the water clean'], ['part', 'purification', 'Show the resin beds']] },
      { h: 'The chemistry of a reactor' },
      {
        list: [
          ['Boron absorbs neutrons and so holds the reaction back. The water let out just after refuelling contains about 2,000 parts of boron in a million. As the fuel is used up the boron is taken out, until there is almost none at the end of the cycle.', ['wtsm-physics@2.1-18', 'wtsm-cvcs@4.1-5']],
          ['Lithium, added as lithium hydroxide, controls how acid the water is. Boron makes more of it when it catches neutrons, so a separate bed of resin removes the surplus.', ['wtsm-cvcs@4.1-15', 'wtsm-cvcs@4.1-8', 'cook-ch9@section 9.2, page 7 of 31']],
          ['Hydrogen mops up oxygen. D.C. Cook keeps 25 to 50 cubic centimetres of it dissolved in every kilogram of water.', ['wtsm-cvcs@4.1-9', 'cook-ch9@section 9.2, page 17 of 31']],
          ['Strong boric acid stands ready in tanks of its own. It has to be kept warm, because in cold water it would come out as crystals. D.C. Cook’s tanks are held between 105 and 120 °F (41 and 49 °C).', ['wtsm-cvcs@4.1-10', 'cook-ch9@section 9.2, page 20 of 31']],
        ],
      },
      { h: 'A drink for the pump seals' },
      { p: 'The charging pumps have another customer. Each of the four reactor coolant pumps has a shaft that passes out through the pump’s casing, and seals stop the reactor’s water from following it. Of the 87 gallons (329 L) that the charging pump delivers each minute, 32 go to those seals. The flow is filtered, and it keeps particles carried in the reactor’s water away from the seal faces.', cite: ['wtsm-cvcs@4.1-4', 'wtsm-cvcs@4.1-17', 'wtsm-cvcs@4.1-16', 'cook-ch9@section 9.2, page 7 of 31'] },
      { h: 'Heat handed from loop to loop' },
      { p: 'Coolers for radioactive water need cooling water themselves, but they are not given river water directly. A closed loop of clean water, called component cooling water, stands in between. It takes heat from the reactor side, crosses to another heat exchanger and gives the heat to service water, which comes from a river, a lake or the sea. If a cooler leaks, the loop catches what gets through, and radiation monitors raise the alarm.', cite: ['wtsm-ccw@14.5-1', 'wtsm-ccw@14.5-5', 'wtsm-intro@1.2-4'] },
      {
        bars: {
          title: 'Heat carried by the clean loop',
          sub: 'Component cooling water at Catawba, one unit, million Btu an hour',
          rows: [
            { label: 'Starting up', values: [{ v: 103.908, text: '104', cite: 'catawba-9a@Table 9-6, page 2 of 16' }] },
            { label: 'Running normally', values: [{ v: 57.291, text: '57', cite: 'catawba-9a@Table 9-6, page 4 of 16' }] },
            { label: 'Shut down, 4 hours on', values: [{ v: 271.57, text: '272', cite: 'catawba-9a@Table 9-6, page 6 of 16' }] },
            { label: 'Shut down, 20 hours on', values: [{ v: 109.452, text: '109', cite: 'catawba-9a@Table 9-6, page 8 of 16' }] },
            { label: 'Refuelling', values: [{ v: 81.825, text: '82', cite: 'catawba-9a@Table 9-6, page 12 of 16' }] },
          ],
          note: 'Ten million Btu an hour is about 2.9 megawatts. These are the totals in the plant’s design table, with both trains of residual heat removal working after shutdown.',
        },
      },
      { p: 'In normal running the biggest single customer in Catawba’s table is the used fuel pool, with 18.5 million Btu an hour (5.4 MW). The letdown cooler comes next, with 10.4 million (3.1 MW). After a shutdown both are dwarfed by the heat still coming from the reactor.', cite: ['catawba-9a@Table 9-6, page 3 of 16', 'catawba-9a@Table 9-6, page 5 of 16'] },
      { h: 'Cooling a reactor that has stopped' },
      { p: 'Stopping the chain reaction does not stop the heat, because the remains of split atoms go on breaking down. At first the steam generators carry that heat away. About four hours after shutdown, at around 350 °F (177 °C), residual heat removal takes over. Pumps draw water from the reactor system, pass it through a heat exchanger cooled by the clean loop and return it. The training manual’s plant is designed to reach 140 °F (60 °C) in 16 hours more. The system cannot be switched off even then. At Catawba the used fuel is still giving off about 23 megawatts of heat 20 hours after the reactor stopped.', cite: ['gdc', 'wtsm-rhr@5.1-1', 'wtsm-rhr@5.1-4', 'wtsm-rhr@5.1-3', 'catawba-5a@Table 5-29'] },
      {
        table: {
          caption: 'The main pumps in the training manual’s plant',
          head: ['Pump', 'How many', 'Flow of each, gallons a minute', 'Pressure', 'Everyday work'],
          rows: [
            ['Charging, centrifugal', ['2', 'wtsm-cvcs@4.1-15'], ['150', 'wtsm-eccs@5.2-18'], ['up to 2,670 psig', 'wtsm-eccs@5.2-18'], ['One runs all the time', 'wtsm-cvcs@4.1-3']],
            ['Safety injection', ['2', 'wtsm-eccs@5.2-19'], ['425', 'wtsm-eccs@5.2-19'], ['up to 1,520 psig', 'wtsm-eccs@5.2-19'], ['None', 'wtsm-eccs@5.2-2']],
            ['Residual heat removal', ['2', 'wtsm-eccs@5.2-18'], ['up to several thousand', 'wtsm-eccs@5.2-11'], ['up to about 200 psi', 'wtsm-eccs@5.2-11'], ['Cooling after shutdown, refuelling', 'wtsm-rhr@5.1-6']],
            ['Containment spray', ['2', 'wtsm-spray@5.4-10'], ['2,800', 'wtsm-spray@5.4-11'], ['about 200 psig', 'wtsm-spray@5.4-11'], ['None', 'wtsm-spray@5.4-10']],
            ['Component cooling water', ['3', 'wtsm-ccw@14.5-1'], ['up to 11,500', 'wtsm-ccw@14.5-3'], ['140 ft of water (about 60 psi)', 'wtsm-ccw@14.5-3'], ['Two run, one is a spare', 'wtsm-ccw@14.5-1']],
            ['Auxiliary feedwater, motor', ['2', 'wtsm-afw@5.7-2'], ['440', 'wtsm-afw@5.7-3'], ['about 1,300 psig', 'wtsm-afw@5.7-3'], ['First stage of cooldown', 'wtsm-rhr@5.1-1']],
            ['Auxiliary feedwater, turbine', ['1', 'wtsm-afw@5.7-2'], ['880', 'wtsm-afw@5.7-3'], ['about 1,200 psig', 'wtsm-afw@5.7-3'], ['First stage of cooldown', 'wtsm-rhr@5.1-1']],
          ],
        },
      },
      { note: 'One gallon is 3.8 litres and 100 psi is 0.69 MPa. For the first three rows the pressure is the highest the pump can reach, with no water flowing. Design flow is what a pump is specified to deliver, and in an emergency some would deliver more.' },
      { show: [['part', 'rhrPump', 'Show a residual heat removal pump'], ['part', 'ccwSurge', 'Show the surge tank'], ['stop', 'emergency', 'Tour: the pumps that wait']] },
    ],
  },
  {
    id: 'safety',
    title: 'Layers of protection',
    lead: 'Nobody who designs a nuclear plant relies on a single wall, pump or person. Safety comes from layers, each meant to hold if the one before it gives way. This chapter goes through those layers, and through the ways of checking that they are still there.',
    blocks: [
      { p: 'A large reactor at full power makes about 6 lb (2.7 kg) of radioactive leftovers a day, called fission products. Three barriers stand between them and the outside. The first is the sealed metal tube round the fuel pellets. The second is the reactor vessel with its pipes, built for high pressure. The third is the containment, which encloses them all.', cite: ['wtsm-esf-intro@5.0-1', 'wtsm-esf-intro@5.0-2'] },
      { p: 'The regulator’s name for the wider idea is defence in depth. It means several independent layers, some to prevent accidents and some to limit them, so that mistakes and breakdowns are made up for. No single layer is relied upon alone, however strong it is. Emergency plans for the people outside count as a layer too.', cite: ['nrc-did'] },
      { h: 'Two of everything, kept apart' },
      { p: 'If a plant had one emergency pump and it failed, it might as well have had none. So safety systems are built as two trains, each able to do the whole job. The rule is written into federal law for the most important systems: they must work even if any single part fails. The trains have separate power supplies and are physically apart, so that a catastrophe in one leaves the other alone.', cite: ['wtsm-esf-intro@5.0-3', 'wtsm-esf-intro@5.0-8', 'gdc', 'wtsm-esf-intro@5.0-5'] },
      { h: 'Which system, at which pressure' },
      { p: 'Water runs only from high pressure to low. In normal running the reactor system stands at 2,235 psig (15.4 MPa) in the training manual’s plant. A leak lets the pressure fall, and at 1,807 psig (12.5 MPa) a signal starts the emergency pumps. How soon each of them can get water in depends on how strong it is.', cite: ['wtsm-cvcs@4.1-6', 'wtsm-esf@12.3-3'] },
      {
        bars: {
          title: 'The pressure below which each system can push water in',
          sub: 'Pounds per square inch, gauge',
          series: ['Training manual’s plant', 'D.C. Cook'],
          rows: [
            { label: 'Charging pumps', values: [{ v: 2670, text: '2,670', cite: 'wtsm-eccs@5.2-18' }, { v: 2660, text: 'about 2,660', cite: 'cook-ch6@page 11 of 47' }] },
            { label: 'Safety injection pumps', values: [{ v: 1520, text: '1,520', cite: 'wtsm-eccs@5.2-19' }, { v: 1560, text: 'about 1,560', cite: 'cook-ch6@page 12 of 47' }] },
            { label: 'Accumulator tanks', values: [{ v: 650, text: '650', cite: 'wtsm-eccs@5.2-18' }, { v: 600, text: '600', cite: 'cook-ch6@page 10 of 47' }] },
            { label: 'Residual heat removal pumps', values: [{ v: 200, text: 'about 200', cite: 'wtsm-eccs@5.2-11' }, { v: 210, text: 'about 210', cite: 'cook-ch6@page 12 of 47' }] },
          ],
          note: '1,000 psi is 6.9 MPa. For a pump this is its highest pressure, at which hardly any water flows. The flow grows as the reactor’s pressure drops further. The accumulator figures are normal values.',
        },
      },
      { p: 'The strong pumps move little water and the big ones have little force, which suits the need. A small leak leaves the pressure high but does not need much water. A large one empties the reactor in moments and leaves almost no pressure. Then the four accumulators, tanks of borated water pressed by nitrogen, empty by themselves with no signal and no power, and the largest pumps follow.', cite: ['wtsm-eccs@5.2-1', 'wtsm-eccs@5.2-2', 'wtsm-eccs@5.2-4', 'cook-ch6@page 10 of 47'] },
      { show: [['stop', 'emergency', 'Tour: the pumps that wait'], ['part', 'siPump', 'Show a safety injection pump'], ['part', 'accumulator', 'Show an accumulator']] },
      {
        timeline: {
          title: 'Three phases of emergency cooling',
          sub: 'Planned times after the safety injection signal. The scale is stretched so that seconds and hours both fit.',
          from: 5,
          to: 30000,
          ticks: [[10, '10 s'], [60, '1 min'], [600, '10 min'], [3600, '1 h'], [21600, '6 h']],
          events: [
            { t: 0, when: '0', title: 'The safety injection signal', text: 'It trips the reactor if that has not already happened. It also starts the emergency diesel generators, whether or not the grid is still there.', cite: 'wtsm-esf@12.3-4' },
            { t: 10, title: 'Diesels up to speed', text: 'D.C. Cook’s sequence allows ten seconds for them to start and reach the right voltage.', cite: 'cook-ch6@page 32 of 47' },
            { t: 13, title: 'Charging pumps', text: 'The strongest pumps start first. Their water comes from the big outdoor storage tank.', cite: ['cook-ch6@page 32 of 47', 'wtsm-esf@12.3-4'], show: ['part', 'chargingPump', 'Show the charging pump'] },
            { t: 17, title: 'Safety injection pumps', text: 'The middle rung joins in.', cite: 'cook-ch6@page 32 of 47', show: ['part', 'siPump', 'Show the pump'] },
            { t: 21, title: 'Residual heat removal pumps', text: 'Weak but very large, they matter most when the reactor’s pressure has gone.', cite: ['cook-ch6@page 32 of 47', 'wtsm-eccs@5.2-2'], show: ['part', 'rhrPump', 'Show the pump'] },
            { t: 25, title: 'All systems working', text: 'This first phase is called injection.', cite: ['cook-ch6@page 32 of 47', 'wbn2-eccs-bases@B 3.5-9'] },
            { t: 600, title: 'The outdoor tank may run low', text: 'At Watts Bar this is the earliest that the second phase, cold leg recirculation, would begin. The pumps turn to water collected on the containment floor, cool it and send it round again.', cite: ['wbn-eccs@6.3-41', 'wbn-eccs@6.3-11', 'wtsm-eccs@5.2-13'], show: ['part', 'rwst', 'Show the storage tank'] },
            { t: 10800, title: 'Hot leg recirculation at Watts Bar', text: 'The third phase begins after about three hours. Water enters from the other side of the core and turns the flow round, to stop boron from collecting there and forming crystals.', cite: ['wbn-eccs@6.3-12', 'wbn2-eccs-bases@B 3.5-9', 'wtsm-eccs@5.2-13', 'wtsm-eccs@5.2-15'] },
            { t: 27000, title: 'The same step at D.C. Cook', text: 'Its procedures ask for the change no later than seven and a half hours after the accident. McGuire allows about seven hours, and the training manual’s plant about a day.', cite: ['cook-ch6@page 13 of 47', 'mcguire-eccs-bases@B 3.5.2-1', 'wtsm-eccs@5.2-15'] },
          ],
        },
      },
      { p: 'The law says how well all this must work. The calculated temperature of the fuel’s metal tubes may not pass 2,200 °F (1,204 °C). No more than 17 percent of a tube’s thickness may turn to oxide, and no more than 1 percent of the metal may react with steam to give hydrogen.', cite: ['wtsm-eccs@5.2-3', 'wtsm-esf-intro@5.0-12'] },
      { h: 'A second way to lose heat' },
      { p: 'Not every emergency is a leak. If the main feedwater or the grid is lost, the steam generators still have to be fed, and that falls to auxiliary feedwater. Two pumps run on electricity. A third runs on steam from the steam generators themselves. Engineers call this diversity. The pumps work on different principles, so that one kind of fault should not stop them all. In a total blackout it is the only way left of removing the reactor’s heat, for as long as its batteries last.', cite: ['wtsm-afw@5.7-1', 'wtsm-afw@5.7-2', 'wtsm-afw@5.7-3', 'gdc', 'wtsm-afw@5.7-6'] },
      { h: 'Earthquakes and floods' },
      { p: 'Equipment that matters for safety must keep working through the worst earthquakes, tornadoes, hurricanes and floods recorded for the site and its surroundings, with a margin on top because the records are short. Buildings and parts that pass this test for earthquakes are called Seismic Category I. After the accident at Fukushima in 2011 every U.S. plant had to look at its earthquake and flood dangers again, and to keep extra portable pumps and generators in a protected place.', cite: ['gdc', 'wtsm-esf-intro@5.0-6', 'nrc-fukushima'] },
      { h: 'Tested because it seldom runs' },
      {
        table: {
          caption: 'How often some things are checked, from a development version of Watts Bar 2’s rules',
          head: ['What', 'How often'],
          rows: [
            ['Pressure and level in the accumulators', ['every 12 hours', 'wbn2-eccs-ts@3.5-2']],
            ['Volume and boron in the outdoor storage tank', ['every 7 days', 'wbn2-eccs-ts@3.5-9']],
            ['Emergency cooling valves in the right position', ['every 31 days', 'wbn2-eccs-ts@3.5-4']],
            ['Emergency cooling pipes full of water', ['every 31 days', 'wbn2-eccs-ts@3.5-4']],
            ['Pumps start by themselves on the signal', ['every 18 months', 'wbn2-eccs-ts@3.5-4']],
            ['Inlets in the containment sump free of debris', ['every 18 months', 'wbn2-eccs-ts@3.5-5']],
          ],
        },
      },
      { p: 'If one train is found out of order, a clock starts. At Watts Bar 2 there are 72 hours to put it right, or the reactor has to be shut down. The limit rests on a reliability study by the regulator, and gives a reasonable time to repair most parts.', cite: ['wbn2-eccs-ts@3.5-3', 'wbn2-eccs-bases@B 3.5-14'] },
      { h: 'Asking what could go wrong' },
      { p: 'Rules check each layer. Another method, probabilistic risk assessment, looks at the plant as a whole and asks three questions. What can go wrong? How likely is it? What would the consequences be? Analysts draw a tree of everything that could follow from a first fault, and work out how often each branch might lead to a damaged core. The first big study came out in 1975.', cite: ['wtsm-pra@1.4-1', 'wtsm-pra@1.4-6', 'wtsm-pra@1.4-8', 'wtsm-pra@1.4-2'] },
      { p: 'The training manual gives a typical result of between one chance in ten thousand and one in a million of core damage for each year that a reactor runs. The regulator warns that such results are uncertain, and too complex to sum up in a single number. Their best use is to find weak links. After one such study, Arkansas Nuclear One began testing its batteries at different times, so that one mistake could not spoil them all.', cite: ['wtsm-pra@1.4-11', 'nrc-pra', 'wtsm-pra@1.4-14'] },
      { show: [['part', 'afwTurbine', 'Show the steam-driven pump'], ['stop', 'blackout', 'Tour: when all power is lost'], ['part', 'protection', 'Show the protection system']] },
    ],
  },
];

export const GLOSSARY = [
  ['Auxiliary feedwater', 'A back-up supply of water to the steam generators, used when the main feedwater is lost and during an ordinary cooldown. Its pumps start by themselves.'],
  ['Cavitation', 'Water turning to vapour inside a pump because the pressure at its inlet is too low. The bubbles then collapse, with noise, shaking and damage to the blades.'],
  ['Centrifugal pump', 'A pump that spins the water outwards with a turning wheel. Most of the pumps in a power plant are of this kind.'],
  ['Charging', 'Pushing cleaned water back into the reactor system. The pumps that do it can work against the reactor’s full pressure.'],
  ['Component cooling water', 'A closed loop of clean water that takes heat from equipment holding radioactive water and passes it on to service water.'],
  ['Defence in depth', 'The use of several independent layers of protection, so that no single one has to be perfect.'],
  ['Demineralizer', 'A tank of resin beads that hold back impurities dissolved in water. It works in much the same way as a household water softener.'],
  ['Diversity', 'Doing the same job in two different ways, such as one pump with an electric motor and another with a steam turbine, so that one kind of fault cannot stop both.'],
  ['Head', 'The height to which a pump could lift water, used as a measure of its pressure. Every 100 ft (30 m) of water is about 43 psi (0.3 MPa).'],
  ['Letdown', 'The small stream of water that is let out of the reactor system all the time to be cooled and cleaned.'],
  ['ppm', 'Parts per million. For boron in water, 1,000 ppm means one gram of boron in every kilogram of water and boron together.'],
  ['Probabilistic risk assessment', 'A study that lists what could go wrong in a plant, how likely each chain of events is and what it would lead to.'],
  ['Seismic Category I', 'The label for buildings and equipment that must stay in working order through the strongest earthquake the plant is designed for.'],
  ['Single failure', 'The assumption that any one part may fail just when it is needed. Safety systems must do their work all the same.'],
  ['Train', 'One complete set of the pumps, valves and power supplies of a safety system. Plants have at least two, kept apart, and one is enough.'],
];
