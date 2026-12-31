/* =========================================================
   BowlLab Content Module: Earth & Space + Energy & Math (Essentials)
   4 Lighter-Depth Topics, 4 Crisp Lessons, 28 High-Yield Questions
   ========================================================= */

window.BOWLLAB_DATA = window.BOWLLAB_DATA || {
  subjects: {},
  topics: {},
  lessons: {},
  questions: []
};

window.BOWLLAB_DATA.subjects.earth = {
  id: 'earth',
  name: 'Earth & Space Science',
  shortName: 'Earth & Space',
  icon: '🪐',
  depth: 'essential',
  depthLabel: 'Essentials • Optional',
  description: 'High-yield essentials: rock cycle, plate tectonics, atmosphere layers, weather fronts, solar system, and moon phases.',
  defaultSelected: false,
  weight: 0.75
};

window.BOWLLAB_DATA.subjects.energy = {
  id: 'energy',
  name: 'Energy & Science Math',
  shortName: 'Energy & Math',
  icon: '⚡',
  depth: 'essential',
  depthLabel: 'Essentials • Optional',
  description: 'Core DOE Energy sources, SI prefixes, scientific notation, and quick Middle School Science Bowl math.',
  defaultSelected: false,
  weight: 0.75
};

Object.assign(window.BOWLLAB_DATA.topics, {
  'earth-geo': {
    id: 'earth-geo',
    subject: 'earth',
    name: 'Geology, Plate Tectonics & Weather',
    shortName: 'Geology & Weather',
    hasLab: false
  },
  'earth-astro': {
    id: 'earth-astro',
    subject: 'earth',
    name: 'Astronomy & The Solar System',
    shortName: 'Astronomy',
    hasLab: false
  },
  'energy-sources': {
    id: 'energy-sources',
    subject: 'energy',
    name: 'Energy Sources & Conversions',
    shortName: 'Energy Sources',
    hasLab: false
  },
  'energy-math': {
    id: 'energy-math',
    subject: 'energy',
    name: 'SI Units & Science Bowl Math',
    shortName: 'SI & Quick Math',
    hasLab: false
  }
});

