/* =========================================================
   BowlLab Content Module: Life Science / Biology (Focused)
   4 Topics, 4 Rich Lessons (Interactive Punnett Lab), 32 Questions
   ========================================================= */

window.BOWLLAB_DATA = window.BOWLLAB_DATA || {
  subjects: {},
  topics: {},
  lessons: {},
  questions: []
};

window.BOWLLAB_DATA.subjects.biology = {
  id: 'biology',
  name: 'Life Science (Biology)',
  shortName: 'Biology',
  icon: '🧬',
  depth: 'focused',
  depthLabel: 'Focused • Life Science',
  description: 'Strong MS Science Bowl foundation in cells & organelles, genetics & DNA, photosynthesis/respiration, human body systems, and ecology.',
  defaultSelected: true,
  weight: 1.15
};

Object.assign(window.BOWLLAB_DATA.topics, {
  'bio-cells': {
    id: 'bio-cells',
    subject: 'biology',
    name: 'Cell Structure, Transport & Division',
    shortName: 'Cells & Division',
    hasLab: false
  },
  'bio-genetics': {
    id: 'bio-genetics',
    subject: 'biology',
    name: 'Genetics, DNA & Heredity',
    shortName: 'Genetics & DNA',
    hasLab: true,
    labId: 'lab-punnett'
  },
  'bio-energy': {
    id: 'bio-energy',
    subject: 'biology',
    name: 'Photosynthesis & Cellular Respiration',
    shortName: 'Cell Energy & Plants',
    hasLab: false
  },
  'bio-body-eco': {
    id: 'bio-body-eco',
    subject: 'biology',
    name: 'Human Body Systems, Ecology & Evolution',
    shortName: 'Body Systems & Eco',
    hasLab: false
  }
});

