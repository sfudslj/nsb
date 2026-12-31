/* =========================================================
   BowlLab Content Module: Physical Science (Deep Focus)
   6 Topics, 6 Rich Lessons (5 Interactive Labs), 56 Questions
   ========================================================= */

window.BOWLLAB_DATA = window.BOWLLAB_DATA || {
  subjects: {},
  topics: {},
  lessons: {},
  questions: []
};

window.BOWLLAB_DATA.subjects.physical = {
  id: 'physical',
  name: 'Physical Science',
  shortName: 'Physical',
  icon: '⚛',
  depth: 'deep',
  depthLabel: 'Deep Focus • Physics & Chem',
  description: 'Comprehensive Middle School NSB mastery: Newton\'s laws, energy, circuits, waves, optics, atoms, periodic trends, bonding, and reactions.',
  defaultSelected: true,
  weight: 1.5
};

Object.assign(window.BOWLLAB_DATA.topics, {
  'phys-forces': {
    id: 'phys-forces',
    subject: 'physical',
    name: 'Forces, Motion & Newton\'s Laws',
    shortName: 'Forces & Motion',
    hasLab: true,
    labId: 'lab-newton'
  },
  'phys-energy': {
    id: 'phys-energy',
    subject: 'physical',
    name: 'Work, Energy & Simple Machines',
    shortName: 'Energy & Work',
    hasLab: false
  },
  'phys-electricity': {
    id: 'phys-electricity',
    subject: 'physical',
    name: 'Electricity, Circuits & Magnetism',
    shortName: 'Electricity & Mag',
    hasLab: true,
    labId: 'lab-circuit'
  },
  'phys-waves': {
    id: 'phys-waves',
    subject: 'physical',
    name: 'Waves, Sound & Optics',
    shortName: 'Waves & Optics',
    hasLab: true,
    labId: 'lab-wave'
  },
  'phys-atoms': {
    id: 'phys-atoms',
    subject: 'physical',
    name: 'Atomic Structure & Periodic Table',
    shortName: 'Atoms & Periodic',
    hasLab: true,
    labId: 'lab-atom'
  },
  'phys-chem': {
    id: 'phys-chem',
    subject: 'physical',
    name: 'Matter, Bonding, Reactions & pH',
    shortName: 'Chem Reactions & pH',
    hasLab: true,
    labId: 'lab-ph'
  }
});

Object.assign(window.BOWLLAB_DATA.lessons, {
  'phys-forces': {
    topicId: 'phys-forces',
    title: 'Forces, Motion & Newton\'s Laws',
    subtitle: 'Kinematics, inertia, F = ma, action-reaction, friction, and gravity — the #1 most tested MS Physics topic.',
    labId: 'lab-newton',
    concepts: [
      {
        title: 'Scalars vs. Vectors',
        body: 'Distance and speed are scalars (magnitude only). Displacement, velocity, acceleration, and force are vectors (magnitude AND direction). Moving in a circle at constant speed still has acceleration because direction changes!',
        formula: 'v = d / t   |   a = (v_f - v_i) / t'
      },
      {
        title: 'Newton\'s 1st Law (Inertia)',
        body: 'An object keeps its current velocity unless acted on by a nonzero net force. Inertia depends ONLY on mass—not on speed or gravity.',
        formula: 'ΣF = 0  ⇔  a = 0 (constant velocity)'
      },
      {
        title: 'Newton\'s 2nd Law',
        body: 'Acceleration is directly proportional to net force and inversely proportional to mass. 1 Newton (N) equals 1 kg·m/s².',
        formula: 'F_net = m · a   |   Weight W = m · g (g ≈ 9.8 m/s²)'
      },
      {
        title: 'Newton\'s 3rd Law & Momentum',
        body: 'Forces come in equal-and-opposite pairs acting on TWO DIFFERENT objects. Total momentum is conserved in closed collisions.',
        formula: 'F_AB = -F_BA   |   p = m · v'
      }
    ],
    buzzwords: [
      { cue: '"resists a change in motion" / depends only on mass', answer: 'Inertia (Newton\'s 1st Law)' },
      { cue: '"constant speed in a circular path"', answer: 'Centripetal acceleration (velocity IS changing!)' },
      { cue: '"kilogram meters per second squared"', answer: 'Newton (unit of force)' },
      { cue: '"area under a velocity-time graph"', answer: 'Displacement' },
      { cue: '"slope of a velocity-time graph"', answer: 'Acceleration' }
    ],
    quickCheck: {
      question: 'A 4 kg skateboard experiences a net forward force of 12 N. What is its acceleration?',
      choices: ['W) 0.33 m/s²', 'X) 3 m/s²', 'Y) 16 m/s²', 'Z) 48 m/s²'],
      correctIndex: 1,
      feedback: 'Using a = F_net / m = 12 N / 4 kg = 3 m/s².'
    }
  },

  'phys-energy': {
    topicId: 'phys-energy',
    title: 'Work, Energy & Simple Machines',
    subtitle: 'Mechanical energy conservation, power, and why simple machines trade force for distance.',
    concepts: [
      {
        title: 'Work & Power',
        body: 'Work is only done when a force causes displacement in the direction of the force. Carrying a box horizontally at constant height does ZERO gravitational work! Power is how fast work is done.',
        formula: 'W = F · d   (Joules)   |   P = W / t   (Watts = J/s)'
      },
      {
        title: 'Kinetic vs. Potential Energy',
        body: 'Kinetic energy grows with the SQUARE of speed (doubling speed quadruples KE!). Gravitational potential energy depends on mass, gravity, and height.',
        formula: 'KE = ½ m v²   |   PE = m g h'
      },
      {
        title: 'Conservation of Energy',
        body: 'Without friction, total mechanical energy (KE + PE) stays constant. At the bottom of a pendulum swing, PE is minimum and KE is maximum.',
        formula: 'KE_i + PE_i = KE_f + PE_f'
      },
      {
        title: 'Simple Machines & Efficiency',
        body: 'Levers, pulleys, inclined planes, wedges, screws, and wheels & axles multiply force by increasing distance—they NEVER multiply total work output.',
        formula: 'IMA = d_in / d_out   |   Efficiency = (W_out / W_in) × 100%'
      }
    ],
    buzzwords: [
      { cue: '"force times distance" / "Newton-meter"', answer: 'Joule (Work / Energy)' },
      { cue: '"rate of doing work" / "Joules per second"', answer: 'Power (Watt)' },
      { cue: '"fulcrum between effort and load"', answer: 'First-class lever (e.g., seesaw, crowbar)' },
      { cue: '"load between fulcrum and effort"', answer: 'Second-class lever (e.g., wheelbarrow, nutcracker)' },
      { cue: '"speed is doubled, kinetic energy..."', answer: 'Quadruples (×4)' }
    ],
    quickCheck: {
      question: 'If you double the velocity of a rolling bowling ball without changing its mass, what happens to its kinetic energy?',
      choices: ['W) Doubles', 'X) Triples', 'Y) Quadruples', 'Z) Stays the same'],
      correctIndex: 2,
      feedback: 'Because KE = ½mv², multiplying v by 2 multiplies KE by 2² = 4 (quadruples).'
    }
  },

  'phys-electricity': {
    topicId: 'phys-electricity',
    title: 'Electricity, Circuits & Magnetism',
    subtitle: 'Ohm\'s Law, series vs. parallel circuits, electric power, and electromagnetism.',
    labId: 'lab-circuit',
    concepts: [
      {
        title: 'Voltage, Current & Resistance',
        body: 'Voltage (V, volts) is electric "push" (energy per charge). Current (I, amperes) is flow rate of charge (Coulombs/second). Resistance (R, ohms Ω) opposes current flow.',
        formula: 'V = I · R   (Ohm\'s Law)   |   P = I · V'
      },
      {
        title: 'Series Circuits',
        body: 'One single path for current. Current is the SAME everywhere, voltages add up, and total resistance INCREASES as you add resistors. If one bulb burns out, all go out.',
        formula: 'R_total = R₁ + R₂ + ...   |   I_total = I₁ = I₂'
      },
      {
        title: 'Parallel Circuits',
        body: 'Multiple branches. Voltage is the SAME across every branch, currents split and add up, and adding another branch actually DECREASES total resistance!',
        formula: '1 / R_total = 1/R₁ + 1/R₂ + ...   |   V_total = V₁ = V₂'
      },
      {
        title: 'Magnetism & Induction',
        body: 'Moving electric charges create magnetic fields (electromagnets). Changing magnetic fields induce electric current (Faraday\'s Law—how generators work!).',
        formula: 'Motor: Electrical → Mechanical  |  Generator: Mechanical → Electrical'
      }
    ],
    buzzwords: [
      { cue: '"Coulombs per second" / flow of charge', answer: 'Ampere (Current, I)' },
      { cue: '"adding a resistor decreases total resistance"', answer: 'Parallel circuit' },
      { cue: '"coiled wire carrying current around an iron core"', answer: 'Electromagnet / Solenoid' },
      { cue: '"converts mechanical energy to electrical energy"', answer: 'Generator (via electromagnetic induction)' },
      { cue: '"unit of electrical resistance"', answer: 'Ohm (Ω)' }
    ],
    quickCheck: {
      question: 'Two identical 6 Ω resistors are connected in PARALLEL. What is their combined equivalent resistance?',
      choices: ['W) 12 Ω', 'X) 6 Ω', 'Y) 3 Ω', 'Z) 1.5 Ω'],
      correctIndex: 2,
      feedback: '1/R_total = 1/6 + 1/6 = 2/6 = 1/3, so R_total = 3 Ω. Parallel resistance is ALWAYS smaller than the smallest branch!'
    }
  },

  'phys-waves': {
    topicId: 'phys-waves',
    title: 'Waves, Sound & Optics',
    subtitle: 'Wave equation, transverse vs. longitudinal waves, Doppler effect, electromagnetic spectrum, lenses, and mirrors.',
    labId: 'lab-wave',
    concepts: [
      {
        title: 'Wave Anatomy & Wave Speed',
        body: 'Wavelength (λ) is crest-to-crest distance. Frequency (f, in Hertz) is waves per second. Amplitude determines energy (loudness in sound, brightness in light).',
        formula: 'v = f · λ   |   T = 1 / f'
      },
      {
        title: 'Transverse vs. Longitudinal',
        body: 'Transverse waves vibrate perpendicular to travel (light, ocean waves). Longitudinal waves vibrate parallel via compressions & rarefactions (SOUND!). Sound needs a medium and travels fastest in solids.',
        formula: 'Speed of sound: Solids > Liquids > Gases (0 in vacuum)'
      },
      {
        title: 'Electromagnetic Spectrum',
        body: 'All EM waves travel at c ≈ 3.0 × 10⁸ m/s in a vacuum! From longest wavelength (lowest energy) to shortest wavelength (highest energy): Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma.',
        formula: 'R - M - I - V - U - X - G  (Energy ↑, Frequency ↑, λ ↓)'
      },
      {
        title: 'Reflection, Refraction & Lenses',
        body: 'Reflection: angle of incidence = angle of reflection. Refraction bends light when speed changes in a new medium. Convex lenses converge light; concave lenses diverge light.',
        formula: 'Convex lens = Converging  |  Concave lens = Diverging'
      }
    ],
    buzzwords: [
      { cue: '"compressions and rarefactions"', answer: 'Longitudinal wave (e.g., Sound)' },
      { cue: '"apparent pitch rises as ambulance approaches"', answer: 'Doppler Effect' },
      { cue: '"bending of light as it enters water/glass"', answer: 'Refraction' },
      { cue: '"bending of waves around a barrier or slit"', answer: 'Diffraction' },
      { cue: '"highest frequency electromagnetic wave"', answer: 'Gamma rays' }
    ],
    quickCheck: {
      question: 'A wave has a frequency of 5 Hz and a wavelength of 4 meters. What is its speed?',
      choices: ['W) 0.8 m/s', 'X) 1.25 m/s', 'Y) 9 m/s', 'Z) 20 m/s'],
      correctIndex: 3,
      feedback: 'Use v = f × λ = 5 Hz × 4 m = 20 m/s.'
    }
  },

  'phys-atoms': {
    topicId: 'phys-atoms',
    title: 'Atomic Structure & Periodic Table',
    subtitle: 'Protons, neutrons, electrons, isotopes, ions, valence shells, and periodic table families.',
    labId: 'lab-atom',
    concepts: [
      {
        title: 'Subatomic Particles',
        body: 'Protons (+1, mass ≈ 1 amu) and neutrons (0, mass ≈ 1 amu) sit in the dense nucleus. Electrons (-1, tiny mass) orbit in energy shells. Atomic number (Z) = protons and defines the element!',
        formula: 'Atomic # = Protons   |   Mass # = Protons + Neutrons'
      },
      {
        title: 'Isotopes vs. Ions',
        body: 'Isotopes have the SAME protons but DIFFERENT neutrons (e.g., Carbon-12 vs. Carbon-14). Ions have gained or lost ELECTRONS: Cations are positive (lost e⁻), Anions are negative (gained e⁻).',
        formula: 'Charge = Protons - Electrons'
      },
      {
        title: 'Periodic Table Families',
        body: 'Columns (Groups) share the same valence electrons and similar reactivity! Group 1 = Alkali metals (most reactive metals), Group 2 = Alkaline earth, Group 17 = Halogens (most reactive nonmetals), Group 18 = Noble gases (inert, full octet).',
        formula: 'Periods = rows (# of shells)  |  Groups = columns (valence e⁻)'
      },
      {
        title: 'Periodic Trends',
        body: 'Atomic radius INCREASES down a group and to the LEFT. Electronegativity and ionization energy INCREASE up a group and to the RIGHT (Fluorine is the most electronegative element!).',
        formula: 'Most electronegative: Fluorine (F)  |  Largest radius: Francium (Fr)'
      }
    ],
    buzzwords: [
      { cue: '"same atomic number, different mass number"', answer: 'Isotopes' },
      { cue: '"positively charged ion"', answer: 'Cation' },
      { cue: '"Group 18 / full outer shell / unreactive"', answer: 'Noble Gases' },
      { cue: '"Group 17 / salt-formers"', answer: 'Halogens' },
      { cue: '"outermost electrons involved in bonding"', answer: 'Valence electrons' }
    ],
    quickCheck: {
      question: 'An atom of Oxygen-18 (atomic number 8) has a charge of -2. How many protons, neutrons, and electrons does it have?',
      choices: ['W) 8 p, 8 n, 10 e', 'X) 8 p, 10 n, 10 e', 'Y) 10 p, 8 n, 8 e', 'Z) 8 p, 10 n, 6 e'],
      correctIndex: 1,
      feedback: 'Protons = Z = 8. Neutrons = 18 - 8 = 10. A -2 charge means 2 extra electrons: 8 + 2 = 10 electrons.'
    }
  },

  'phys-chem': {
    topicId: 'phys-chem',
    title: 'Matter, Bonding, Reactions & pH',
    subtitle: 'Phase changes, gas laws, ionic vs. covalent bonds, balancing equations, and the pH scale.',
    labId: 'lab-ph',
    concepts: [
      {
        title: 'States of Matter & Phase Changes',
        body: 'Solid → Gas directly is sublimation (dry ice). Gas → Solid is deposition (frost). During a phase change (like melting or boiling), TEMPERATURE STAYS CONSTANT while heat breaks intermolecular forces!',
        formula: 'Density: D = m / V   |   Boyle\'s Law: P₁V₁ = P₂V₂ (const T)'
      },
      {
        title: 'Ionic vs. Covalent Bonds',
        body: 'Ionic bonds TRANSFER electrons, typically between a metal and a nonmetal (e.g., NaCl). Covalent bonds SHARE electrons between nonmetals (e.g., H₂O, CO₂).',
        formula: 'Metal + Nonmetal → Ionic   |   Nonmetal + Nonmetal → Covalent'
      },
      {
        title: 'Chemical Reactions & Conservation',
        body: 'Lavoisier\'s Law of Conservation of Mass: atoms are neither created nor destroyed—coefficients must balance both sides. Exothermic releases heat (feels warm); Endothermic absorbs heat (feels cold).',
        formula: 'Acid + Base → Salt + Water (Neutralization)'
      },
      {
        title: 'Acids, Bases & the pH Scale',
        body: 'pH runs 0–14 (logarithmic: each 1-unit step is a 10× change in H⁺ concentration!). pH < 7 is acidic (H⁺ donors, sour, turns blue litmus red). pH = 7 is neutral. pH > 7 is basic (OH⁻, slippery, turns red litmus blue).',
        formula: 'pH 3 has 100× more H⁺ than pH 5'
      }
    ],
    buzzwords: [
      { cue: '"solid directly to gas" / dry ice', answer: 'Sublimation' },
      { cue: '"pressure and volume are inversely proportional"', answer: 'Boyle\'s Law' },
      { cue: '"volume and Kelvin temperature are directly proportional"', answer: 'Charles\'s Law' },
      { cue: '"reaction that absorbs heat from surroundings"', answer: 'Endothermic' },
      { cue: '"substances that speed up a reaction without being consumed"', answer: 'Catalyst' }
    ],
    quickCheck: {
      question: 'How many times more acidic (higher H⁺ concentration) is a solution with pH 2 compared to a solution with pH 5?',
      choices: ['W) 3 times', 'X) 30 times', 'Y) 100 times', 'Z) 1,000 times'],
      correctIndex: 3,
      feedback: 'The pH scale is base-10 logarithmic: a difference of 5 - 2 = 3 units equals 10³ = 1,000 times more H⁺ ions.'
    }
  }
});