Object.assign(window.BOWLLAB_DATA.lessons, {
  'earth-geo': {
    topicId: 'earth-geo',
    title: 'Geology, Plate Tectonics & Atmosphere',
    subtitle: 'Essential MS Earth Science: rock types, plate boundaries, Mohs hardness, and atmospheric layers.',
    concepts: [
      {
        title: 'The Three Rock Types',
        body: 'Igneous forms from cooled magma/lava (granite, basalt, obsidian). Sedimentary forms from compacted/cemented sediments and holds almost all FOSSILS (sandstone, limestone). Metamorphic forms from heat & pressure without full melting (marble from limestone, slate from shale).',
        formula: 'Limestone → Marble  |  Granite → Gneiss  |  Shale → Slate'
      },
      {
        title: 'Plate Boundaries',
        body: 'Divergent plates pull apart (mid-ocean ridges, new crust). Convergent plates collide (subduction trenches, volcanoes, Himalayas). Transform plates slide past each other (San Andreas Fault, earthquakes without volcanoes).',
        formula: 'Divergent = Apart | Convergent = Collide | Transform = Slide'
      },
      {
        title: 'Layers of the Atmosphere',
        body: 'From ground upward: Troposphere (all weather!), Stratosphere (ozone layer!), Mesosphere (meteors burn up!), Thermosphere (auroras, ISS), Exosphere.',
        formula: 'T - S - M - T - E  ("The Silly Monkeys Take Elevators")'
      }
    ],
    buzzwords: [
      { cue: '"rock type that contains fossils"', answer: 'Sedimentary rock' },
      { cue: '"layer of atmosphere where weather happens"', answer: 'Troposphere' },
      { cue: '"layer containing the protective ozone layer"', answer: 'Stratosphere' },
      { cue: '"softest and hardest on Mohs scale (1 & 10)"', answer: 'Talc (1) and Diamond (10)' }
    ],
    quickCheck: {
      question: 'In which layer of Earth\'s atmosphere does almost all weather occur?',
      choices: ['W) Stratosphere', 'X) Troposphere', 'Y) Mesosphere', 'Z) Thermosphere'],
      correctIndex: 1,
      feedback: 'The troposphere is the lowest layer (0–12 km) containing ~75% of atmospheric mass and nearly all clouds and weather.'
    }
  },

  'earth-astro': {
    topicId: 'earth-astro',
    title: 'Astronomy & The Solar System',
    subtitle: 'Essential MS Astronomy: planets, seasons, eclipses, tides, and star life cycles.',
    concepts: [
      {
        title: 'Inner vs. Outer Planets',
        body: 'Inner terrestrial (rocky) planets: Mercury, Venus (hottest due to runaway greenhouse effect!), Earth, Mars. Outer Jovian planets: Jupiter, Saturn (gas giants), Uranus, Neptune (ice giants).',
        formula: 'M - V - E - M  |  Asteroid Belt  |  J - S - U - N'
      },
      {
        title: 'Seasons, Eclipses & Tides',
        body: 'Earth\'s SEASONS are caused by its 23.5° axial tilt—NOT distance from the Sun! Solar eclipse = Sun–Moon–Earth (New Moon). Lunar eclipse = Sun–Earth–Moon (Full Moon).',
        formula: 'Solar Eclipse = New Moon  |  Lunar Eclipse = Full Moon'
      },
      {
        title: 'Stars & Light-Years',
        body: 'A light-year is a unit of DISTANCE (~9.46 trillion km), NOT time! Stars fuse Hydrogen into Helium in their cores. Blue stars are the hottest; red stars are the coolest.',
        formula: 'Hot → Cool star colors: Blue → White → Yellow → Orange → Red'
      }
    ],
    buzzwords: [
      { cue: '"hottest planet in the solar system"', answer: 'Venus (thick CO₂ greenhouse atmosphere)' },
      { cue: '"cause of Earth\'s seasons"', answer: '23.5° tilt of Earth\'s rotational axis' },
      { cue: '"what a light-year measures"', answer: 'Distance (NOT time!)' },
      { cue: '"planet less dense than liquid water"', answer: 'Saturn' }
    ],
    quickCheck: {
      question: 'Which planet has the highest average surface temperature in our solar system?',
      choices: ['W) Mercury', 'X) Venus', 'Y) Mars', 'Z) Jupiter'],
      correctIndex: 1,
      feedback: 'Even though Mercury is closer to the Sun, Venus\'s thick CO₂ atmosphere traps heat via a runaway greenhouse effect (~465 °C)!'
    }
  },

  'energy-sources': {
    topicId: 'energy-sources',
    title: 'Energy Sources & Conversions',
    subtitle: 'Essential DOE Energy concepts: renewable vs. nonrenewable, fission vs. fusion, and energy efficiency.',
    concepts: [
      {
        title: 'Renewable vs. Nonrenewable',
        body: 'Renewable sources replenish naturally: solar (photovoltaic), wind, hydroelectric, geothermal (Earth\'s internal heat), and biomass. Nonrenewable: coal, oil (petroleum), natural gas (mostly methane CH₄), and uranium (nuclear fission).',
        formula: 'Most US electricity historically: Natural Gas, Nuclear, Renewables, Coal'
      },
      {
        title: 'Nuclear Fission vs. Fusion',
        body: 'Fission SPLITS a heavy nucleus (like Uranium-235) into lighter nuclei—used in all current nuclear power plants. Fusion COMBINES light nuclei (like Hydrogen into Helium)—powers the Sun and stars!',
        formula: 'Fission = Split (Power Plants)  |  Fusion = Fuse (Stars/Sun)'
      },
      {
        title: 'Grid & Storage Essentials',
        body: 'Most power plants boil water into steam to spin a turbine connected to a generator (exceptions: solar PV uses the photoelectric effect directly; wind/hydro spin turbines directly).',
        formula: 'Photovoltaic Cell: Light → Direct Current (DC) Electricity'
      }
    ],
    buzzwords: [
      { cue: '"splitting a heavy atomic nucleus like Uranium-235"', answer: 'Nuclear fission' },
      { cue: '"combining hydrogen nuclei inside stars"', answer: 'Nuclear fusion' },
      { cue: '"primary chemical component of natural gas"', answer: 'Methane (CH₄)' },
      { cue: '"energy from heat deep inside Earth\'s crust"', answer: 'Geothermal energy' }
    ],
    quickCheck: {
      question: 'Which nuclear process powers the Sun by combining light hydrogen nuclei into helium?',
      choices: ['W) Nuclear fission', 'X) Nuclear fusion', 'Y) Alpha decay', 'Z) Combustion'],
      correctIndex: 1,
      feedback: 'Nuclear FUSION fuses light nuclei together under extreme core temperature and pressure inside stars.'
    }
  },

  'energy-math': {
    topicId: 'energy-math',
    title: 'SI Units & Science Bowl Quick Math',
    subtitle: 'Metric prefixes, scientific notation, right triangles, and quick mental math for MS Science Bowl.',
    concepts: [
      {
        title: 'Essential SI Prefixes',
        body: 'Know the powers of 10 cold: Giga (10⁹), Mega (10⁶), Kilo (10³), Centi (10⁻²), Milli (10⁻³), Micro (10⁻⁶), Nano (10⁻⁹).',
        formula: '1 km = 10³ m  |  1 mm = 10⁻³ m  |  1 nm = 10⁻⁹ m'
      },
      {
        title: 'Pythagorean Triples & Geometry',
        body: 'Instant buzzer savers: 3-4-5, 5-12-13, 8-15-17, and 7-24-25 right triangles! Area of circle = πr²; Circumference = 2πr; Sum of interior angles of a triangle = 180°.',
        formula: 'a² + b² = c²   |   Circle Area = πr²'
      },
      {
        title: 'Probability & Scientific Notation',
        body: 'For independent events, multiply probabilities (two coin flips both heads: ½ × ½ = ¼). When multiplying powers of 10, ADD exponents: (10³)(10⁵) = 10⁸.',
        formula: '10ᵃ × 10ᵇ = 10^(a+b)   |   10ᵃ / 10ᵇ = 10^(a-b)'
      }
    ],
    buzzwords: [
      { cue: '"prefix meaning one-billionth (10⁻⁹)"', answer: 'Nano-' },
      { cue: '"prefix meaning one-millionth (10⁻⁶)"', answer: 'Micro-' },
      { cue: '"right triangle with legs 5 and 12"', answer: 'Hypotenuse = 13' },
      { cue: '"Kelvin to Celsius conversion"', answer: 'K = °C + 273.15 (Absolute zero = 0 K = −273.15 °C)' }
    ],
    quickCheck: {
      question: 'How many millimeters are in 2.5 kilometers?',
      choices: ['W) 2,500 mm', 'X) 250,000 mm', 'Y) 2,500,000 mm', 'Z) 25,000,000 mm'],
      correctIndex: 2,
      feedback: '1 km = 1,000 m and 1 m = 1,000 mm, so 1 km = 1,000,000 mm (10⁶). Thus 2.5 km = 2,500,000 mm.'
    }
  }
});