Object.assign(window.BOWLLAB_DATA.lessons, {
  'bio-cells': {
    topicId: 'bio-cells',
    title: 'Cell Structure, Transport & Division',
    subtitle: 'Prokaryotes vs. eukaryotes, key organelles, osmosis vs. active transport, and mitosis vs. meiosis.',
    concepts: [
      {
        title: 'Prokaryotes vs. Eukaryotes',
        body: 'Prokaryotes (bacteria & archaea) have NO nucleus and no membrane-bound organelles—just circular DNA, cytoplasm, cell membrane, and ribosomes. Eukaryotes (animals, plants, fungi, protists) have a true nucleus and organelles.',
        formula: 'Pro = "No" nucleus   |   Eu = "True" nucleus'
      },
      {
        title: 'Must-Know Organelles',
        body: 'Mitochondria make ATP; Ribosomes build proteins; Golgi apparatus modifies & packages proteins; Lysosomes digest waste; Rough ER has ribosomes; Plant cells add a cellulose cell wall, chloroplasts, and a large central vacuole.',
        formula: 'Ribosome → Protein  |  Golgi → Package  |  Lysosome → Digest'
      },
      {
        title: 'Membrane Transport',
        body: 'Diffusion moves solutes high → low (no ATP). Osmosis is diffusion of WATER across a semipermeable membrane. Active transport pumps molecules low → high and REQUIRES ATP.',
        formula: 'Passive: High → Low (No ATP)  |  Active: Low → High (Uses ATP)'
      },
      {
        title: 'Mitosis vs. Meiosis',
        body: 'Mitosis makes 2 genetically IDENTICAL diploid body cells (growth & repair). Meiosis makes 4 genetically UNIQUE haploid gametes (sperm/egg) via two divisions and crossing over.',
        formula: 'PMAT: Prophase → Metaphase → Anaphase → Telophase'
      }
    ],
    buzzwords: [
      { cue: '"packages, modifies, and ships proteins"', answer: 'Golgi apparatus (Golgi body)' },
      { cue: '"site of protein synthesis" (in ALL cells)', answer: 'Ribosome' },
      { cue: '"diffusion of water across a semipermeable membrane"', answer: 'Osmosis' },
      { cue: '"chromosomes line up along the equator/middle"', answer: 'Metaphase' },
      { cue: '"cell wall made of cellulose" / "large central vacuole"', answer: 'Plant cell' }
    ],
    quickCheck: {
      question: 'Which organelle is found in BOTH prokaryotic bacteria and eukaryotic human cells?',
      choices: ['W) Nucleus', 'X) Mitochondrion', 'Y) Ribosome', 'Z) Chloroplast'],
      correctIndex: 2,
      feedback: 'All cells need to make proteins, so ribosomes (which lack a membrane) are found in BOTH prokaryotes and eukaryotes!'
    }
  },

  'bio-genetics': {
    topicId: 'bio-genetics',
    title: 'Genetics, DNA & Heredity',
    subtitle: 'DNA base pairing, transcription/translation, alleles, Mendelian crosses, and mutations.',
    labId: 'lab-punnett',
    concepts: [
      {
        title: 'DNA Structure & Base Pairing',
        body: 'DNA is a double helix of nucleotides (sugar deoxyribose + phosphate + nitrogenous base). Chargaff\'s Rules: Adenine pairs with Thymine (A–T) and Cytosine pairs with Guanine (C–G). In RNA, Uracil (U) replaces Thymine!',
        formula: 'DNA: A ↔ T, C ↔ G   |   RNA: A ↔ U, C ↔ G'
      },
      {
        title: 'Central Dogma of Biology',
        body: 'DNA is transcribed into mRNA inside the nucleus, then translated into a chain of amino acids (a protein) at a ribosome using 3-base codons.',
        formula: 'DNA —(Transcription)→ RNA —(Translation)→ Protein'
      },
      {
        title: 'Genotype vs. Phenotype',
        body: 'Genotype is the allele pair (BB, Bb, bb). Phenotype is the observable trait (e.g., purple flowers). Homozygous = same alleles (BB or bb); Heterozygous = different alleles (Bb).',
        formula: 'Bb × Bb → Genotypes 1:2:1 (BB:Bb:bb) | Phenotypes 3:1'
      },
      {
        title: 'Special Inheritance Patterns',
        body: 'Incomplete dominance blends traits (red + white → pink snapdragons). Codominance shows BOTH traits at once (AB blood type). Sex-linked traits (like red-green colorblindness) sit on the X chromosome.',
        formula: 'Incomplete = Blend (Pink)  |  Codominance = Both (AB blood)'
      }
    ],
    buzzwords: [
      { cue: '"base found in RNA but NOT in DNA"', answer: 'Uracil (U)' },
      { cue: '"three-nucleotide sequence on mRNA coding for one amino acid"', answer: 'Codon' },
      { cue: '"heterozygous cross Aa × Aa phenotype ratio"', answer: '3 : 1 (75% dominant, 25% recessive)' },
      { cue: '"both alleles fully expressed simultaneously" (AB blood)', answer: 'Codominance' },
      { cue: '"father of modern genetics / pea plants"', answer: 'Gregor Mendel' }
    ],
    quickCheck: {
      question: 'If a strand of DNA reads 5′-A T G C C A-3′, what is its complementary DNA strand?',
      choices: ['W) T A C G G T', 'X) U A C G G U', 'Y) A T G C C A', 'Z) G C A T T G'],
      correctIndex: 0,
      feedback: 'In DNA, A pairs with T and C pairs with G: A→T, T→A, G→C, C→G, C→G, A→T gives T A C G G T.'
    }
  },

  'bio-energy': {
    topicId: 'bio-energy',
    title: 'Photosynthesis & Cellular Respiration',
    subtitle: 'How chloroplasts capture sunlight and how mitochondria release ATP—the mirror equations of life.',
    concepts: [
      {
        title: 'Photosynthesis (Chloroplasts)',
        body: 'Autotrophs use sunlight, water, and CO₂ to synthesize glucose and release oxygen. Chlorophyll absorbs red and blue light and REFLECTS green light (which is why leaves look green!).',
        formula: '6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂'
      },
      {
        title: 'Cellular Respiration (Mitochondria)',
        body: 'ALL eukaryotes—INCLUDING PLANTS!—perform cellular respiration to turn glucose + O₂ into usable ATP energy, releasing CO₂ and water.',
        formula: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~36–38 ATP'
      },
      {
        title: 'Aerobic vs. Anaerobic (Fermentation)',
        body: 'Aerobic respiration uses oxygen and produces much more ATP. Without oxygen, yeast does alcoholic fermentation (ethanol + CO₂) and human muscles do lactic acid fermentation (2 ATP).',
        formula: 'Aerobic (with O₂) ≈ 36 ATP  >>  Fermentation (no O₂) = 2 ATP'
      },
      {
        title: 'Plant Vascular Tissue & Stomata',
        body: 'Xylem transports WATER upward from roots; Phloem transports SUGAR/food both ways. Stomata (flanked by guard cells) are leaf pores that exchange CO₂, O₂, and water vapor (transpiration).',
        formula: 'Xylem = Water (Up)  |  Phloem = Food ("Ph"ood)'
      }
    ],
    buzzwords: [
      { cue: '"plant tissue that transports water upward"', answer: 'Xylem' },
      { cue: '"plant tissue that transports sugars/food"', answer: 'Phloem' },
      { cue: '"pores on underside of leaves controlled by guard cells"', answer: 'Stomata' },
      { cue: '"energy currency molecule of the cell"', answer: 'ATP (Adenosine Triphosphate)' },
      { cue: '"makes yeast bread rise / muscle soreness without O₂"', answer: 'Fermentation (Anaerobic respiration)' }
    ],
    quickCheck: {
      question: 'Which plant vascular tissue transports dissolved sugars produced during photosynthesis from the leaves to the roots?',
      choices: ['W) Xylem', 'X) Phloem', 'Y) Stomata', 'Z) Cuticle'],
      correctIndex: 1,
      feedback: 'Remember "Phloem = Phood (food/sugar)" and "Xylem = Water (Xy-high, flows upward from roots)!"'
    }
  },

  'bio-body-eco': {
    topicId: 'bio-body-eco',
    title: 'Human Body Systems, Ecology & Evolution',
    subtitle: 'Circulatory, nervous, and digestive highlights plus food webs, the 10% energy rule, and natural selection.',
    concepts: [
      {
        title: 'Circulatory & Respiratory Systems',
        body: 'Arteries carry blood AWAY from the heart; Veins carry blood BACK to the heart (with valves!). Capillaries are 1-cell thick for gas exchange. In lungs, oxygen diffuses into blood across tiny air sacs called alveoli.',
        formula: 'Arteries = Away  |  Veins = Back  |  Alveoli = Gas exchange'
      },
      {
        title: 'Nervous, Endocrine & Digestive',
        body: 'Neurons fire fast electrical signals across synapses using neurotransmitters; the cerebellum coordinates balance. The endocrine system sends slower chemical hormones via blood (e.g., insulin from pancreas). Most nutrient absorption occurs in the small intestine\'s villi.',
        formula: 'Small intestine = Nutrient absorption  |  Large intestine = Water absorption'
      },
      {
        title: 'Ecology & the 10% Rule',
        body: 'Producers (autotrophs) sit at the base of food pyramids. Only about 10% of energy transfers from one trophic level to the next (90% is lost as metabolic heat). Symbiosis: Mutualism (+/+), Commensalism (+/0), Parasitism (+/−).',
        formula: 'Trophic transfer ≈ 10% per level (1000 J → 100 J → 10 J)'
      },
      {
        title: 'Evolution & Taxonomy',
        body: 'Natural selection acts on heritable variation in populations—NOT on individuals deciding to adapt. Homologous structures (human arm & whale flipper) show common ancestry; analogous structures (bird wing & insect wing) show convergent evolution.',
        formula: 'Domain > Kingdom > Phylum > Class > Order > Family > Genus > Species'
      }
    ],
    buzzwords: [
      { cue: '"tiny air sacs in lungs for gas exchange"', answer: 'Alveoli' },
      { cue: '"blood vessels carrying blood AWAY from the heart"', answer: 'Arteries' },
      { cue: '"percentage of energy transferred between trophic levels"', answer: '10%' },
      { cue: '"both organisms benefit (+/+)" (e.g., bees and flowers)', answer: 'Mutualism' },
      { cue: '"similar structure from shared ancestor" (bat wing & human hand)', answer: 'Homologous structures' }
    ],
    quickCheck: {
      question: 'If producers in a grassland capture 10,000 kilocalories of energy, roughly how much energy is available to secondary consumers (two trophic levels up)?',
      choices: ['W) 10,000 kcal', 'X) 1,000 kcal', 'Y) 100 kcal', 'Z) 10 kcal'],
      correctIndex: 2,
      feedback: 'Producers: 10,000 kcal → Primary consumers (10%): 1,000 kcal → Secondary consumers (10%): 100 kcal.'
    }
  }
});