/* ==================== PHYSICAL SCIENCE QUESTION BANK (56 Questions) ==================== */
window.BOWLLAB_DATA.questions.push(
  // ---------- FORCES & MOTION (10 Questions) ----------
  {
    id: 'pf-1',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 1,
    format: 'mc',
    stem: 'Which of the following physical quantities is a vector rather than a scalar?',
    choices: { W: 'Mass', X: 'Temperature', Y: 'Velocity', Z: 'Speed' },
    answer: 'Y',
    hint: 'A vector must have both a size (magnitude) and a direction.',
    explanation: 'Velocity specifies both speed and direction (for example, 15 m/s north), making it a vector. Mass, temperature, and speed only have magnitude, so they are scalars.',
    buzzwords: ['vector', 'scalar', 'magnitude and direction'],
    strategy: 'In NSB, pair up common scalar/vector twins: distance vs. displacement, speed vs. velocity, mass vs. weight.',
    formula: 'Vector = Magnitude + Direction',
    takeaway: 'Velocity, acceleration, force, displacement, and momentum are all vectors.'
  },
  {
    id: 'pf-2',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 1,
    format: 'sa',
    stem: 'According to Newton\'s Second Law, what net force in newtons is required to accelerate a 6-kilogram sled at 4 meters per second squared?',
    answer: '24 N',
    accept: ['24', '24 n', '24 newtons', '24 newton'],
    hint: 'Multiply mass (in kg) by acceleration (in m/s²).',
    explanation: 'Newton\'s Second Law states F = m × a. Multiplying 6 kg by 4 m/s² gives 24 kg·m/s², which is 24 newtons.',
    buzzwords: ['Newton\'s Second Law', 'net force', 'accelerate'],
    strategy: 'Check that mass is in kilograms and acceleration in m/s² before multiplying—no conversions needed here!',
    formula: 'F = m · a = 6 kg × 4 m/s² = 24 N',
    takeaway: '1 Newton is the force needed to accelerate 1 kg at 1 m/s².'
  },
  {
    id: 'pf-3',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 1,
    format: 'mc',
    stem: 'When a car suddenly brakes, passengers lurch forward. Which property of matter best explains why passengers continue moving forward?',
    choices: { W: 'Friction', X: 'Inertia', Y: 'Centripetal force', Z: 'Buoyancy' },
    answer: 'X',
    hint: 'Think of Newton\'s First Law of Motion.',
    explanation: 'Inertia is an object\'s tendency to resist any change in its state of motion. When the car stops, your body tends to keep moving at the car\'s previous velocity until the seatbelt exerts an unbalanced force on you.',
    buzzwords: ['suddenly brakes', 'continue moving', 'resist change in motion'],
    strategy: 'Whenever a question describes something "keeping its motion" or "resisting acceleration," buzz Inertia immediately.',
    formula: 'Newton\'s 1st Law: Law of Inertia',
    takeaway: 'Inertia is not a force—it is a property of mass.'
  },
  {
    id: 'pf-4',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 2,
    format: 'mc',
    stem: 'A satellite orbits Earth in a perfect circle at a constant speed of 7,500 meters per second. Which statement about the satellite\'s motion is TRUE?',
    choices: {
      W: 'Its velocity is constant and its acceleration is zero',
      X: 'Its velocity is changing because its direction is changing',
      Y: 'No net force acts on the satellite',
      Z: 'Its momentum is constant in both magnitude and direction'
    },
    answer: 'X',
    hint: 'Remember that velocity includes direction, and circular motion constantly changes direction.',
    explanation: 'Even though speed is constant, the satellite\'s direction changes at every instant. Because velocity is a vector, a change in direction means the satellite is continuously accelerating toward Earth\'s center (centripetal acceleration), driven by gravity.',
    buzzwords: ['constant speed', 'circle', 'orbit', 'velocity vs speed'],
    strategy: 'Classic NSB trap! "Constant speed in a circle" ALWAYS means nonzero centripetal acceleration toward the center.',
    formula: 'a_c = v² / r  (directed toward center)',
    takeaway: 'Changing direction = changing velocity = acceleration = nonzero net force.'
  },
  {
    id: 'pf-5',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 2,
    format: 'sa',
    stem: 'On a velocity-versus-time graph of a sprinter moving in a straight line, what physical quantity is represented by the slope of the line?',
    answer: 'Acceleration',
    accept: ['acceleration', 'average acceleration', 'instantaneous acceleration'],
    hint: 'Slope is rise over run: Δv / Δt.',
    explanation: 'The slope of a velocity-time graph is Δv / Δt, which is the definition of acceleration. (Bonus tip: the area under a velocity-time graph gives displacement!)',
    buzzwords: ['velocity-versus-time graph', 'slope'],
    strategy: 'Memorize the graph ladder: Position →(slope)→ Velocity →(slope)→ Acceleration. Go backward using Area!',
    formula: 'Slope of v-t graph = Δv / Δt = a',
    takeaway: 'Slope of d-t is velocity; slope of v-t is acceleration; area under v-t is displacement.'
  },
  {
    id: 'pf-6',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 2,
    format: 'mc',
    stem: 'An astronaut has a mass of 60 kilograms on Earth. On the Moon, where gravity is roughly one-sixth of Earth\'s, what are the astronaut\'s approximate mass and weight?',
    choices: {
      W: 'Mass 10 kg, Weight 98 N',
      X: 'Mass 60 kg, Weight 98 N',
      Y: 'Mass 60 kg, Weight 588 N',
      Z: 'Mass 10 kg, Weight 588 N'
    },
    answer: 'X',
    hint: 'Does moving to the Moon change the amount of matter in your body, or only the gravitational pull on it?',
    explanation: 'Mass does not depend on location, so it stays 60 kg! On Earth, weight = 60 × 9.8 = 588 N. On the Moon (1/6 gravity), weight = 588 / 6 = 98 N.',
    buzzwords: ['mass vs weight', 'Moon', 'one-sixth gravity'],
    strategy: 'Immediately eliminate any choice where mass changes on another planet!',
    formula: 'Weight W = m · g   (Mass is invariant)',
    takeaway: 'Mass (kg) stays constant everywhere; Weight (N) changes with local gravity.'
  },
  {
    id: 'pf-7',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 2,
    format: 'sa',
    stem: 'A 10-kilogram wagon is pushed east with a force of 35 newtons while friction pushes west with a force of 15 newtons. What is the magnitude of the wagon\'s acceleration in meters per second squared?',
    answer: '2 m/s²',
    accept: ['2', '2 m/s^2', '2 m/s2', '2 meters per second squared'],
    hint: 'First subtract opposing forces to find the net force, then divide by mass.',
    explanation: 'Net force = 35 N east − 15 N west = 20 N east. Dividing by the 10 kg mass gives a = 20 / 10 = 2 m/s².',
    buzzwords: ['pushed', 'friction', 'net force', 'acceleration'],
    strategy: 'Never plug just the applied force into F = ma when friction is mentioned—always compute F_net first.',
    formula: 'a = (F_applied - F_friction) / m = (35 - 15) / 10 = 2 m/s²',
    takeaway: 'Newton\'s Second Law always uses NET force, not a single individual force.'
  },
  {
    id: 'pf-8',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 3,
    format: 'mc',
    stem: 'A heavy truck collides head-on with a small mosquito on a highway. During the impact, how does the magnitude of the force the truck exerts on the mosquito compare to the force the mosquito exerts on the truck?',
    choices: {
      W: 'The truck exerts a much larger force on the mosquito',
      X: 'The mosquito exerts a slightly larger force because it stops faster',
      Y: 'The two forces are exactly equal in magnitude',
      Z: 'The mosquito exerts zero force on the truck'
    },
    answer: 'Y',
    hint: 'Apply Newton\'s Third Law strictly—don\'t confuse force with acceleration!',
    explanation: 'By Newton\'s Third Law, action-reaction forces are ALWAYS equal in magnitude and opposite in direction! The mosquito suffers a massive acceleration only because its mass is tiny (a = F/m), not because the force on it is larger.',
    buzzwords: ['collides', 'force A exerts on B', 'Newton\'s Third Law'],
    strategy: 'Favorite Nationals trick question! Equal forces, vastly different accelerations due to different masses.',
    formula: '|F_truck on bug| = |F_bug on truck|',
    takeaway: 'In ANY interaction between two objects, the forces they exert on each other are always equal and opposite.'
  },
  {
    id: 'pf-9',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 3,
    format: 'sa',
    stem: 'Starting from rest, a marble rolls down a ramp with a constant acceleration of 2 meters per second squared. How many meters does it travel in 5 seconds?',
    answer: '25 m',
    accept: ['25', '25 m', '25 meters', '25 meter'],
    hint: 'Use the kinematics distance formula for starting from rest: d = ½ a t².',
    explanation: 'Because initial velocity is zero, d = ½ a t² = ½ × 2 × (5)² = 1 × 25 = 25 meters.',
    buzzwords: ['starting from rest', 'constant acceleration', 'how far'],
    strategy: 'For any object starting from rest, memorize d = ½ a t²—it solves free-fall and ramp problems in 2 seconds!',
    formula: 'd = v_i t + ½ a t² = ½ (2)(5²) = 25 m',
    takeaway: 'Under constant acceleration from rest, distance grows with the square of time.'
  },
  {
    id: 'pf-10',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 3,
    format: 'sa',
    stem: 'A 3-kilogram bowling ball moving at 4 meters per second collides with and sticks to a stationary 1-kilogram ball on a frictionless track. What is their combined speed in meters per second after the collision?',
    answer: '3 m/s',
    accept: ['3', '3 m/s', '3 meters per second'],
    hint: 'Total momentum before the collision equals total momentum after: m₁v₁ = (m₁ + m₂)v_f.',
    explanation: 'Initial momentum = 3 kg × 4 m/s + 1 kg × 0 = 12 kg·m/s. Combined mass = 3 + 1 = 4 kg. Final speed = 12 / 4 = 3 m/s.',
    buzzwords: ['collides and sticks', 'frictionless', 'combined speed', 'inelastic'],
    strategy: '"Collides and sticks" = completely inelastic collision. Always conserve total momentum p = mv!',
    formula: 'm₁v₁ = (m₁ + m₂)v_f  ⇒  12 = 4 v_f  ⇒  v_f = 3 m/s',
    takeaway: 'Momentum is conserved in all closed collisions; kinetic energy is only conserved in elastic collisions.'
  },

  // ---------- WORK, ENERGY & SIMPLE MACHINES (9 Questions) ----------
  {
    id: 'pe-1',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 1,
    format: 'mc',
    stem: 'What is the SI unit of both work and energy?',
    choices: { W: 'Watt', X: 'Newton', Y: 'Joule', Z: 'Pascal' },
    answer: 'Y',
    hint: 'One unit equals one newton-meter (N·m).',
    explanation: 'The Joule (J) is the SI unit of work and all forms of energy. A Watt is J/s (power), a Newton is force, and a Pascal is pressure (N/m²).',
    buzzwords: ['SI unit', 'work and energy', 'newton-meter'],
    strategy: 'Keep the four mechanics SI units crisp: Force = N, Energy/Work = J, Power = W, Pressure = Pa.',
    formula: '1 Joule = 1 N · m = 1 kg · m² / s²',
    takeaway: 'Work is a transfer of energy, so work and energy share the exact same unit: the Joule.'
  },
  {
    id: 'pe-2',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 1,
    format: 'sa',
    stem: 'How much kinetic energy, in joules, does a 2-kilogram toy car have when moving at 5 meters per second?',
    answer: '25 J',
    accept: ['25', '25 j', '25 joules', '25 joule'],
    hint: 'Use KE = ½ m v²—remember to square the speed!',
    explanation: 'KE = ½ × 2 kg × (5 m/s)² = 1 × 25 = 25 joules.',
    buzzwords: ['kinetic energy', 'moving at'],
    strategy: 'When mass is 2 kg, the ½ and the 2 cancel cleanly, leaving KE = v²!',
    formula: 'KE = ½ m v² = ½ (2)(5²) = 25 J',
    takeaway: 'Speed has a much bigger impact on kinetic energy than mass because speed is squared.'
  },
  {
    id: 'pe-3',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 1,
    format: 'mc',
    stem: 'A student lifts a backpack straight up onto a desk, then holds it motionless above the floor for 30 seconds. During the 30 seconds while holding it still, how much mechanical work is the student doing on the backpack?',
    choices: { W: 'Zero joules', X: 'Equal to the backpack\'s weight times 30', Y: 'Equal to its potential energy', Z: 'Infinite work' },
    answer: 'W',
    hint: 'Work requires a force AND a displacement (d > 0).',
    explanation: 'Mechanical work is W = F · d. While holding the backpack motionless, displacement d = 0, so zero mechanical work is done on the backpack—even though your muscles feel tired!',
    buzzwords: ['holds motionless', 'carries horizontally', 'how much work'],
    strategy: 'If displacement is zero OR perpendicular to the force, mechanical work is ZERO!',
    formula: 'W = F · d · cos(θ)  ⇒  if d = 0, W = 0',
    takeaway: 'No movement in the direction of force means zero physics work.'
  },
  {
    id: 'pe-4',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 2,
    format: 'mc',
    stem: 'A wheelbarrow has its wheel (fulcrum) at the front, the load in the middle bucket, and the handles (effort) at the back. What class of lever is a wheelbarrow?',
    choices: { W: 'First-class lever', X: 'Second-class lever', Y: 'Third-class lever', Z: 'Inclined plane' },
    answer: 'X',
    hint: 'Remember "FLE 1-2-3": what is in the middle determines the class (Fulcrum = 1, Load = 2, Effort = 3).',
    explanation: 'Using the FLE 1-2-3 mnemonic, a lever with the Load in the middle (like a wheelbarrow or nutcracker) is a second-class lever. It always gives a mechanical advantage greater than 1.',
    buzzwords: ['load in the middle', 'wheelbarrow', 'class of lever'],
    strategy: 'Memorize "FLE 1-2-3" (1st: Fulcrum middle, 2nd: Load middle, 3rd: Effort middle like tweezers/baseball bat).',
    formula: '1st = F middle | 2nd = L middle | 3rd = E middle',
    takeaway: 'Second-class levers always multiply force (MA > 1); third-class levers multiply speed/distance.'
  },
  {
    id: 'pe-5',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 2,
    format: 'sa',
    stem: 'A crane does 1,200 joules of work lifting a steel beam in 4 seconds. What is the crane\'s power output in watts?',
    answer: '300 W',
    accept: ['300', '300 w', '300 watts', '300 watt'],
    hint: 'Power equals work divided by time.',
    explanation: 'Power P = W / t = 1,200 J / 4 s = 300 watts.',
    buzzwords: ['work', 'seconds', 'power output', 'watts'],
    strategy: 'Power is ALWAYS energy or work divided by time in seconds.',
    formula: 'P = W / t = 1200 J / 4 s = 300 W',
    takeaway: '1 Watt = 1 Joule per second.'
  },
  {
    id: 'pe-6',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 2,
    format: 'mc',
    stem: 'A swinging pendulum is released from its highest point on the left. Assuming no air resistance, at which point in its swing is its kinetic energy at a maximum?',
    choices: {
      W: 'At its highest point on the left',
      X: 'Halfway down the left side',
      Y: 'At the very bottom of the arc',
      Z: 'At its highest point on the right'
    },
    answer: 'Y',
    hint: 'When gravitational potential energy is lowest, where has that energy gone?',
    explanation: 'By conservation of mechanical energy (KE + PE = constant), when height h reaches its minimum at the bottom of the swing, PE is minimized and KE (and speed) reaches its maximum.',
    buzzwords: ['pendulum', 'maximum kinetic energy', 'no air resistance'],
    strategy: 'At highest point: PE = max, KE = 0. At lowest point: PE = min, KE = max.',
    formula: 'PE_top = KE_bottom',
    takeaway: 'Energy continuously transforms between potential and kinetic without disappearing.'
  },
  {
    id: 'pe-7',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 2,
    format: 'sa',
    stem: 'A frictionless ramp is 6 meters long and raises a crate to a vertical height of 2 meters. What is the ideal mechanical advantage (IMA) of this inclined plane?',
    answer: '3',
    accept: ['3', '3.0', '3:1'],
    hint: 'For an inclined plane, IMA = length of ramp / height of ramp.',
    explanation: 'Ideal mechanical advantage of an inclined plane is input distance divided by output distance: 6 m / 2 m = 3. You push with 1/3 the force over 3 times the distance!',
    buzzwords: ['ramp', 'inclined plane', 'ideal mechanical advantage'],
    strategy: 'IMA of a ramp is always Length / Height (and is always ≥ 1).',
    formula: 'IMA = L / h = 6 / 2 = 3',
    takeaway: 'Simple machines never reduce total work—they make force smaller by spreading it over a longer distance.'
  },
  {
    id: 'pe-8',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 3,
    format: 'sa',
    stem: 'Using g = 10 meters per second squared and ignoring air resistance, a 1-kilogram rock is dropped from a height of 20 meters. What is its speed in meters per second just before hitting the ground?',
    answer: '20 m/s',
    accept: ['20', '20 m/s', '20 meters per second'],
    hint: 'Set PE = KE: mgh = ½mv². Notice mass cancels out!',
    explanation: 'Setting mgh = ½mv² gives v = √(2gh). Plugging in g = 10 and h = 20 gives v = √(2 × 10 × 20) = √400 = 20 m/s.',
    buzzwords: ['dropped from height', 'ignoring air resistance', 'speed just before hitting'],
    strategy: 'Memorize v = √(2gh)! Notice mass cancels—a 1 kg rock and a 100 kg boulder hit at the exact same speed.',
    formula: 'v = √(2 g h) = √(2 × 10 × 20) = 20 m/s',
    takeaway: 'Conservation of energy lets you find impact speed without ever solving for fall time.'
  },
  {
    id: 'pe-9',
    subject: 'physical',
    topic: 'phys-energy',
    difficulty: 3,
    format: 'mc',
    stem: 'An electric motor uses 500 joules of electrical energy to lift a weight, performing 400 joules of useful gravitational work. What is the motor\'s efficiency?',
    choices: { W: '20%', X: '75%', Y: '80%', Z: '125%' },
    answer: 'Y',
    hint: 'Efficiency = (useful work output / total energy input) × 100%. Efficiency can never exceed 100%.',
    explanation: 'Efficiency = (400 J / 500 J) × 100% = 0.80 × 100% = 80%. The remaining 100 J is dissipated primarily as thermal energy (heat) and sound.',
    buzzwords: ['useful work', 'efficiency', 'input energy'],
    strategy: 'Put the SMALLER number (useful output) on top and the LARGER number (total input) on the bottom—real machines are always < 100%.',
    formula: 'Efficiency = (W_out / W_in) × 100% = 400/500 = 80%',
    takeaway: 'Friction and resistance always convert some input energy into waste heat, keeping efficiency below 100%.'
  },

  // ---------- ELECTRICITY, CIRCUITS & MAGNETISM (10 Questions) ----------
  {
    id: 'pel-1',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 1,
    format: 'sa',
    stem: 'According to Ohm\'s Law, how much current in amperes flows through a 4-ohm resistor connected across a 12-volt battery?',
    answer: '3 A',
    accept: ['3', '3 a', '3 amps', '3 amp', '3 amperes', '3 ampere'],
    hint: 'Rearrange V = I × R to solve for I = V / R.',
    explanation: 'By Ohm\'s Law, I = V / R = 12 V / 4 Ω = 3 amperes.',
    buzzwords: ['Ohm\'s Law', 'current', 'resistor', 'volts'],
    strategy: 'Draw the VIR triangle mentally: V on top, I and R on the bottom.',
    formula: 'I = V / R = 12 V / 4 Ω = 3 A',
    takeaway: 'Higher voltage pushes more current; higher resistance restricts current.'
  },
  {
    id: 'pel-2',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 1,
    format: 'mc',
    stem: 'In a string of holiday lights wired in SERIES, what happens if one bulb burns out and opens the circuit?',
    choices: {
      W: 'All the other bulbs stay lit at the same brightness',
      X: 'All the other bulbs get brighter',
      Y: 'All the other bulbs go out',
      Z: 'Only the bulbs after the burned-out bulb go out'
    },
    answer: 'Y',
    hint: 'How many paths does electric current have in a series circuit?',
    explanation: 'A series circuit has only ONE continuous loop. A break anywhere stops current throughout the entire loop, so every bulb turns off immediately.',
    buzzwords: ['series', 'bulb burns out', 'single path'],
    strategy: 'Series = single loop (one breaks, all stop). Parallel = multiple branches (one breaks, others keep shining).',
    formula: 'Series: single current path',
    takeaway: 'Household outlets are wired in parallel so unplugging your lamp doesn\'t shut off the refrigerator.'
  },
  {
    id: 'pel-3',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 1,
    format: 'mc',
    stem: 'Which of the following materials is the best electrical insulator?',
    choices: { W: 'Copper', X: 'Saltwater', Y: 'Rubber', Z: 'Aluminum' },
    answer: 'Y',
    hint: 'Insulators hold their electrons tightly and block electric current.',
    explanation: 'Rubber has tightly bound electrons and very high electrical resistance, making it an excellent insulator (used to coat wires). Metals have free electrons and saltwater has mobile ions, making them conductors.',
    buzzwords: ['insulator', 'conductor', 'tightly bound electrons'],
    strategy: 'Watch out for "pure distilled water" (poor conductor) vs. "saltwater/tap water" (good conductor due to dissolved ions).',
    formula: 'Conductors: metals, ionic solutions | Insulators: rubber, glass, dry wood',
    takeaway: 'Electrical conduction requires free-moving charged particles (electrons in metals, ions in solutions).'
  },
  {
    id: 'pel-4',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 2,
    format: 'sa',
    stem: 'Three resistors of 2 ohms, 3 ohms, and 5 ohms are connected in SERIES. What is their total equivalent resistance in ohms?',
    answer: '10 ohms',
    accept: ['10', '10 ohms', '10 ohm', '10 ω'],
    hint: 'In series, resistances simply add together.',
    explanation: 'For resistors in series, R_total = R₁ + R₂ + R₃ = 2 + 3 + 5 = 10 ohms.',
    buzzwords: ['connected in series', 'total resistance', 'equivalent resistance'],
    strategy: 'Series resistance adds directly (gets bigger). Parallel resistance adds reciprocals (gets smaller).',
    formula: 'R_series = 2 + 3 + 5 = 10 Ω',
    takeaway: 'Adding another resistor in series always increases total resistance and reduces total current.'
  },
  {
    id: 'pel-5',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 2,
    format: 'mc',
    stem: 'What happens to the TOTAL resistance of a circuit when you add another identical light bulb in PARALLEL across a battery?',
    choices: {
      W: 'Total resistance increases',
      X: 'Total resistance decreases',
      Y: 'Total resistance stays exactly the same',
      Z: 'Total resistance becomes zero'
    },
    answer: 'X',
    hint: 'Think of adding another open checkout lane at a grocery store—does total traffic flow get easier or harder?',
    explanation: 'Adding a parallel branch creates an extra pathway for current to flow from the battery, which DECREASES total equivalent resistance and increases the total current drawn from the battery.',
    buzzwords: ['add in parallel', 'total resistance'],
    strategy: 'Top Middle School Science Bowl misconception trap! More parallel paths = LESS total resistance.',
    formula: '1/R_total = 1/R₁ + 1/R₂ + ...  ⇒  R_total decreases',
    takeaway: 'Parallel branches act like extra highway lanes: more lanes mean less overall resistance to flow.'
  },
  {
    id: 'pel-6',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 2,
    format: 'sa',
    stem: 'A desk lamp draws 2 amperes of current from a 120-volt wall outlet. How much electrical power in watts does the lamp consume?',
    answer: '240 W',
    accept: ['240', '240 w', '240 watts', '240 watt'],
    hint: 'Electric power equals current times voltage (P = I × V).',
    explanation: 'P = I × V = 2 A × 120 V = 240 watts.',
    buzzwords: ['amperes', 'volts', 'electrical power', 'watts'],
    strategy: 'Remember "PIV" (P = I · V)—one of the fastest mental-math formulas in Science Bowl.',
    formula: 'P = I · V = 2 A × 120 V = 240 W',
    takeaway: 'Electrical power is the product of current (amps) and voltage (volts).'
  },
  {
    id: 'pel-7',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 2,
    format: 'mc',
    stem: 'Which device uses electromagnetic induction—specifically rotating a coil of wire inside a magnetic field—to convert mechanical energy into electrical energy?',
    choices: { W: 'Electric motor', X: 'Electric generator', Y: 'Capacitor', Z: 'Resistor' },
    answer: 'X',
    hint: 'Think about the direction of energy conversion: mechanical IN → electrical OUT.',
    explanation: 'A generator converts mechanical motion into electrical energy via Faraday\'s Law of Electromagnetic Induction. An electric motor does the reverse (electrical → mechanical).',
    buzzwords: ['mechanical energy into electrical energy', 'electromagnetic induction'],
    strategy: 'Always check the arrow direction: Motor = Elec→Mech; Generator = Mech→Elec.',
    formula: 'Generator: Kinetic → Electrical  |  Motor: Electrical → Kinetic',
    takeaway: 'Motors and generators are mechanical mirrors of each other.'
  },
  {
    id: 'pel-8',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 3,
    format: 'sa',
    stem: 'A 4-ohm resistor and a 12-ohm resistor are wired in PARALLEL. What is their equivalent resistance in ohms?',
    answer: '3 ohms',
    accept: ['3', '3 ohms', '3 ohm', '3 ω'],
    hint: 'Use 1/R = 1/4 + 1/12, or the product-over-sum shortcut: (R₁ × R₂) / (R₁ + R₂).',
    explanation: 'Using product-over-sum: (4 × 12) / (4 + 12) = 48 / 16 = 3 ohms. Or 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3, so R = 3 Ω.',
    buzzwords: ['two resistors in parallel', 'equivalent resistance'],
    strategy: 'For TWO resistors in parallel, "Product over Sum" = (R₁R₂)/(R₁+R₂) is way faster under buzzer pressure!',
    formula: 'R_eq = (4 × 12) / (4 + 12) = 48 / 16 = 3 Ω',
    takeaway: 'Equivalent parallel resistance is always smaller than the smallest individual resistor (3 Ω < 4 Ω).'
  },
  {
    id: 'pel-9',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 3,
    format: 'mc',
    stem: 'According to Coulomb\'s Law, if the distance between two point charges is DOUBLED while their charges stay the same, what happens to the electrostatic force between them?',
    choices: {
      W: 'It is cut in half',
      X: 'It becomes one-fourth as strong',
      Y: 'It doubles',
      Z: 'It quadruples'
    },
    answer: 'X',
    hint: 'Coulomb\'s Law (just like Newton\'s Law of Gravity) is an inverse-square law: F ∝ 1 / r².',
    explanation: 'Because electrostatic force is inversely proportional to the square of distance (1/r²), doubling r makes the force 1 / 2² = 1/4 as strong.',
    buzzwords: ['Coulomb\'s Law', 'distance is doubled', 'inverse-square'],
    strategy: 'Gravity, Coulomb force, and light intensity ALL obey the 1/r² inverse-square rule: 2× farther → 1/4 as strong; 3× farther → 1/9 as strong!',
    formula: 'F = k · |q₁ q₂| / r²',
    takeaway: 'Inverse-square laws drop off rapidly with distance.'
  },
  {
    id: 'pel-10',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 3,
    format: 'mc',
    stem: 'How must an ammeter and a voltmeter be connected to accurately measure the current through and voltage across a light bulb?',
    choices: {
      W: 'Both in series with the bulb',
      X: 'Both in parallel with the bulb',
      Y: 'Ammeter in series; voltmeter in parallel',
      Z: 'Ammeter in parallel; voltmeter in series'
    },
    answer: 'Y',
    hint: 'An ammeter must count all charge flowing through the bulb; a voltmeter compares electric potential across the two sides of the bulb.',
    explanation: 'An ammeter (very low resistance) goes in SERIES so the same current passes through it. A voltmeter (very high resistance) goes in PARALLEL across the bulb so it measures voltage drop without stealing current.',
    buzzwords: ['ammeter', 'voltmeter', 'series vs parallel'],
    strategy: 'Remember "A-S, V-P": Ammeter in Series, Voltmeter in Parallel!',
    formula: 'Ammeter → Series (low R)  |  Voltmeter → Parallel (high R)',
    takeaway: 'Current is measured THROUGH a component (series); voltage is measured ACROSS it (parallel).'
  },

  // ---------- WAVES, SOUND & OPTICS (9 Questions) ----------
  {
    id: 'pw-1',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 1,
    format: 'mc',
    stem: 'Through which of the following media does a SOUND wave travel the FASTEST?',
    choices: { W: 'Outer space (vacuum)', X: 'Air at room temperature', Y: 'Liquid water', Z: 'Solid steel' },
    answer: 'Z',
    hint: 'Sound travels by particles bumping into neighbors—where are particles packed tightest and linked most rigidly?',
    explanation: 'Sound is a mechanical longitudinal wave that cannot travel in a vacuum at all. Because particles in solids are tightly bonded and spring back quickly, sound travels fastest in solids (steel ≈ 5,960 m/s), slower in liquids (water ≈ 1,500 m/s), and slowest in gases (air ≈ 343 m/s).',
    buzzwords: ['sound wave', 'travels fastest', 'medium'],
    strategy: 'Don\'t confuse light and sound! Light is fastest in a VACUUM; sound is fastest in SOLIDS and cannot travel in a vacuum.',
    formula: 'v_sound: Solid > Liquid > Gas > Vacuum (0)',
    takeaway: 'Sound needs matter to vibrate; stiffer, tightly linked solids transmit vibrations fastest.'
  },
  {
    id: 'pw-2',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 1,
    format: 'sa',
    stem: 'A water wave has a frequency of 3 hertz and a wavelength of 6 meters. What is the speed of the wave in meters per second?',
    answer: '18 m/s',
    accept: ['18', '18 m/s', '18 meters per second'],
    hint: 'Use the fundamental wave equation: v = f × λ.',
    explanation: 'Wave speed v = frequency × wavelength = 3 Hz × 6 m = 18 m/s.',
    buzzwords: ['frequency', 'wavelength', 'wave speed'],
    strategy: 'v = f λ works for EVERY wave—sound, water, guitar strings, and light!',
    formula: 'v = f · λ = 3 Hz × 6 m = 18 m/s',
    takeaway: 'If wave speed stays constant, higher frequency always means shorter wavelength.'
  },
  {
    id: 'pw-3',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 1,
    format: 'mc',
    stem: 'Which type of electromagnetic radiation has the SHORTEST wavelength and the HIGHEST photon energy?',
    choices: { W: 'Radio waves', X: 'Infrared', Y: 'Ultraviolet', Z: 'Gamma rays' },
    answer: 'Z',
    hint: 'Recall the EM spectrum order: Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma.',
    explanation: 'Gamma rays sit at the high-frequency, short-wavelength, highest-energy end of the electromagnetic spectrum. Radio waves are at the opposite (longest-wavelength, lowest-energy) end.',
    buzzwords: ['electromagnetic', 'shortest wavelength', 'highest energy'],
    strategy: 'Mnemonic: "Raging Martians Invaded Venus Using X-ray Guns" (Radio → Gamma, Energy goes UP!).',
    formula: 'E = h · f  ⇒  Higher frequency = Shorter λ = Higher energy',
    takeaway: 'Shorter wavelength means more energetic electromagnetic waves.'
  },
  {
    id: 'pw-4',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 2,
    format: 'mc',
    stem: 'A straw placed in a glass of water appears bent or broken at the water\'s surface. Which wave phenomenon causes this optical illusion?',
    choices: { W: 'Diffraction', X: 'Refraction', Y: 'Polarization', Z: 'Resonance' },
    answer: 'X',
    hint: 'Light slows down when it enters water from air, causing it to bend.',
    explanation: 'Refraction is the bending of a wave as it enters a new medium at an angle and changes speed. Light travels slower in water than in air, bending the rays coming from the submerged straw.',
    buzzwords: ['straw in water', 'appears bent', 'changes speed in a new medium'],
    strategy: 'Distinguish the three "-ctions": Reflection = bounce; Refraction = bend via speed change; Diffraction = spread around edges/slits.',
    formula: 'Refraction = Bending due to change in wave speed',
    takeaway: 'Lenses, prisms, and rainbows all rely on refraction.'
  },
  {
    id: 'pw-5',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 2,
    format: 'sa',
    stem: 'What phenomenon explains why the pitch of a siren sounds higher as an ambulance approaches you and drops lower after it passes you?',
    answer: 'Doppler effect',
    accept: ['doppler', 'doppler effect', 'the doppler effect', 'doppler shift'],
    hint: 'The moving source compresses wavefronts in front of it and stretches them behind it.',
    explanation: 'The Doppler effect is the apparent shift in frequency (pitch for sound, color/redshift for light) when a wave source and observer move relative to each other.',
    buzzwords: ['pitch of a siren', 'approaches', 'passes', 'apparent frequency shift'],
    strategy: 'Works for light too! Approaching stars are blueshifted (shorter λ); receding galaxies are redshifted (longer λ).',
    formula: 'Approaching → Higher f (compressed λ)  |  Receding → Lower f',
    takeaway: 'The source\'s true frequency never changes—only the observed frequency changes due to relative motion.'
  },
  {
    id: 'pw-6',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 2,
    format: 'mc',
    stem: 'Which property of a sound wave directly determines its PITCH, and which determines its LOUDNESS?',
    choices: {
      W: 'Amplitude determines pitch; frequency determines loudness',
      X: 'Frequency determines pitch; amplitude determines loudness',
      Y: 'Wavelength determines loudness; speed determines pitch',
      Z: 'Amplitude determines both pitch and loudness'
    },
    answer: 'X',
    hint: 'Fast vibrations (high Hz) sound high-pitched; tall vibrations carry more energy.',
    explanation: 'Frequency (Hz) determines pitch (high frequency = high note), while amplitude (wave height / energy) determines loudness (measured in decibels).',
    buzzwords: ['pitch', 'loudness', 'frequency', 'amplitude'],
    strategy: 'Pair them up: Pitch ↔ Frequency; Loudness ↔ Amplitude (and for light: Color ↔ Frequency; Brightness ↔ Amplitude).',
    formula: 'Pitch = Frequency  |  Loudness = Amplitude',
    takeaway: 'Wave amplitude always tracks intensity/energy, never frequency.'
  },
  {
    id: 'pw-7',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 2,
    format: 'mc',
    stem: 'Which type of lens is thicker in the middle than at the edges and converges parallel rays of light to a focal point?',
    choices: { W: 'Concave lens', X: 'Convex lens', Y: 'Plane glass', Z: 'Diverging lens' },
    answer: 'X',
    hint: 'Magnifying glasses are this shape.',
    explanation: 'A convex (converging) lens bulges outward in the middle and bends parallel rays inward to meet at a focal point. Concave lenses are thinner in the middle and diverge light.',
    buzzwords: ['thicker in the middle', 'converges parallel rays', 'focal point'],
    strategy: 'Watch out: Convex LENS converges light, while a Concave MIRROR converges light! Always note whether it says lens or mirror.',
    formula: 'Convex Lens = Converging  |  Concave Lens = Diverging',
    takeaway: 'Your eye\'s lens and magnifying glasses are convex lenses.'
  },
  {
    id: 'pw-8',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 3,
    format: 'sa',
    stem: 'If a tuning fork vibrates with a frequency of 250 hertz, what is its period in seconds? Express your answer as a decimal.',
    answer: '0.004 s',
    accept: ['0.004', '.004', '0.004 s', '0.004 seconds', '4 ms', '1/250'],
    hint: 'Period T is the reciprocal of frequency: T = 1 / f.',
    explanation: 'Period T = 1 / f = 1 / 250 s = 4 / 1000 s = 0.004 seconds.',
    buzzwords: ['frequency', 'period', 'reciprocal'],
    strategy: 'Quick mental math: 1/250 = 4/1000 = 0.004. Multiplying top and bottom to reach 1,000 saves time!',
    formula: 'T = 1 / f = 1 / 250 = 0.004 s',
    takeaway: 'Frequency is cycles per second; period is seconds per cycle.'
  },
  {
    id: 'pw-9',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 3,
    format: 'mc',
    stem: 'Why can transverse waves be polarized, whereas longitudinal sound waves in air CANNOT be polarized?',
    choices: {
      W: 'Sound waves travel too slowly to be polarized',
      X: 'Longitudinal waves vibrate only along their single direction of travel',
      Y: 'Sound waves do not carry energy',
      Z: 'Transverse waves have zero amplitude'
    },
    answer: 'X',
    hint: 'Polarization restricts vibrations to one plane perpendicular to the wave\'s travel direction.',
    explanation: 'Transverse waves (like light) oscillate perpendicular to their travel direction across many possible planes, so a polarizing filter can select just one plane. Longitudinal waves vibrate solely back-and-forth along the travel axis, so there are no perpendicular planes to filter.',
    buzzwords: ['polarized', 'transverse vs longitudinal'],
    strategy: 'If a wave can be polarized, it MUST be a transverse wave (like light)!',
    formula: 'Polarization ⇒ Proof of transverse wave nature',
    takeaway: 'Sunglasses reduce glare by blocking horizontally polarized reflected light.'
  },

  // ---------- ATOMIC STRUCTURE & PERIODIC TABLE (9 Questions) ----------
  {
    id: 'pa-1',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 1,
    format: 'mc',
    stem: 'Which subatomic particle uniquely determines the identity (atomic number) of a chemical element?',
    choices: { W: 'Neutron', X: 'Electron', Y: 'Proton', Z: 'Positron' },
    answer: 'Y',
    hint: 'An atom can gain/lose electrons or have extra neutrons and still be the same element—what cannot change?',
    explanation: 'The number of protons in the nucleus is the atomic number (Z), which uniquely defines an element. Every carbon atom has 6 protons; change that to 7 and it becomes nitrogen.',
    buzzwords: ['uniquely determines', 'identity', 'atomic number'],
    strategy: 'Protons = identity; Neutrons = isotope; Electrons = charge & bonding.',
    formula: 'Atomic Number (Z) = Number of Protons',
    takeaway: 'Change protons → new element. Change neutrons → isotope. Change electrons → ion.'
  },
  {
    id: 'pa-2',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 1,
    format: 'sa',
    stem: 'An isotope of nitrogen has an atomic number of 7 and a mass number of 15. How many neutrons are in its nucleus?',
    answer: '8',
    accept: ['8', '8 neutrons', 'eight'],
    hint: 'Mass number equals protons plus neutrons.',
    explanation: 'Neutrons = Mass Number − Atomic Number = 15 − 7 = 8 neutrons.',
    buzzwords: ['atomic number', 'mass number', 'how many neutrons'],
    strategy: 'Simply subtract the smaller number (Z) from the larger number (mass number)!',
    formula: 'Neutrons = Mass # − Atomic # = 15 − 7 = 8',
    takeaway: 'Electrons are too light to count toward the mass number.'
  },
  {
    id: 'pa-3',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 1,
    format: 'mc',
    stem: 'Which group on the periodic table contains elements like helium, neon, and argon that are extremely unreactive due to having full outer electron shells?',
    choices: { W: 'Alkali metals', X: 'Alkaline earth metals', Y: 'Halogens', Z: 'Noble gases' },
    answer: 'Z',
    hint: 'Look at Group 18 on the far right column of the periodic table.',
    explanation: 'Group 18 elements—the noble gases—have complete valence shells (2 for He, 8 for Ne, Ar, etc.), making them chemically inert under normal conditions.',
    buzzwords: ['helium, neon, argon', 'unreactive', 'full outer shell', 'Group 18'],
    strategy: 'Know the four Big Families cold: Group 1 Alkali, Group 2 Alkaline Earth, Group 17 Halogens, Group 18 Noble Gases.',
    formula: 'Group 18 = Noble Gases (full valence octet)',
    takeaway: 'Atoms react mainly to achieve the stable electron configuration of a noble gas.'
  },
  {
    id: 'pa-4',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 2,
    format: 'sa',
    stem: 'What is the chemical symbol for the element potassium?',
    answer: 'K',
    accept: ['k'],
    hint: 'Its symbol comes from its Neo-Latin name, Kalium.',
    explanation: 'Potassium\'s symbol is K (from Kalium). Watch out for other non-obvious NSB favorites: Sodium (Na), Iron (Fe), Gold (Au), Silver (Ag), Lead (Pb), Tin (Sn), Mercury (Hg), Tungsten (W).',
    buzzwords: ['chemical symbol', 'potassium'],
    strategy: 'Never mix up P (Phosphorus) and K (Potassium), or S (Sulfur) and Na (Sodium)!',
    formula: 'K = Potassium (Z = 19)  |  P = Phosphorus (Z = 15)',
    takeaway: 'Memorize the ~10 Latin-derived element symbols—they appear constantly in Middle School Science Bowl.'
  },
  {
    id: 'pa-5',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 2,
    format: 'mc',
    stem: 'How many valence electrons does a neutral atom of chlorine (Group 17, atomic number 17) have?',
    choices: { W: '1', X: '5', Y: '7', Z: '8' },
    answer: 'Y',
    hint: 'Electron shells fill as 2, 8, ... How many are left in the 3rd shell?',
    explanation: 'Chlorine has 17 electrons arranged as 2 in shell 1, 8 in shell 2, and 7 in shell 3. All halogens (Group 17) have 7 valence electrons, which is why they eagerly gain 1 electron to form -1 anions (Cl⁻).',
    buzzwords: ['valence electrons', 'chlorine', 'Group 17'],
    strategy: 'For main-group elements, Groups 1–2 have 1–2 valence electrons; Groups 13–18 have (Group # − 10) valence electrons!',
    formula: 'Cl (17 e⁻): shells = 2, 8, 7  ⇒  7 valence e⁻',
    takeaway: 'Valence electrons dictate almost all of an element\'s chemical behavior.'
  },
  {
    id: 'pa-6',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 2,
    format: 'sa',
    stem: 'When a neutral magnesium atom loses two electrons to become Mg²⁺, what general term describes a positively charged ion?',
    answer: 'Cation',
    accept: ['cation', 'a cation', 'cations'],
    hint: 'The "t" in the word looks like a "+" sign!',
    explanation: 'A positively charged ion (formed by losing negatively charged electrons) is called a cation. A negatively charged ion (formed by gaining electrons) is an anion.',
    buzzwords: ['loses electrons', 'positively charged ion'],
    strategy: 'Memory trick: "ca+ion" has a plus sign (+) right inside it, or "Cats have paws (positive)"!',
    formula: 'Cation (+) = lost e⁻  |  Anion (−) = gained e⁻',
    takeaway: 'Metals tend to lose electrons to form cations; nonmetals gain electrons to form anions.'
  },
  {
    id: 'pa-7',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 2,
    format: 'mc',
    stem: 'Which scientist\'s famous gold foil experiment revealed that atoms consist mostly of empty space with a tiny, dense, positively charged nucleus?',
    choices: { W: 'J. J. Thomson', X: 'Ernest Rutherford', Y: 'John Dalton', Z: 'Dmitri Mendeleev' },
    answer: 'X',
    hint: 'He fired alpha particles at ultra-thin gold leaf and saw a tiny fraction bounce straight back.',
    explanation: 'In 1909–1911, Ernest Rutherford\'s gold foil experiment disproved Thomson\'s "plum pudding" model by showing most alpha particles passed straight through while rare ones deflected sharply off a tiny, dense positive nucleus.',
    buzzwords: ['gold foil experiment', 'alpha particles', 'dense nucleus'],
    strategy: 'Atomic history trio: Thomson = electron (cathode ray); Rutherford = nucleus (gold foil); Bohr = quantized orbits.',
    formula: 'Rutherford (1911) → Nuclear model of the atom',
    takeaway: 'If an atom were the size of a stadium, its nucleus would be smaller than a marble at the 50-yard line.'
  },
  {
    id: 'pa-8',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 3,
    format: 'mc',
    stem: 'Moving from LEFT to RIGHT across Period 3 of the periodic table (from sodium to chlorine), what generally happens to atomic radius?',
    choices: {
      W: 'It increases because more electrons are added',
      X: 'It decreases because increased nuclear charge pulls the same shell tighter',
      Y: 'It stays constant across a period',
      Z: 'It doubles at each step'
    },
    answer: 'X',
    hint: 'All Period 3 elements use the same 3rd electron shell, while the nucleus gains more positive protons.',
    explanation: 'Across a period, electrons enter the SAME principal energy level while the number of protons increases. The stronger positive nuclear pull draws the electron cloud closer, shrinking atomic radius from left to right.',
    buzzwords: ['left to right', 'across a period', 'atomic radius'],
    strategy: 'Atomic radius points to the BOTTOM-LEFT (Francium is biggest). Ionization energy & electronegativity point to the TOP-RIGHT (Fluorine/Helium).',
    formula: 'Across period (→): Protons ↑  ⇒  Stronger pull  ⇒  Radius ↓',
    takeaway: 'More protons pulling on the same shell makes atoms smaller, not bigger!'
  },
  {
    id: 'pa-9',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 3,
    format: 'sa',
    stem: 'Which element on the periodic table has the highest electronegativity?',
    answer: 'Fluorine',
    accept: ['fluorine', 'f'],
    hint: 'It sits at the top of the halogens (Group 17, Period 2) and is only one electron shy of neon\'s octet.',
    explanation: 'Fluorine (F) has the highest electronegativity (3.98 on the Pauling scale) because it has a small atomic radius and a strong nuclear attraction for the 1 electron needed to complete its outer shell. (Noble gases generally aren\'t assigned standard bonding electronegativity.)',
    buzzwords: ['highest electronegativity', 'attracts bonding electrons'],
    strategy: 'Top 3 most electronegative elements: F > O > N ("FON" — the same three elements that enable hydrogen bonding!).',
    formula: 'Highest Electronegativity: F (3.98) > O (3.44) > N (3.04)',
    takeaway: 'Fluorine pulls shared electrons harder than any other element.'
  },

  // ---------- MATTER, BONDING, REACTIONS & pH (9 Questions) ----------
  {
    id: 'pc-1',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 1,
    format: 'sa',
    stem: 'What is the name of the phase change in which a solid transforms directly into a gas without first becoming a liquid, as seen with dry ice?',
    answer: 'Sublimation',
    accept: ['sublimation', 'subliming'],
    hint: 'Solid CO₂ ("dry ice") skips the liquid phase completely at normal atmospheric pressure.',
    explanation: 'Sublimation is the direct solid-to-gas transition. The reverse process (gas directly to solid, like frost forming on a cold window) is called deposition.',
    buzzwords: ['solid directly into gas', 'dry ice'],
    strategy: 'Know the pair: Solid → Gas = Sublimation; Gas → Solid = Deposition.',
    formula: 'Solid → Gas: Sublimation  |  Gas → Solid: Deposition',
    takeaway: 'Phase changes are physical changes—the chemical identity (e.g., CO₂) stays unchanged.'
  },
  {
    id: 'pc-2',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 1,
    format: 'sa',
    stem: 'A metal block has a mass of 54 grams and a volume of 20 cubic centimeters. What is its density in grams per cubic centimeter?',
    answer: '2.7 g/cm³',
    accept: ['2.7', '2.7 g/cm^3', '2.7 g/cm3', '2.7 grams per cubic centimeter', '2.7 g/ml'],
    hint: 'Density equals mass divided by volume (D = m / V).',
    explanation: 'D = m / V = 54 g / 20 cm³ = 2.7 g/cm³ (which happens to be the exact density of aluminum!).',
    buzzwords: ['mass', 'volume', 'density'],
    strategy: 'Remember water\'s density is 1.0 g/cm³—anything denser sinks in water, anything less dense floats.',
    formula: 'D = m / V = 54 / 20 = 2.7 g/cm³',
    takeaway: 'Density is an intensive property: cutting an aluminum block in half does NOT change its density.'
  },
  {
    id: 'pc-3',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 1,
    format: 'mc',
    stem: 'Which type of chemical bond is formed when two nonmetal atoms SHARE pairs of valence electrons, as in a water molecule (H₂O)?',
    choices: { W: 'Ionic bond', X: 'Covalent bond', Y: 'Metallic bond', Z: 'Nuclear bond' },
    answer: 'X',
    hint: 'The prefix "co-" means together or shared.',
    explanation: 'Covalent bonds form when nonmetals share valence electrons ("co-" = together, "valent" = valence). Ionic bonds involve transferring electrons from a metal to a nonmetal.',
    buzzwords: ['two nonmetals', 'share valence electrons', 'H2O'],
    strategy: 'Quick check: Metal + Nonmetal = Ionic (NaCl); Nonmetal + Nonmetal = Covalent (CO₂, H₂O, CH₄).',
    formula: 'Shared e⁻ = Covalent  |  Transferred e⁻ = Ionic',
    takeaway: 'Sharing electrons builds discrete molecules; transferring electrons builds ionic crystal lattices.'
  },
  {
    id: 'pc-4',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 2,
    format: 'mc',
    stem: 'Which statement is TRUE about a substance with a pH of 3 compared to pure water at pH 7?',
    choices: {
      W: 'It is a base with 4 times fewer hydrogen ions',
      X: 'It is an acid with 40 times more hydrogen ions',
      Y: 'It is an acid with 10,000 times more hydrogen ions',
      Z: 'It is neutral because both are liquids'
    },
    answer: 'Y',
    hint: 'Each 1-unit drop in pH multiplies H⁺ concentration by 10. How many units apart are 7 and 3?',
    explanation: 'Since pH < 7, the solution is acidic. The difference is 7 − 3 = 4 pH units, and because pH is base-10 logarithmic, 10⁴ = 10,000 times greater H⁺ concentration!',
    buzzwords: ['pH of 3', 'compared to pH 7', 'hydrogen ions'],
    strategy: 'Never multiply by 10 linearly! Always raise 10 to the power of the pH difference: 10^(ΔpH).',
    formula: 'Factor = 10^(7 - 3) = 10⁴ = 10,000×',
    takeaway: 'Small pH numbers mean strongly acidic; every 1 unit on the pH scale is a tenfold jump.'
  },
  {
    id: 'pc-5',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 2,
    format: 'mc',
    stem: 'As liquid water boils in an open pot on a stove at 100 °C, you continue adding heat. What happens to the TEMPERATURE of the boiling water while it is turning into steam?',
    choices: {
      W: 'It steadily rises above 100 °C',
      X: 'It stays constant at 100 °C until all liquid has vaporized',
      Y: 'It drops below 100 °C immediately',
      Z: 'It oscillates between 90 °C and 110 °C'
    },
    answer: 'X',
    hint: 'Where does the added heat energy go during a phase change—into faster motion (temperature) or breaking attractions between molecules?',
    explanation: 'During a phase change (melting or boiling), added thermal energy (latent heat) goes entirely into breaking intermolecular attractions rather than increasing average kinetic energy, so temperature stays flat at 100 °C!',
    buzzwords: ['while boiling', 'phase change', 'temperature'],
    strategy: 'Heating curves have flat plateaus at the melting point and boiling point—temperature never rises during a phase change.',
    formula: 'Plateau on heating curve ⇒ ΔT = 0 (Latent heat)',
    takeaway: 'Heat energy can either raise temperature OR change phase, never both simultaneously in a pure substance.'
  },
  {
    id: 'pc-6',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 2,
    format: 'sa',
    stem: 'When the chemical equation for the formation of water, H₂ + O₂ → H₂O, is balanced using the smallest whole-number coefficients, what is the sum of ALL coefficients (reactants and products)?',
    answer: '5',
    accept: ['5', 'five'],
    hint: 'Balance it first: 2 H₂ + 1 O₂ → 2 H₂O. Don\'t forget the implied coefficient "1" in front of O₂!',
    explanation: 'The balanced equation is 2 H₂ + 1 O₂ → 2 H₂O. Summing the coefficients gives 2 + 1 + 2 = 5. (Forgetting the invisible "1" is the #1 NSB mistake on balancing questions!)',
    buzzwords: ['balanced', 'smallest whole-number coefficients', 'sum of all coefficients'],
    strategy: 'ALWAYS count every implied "1" when Science Bowl asks for the sum of coefficients!',
    formula: '2 H₂ + 1 O₂ → 2 H₂O   ⇒   Sum = 2 + 1 + 2 = 5',
    takeaway: 'Balancing equations enforces the Law of Conservation of Mass: same atom count on both sides.'
  },
  {
    id: 'pc-7',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 2,
    format: 'mc',
    stem: 'At constant temperature, a sealed syringe containing 60 milliliters of air at 1 atmosphere of pressure is compressed to 20 milliliters. According to Boyle\'s Law, what is the new pressure?',
    choices: { W: '0.33 atm', X: '2 atm', Y: '3 atm', Z: '40 atm' },
    answer: 'Y',
    hint: 'Boyle\'s Law: P₁V₁ = P₂V₂. Squeezing gas into 1/3 the volume triples the pressure!',
    explanation: 'P₁V₁ = P₂V₂ ⇒ (1 atm)(60 mL) = P₂(20 mL) ⇒ P₂ = 60 / 20 = 3 atm.',
    buzzwords: ['constant temperature', 'compressed', 'Boyle\'s Law'],
    strategy: 'Gas Laws trio: Boyle (P & V inverse, const T), Charles (V & T direct, const P), Gay-Lussac (P & T direct, const V).',
    formula: 'P₁V₁ = P₂V₂  ⇒  P₂ = (1 × 60) / 20 = 3 atm',
    takeaway: 'Smaller space at the same temperature means gas molecules hit the walls more often → higher pressure.'
  },
  {
    id: 'pc-8',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 3,
    format: 'mc',
    stem: 'In a chemical reaction, what is the exact role of a catalyst?',
    choices: {
      W: 'It increases the total amount of product formed at completion',
      X: 'It lowers the activation energy to speed up the reaction without being consumed',
      Y: 'It raises the temperature of the reactants by burning',
      Z: 'It turns an endothermic reaction into an exothermic reaction'
    },
    answer: 'X',
    hint: 'Think of lowering the height of a hill that hikers must climb over.',
    explanation: 'A catalyst provides an alternative pathway with a LOWER activation energy, increasing the reaction rate while emerging chemically unchanged at the end. (In biology, protein catalysts are called enzymes!)',
    buzzwords: ['catalyst', 'activation energy', 'without being consumed'],
    strategy: 'Catalysts NEVER change the overall energy difference (ΔH) between reactants and products—only the activation energy barrier!',
    formula: 'Catalyst → Lower E_a → Faster reaction rate',
    takeaway: 'Catalysts speed up reactions by lowering the energy hurdle, and can be reused over and over.'
  },
  {
    id: 'pc-9',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 3,
    format: 'sa',
    stem: 'What are the two general products formed when a strong acid like HCl reacts with a strong base like NaOH in a neutralization reaction?',
    answer: 'Salt and water',
    accept: ['salt and water', 'water and salt', 'a salt and water', 'water and a salt', 'nacl and h2o', 'sodium chloride and water'],
    hint: 'HCl + NaOH → NaCl + H₂O. Name those two categories of compounds!',
    explanation: 'Neutralization combines an acid (H⁺) and a base (OH⁻) to produce water (H₂O) plus an ionic compound called a salt (here NaCl).',
    buzzwords: ['acid reacts with base', 'neutralization', 'two products'],
    strategy: 'Acid + Base → Salt + Water is one of the highest-yield chemistry templates in Middle School NSB.',
    formula: 'HCl + NaOH → NaCl (salt) + H₂O (water)',
    takeaway: 'In chemistry, "salt" means any ionic compound formed from an acid-base neutralization, not just table salt.'
  },
  // ---------- EXTRA LEVEL 1 WARM-UPS & LEVEL 5 NATIONALS CHALLENGES ----------
  {
    id: 'pf-11',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 1,
    level: 1,
    format: 'mc',
    stem: 'What downward force pulls every object with mass toward the center of Earth?',
    choices: { W: 'Magnetism', X: 'Gravity', Y: 'Static friction', Z: 'Tension' },
    answer: 'X',
    hint: 'It is the same force that keeps the Moon orbiting Earth.',
    explanation: 'Gravity is the attractive force between all objects with mass. Near Earth\'s surface, gravity accelerates falling objects at about 9.8 m/s².',
    buzzwords: ['pulls toward center of Earth', 'objects with mass'],
    strategy: 'Gravity always attracts—unlike magnetism or electric charge, it never repels.',
    formula: 'W = m · g   (g ≈ 9.8 m/s²)',
    takeaway: 'Gravity pulls every mass toward every other mass in the universe.'
  },
  {
    id: 'pf-12',
    subject: 'physical',
    topic: 'phys-forces',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'A ball is thrown straight UPWARD at 30 meters per second. Using g = 10 meters per second squared and ignoring air resistance, how many seconds does it take to reach its MAXIMUM height?',
    answer: '3 s',
    accept: ['3', '3 s', '3 seconds', '3 sec', 'three'],
    hint: 'At maximum height, vertical velocity momentarily drops to 0 m/s. Gravity slows it by 10 m/s each second.',
    explanation: 'Using v_f = v_i − g t: 0 = 30 − 10 t ⇒ t = 3 seconds. (Total hang time up and back down would be 6 seconds!)',
    buzzwords: ['thrown straight upward', 'maximum height', 'how many seconds'],
    strategy: 'Watch carefully whether the question asks for time to the TOP (v_i / g) or TOTAL time up and back down (2 v_i / g)!',
    formula: 't_top = v_i / g = 30 / 10 = 3 s',
    takeaway: 'At the peak of a vertical toss, velocity is zero, but acceleration is STILL 9.8 m/s² downward!'
  },
  {
    id: 'pel-11',
    subject: 'physical',
    topic: 'phys-electricity',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'Two resistors of 6 ohms and 3 ohms are connected in PARALLEL across a 12-volt battery. What is the TOTAL current, in amperes, drawn from the battery?',
    answer: '6 A',
    accept: ['6', '6 a', '6 amps', '6 amperes', 'six'],
    hint: 'Find equivalent resistance first: (6 × 3) / (6 + 3) = 2 Ω. Or add the two branch currents: 12/6 + 12/3!',
    explanation: 'Branch 1 draws I₁ = 12 V / 6 Ω = 2 A. Branch 2 draws I₂ = 12 V / 3 Ω = 4 A. Total current = 2 A + 4 A = 6 A (matching R_eq = 2 Ω → 12 / 2 = 6 A).',
    buzzwords: ['in parallel', '12-volt battery', 'total current'],
    strategy: 'Adding branch currents (V/R₁ + V/R₂) is often even faster than computing R_eq first!',
    formula: 'I_total = V/R₁ + V/R₂ = 12/6 + 12/3 = 2 + 4 = 6 A',
    takeaway: 'In parallel circuits, each branch independently draws I = V / R from the battery.'
  },
  {
    id: 'pw-10',
    subject: 'physical',
    topic: 'phys-waves',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'A radio station broadcasts at a frequency of 100 megahertz (1.0 × 10⁸ Hz). Using c = 3.0 × 10⁸ meters per second for the speed of light, what is the wavelength of its radio waves in meters?',
    answer: '3 m',
    accept: ['3', '3 m', '3 meters', '3.0', '3.0 m'],
    hint: 'Use λ = c / f—notice the 10⁸ powers cancel right out!',
    explanation: 'λ = c / f = (3.0 × 10⁸ m/s) / (1.0 × 10⁸ Hz) = 3.0 meters.',
    buzzwords: ['megahertz', 'speed of light', 'wavelength'],
    strategy: '100 MHz = 100 × 10⁶ = 10⁸ Hz! Spotting exponent cancellations turns Nationals problems into 3-second mental math.',
    formula: 'λ = c / f = (3 × 10⁸) / (1 × 10⁸) = 3 m',
    takeaway: 'FM radio waves are roughly 3 meters long—about the height of a classroom ceiling!'
  },
  {
    id: 'pa-10',
    subject: 'physical',
    topic: 'phys-atoms',
    difficulty: 1,
    level: 1,
    format: 'mc',
    stem: 'What is the electrical charge of an electron?',
    choices: { W: 'Positive (+1)', X: 'Negative (-1)', Y: 'Neutral (0)', Z: 'Double positive (+2)' },
    answer: 'X',
    hint: 'Protons are positive, neutrons are neutral, and electrons are ____.',
    explanation: 'Electrons carry a fundamental negative charge of −1 and orbit outside the positively charged nucleus.',
    buzzwords: ['charge', 'electron', 'subatomic particle'],
    strategy: 'P = Positive (Proton), N = Neutral (Neutron), E = Negative (Electron).',
    formula: 'Proton (+1) | Neutron (0) | Electron (−1)',
    takeaway: 'A neutral atom always has equal numbers of protons and electrons.'
  },
  {
    id: 'pc-10',
    subject: 'physical',
    topic: 'phys-chem',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'How many total ATOMS are present in one formula unit of aluminum sulfate, Al₂(SO₄)₃?',
    answer: '17',
    accept: ['17', '17 atoms', 'seventeen'],
    hint: 'Multiply everything inside the parentheses by the outside subscript 3: 2 Al + 3 S + (4 × 3) O.',
    explanation: 'Al₂(SO₄)₃ contains 2 Al atoms, 3 × 1 = 3 S atoms, and 3 × 4 = 12 O atoms. Total = 2 + 3 + 12 = 17 atoms.',
    buzzwords: ['formula unit', 'total atoms', 'parentheses subscript'],
    strategy: 'Distribute the subscript outside the parentheses to EVERY element inside before adding!',
    formula: '2(Al) + 3(S) + 12(O) = 17 atoms',
    takeaway: 'Parentheses in chemical formulas multiply polyatomic ion groups just like algebra.'
  }
);