/* ==================== EARTH & SPACE + ENERGY & MATH QUESTIONS (28 Questions) ==================== */
window.BOWLLAB_DATA.questions.push(
  // ---------- EARTH: GEOLOGY & WEATHER (7 Questions) ----------
  {
    id: 'eg-1',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 1,
    format: 'mc',
    stem: 'In which of the three major rock classes are virtually all fossils found?',
    choices: { W: 'Igneous', X: 'Sedimentary', Y: 'Metamorphic', Z: 'Volcanic' },
    answer: 'X',
    hint: 'Molten magma and intense metamorphic heat/pressure destroy delicate organism remains.',
    explanation: 'Sedimentary rocks form gently at Earth\'s surface as layers of mud, sand, and organic remains accumulate and cement together, preserving fossils intact.',
    buzzwords: ['rock class', 'fossils'],
    strategy: 'Fossils = Sedimentary rock (like limestone, shale, sandstone) almost every time!',
    formula: 'Weathering → Deposition → Compaction → Sedimentary Rock',
    takeaway: 'Igneous melting and metamorphic recrystallization usually obliterate fossil traces.'
  },
  {
    id: 'eg-2',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 1,
    format: 'sa',
    stem: 'What is the hardest naturally occurring mineral on the Mohs hardness scale, rated at 10?',
    answer: 'Diamond',
    accept: ['diamond', 'diamonds'],
    hint: 'Talc is 1, Quartz is 7, Corundum is 9, and 10 is pure crystalline carbon.',
    explanation: 'Diamond sits at 10 on the Mohs relative hardness scale because every carbon atom forms four strong covalent bonds in a rigid 3D tetrahedral network.',
    buzzwords: ['Mohs hardness scale', '10', 'hardest mineral'],
    strategy: 'Memorize key Mohs landmarks: 1 Talc, 2 Gypsum, 3 Calcite, 7 Quartz, 9 Corundum, 10 Diamond.',
    formula: 'Mohs 1 = Talc  |  Mohs 7 = Quartz  |  Mohs 10 = Diamond',
    takeaway: 'Diamond and graphite are both pure carbon—their wildly different hardness comes purely from atomic bonding structure!'
  },
  {
    id: 'eg-3',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 1,
    format: 'mc',
    stem: 'In which layer of Earth\'s atmosphere is the protective ozone layer primarily located?',
    choices: { W: 'Troposphere', X: 'Stratosphere', Y: 'Mesosphere', Z: 'Thermosphere' },
    answer: 'X',
    hint: 'It sits directly above the troposphere (where weather occurs).',
    explanation: 'The stratosphere contains the ozone (O₃) layer, which absorbs harmful ultraviolet (UV) radiation from the Sun—causing temperature in the stratosphere to actually INCREASE with altitude.',
    buzzwords: ['ozone layer', 'absorbs UV', 'atmosphere'],
    strategy: 'Troposphere = weather; Stratosphere = ozone; Mesosphere = meteors burn up; Thermosphere = auroras.',
    formula: 'Stratosphere → Ozone (O₃) absorbs UV',
    takeaway: 'Because ozone absorbs UV sunlight, the stratosphere warms as you go higher.'
  },
  {
    id: 'eg-4',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 2,
    format: 'mc',
    stem: 'The San Andreas Fault in California, where the Pacific Plate and North American Plate slide horizontally past one another, is an example of what type of plate boundary?',
    choices: { W: 'Divergent', X: 'Convergent', Y: 'Transform', Z: 'Subduction' },
    answer: 'Y',
    hint: 'Crust is neither created nor destroyed—plates grind sideways.',
    explanation: 'Transform boundaries occur where two tectonic plates slide horizontally past each other, generating frequent shallow earthquakes (like along the San Andreas Fault).',
    buzzwords: ['San Andreas Fault', 'slide past each other', 'plate boundary'],
    strategy: 'Transform = Slide (earthquakes); Divergent = Pull apart (mid-ocean ridges); Convergent = Collide (mountains/volcanoes).',
    formula: 'Transform boundary → Horizontal shear + Earthquakes',
    takeaway: 'Mid-ocean ridges are divergent; the Himalayas and Andes are convergent; San Andreas is transform.'
  },
  {
    id: 'eg-5',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 2,
    format: 'sa',
    stem: 'Which gas makes up approximately 78% of Earth\'s dry atmosphere by volume?',
    answer: 'Nitrogen',
    accept: ['nitrogen', 'n2', 'nitrogen gas'],
    hint: 'Many students guess oxygen, but oxygen is only ~21%!',
    explanation: 'Dry air is roughly 78% nitrogen (N₂), 21% oxygen (O₂), 0.93% argon (Ar), and ~0.04% carbon dioxide (CO₂).',
    buzzwords: ['78%', 'most abundant gas', 'Earth\'s atmosphere'],
    strategy: 'Top 3 atmospheric gases: Nitrogen (78%), Oxygen (21%), Argon (~1%). Argon is a classic #3 trivia bonus!',
    formula: 'Air ≈ 78% N₂ + 21% O₂ + 0.9% Ar + 0.04% CO₂',
    takeaway: 'Nitrogen is by far the most abundant gas in our atmosphere.'
  },
  {
    id: 'eg-6',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 2,
    format: 'mc',
    stem: 'When limestone (composed mostly of calcite) is subjected to intense heat and pressure deep underground, it recrystallizes into which metamorphic rock?',
    choices: { W: 'Quartzite', X: 'Marble', Y: 'Slate', Z: 'Basalt' },
    answer: 'X',
    hint: 'Sculptors like Michelangelo famously carved this white metamorphic rock!',
    explanation: 'Metamorphism transforms limestone into marble, sandstone into quartzite, shale into slate, and granite into gneiss.',
    buzzwords: ['limestone', 'metamorphic rock', 'heat and pressure'],
    strategy: 'Learn the 4 rock-to-rock pairs: Limestone→Marble, Sandstone→Quartzite, Shale→Slate, Granite→Gneiss.',
    formula: 'Limestone + Heat & Pressure → Marble',
    takeaway: 'Because marble is still made of calcite (CaCO₃), both limestone and marble fizz when exposed to dilute acid!'
  },
  {
    id: 'eg-7',
    subject: 'earth',
    topic: 'earth-geo',
    difficulty: 3,
    format: 'mc',
    stem: 'Which type of seismic wave CANNOT travel through Earth\'s liquid outer core, proving to geologists that the outer core is liquid?',
    choices: { W: 'P-waves (Primary)', X: 'S-waves (Secondary)', Y: 'Sound waves', Z: 'Radio waves' },
    answer: 'X',
    hint: 'Transverse shear waves require a rigid solid medium to bounce back.',
    explanation: 'S-waves (Secondary / Shear waves) are transverse waves that can ONLY travel through solids, creating an S-wave shadow zone on the opposite side of Earth. P-waves (Primary / Pressure waves) are longitudinal and travel through both solids and liquids.',
    buzzwords: ['seismic wave', 'cannot travel through liquid outer core'],
    strategy: 'Memory hook: "S-waves = Solids only (and Slowest of body waves); P-waves = Primary (First/Fastest) & Pass through everything!"',
    formula: 'P-waves: Solids & Liquids  |  S-waves: Solids ONLY',
    takeaway: 'Earthquake wave shadows gave humans their X-ray map of Earth\'s interior!'
  },

  // ---------- EARTH: ASTRONOMY (7 Questions) ----------
  {
    id: 'ea-1',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 1,
    format: 'mc',
    stem: 'What is the primary cause of Earth\'s changing seasons throughout the year?',
    choices: {
      W: 'Earth\'s changing distance from the Sun during its orbit',
      X: 'The 23.5-degree tilt of Earth\'s rotational axis',
      Y: 'Changes in the Sun\'s brightness every three months',
      Z: 'The gravitational pull of the Moon'
    },
    answer: 'X',
    hint: 'Earth is actually CLOSEST to the Sun in early January (Northern Hemisphere winter)!',
    explanation: 'Earth\'s 23.5° axial tilt causes different hemispheres to receive more direct sunlight and longer daylight hours during summer and more slanted sunlight during winter.',
    buzzwords: ['cause of seasons', '23.5 degrees', 'axial tilt'],
    strategy: 'Never pick "distance to the Sun"! In fact, Earth reaches perihelion (closest point) in January.',
    formula: 'Axial tilt = 23.5° → Direct sunlight angle & day length',
    takeaway: 'When the Northern Hemisphere tilts toward the Sun (June), it is summer in the north and winter in the south.'
  },
  {
    id: 'ea-2',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 1,
    format: 'sa',
    stem: 'A light-year is a standard unit used in astronomy to measure what physical quantity?',
    answer: 'Distance',
    accept: ['distance', 'length'],
    hint: 'Don\'t let the word "year" fool you—it is how FAR light travels in one year.',
    explanation: 'A light-year is a unit of DISTANCE (~9.46 × 10¹² kilometers, or ~5.88 trillion miles)—the distance light travels in a vacuum in one Earth year.',
    buzzwords: ['light-year', 'measures what quantity'],
    strategy: 'Instant trap check: light-year and parsec both measure DISTANCE, never time!',
    formula: '1 light-year ≈ 9.46 × 10¹⁵ meters',
    takeaway: 'When you look at a star 10 light-years away, you are seeing it as it looked 10 years ago.'
  },
  {
    id: 'ea-3',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 1,
    format: 'mc',
    stem: 'During which phase of the Moon does a SOLAR eclipse occur?',
    choices: { W: 'Full Moon', X: 'New Moon', Y: 'First Quarter', Z: 'Third Quarter' },
    answer: 'X',
    hint: 'To block the Sun, the Moon must sit directly BETWEEN the Sun and Earth.',
    explanation: 'A solar eclipse happens when the Moon passes between Earth and the Sun, casting its shadow on Earth—which only occurs at New Moon. A lunar eclipse occurs at Full Moon when Earth sits between the Sun and Moon.',
    buzzwords: ['solar eclipse', 'phase of the Moon'],
    strategy: 'Solar = Sun-Moon-Earth (New Moon). Lunar = Sun-Earth-Moon (Full Moon).',
    formula: 'Solar Eclipse → New Moon  |  Lunar Eclipse → Full Moon',
    takeaway: 'We don\'t get eclipses every month because the Moon\'s orbit is tilted about 5° relative to Earth\'s orbit.'
  },
  {
    id: 'ea-4',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 2,
    format: 'sa',
    stem: 'Which planet in our solar system has an average density lower than that of liquid water (about 0.69 g/cm³)?',
    answer: 'Saturn',
    accept: ['saturn'],
    hint: 'It is the famous ringed gas giant made mostly of hydrogen and helium.',
    explanation: 'Saturn\'s average density is ~0.69 g/cm³—less than liquid water\'s 1.0 g/cm³—making it the least dense planet in the solar system.',
    buzzwords: ['density less than water', 'least dense planet'],
    strategy: 'Planet superlatives: Hottest = Venus, Largest = Jupiter, Least dense = Saturn, Tilted ~98° on its side = Uranus.',
    formula: 'Density of Saturn ≈ 0.69 g/cm³ < Water (1.0 g/cm³)',
    takeaway: 'Gas giants have huge volumes of light hydrogen and helium, giving them much lower densities than rocky planets.'
  },
  {
    id: 'ea-5',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 2,
    format: 'mc',
    stem: 'Based on blackbody surface temperature, which star color corresponds to the HOTTEST surface temperature?',
    choices: { W: 'Red', X: 'Yellow', Y: 'Orange', Z: 'Blue' },
    answer: 'Z',
    hint: 'Think of a Bunsen burner flame—blue flame is much hotter than yellow/orange flame!',
    explanation: 'Hotter objects emit shorter-wavelength, higher-energy light (Wien\'s Law). Blue O- and B-type stars burn at >10,000–30,000 K, our yellow Sun is ~5,800 K, and red stars are the coolest (~3,000 K).',
    buzzwords: ['star color', 'hottest surface temperature'],
    strategy: 'Spectral order (Hot → Cool): O B A F G K M ("Oh Be A Fine Girl/Guy, Kiss Me") — Blue to Red!',
    formula: 'Blue (>10,000 K) > White > Yellow (~5,800 K) > Red (~3,000 K)',
    takeaway: 'In physics and astronomy, blue means hotter and higher energy, while red means cooler.'
  },
  {
    id: 'ea-6',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 2,
    format: 'sa',
    stem: 'What is the name of the galaxy that contains our Solar System?',
    answer: 'Milky Way',
    accept: ['milky way', 'the milky way', 'milky way galaxy', 'the milky way galaxy'],
    hint: 'It is a barred spiral galaxy containing hundreds of billions of stars.',
    explanation: 'Our Solar System orbits in an outer spiral arm (the Orion Arm) of the Milky Way Galaxy, a barred spiral galaxy roughly 100,000 light-years across.',
    buzzwords: ['galaxy', 'contains our Solar System'],
    strategy: 'Andromeda is our nearest major spiral neighbor galaxy—don\'t mix them up under buzzer pressure!',
    formula: 'Milky Way = Barred Spiral Galaxy (~100,000 ly diameter)',
    takeaway: 'Our nearest star (besides the Sun) is Proxima Centauri, ~4.24 light-years away inside the Milky Way.'
  },
  {
    id: 'ea-7',
    subject: 'earth',
    topic: 'earth-astro',
    difficulty: 3,
    format: 'mc',
    stem: 'What type of ocean tide—featuring the GREATEST difference between high tide and low tide—occurs when the Sun, Moon, and Earth align during New Moon and Full Moon?',
    choices: { W: 'Neap tide', X: 'Spring tide', Y: 'Rip tide', Z: 'Ebb tide' },
    answer: 'X',
    hint: 'Nothing to do with the spring season—the water "springs" higher because solar and lunar gravity add together!',
    explanation: 'Spring tides occur during New and Full Moons when the Sun and Moon pull along the same line, producing extra-high high tides and extra-low low tides. Neap tides occur at First and Third Quarter Moons (90° right angle) and have the smallest tidal range.',
    buzzwords: ['greatest tidal range', 'Sun, Moon, Earth aligned', 'New and Full Moon'],
    strategy: 'Spring = Straight line (max range); Neap = Ninety-degree angle (min range)!',
    formula: 'Spring tide (0°/180°) = Max range  |  Neap tide (90°) = Min range',
    takeaway: 'Spring tides happen twice every lunar month, regardless of the season.'
  },

  // ---------- ENERGY: SOURCES & CONVERSIONS (7 Questions) ----------
  {
    id: 'en-1',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 1,
    format: 'mc',
    stem: 'Which of the following is classified as a NONRENEWABLE energy source?',
    choices: { W: 'Geothermal', X: 'Wind', Y: 'Natural gas', Z: 'Hydroelectric' },
    answer: 'Y',
    hint: 'Fossil fuels take millions of years to form underground.',
    explanation: 'Natural gas (mostly methane, CH₄) is a fossil fuel and therefore nonrenewable. Geothermal, wind, and hydroelectric are continuously replenished renewable energy sources.',
    buzzwords: ['nonrenewable', 'fossil fuel'],
    strategy: 'The 4 big nonrenewables: Coal, Oil (petroleum), Natural gas, and Nuclear (uranium).',
    formula: 'Fossil fuels = Coal, Petroleum, Natural Gas (all nonrenewable)',
    takeaway: 'Nuclear energy produces almost zero carbon emissions during operation, yet is still classified as nonrenewable because uranium ore is finite.'
  },
  {
    id: 'en-2',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 1,
    format: 'sa',
    stem: 'What nuclear reaction—splitting a heavy nucleus such as Uranium-235 into smaller nuclei—is used to generate heat in commercial nuclear power plants?',
    answer: 'Nuclear fission',
    accept: ['fission', 'nuclear fission'],
    hint: 'Splitting = Fission; Joining together = Fusion.',
    explanation: 'Commercial nuclear reactors use controlled nuclear fission of Uranium-235 (struck by a neutron) to release thermal energy that boils water into steam to spin turbines.',
    buzzwords: ['splitting', 'Uranium-235', 'commercial nuclear power'],
    strategy: 'Easy memory cue: Fission = "Split" (both have an "i" and double consonant); Fusion = "Fuse" together (stars).',
    formula: 'U-235 + neutron → lighter nuclei + neutrons + Heat',
    takeaway: 'Every active nuclear power plant on Earth today uses fission; fusion power is still in research.'
  },
  {
    id: 'en-3',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 1,
    format: 'mc',
    stem: 'Which energy transformation occurs directly inside a silicon photovoltaic solar panel?',
    choices: {
      W: 'Thermal energy to mechanical energy',
      X: 'Radiant (light) energy to electrical energy',
      Y: 'Chemical energy to nuclear energy',
      Z: 'Kinetic energy to gravitational energy'
    },
    answer: 'X',
    hint: 'Photovoltaic cells have no moving parts—photons knock electrons loose directly!',
    explanation: 'Photovoltaic ("photo" = light, "voltaic" = voltage) panels use semiconductor silicon to convert radiant sunlight directly into direct-current (DC) electricity via the photovoltaic effect.',
    buzzwords: ['photovoltaic', 'solar panel', 'energy transformation'],
    strategy: 'Solar PV = Light → Electricity directly (no turbine!). Concentrated solar thermal uses mirrors to boil water and spin a turbine.',
    formula: 'Photovoltaic: Radiant (Light) → Electrical (DC)',
    takeaway: 'An inverter then converts a solar panel\'s DC output into AC electricity for household outlets.'
  },
  {
    id: 'en-4',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 2,
    format: 'sa',
    stem: 'What is the primary hydrocarbon chemical compound that makes up natural gas?',
    answer: 'Methane',
    accept: ['methane', 'ch4'],
    hint: 'It is the simplest alkane: one carbon bonded to four hydrogens (CH₄).',
    explanation: 'Natural gas is composed primarily (typically 85–95%) of methane (CH₄). Burning methane produces less CO₂ per unit of energy than burning coal or oil, though leaked methane itself is a potent greenhouse gas.',
    buzzwords: ['primary component', 'natural gas', 'CH4'],
    strategy: 'Remember the first 4 alkanes: Methane (1C), Ethane (2C), Propane (3C), Butane (4C) — "Monsters Eat Peanut Butter"!',
    formula: 'Natural gas ≈ CH₄ (Methane)',
    takeaway: 'Methane is odorless—utilities add tiny amounts of smelly mercaptan so people can smell gas leaks!'
  },
  {
    id: 'en-5',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 2,
    format: 'mc',
    stem: 'Which form of renewable energy harnesses thermal energy stored beneath Earth\'s surface to heat buildings or spin steam turbines?',
    choices: { W: 'Biomass', X: 'Geothermal', Y: 'Tidal', Z: 'Hydrogen fuel' },
    answer: 'X',
    hint: '"Geo" means Earth and "thermal" means heat.',
    explanation: 'Geothermal energy taps natural heat from Earth\'s interior (from radioactive decay and residual planetary heat) via hot water or steam reservoirs underground.',
    buzzwords: ['heat beneath Earth\'s surface', 'renewable'],
    strategy: 'Geo (Earth) + Thermal (Heat) = Geothermal! Iceland generates a huge share of its heating and electricity this way.',
    formula: 'Earth\'s internal heat → Steam → Turbine → Electricity',
    takeaway: 'Unlike wind and solar, geothermal provides steady 24/7 baseload renewable power.'
  },
  {
    id: 'en-6',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 2,
    format: 'mc',
    stem: 'What does an electric utility bill measure in kilowatt-hours (kWh)?',
    choices: { W: 'Power', X: 'Energy', Y: 'Voltage', Z: 'Electric current' },
    answer: 'X',
    hint: 'Kilowatts measure power (energy per time), and multiplying by hours (time) cancels time out!',
    explanation: 'Since Power = Energy / Time, multiplying Power (kilowatts) by Time (hours) gives ENERGY! Specifically, 1 kWh = 1,000 J/s × 3,600 s = 3.6 million joules.',
    buzzwords: ['kilowatt-hour', 'utility bill', 'measures'],
    strategy: 'Classic NSB trick! Watt = Power, but Kilowatt-HOUR = Energy (just like light-year = distance)!',
    formula: 'Energy = Power × Time   ⇒   1 kWh = 3.6 × 10⁶ J',
    takeaway: 'Electric companies charge you for total ENERGY used (kWh), not instantaneous power (kW).'
  },
  {
    id: 'en-7',
    subject: 'energy',
    topic: 'energy-sources',
    difficulty: 3,
    format: 'mc',
    stem: 'What device is used on the electrical power grid to step voltage UP to hundreds of thousands of volts for long-distance transmission (to minimize resistive heat loss) and then step it back DOWN for homes?',
    choices: { W: 'Transformer', X: 'Thermostat', Y: 'Battery', Z: 'Galvanometer' },
    answer: 'W',
    hint: 'It uses two wire coils wrapped around an iron core and works with alternating current (AC).',
    explanation: 'Transformers use electromagnetic induction with AC electricity to raise voltage (lowering current so P_loss = I²R drops dramatically) for long-distance power lines, then step voltage safely down to 120 V / 240 V for homes.',
    buzzwords: ['step voltage up', 'long-distance transmission', 'AC power grid'],
    strategy: 'Remember why AC won the "War of the Currents" against DC: transformers easily step AC voltage up and down!',
    formula: 'P_loss = I² R  ⇒  High V means low I means low heat loss',
    takeaway: 'Stepping up voltage cuts transmission-line current and dramatically reduces wasted heat.'
  },

  // ---------- ENERGY & SCIENCE MATH (7 Questions) ----------
  {
    id: 'em-1',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 1,
    format: 'mc',
    stem: 'Which metric SI prefix represents one-billionth (10⁻⁹) of a base unit, commonly used to measure wavelengths of visible light?',
    choices: { W: 'Milli-', X: 'Micro-', Y: 'Nano-', Z: 'Pico-' },
    answer: 'Y',
    hint: 'Visible light ranges from ~400 to 700 ___meters.',
    explanation: 'Nano- (n) means 10⁻⁹ (one-billionth). Milli- is 10⁻³, micro- is 10⁻⁶, and pico- is 10⁻¹².',
    buzzwords: ['SI prefix', 'one-billionth', '10^-9'],
    strategy: 'Small prefixes step by 3 powers of 10: Milli (-3), Micro (-6), Nano (-9), Pico (-12).',
    formula: '1 nm = 10⁻⁹ m',
    takeaway: '"Nano" sounds like "nine" → 10⁻⁹!'
  },
  {
    id: 'em-2',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 1,
    format: 'sa',
    stem: 'A right triangle has legs of length 5 centimeters and 12 centimeters. What is the length of its hypotenuse in centimeters?',
    answer: '13 cm',
    accept: ['13', '13 cm', '13 centimeters', 'thirteen'],
    hint: 'Use the Pythagorean Theorem: 5² + 12² = c².',
    explanation: '5² + 12² = 25 + 144 = 169, and √169 = 13 cm. (5-12-13 is one of the most frequent NSB Pythagorean triples!)',
    buzzwords: ['right triangle', 'legs 5 and 12', 'hypotenuse'],
    strategy: 'Memorize 3-4-5, 5-12-13, 8-15-17, and 7-24-25 so you can buzz before finishing the square root!',
    formula: 'a² + b² = c²  ⇒  5² + 12² = 13²',
    takeaway: 'Pythagorean triples save huge time in both Math and Physics vector problems.'
  },
  {
    id: 'em-3',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 1,
    format: 'sa',
    stem: 'What is the value of (3 × 10⁴) multiplied by (2 × 10⁵), expressed in proper scientific notation?',
    answer: '6 × 10⁹',
    accept: ['6 x 10^9', '6*10^9', '6e9', '6 x 10^9', '6 × 10^9', '6 × 10⁹', '6000000000'],
    hint: 'Multiply the front numbers (3 × 2) and ADD the exponents (4 + 5).',
    explanation: '(3 × 2) × 10^(4 + 5) = 6 × 10⁹.',
    buzzwords: ['scientific notation', 'multiplied'],
    strategy: 'Multiply coefficients, ADD exponents; Divide coefficients, SUBTRACT exponents!',
    formula: '(3 × 2) × 10^(4+5) = 6 × 10⁹',
    takeaway: 'Always check that the final front coefficient is between 1 and 10 (e.g., 12 × 10⁵ → 1.2 × 10⁶).'
  },
  {
    id: 'em-4',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 2,
    format: 'sa',
    stem: 'Using 0 °C = 273 K, what is a room temperature of 27 degrees Celsius expressed in Kelvin?',
    answer: '300 K',
    accept: ['300', '300 k', '300 kelvin', '300.15', '300.15 k'],
    hint: 'Add 273 to the Celsius temperature.',
    explanation: 'K = °C + 273 = 27 + 273 = 300 K. Notice 27 °C → 300 K is a classic clean number used in Charles\'s Law and physics problems!',
    buzzwords: ['Celsius', 'Kelvin', '273'],
    strategy: 'Kelvin has NO negative numbers and NO degree symbol! Always convert to Kelvin before doing gas law ratios.',
    formula: 'T(K) = T(°C) + 273 = 27 + 273 = 300 K',
    takeaway: '0 K (−273.15 °C) is absolute zero, the theoretical minimum thermal motion.'
  },
  {
    id: 'em-5',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 2,
    format: 'mc',
    stem: 'If you roll a fair six-sided die twice, what is the probability of rolling a 6 BOTH times?',
    choices: { W: '1/6', X: '1/12', Y: '1/36', Z: '2/6' },
    answer: 'Y',
    hint: 'The two rolls are independent—multiply their individual probabilities!',
    explanation: 'Each roll has a 1/6 chance of landing on 6. For independent events, P(A and B) = P(A) × P(B) = (1/6) × (1/6) = 1/36.',
    buzzwords: ['fair die twice', 'probability', 'both times'],
    strategy: '"AND" for independent events means MULTIPLY; "OR" for mutually exclusive events means ADD!',
    formula: 'P(6 and 6) = (1/6) × (1/6) = 1/36',
    takeaway: 'Never add probabilities when asking for two independent events to BOTH happen.'
  },
  {
    id: 'em-6',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 2,
    format: 'sa',
    stem: 'Solve for x: 3x − 7 = 14.',
    answer: '7',
    accept: ['7', 'x=7', 'x = 7', 'seven'],
    hint: 'Add 7 to both sides first, then divide by 3.',
    explanation: 'Adding 7 to both sides gives 3x = 21. Dividing by 3 gives x = 7.',
    buzzwords: ['solve for x', 'linear equation'],
    strategy: 'Undo operations in reverse order of operations: clear addition/subtraction first, then multiplication/division.',
    formula: '3x = 14 + 7 = 21  ⇒  x = 7',
    takeaway: 'Always plug your answer back in quickly to check: 3(7) − 7 = 21 − 7 = 14 ✓.'
  },
  {
    id: 'em-7',
    subject: 'energy',
    topic: 'energy-math',
    difficulty: 3,
    format: 'sa',
    stem: 'What is the area, in square centimeters, of a circle with a diameter of 10 centimeters? Leave your answer in terms of pi.',
    answer: '25π',
    accept: ['25pi', '25 pi', '25π', '25 π', '25pi cm^2', '25π cm²'],
    hint: 'Careful! The question gave DIAMETER (10), so find the RADIUS first!',
    explanation: 'Radius r = diameter / 2 = 10 / 2 = 5 cm. Area = π r² = π (5)² = 25π cm².',
    buzzwords: ['area of a circle', 'diameter', 'in terms of pi'],
    strategy: 'Classic NSB trap: always circle the word "diameter" vs. "radius" mentally before squaring!',
    formula: 'r = d/2 = 5  ⇒  A = π r² = 25π',
    takeaway: 'Halve the diameter to get the radius before using A = πr².'
  }
);