/* ==================== BIOLOGY QUESTION BANK (32 Questions) ==================== */
window.BOWLLAB_DATA.questions.push(
  // ---------- CELLS & DIVISION (8 Questions) ----------
  {
    id: 'bc-1',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 1,
    format: 'mc',
    stem: 'Which organelle modifies, sorts, and packages proteins into vesicles for secretion or delivery to other parts of the cell?',
    choices: { W: 'Lysosome', X: 'Golgi apparatus', Y: 'Ribosome', Z: 'Vacuole' },
    answer: 'X',
    hint: 'Think of the cell\'s "post office" or shipping center.',
    explanation: 'The Golgi apparatus (Golgi body) receives proteins from the endoplasmic reticulum, modifies them (e.g., adding sugar tags), and packages them into vesicles for transport.',
    buzzwords: ['modifies, sorts, packages', 'vesicles', 'post office'],
    strategy: 'Quick organelle map: Ribosome = makes protein, ER = folds/transports, Golgi = packages/ships, Lysosome = recycles waste.',
    formula: 'Ribosome → Rough ER → Golgi Apparatus → Vesicle',
    takeaway: 'Any time an NSB moderator says "packages and ships proteins," buzz Golgi apparatus!'
  },
  {
    id: 'bc-2',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 1,
    format: 'sa',
    stem: 'What specific term describes the passive diffusion of WATER molecules across a selectively permeable membrane?',
    answer: 'Osmosis',
    accept: ['osmosis'],
    hint: 'It is a special case of diffusion that applies ONLY to water.',
    explanation: 'Osmosis is the net movement of water across a semipermeable membrane from an area of higher water concentration (lower solute) to lower water concentration (higher solute) without using ATP.',
    buzzwords: ['diffusion of water', 'selectively permeable membrane'],
    strategy: 'Water always follows the salt! Placing a cell in salty (hypertonic) water makes water rush OUT and the cell shrink.',
    formula: 'Osmosis = Passive diffusion of H₂O',
    takeaway: 'Osmosis requires zero cellular energy (ATP) because water moves down its concentration gradient.'
  },
  {
    id: 'bc-3',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 1,
    format: 'mc',
    stem: 'Which feature is the defining difference between a prokaryotic cell and a eukaryotic cell?',
    choices: {
      W: 'Only eukaryotes have a cell membrane',
      X: 'Only eukaryotes have DNA',
      Y: 'Only eukaryotes have a membrane-bound nucleus',
      Z: 'Only prokaryotes have ribosomes'
    },
    answer: 'Y',
    hint: 'Every living cell has a membrane, DNA, cytoplasm, and ribosomes—so what does a bacterium lack?',
    explanation: 'Eukaryotes ("true kernel") enclose their linear DNA inside a membrane-bound nucleus and possess membrane-bound organelles. Prokaryotes (bacteria and archaea) have circular DNA free in the nucleoid region with no nucleus.',
    buzzwords: ['prokaryotic vs eukaryotic', 'membrane-bound nucleus'],
    strategy: 'All cells share 4 universal parts: DNA, cytoplasm, plasma membrane, and ribosomes!',
    formula: 'Prokaryote = No nucleus  |  Eukaryote = True nucleus',
    takeaway: 'Both bacteria and human cells have DNA, cell membranes, and ribosomes—only eukaryotes have nuclei.'
  },
  {
    id: 'bc-4',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 2,
    format: 'mc',
    stem: 'During which stage of MITOSIS do sister chromatids line up neatly along the center (equatorial plate) of the cell?',
    choices: { W: 'Prophase', X: 'Metaphase', Y: 'Anaphase', Z: 'Telophase' },
    answer: 'X',
    hint: '"M" stands for Middle!',
    explanation: 'During Metaphase, spindle fibers attach to centromeres and align chromosomes along the cell\'s equator (metaphase plate). Next, in Anaphase ("A" = Apart), sister chromatids are pulled to opposite poles.',
    buzzwords: ['line up', 'middle', 'equator', 'mitosis'],
    strategy: 'PMAT memory hook: Prophase (Pack up), Metaphase (Middle), Anaphase (Apart), Telophase (Two new nuclei).',
    formula: 'P → M (Middle) → A (Apart) → T (Two nuclei)',
    takeaway: 'Checking alignment at Metaphase ensures each daughter cell gets an exact copy of every chromosome.'
  },
  {
    id: 'bc-5',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 2,
    format: 'mc',
    stem: 'A human skin cell has 46 chromosomes. After undergoing MEIOSIS to produce gametes (egg or sperm cells), how many daughter cells are formed and how many chromosomes does each contain?',
    choices: {
      W: '2 cells with 46 chromosomes each',
      X: '4 cells with 46 chromosomes each',
      Y: '2 cells with 23 chromosomes each',
      Z: '4 cells with 23 chromosomes each'
    },
    answer: 'Z',
    hint: 'Meiosis divides twice to cut the chromosome number in HALF for sexual reproduction.',
    explanation: 'Meiosis produces 4 genetically distinct HAPLOID gametes, each containing half the diploid chromosome count (46 / 2 = 23). Mitosis produces 2 identical diploid cells (46 each).',
    buzzwords: ['meiosis', 'gametes', 'how many chromosomes'],
    strategy: 'Mitosis = "My-toes" (body cells: 2 identical, 2n). Meiosis = Gametes (4 unique, n).',
    formula: 'Meiosis: 1 diploid (2n) → 4 haploid (n) gametes',
    takeaway: 'Halving chromosomes in meiosis guarantees that fertilization (23 + 23) restores 46 chromosomes.'
  },
  {
    id: 'bc-6',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 2,
    format: 'sa',
    stem: 'What structural polysaccharide makes up the rigid cell wall of plants?',
    answer: 'Cellulose',
    accept: ['cellulose'],
    hint: 'It is a long chain of glucose molecules—fungi use chitin, bacteria use peptidoglycan, and plants use ____.',
    explanation: 'Plant cell walls are composed primarily of cellulose, a tough carbohydrate polymer that gives plants structural support and allows cells to stay turgid without bursting.',
    buzzwords: ['plant cell wall', 'polysaccharide', 'structural'],
    strategy: 'Know all three cell wall materials: Plants = Cellulose, Fungi = Chitin, Bacteria = Peptidoglycan!',
    formula: 'Plant wall: Cellulose | Fungi wall: Chitin | Bacteria wall: Peptidoglycan',
    takeaway: 'Humans lack enzymes to digest cellulose—we call it dietary fiber.'
  },
  {
    id: 'bc-7',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 3,
    format: 'mc',
    stem: 'When a red blood cell is placed into a beaker of pure distilled water (a HYPOTONIC solution), what happens to the cell?',
    choices: {
      W: 'Water rushes out and the cell shrivels',
      X: 'Water rushes in and the cell swells and may burst (lyse)',
      Y: 'No water crosses the cell membrane',
      Z: 'Salt diffuses into the cell until it freezes'
    },
    answer: 'X',
    hint: 'Pure water has LOWER solute outside and HIGHER solute inside the cell—and water flows toward higher solute!',
    explanation: 'In a hypotonic solution (lower solute concentration outside), water flows into the cell by osmosis. Because animal red blood cells lack a rigid cell wall, excess water intake makes them swell like a "hippo" (hypo-tonic!) and burst (hemolysis).',
    buzzwords: ['distilled water', 'hypotonic', 'red blood cell'],
    strategy: 'Memory trick: "Hypo-tonic swells like a Hippo!" Plant cells just become firm (turgid) thanks to their cell wall.',
    formula: 'Hypotonic → Water enters cell  |  Hypertonic → Water leaves cell',
    takeaway: 'That is why hospital IV fluids must be isotonic (0.9% saline), never pure water!'
  },
  {
    id: 'bc-8',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 3,
    format: 'mc',
    stem: 'Which cellular process moves ions AGAINST their concentration gradient (from low concentration to high concentration) using ATP?',
    choices: { W: 'Simple diffusion', X: 'Facilitated diffusion', Y: 'Osmosis', Z: 'Active transport' },
    answer: 'Z',
    hint: 'Pushing anything "uphill" against its natural flow requires energy input.',
    explanation: 'Active transport (such as the sodium-potassium pump in nerve cells) uses membrane protein pumps powered by ATP to move solutes from low concentration to high concentration.',
    buzzwords: ['against concentration gradient', 'low to high', 'requires ATP'],
    strategy: 'The moment you hear "against the concentration gradient" or "requires ATP," buzz Active Transport!',
    formula: 'Active Transport: Low → High + ATP',
    takeaway: 'Facilitated diffusion uses protein channels too, but it is still PASSIVE (high → low, no ATP).'
  },

  // ---------- GENETICS & DNA (8 Questions) ----------
  {
    id: 'bg-1',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 1,
    format: 'mc',
    stem: 'In a double-stranded DNA molecule, adenine (A) always forms complementary hydrogen bonds with which nitrogenous base?',
    choices: { W: 'Cytosine', X: 'Guanine', Y: 'Thymine', Z: 'Uracil' },
    answer: 'Y',
    hint: 'Apples in the Tree, Cars in the Garage!',
    explanation: 'In DNA, Adenine (A) pairs with Thymine (T), and Cytosine (C) pairs with Guanine (G). Uracil (U) only replaces Thymine in RNA.',
    buzzwords: ['DNA', 'adenine pairs with', 'complementary base'],
    strategy: 'Read carefully whether the question says DNA (A–T) or RNA (A–U)!',
    formula: 'DNA: A–T, C–G  |  RNA: A–U, C–G',
    takeaway: 'Complementary base pairing allows each strand of DNA to serve as an exact template during replication.'
  },
  {
    id: 'bg-2',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 1,
    format: 'sa',
    stem: 'Which nitrogenous base is present in RNA molecules but is NOT found in DNA?',
    answer: 'Uracil',
    accept: ['uracil', 'u'],
    hint: 'It takes the place of Thymine (T).',
    explanation: 'RNA contains Adenine, Uracil, Cytosine, and Guanine (A, U, C, G) along a single-stranded ribose sugar-phosphate backbone.',
    buzzwords: ['present in RNA', 'not in DNA', 'nitrogenous base'],
    strategy: 'Know the 3 differences between DNA and RNA: Deoxyribose vs. Ribose, Double vs. Single-stranded, Thymine vs. Uracil.',
    formula: 'DNA: A, T, C, G  |  RNA: A, U, C, G',
    takeaway: 'If a sequence contains the letter U, you instantly know it is RNA!'
  },
  {
    id: 'bg-3',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 1,
    format: 'mc',
    stem: 'In pea plants, tall stems (T) are completely dominant over short stems (t). If two heterozygous tall plants (Tt × Tt) are crossed, what percentage of their offspring are expected to be SHORT?',
    choices: { W: '0%', X: '25%', Y: '50%', Z: '75%' },
    answer: 'X',
    hint: 'Draw a 2×2 Punnett square for Tt × Tt: TT, Tt, Tt, tt.',
    explanation: 'A Tt × Tt cross yields 1 TT : 2 Tt : 1 tt. Only the homozygous recessive tt offspring (1 out of 4 = 25%) show the short phenotype.',
    buzzwords: ['two heterozygous', 'Tt × Tt', 'recessive offspring'],
    strategy: 'Memorize the Big Three Punnett crosses: Tt×Tt → 25% rec; Tt×tt → 50% rec; TT×anything → 0% rec!',
    formula: 'Tt × Tt → 25% TT, 50% Tt, 25% tt  ⇒  75% Tall : 25% Short',
    takeaway: 'Two dominant-looking parents CAN have a recessive child if both are heterozygous carriers.'
  },
  {
    id: 'bg-4',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 2,
    format: 'sa',
    stem: 'What is the name of the process by which a cell copies the genetic instructions from DNA into a messenger RNA (mRNA) strand?',
    answer: 'Transcription',
    accept: ['transcription'],
    hint: 'Both DNA and RNA are written in the "language" of nucleotides—copying notes in the same language is trans-____.',
    explanation: 'Transcription (catalyzed by RNA polymerase in the nucleus) synthesizes mRNA from a DNA template. Translation then converts that mRNA into an amino acid sequence (protein) at a ribosome.',
    buzzwords: ['DNA into mRNA', 'Central Dogma'],
    strategy: 'Alphabet trick: TransCription comes before TransLation (C before L)!',
    formula: 'DNA →(Transcription)→ mRNA →(Translation)→ Protein',
    takeaway: 'Transcription happens in the nucleus; translation happens at ribosomes in the cytoplasm.'
  },
  {
    id: 'bg-5',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 2,
    format: 'mc',
    stem: 'When a red-flowered snapdragon is crossed with a white-flowered snapdragon, all offspring have PINK flowers. What type of inheritance pattern does this demonstrate?',
    choices: { W: 'Complete dominance', X: 'Incomplete dominance', Y: 'Codominance', Z: 'Polygenic inheritance' },
    answer: 'X',
    hint: 'The heterozygote shows an intermediate BLEND of the two parent colors.',
    explanation: 'In incomplete dominance, neither allele completely masks the other, producing an intermediate blended phenotype (red + white → pink). In codominance, BOTH traits appear distinctly side-by-side without blending (like spotted roan cattle or AB blood).',
    buzzwords: ['red and white', 'pink', 'intermediate blend'],
    strategy: 'Snapdragons (Pink) = Incomplete Dominance. AB Blood / Speckled feathers = Codominance!',
    formula: 'Blend = Incomplete Dominance  |  Both visible = Codominance',
    takeaway: 'Not every gene obeys Mendel\'s simple dominant/recessive rule.'
  },
  {
    id: 'bg-6',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 2,
    format: 'sa',
    stem: 'According to Chargaff\'s rules, if a sample of double-stranded DNA is composed of 20% adenine (A), what percentage of the DNA is cytosine (C)?',
    answer: '30%',
    accept: ['30', '30%', '30 percent'],
    hint: 'A = T, so A + T = 40%. The remaining 60% is split evenly between C and G!',
    explanation: 'Since A pairs with T, %T = 20%, making A + T = 40%. That leaves 100% − 40% = 60% for C + G. Since %C = %G, cytosine makes up 60% / 2 = 30%.',
    buzzwords: ['Chargaff\'s rules', '20% adenine', 'percentage cytosine'],
    strategy: 'Ultra-fast NSB shortcut: %A + %C ALWAYS equals 50%! So %C = 50% − 20% = 30% in one step!',
    formula: '%A + %C = 50%  ⇒  %C = 50% − 20% = 30%',
    takeaway: 'Because A=T and C=G, one purine plus one pyrimidine from different pairs always sums to 50%.'
  },
  {
    id: 'bg-7',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 3,
    format: 'sa',
    stem: 'How many mRNA nucleotides are required to make up a single codon that specifies one amino acid during translation?',
    answer: '3',
    accept: ['3', 'three', '3 nucleotides', '3 bases'],
    hint: 'With 4 bases (A, U, C, G), 4³ = 64 possible combinations is enough to code for all 20 amino acids.',
    explanation: 'Every codon consists of 3 consecutive mRNA bases (for example, AUG is the start codon for methionine). A 90-nucleotide coding sequence therefore codes for 90 / 3 = 30 amino acids.',
    buzzwords: ['codon', 'mRNA nucleotides', 'one amino acid'],
    strategy: 'Always remember 3 bases = 1 codon = 1 amino acid (and AUG = Start / Methionine!).',
    formula: '3 mRNA bases = 1 Codon = 1 Amino Acid',
    takeaway: 'A single inserted or deleted base shifts the entire 3-base reading frame (frameshift mutation).'
  },
  {
    id: 'bg-8',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 3,
    format: 'mc',
    stem: 'Why are X-linked recessive genetic traits, such as red-green colorblindness, far more common in biological males (XY) than in biological females (XX)?',
    choices: {
      W: 'The trait is carried on the Y chromosome',
      X: 'Males have only one X chromosome, so a single recessive allele is expressed',
      Y: 'Females cannot inherit X chromosomes from their fathers',
      Z: 'Males have twice as many genes for color vision'
    },
    answer: 'X',
    hint: 'A female with one recessive allele on an X chromosome usually has a normal dominant copy on her second X.',
    explanation: 'Because males (XY) have only one X chromosome, they have no second X allele to mask a recessive mutation—so inheriting just ONE affected X from their mother expresses the trait. Females (XX) must inherit two recessive copies.',
    buzzwords: ['X-linked recessive', 'colorblindness', 'more common in males'],
    strategy: 'Remember: fathers pass their Y chromosome to sons, so X-linked traits NEVER pass from father to son!',
    formula: 'Male (XᵃY) = Affected  |  Female (XᴬXᵃ) = Unaffected Carrier',
    takeaway: 'Sons always inherit X-linked traits from their mothers.'
  },

  // ---------- PHOTOSYNTHESIS & CELLULAR RESPIRATION (8 Questions) ----------
  {
    id: 'be-1',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 1,
    format: 'mc',
    stem: 'Which gas is taken IN by plants as a reactant during photosynthesis, and which gas is released as a byproduct?',
    choices: {
      W: 'Oxygen in; carbon dioxide out',
      X: 'Carbon dioxide in; oxygen out',
      Y: 'Nitrogen in; oxygen out',
      Z: 'Carbon dioxide in; methane out'
    },
    answer: 'X',
    hint: 'Recall the equation: 6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂.',
    explanation: 'During photosynthesis, plants absorb carbon dioxide (CO₂) and water (H₂O) using light energy to synthesize glucose (C₆H₁₂O₆) and release oxygen gas (O₂).',
    buzzwords: ['photosynthesis', 'reactant', 'byproduct gas'],
    strategy: 'Photosynthesis and aerobic cellular respiration are chemical reverses of each other!',
    formula: '6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂',
    takeaway: 'Most of a tree\'s solid dry mass actually comes from CO₂ gas in the air, not from soil!'
  },
  {
    id: 'be-2',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 1,
    format: 'sa',
    stem: 'What is the three-letter abbreviation for the primary energy-carrying molecule produced during cellular respiration?',
    answer: 'ATP',
    accept: ['atp', 'adenosine triphosphate'],
    hint: 'It stands for Adenosine Triphosphate.',
    explanation: 'ATP (adenosine triphosphate) stores chemical energy in its high-energy phosphate bonds. Breaking off the third phosphate (ATP → ADP + Pᵢ) releases energy to power cell work.',
    buzzwords: ['energy-carrying molecule', 'cellular respiration', 'energy currency'],
    strategy: 'ATP is the universal "rechargeable battery" of every living cell on Earth.',
    formula: 'ATP → ADP + Pᵢ + Energy',
    takeaway: 'Mitochondria don\'t "make energy from nothing"—they convert glucose\'s bond energy into usable ATP.'
  },
  {
    id: 'be-3',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 1,
    format: 'mc',
    stem: 'Why do most plant leaves appear green to the human eye?',
    choices: {
      W: 'Chlorophyll absorbs green light most strongly',
      X: 'Chlorophyll reflects green light while absorbing red and blue light',
      Y: 'Plant cell walls emit green fluorescence',
      Z: 'Sunlight only contains green wavelengths'
    },
    answer: 'X',
    hint: 'We see whatever wavelengths of light bounce off an object into our eyes!',
    explanation: 'Chlorophyll a and b strongly absorb red and blue-violet wavelengths to power photosynthesis, while reflecting green wavelengths—which is why plants look green and actually grow poorly under pure green light!',
    buzzwords: ['leaves appear green', 'chlorophyll', 'absorbs vs reflects'],
    strategy: 'Classic NSB favorite: if you shine ONLY green light on a plant, its photosynthesis rate drops dramatically!',
    formula: 'Chlorophyll absorbs Red & Blue  |  Reflects Green',
    takeaway: 'The color an opaque pigment appears is the color it REFLECTS, not absorbs.'
  },
  {
    id: 'be-4',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 2,
    format: 'sa',
    stem: 'What is the name of the tiny pores—typically on the underside of plant leaves and bordered by guard cells—that regulate gas exchange and water vapor loss?',
    answer: 'Stomata',
    accept: ['stomata', 'stoma', 'stomates'],
    hint: 'Do not confuse this word with "stroma" (the fluid inside a chloroplast)!',
    explanation: 'Stomata (singular: stoma) open and close via paired guard cells to let CO₂ in for photosynthesis while minimizing water loss through transpiration.',
    buzzwords: ['pores', 'underside of leaves', 'guard cells', 'gas exchange'],
    strategy: 'NSB spelling trap: STOMATA = leaf pores; STROMA = chloroplast fluid (where the Calvin cycle occurs)!',
    formula: 'Guard cells regulate Stomata → CO₂ in, O₂ & H₂O out',
    takeaway: 'In hot, dry weather, plants close their stomata to conserve water even though it slows photosynthesis.'
  },
  {
    id: 'be-5',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 2,
    format: 'mc',
    stem: 'Which statement about PLANTS and cellular respiration is scientifically CORRECT?',
    choices: {
      W: 'Plants perform only photosynthesis and never perform cellular respiration',
      X: 'Plants perform cellular respiration day and night to make ATP',
      Y: 'Plants only perform cellular respiration in their roots',
      Z: 'Plants lack mitochondria'
    },
    answer: 'X',
    hint: 'Photosynthesis stores energy in glucose—how do plant cells turn that glucose into ATP, especially at night?',
    explanation: 'Plant cells contain BOTH chloroplasts AND mitochondria! They perform photosynthesis when light is available, and perform cellular respiration 24 hours a day to break down glucose into ATP.',
    buzzwords: ['plants', 'cellular respiration', 'mitochondria'],
    strategy: 'Huge middle school misconception! Remember: BOTH plants and animals perform cellular respiration.',
    formula: 'Plants = Chloroplasts (make glucose) + Mitochondria (make ATP)',
    takeaway: 'Photosynthesis is making groceries; cellular respiration is eating them for energy—plants do both!'
  },
  {
    id: 'be-6',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 2,
    format: 'sa',
    stem: 'Which vascular tissue in plants is specialized for transporting water and dissolved minerals upward from the roots to the leaves?',
    answer: 'Xylem',
    accept: ['xylem'],
    hint: 'One tissue is xylem and the other is phloem—remember "Phloem = Phood"!',
    explanation: 'Xylem consists of hollow, dead, lignified tubes that pull water upward from roots to leaves via transpiration cohesion-tension. Phloem transports sugars (sap) from leaves to growing parts and roots.',
    buzzwords: ['vascular tissue', 'water upward', 'roots to leaves'],
    strategy: 'Easy mnemonic: "W-X-Y-Z" — Water goes in Xylem! And Phloem sounds like "Food".',
    formula: 'Xylem = Water (up only)  |  Phloem = Sugars (bidirectional)',
    takeaway: 'Tree rings are actually layers of secondary xylem (wood) laid down each year.'
  },
  {
    id: 'be-7',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 3,
    format: 'mc',
    stem: 'During an intense 400-meter sprint, when oxygen delivery to human muscle cells cannot keep pace with demand, muscles switch to anaerobic fermentation and produce which compound?',
    choices: { W: 'Ethanol', X: 'Lactic acid', Y: 'Chlorophyll', Z: 'Oxygen gas' },
    answer: 'X',
    hint: 'Yeast produces ethanol + CO₂; animal muscles produce a different 3-carbon acid.',
    explanation: 'Animal muscle cells perform lactic acid fermentation to regenerate NAD⁺ so glycolysis can keep producing a small burst of ATP (2 ATP per glucose) without oxygen. Yeast performs alcoholic fermentation (ethanol + CO₂).',
    buzzwords: ['intense sprint', 'muscle cells', 'without oxygen', 'fermentation'],
    strategy: 'Split fermentation cleanly: Animals/bacteria (yogurt) → Lactic acid; Yeast (bread/brewing) → Ethanol + CO₂.',
    formula: 'Glucose (no O₂, muscle) → 2 Lactic Acid + 2 ATP',
    takeaway: 'Anaerobic fermentation is fast but inefficient—yielding ~18× less ATP per glucose than aerobic respiration.'
  },
  {
    id: 'be-8',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 3,
    format: 'mc',
    stem: 'Where in a eukaryotic cell does GLYCOLYSIS (the first step of cellular respiration, splitting glucose into two pyruvate molecules) take place?',
    choices: { W: 'Cytoplasm (cytosol)', X: 'Mitochondrial matrix', Y: 'Nucleus', Z: 'Chloroplast stroma' },
    answer: 'W',
    hint: 'Even bacteria (which have NO mitochondria!) can perform glycolysis.',
    explanation: 'Glycolysis occurs in the cytoplasm (cytosol) and requires no oxygen. Only the subsequent aerobic stages (Krebs cycle and electron transport chain) take place inside the mitochondria.',
    buzzwords: ['glycolysis', 'glucose into pyruvate', 'location'],
    strategy: 'Locations of respiration: Glycolysis = Cytoplasm; Krebs Cycle = Mitochondrial Matrix; ETC = Inner Mitochondrial Membrane.',
    formula: 'Glycolysis (Cytoplasm): Glucose → 2 Pyruvate + 2 net ATP',
    takeaway: 'Because glycolysis occurs in the cytoplasm without oxygen, it is one of the oldest metabolic pathways in life.'
  },

  // ---------- HUMAN BODY SYSTEMS, ECOLOGY & EVOLUTION (8 Questions) ----------
  {
    id: 'bb-1',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 1,
    format: 'mc',
    stem: 'Which blood vessels always carry blood AWAY from the heart?',
    choices: { W: 'Veins', X: 'Arteries', Y: 'Capillaries', Z: 'Lymph vessels' },
    answer: 'X',
    hint: 'Both words start with the letter "A"!',
    explanation: 'Arteries ("A" = Away) have thick, muscular elastic walls to handle high pressure as they carry blood away from the heart. Veins carry blood back toward the heart and have one-way valves.',
    buzzwords: ['blood vessels', 'AWAY from the heart'],
    strategy: 'Watch the trap: Do NOT define arteries as "oxygenated blood"! The pulmonary artery carries DEOXYGENATED blood away from the heart to the lungs.',
    formula: 'Arteries = Away from heart  |  Veins = Back to heart',
    takeaway: 'Always classify arteries vs. veins by direction of blood flow, never by oxygen content.'
  },
  {
    id: 'bb-2',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 1,
    format: 'sa',
    stem: 'What are the millions of microscopic, balloon-like air sacs at the tips of bronchioles in the lungs where oxygen diffuses into the blood?',
    answer: 'Alveoli',
    accept: ['alveoli', 'alveolus'],
    hint: 'Their enormous combined surface area (roughly half a tennis court!) maximizes gas exchange.',
    explanation: 'Alveoli (singular: alveolus) are one-cell-thick air sacs surrounded by capillary networks where O₂ diffuses into red blood cells and CO₂ diffuses out to be exhaled.',
    buzzwords: ['air sacs', 'lungs', 'gas exchange'],
    strategy: 'Don\'t mix up Alveoli (lungs, gas exchange) with Villi (small intestine, nutrient absorption) or Nephrons (kidneys, blood filtration)!',
    formula: 'Lungs → Alveoli | Intestine → Villi | Kidney → Nephron',
    takeaway: 'Biology loves maximizing surface area with tiny folded structures (alveoli, villi, root hairs).'
  },
  {
    id: 'bb-3',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 1,
    format: 'mc',
    stem: 'Clownfish gain shelter from predators among stinging sea anemone tentacles, while cleaning parasites and luring food for the anemone. What type of symbiotic relationship is this?',
    choices: { W: 'Parasitism', X: 'Commensalism', Y: 'Mutualism', Z: 'Predation' },
    answer: 'Y',
    hint: 'Both species benefit (+ / +).',
    explanation: 'Mutualism is a (+/+) relationship where both organisms benefit. Commensalism is (+/0, one benefits and the other is unaffected), and parasitism is (+/−, one benefits while harming the host).',
    buzzwords: ['both benefit', 'clownfish and sea anemone', 'symbiosis'],
    strategy: 'Quick symbols: Mutualism (+/+), Commensalism (+/0), Parasitism (+/−).',
    formula: 'Mutualism = + / +',
    takeaway: 'Check what happens to BOTH partners before naming a symbiotic relationship.'
  },
  {
    id: 'bb-4',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 2,
    format: 'sa',
    stem: 'In a typical ecological energy pyramid, roughly what PERCENTAGE of energy is transferred from one trophic level to the next higher trophic level?',
    answer: '10%',
    accept: ['10', '10%', '10 percent', 'ten percent'],
    hint: 'The remaining ~90% is used for metabolism or lost as heat.',
    explanation: 'According to the 10% Rule (Lindeman\'s law), only about 10% of stored energy moves up to the next trophic level—which explains why food chains rarely exceed 4 or 5 levels and why apex predators are relatively rare.',
    buzzwords: ['energy pyramid', 'trophic level', 'percentage transferred'],
    strategy: 'To step UP one trophic level, divide by 10 (drop one zero). To step UP two levels, divide by 100!',
    formula: 'Producers (100%) → Primary (10%) → Secondary (1%) → Tertiary (0.1%)',
    takeaway: 'Energy flows one way and is lost as heat at every step, whereas matter (carbon, water, nitrogen) cycles continuously.'
  },
  {
    id: 'bb-5',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 2,
    format: 'mc',
    stem: 'Which organ of the human digestive system is responsible for the MAJORITY of chemical digestion and nutrient absorption into the bloodstream?',
    choices: { W: 'Esophagus', X: 'Stomach', Y: 'Small intestine', Z: 'Large intestine' },
    answer: 'Y',
    hint: 'Its inner lining is covered in millions of finger-like villi and microvilli.',
    explanation: 'While the stomach churns food with acid and begins digesting protein, the small intestine (with enzymes from the pancreas and bile from the liver/gallbladder) performs the vast majority of chemical digestion and nutrient absorption. The large intestine mainly absorbs water.',
    buzzwords: ['majority of nutrient absorption', 'villi', 'digestive system'],
    strategy: 'Stomach = acid/churning; Small intestine = nutrients; Large intestine = water!',
    formula: 'Small intestine (villi) → Nutrients  |  Large intestine → Water',
    takeaway: 'Despite being called "small" (due to its narrower diameter), the small intestine is ~6 meters long!'
  },
  {
    id: 'bb-6',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 2,
    format: 'mc',
    stem: 'Which region of the human brain is primarily responsible for coordinating voluntary muscle movement, posture, and balance?',
    choices: { W: 'Cerebellum', X: 'Medulla oblongata', Y: 'Hypothalamus', Z: 'Optic nerve' },
    answer: 'W',
    hint: 'Its name means "little brain" and it sits at the lower back of the skull.',
    explanation: 'The cerebellum coordinates balance, posture, and fine motor control. The cerebrum handles conscious thought/memory, and the brainstem (medulla oblongata) controls involuntary essentials like breathing and heart rate.',
    buzzwords: ['balance', 'posture', 'motor coordination', 'brain'],
    strategy: 'Brain trio: Cerebrum = thinking/senses; Cerebellum = balance ("bell" = balance!); Medulla = automatic breathing/heart rate.',
    formula: 'Cerebellum = Balance & Coordination',
    takeaway: 'Damage to the cerebellum makes movements jerky and uncoordinated even though muscles remain strong.'
  },
  {
    id: 'bb-7',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 2,
    format: 'mc',
    stem: 'The forelimbs of humans, bats, whales, and dogs share the exact same underlying bone pattern (humerus, radius, ulna, wrist, fingers) despite performing different functions. What are these called?',
    choices: { W: 'Analogous structures', X: 'Homologous structures', Y: 'Vestigial organs', Z: 'Artificial traits' },
    answer: 'X',
    hint: '"Homo-" means same—same ancestral origin, adapted for different jobs.',
    explanation: 'Homologous structures share a common evolutionary ancestor and similar underlying anatomy (divergent evolution). Analogous structures (like butterfly wings and bird wings) evolved independently for the same function (convergent evolution).',
    buzzwords: ['human arm, bat wing, whale flipper', 'common ancestor', 'same bone pattern'],
    strategy: 'Homologous = Same ancestor, different job. Analogous = Different ancestor, same job (e.g., shark & dolphin fins).',
    formula: 'Homologous → Divergent Evolution | Analogous → Convergent Evolution',
    takeaway: 'Homologous bones are among the strongest anatomical evidence for common descent.'
  },
  {
    id: 'bb-8',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 3,
    format: 'sa',
    stem: 'Which hormone, secreted by beta cells of the pancreas, lowers blood glucose levels by signaling liver and muscle cells to absorb sugar?',
    answer: 'Insulin',
    accept: ['insulin'],
    hint: 'People with Type 1 diabetes must monitor blood sugar and inject this hormone.',
    explanation: 'Insulin lowers blood glucose by promoting cellular uptake and glycogen storage in the liver. Its partner hormone, glucagon (also from the pancreas), does the opposite—raising blood glucose when you are hungry!',
    buzzwords: ['pancreas', 'lowers blood glucose', 'hormone'],
    strategy: 'Know the pancreas glucose pair: Insulin brings glucose IN to cells (lowers blood sugar); Glucagon acts when "glucose is gone" (raises blood sugar)!',
    formula: 'High blood sugar → Insulin  |  Low blood sugar → Glucagon',
    takeaway: 'Insulin and glucagon form a classic negative-feedback loop maintaining homeostasis.'
  },
  // ---------- EXTRA LEVEL 1 WARM-UPS & LEVEL 5 NATIONALS CHALLENGES ----------
  {
    id: 'bc-9',
    subject: 'biology',
    topic: 'bio-cells',
    difficulty: 1,
    level: 1,
    format: 'mc',
    stem: 'Which organelle is famous for generating most of a eukaryotic cell\'s ATP energy through aerobic respiration?',
    choices: { W: 'Mitochondrion', X: 'Cell wall', Y: 'Vacuole', Z: 'Flagellum' },
    answer: 'W',
    hint: 'Often nicknamed the "powerhouse of the cell."',
    explanation: 'Mitochondria convert chemical energy in food molecules (like glucose derivatives) into ATP through the Krebs cycle and electron transport chain.',
    buzzwords: ['ATP energy', 'aerobic respiration', 'powerhouse'],
    strategy: 'Bonus fact: Mitochondria have their own circular DNA and double membrane—evidence of the Endosymbiotic Theory!',
    formula: 'Mitochondria → Aerobic ATP production',
    takeaway: 'Active cells like heart muscle cells pack thousands of mitochondria.'
  },
  {
    id: 'bg-9',
    subject: 'biology',
    topic: 'bio-genetics',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'In a classic Mendelian dihybrid cross between two doubly heterozygous pea plants (RrYy × RrYy), what FRACTION of the offspring are expected to show BOTH recessive traits (rryy)?',
    answer: '1/16',
    accept: ['1/16', '1 out of 16', '1 in 16', '6.25%', '0.0625'],
    hint: 'Multiply the independent probabilities of each single-gene cross: P(rr) × P(yy) = ¼ × ¼!',
    explanation: 'In Rr × Rr, P(rr) = 1/4. In Yy × Yy, P(yy) = 1/4. Because the genes assort independently, P(rryy) = (1/4)(1/4) = 1/16 (the famous "1" in the 9:3:3:1 ratio!).',
    buzzwords: ['dihybrid cross', 'RrYy × RrYy', 'both recessive'],
    strategy: 'NEVER draw a 16-box Punnett square under time pressure—just multiply separate 1-gene probabilities!',
    formula: 'P(rr and yy) = ¼ × ¼ = 1/16   (9:3:3:1 ratio)',
    takeaway: 'Independent assortment lets you split any multi-gene cross into simple 2×2 probabilities.'
  },
  {
    id: 'be-9',
    subject: 'biology',
    topic: 'bio-energy',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'Inside a chloroplast, what is the name of the light-independent cycle (taking place in the stroma) that fixes carbon dioxide into 3-carbon sugars to build glucose?',
    answer: 'Calvin cycle',
    accept: ['calvin cycle', 'the calvin cycle', 'calvin-benson cycle', 'calvin benson cycle'],
    hint: 'Named after chemist Melvin Calvin (not the Krebs cycle, which is in mitochondria!).',
    explanation: 'The Calvin cycle (using ATP and NADPH from the light-dependent reactions in the thylakoids, plus the enzyme RuBisCO) fixes CO₂ into organic sugar molecules in the chloroplast stroma.',
    buzzwords: ['chloroplast stroma', 'light-independent', 'fixes CO2'],
    strategy: 'Don\'t mix up the two cycles! Calvin Cycle = Chloroplast (photosynthesis); Krebs/Citric Acid Cycle = Mitochondria (respiration)!',
    formula: 'Thylakoid = Light Reactions  |  Stroma = Calvin Cycle',
    takeaway: 'Light reactions make ATP/NADPH and release O₂; the Calvin cycle uses them to turn CO₂ into sugar.'
  },
  {
    id: 'bb-9',
    subject: 'biology',
    topic: 'bio-body-eco',
    difficulty: 3,
    level: 5,
    format: 'sa',
    stem: 'What is the functional filtering unit of the human kidney, of which each kidney contains roughly one million?',
    answer: 'Nephron',
    accept: ['nephron', 'nephrons'],
    hint: 'A kidney specialist is called a nephrologist!',
    explanation: 'Each nephron filters blood plasma through its glomerulus and Bowman\'s capsule, reabsorbs water and essential nutrients along tubules, and excretes nitrogenous waste (urea) as urine.',
    buzzwords: ['functional unit', 'human kidney', 'filters blood'],
    strategy: 'Functional units trio: Nervous system = Neuron; Lungs = Alveolus; Kidneys = Nephron!',
    formula: 'Kidney → ~1,000,000 Nephrons (filtration & water balance)',
    takeaway: 'Nephrons maintain water, salt, and blood pH homeostasis every minute.'
  }
);
