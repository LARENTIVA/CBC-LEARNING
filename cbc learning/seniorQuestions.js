// High-Quality Questions for Senior Secondary (Grades 10-12)

const seniorQuestions = {
    grade10: {
        mathematics: [
            // Quadratic Equations
            { question: "Solve: x² - 5x + 6 = 0", options: ["x = 2 or 3", "x = 1 or 6", "x = -2 or -3", "x = 5 or 6"], correct: 0 },
            { question: "Factorize: x² - 9", options: ["(x+3)(x-3)", "(x+9)(x-1)", "x(x-9)", "(x-3)²"], correct: 0 },
            { question: "Complete the square: x² + 6x + __", options: ["9", "6", "3", "12"], correct: 0 },
            { question: "Discriminant of x² + 2x + 1", options: ["0", "4", "-4", "1"], correct: 0 },
            { question: "Roots of x² - 4 = 0", options: ["±2", "±4", "2", "4"], correct: 0 },
            
            // Functions
            { question: "If f(x) = 3x - 2, find f(4)", options: ["10", "12", "8", "14"], correct: 0 },
            { question: "Domain of f(x) = √x", options: ["x ≥ 0", "all real", "x > 0", "x ≤ 0"], correct: 0 },
            { question: "Inverse of f(x) = 2x + 3", options: ["(x-3)/2", "(x+3)/2", "2x-3", "x/2-3"], correct: 0 },
            { question: "Range of f(x) = x²", options: ["y ≥ 0", "all real", "y > 0", "y ≤ 0"], correct: 0 },
            { question: "If f(x) = x² - 1, find f(-2)", options: ["3", "5", "-3", "1"], correct: 0 },
            
            // Trigonometry
            { question: "sin²θ + cos²θ = ?", options: ["1", "0", "2", "sin2θ"], correct: 0 },
            { question: "tan(45°) = ?", options: ["1", "0", "√3", "1/√2"], correct: 0 },
            { question: "sin(90°) = ?", options: ["1", "0", "1/2", "√3/2"], correct: 0 },
            { question: "cos(0°) = ?", options: ["1", "0", "-1", "1/2"], correct: 0 },
            { question: "If sinθ = 3/5, find cosθ (acute)", options: ["4/5", "3/4", "5/3", "5/4"], correct: 0 },
            
            // Geometry
            { question: "Area of circle, radius 7 (π=22/7)", options: ["154", "44", "308", "22"], correct: 0 },
            { question: "Volume of cylinder: r=3, h=7", options: ["63π", "21π", "42π", "9π"], correct: 0 },
            { question: "Surface area of cube, side 5", options: ["150", "125", "75", "25"], correct: 0 },
            { question: "Pythagoras: a=5, b=12, c=?", options: ["13", "17", "7", "15"], correct: 0 },
            { question: "Angle sum in pentagon", options: ["540°", "360°", "720°", "180°"], correct: 0 }
        ],
        
        physics: [
            // Mechanics
            { question: "Newton's 2nd law: F = ?", options: ["ma", "mv", "m/a", "a/m"], correct: 0 },
            { question: "SI unit of momentum", options: ["kg·m/s", "N", "J", "W"], correct: 0 },
            { question: "Kinetic energy formula", options: ["½mv²", "mgh", "mv", "Fd"], correct: 0 },
            { question: "Potential energy formula", options: ["mgh", "½mv²", "mv", "Fd"], correct: 0 },
            { question: "Work = ?", options: ["Force × distance", "Force × time", "mass × velocity", "power × time"], correct: 0 },
            
            // Electricity
            { question: "Ohm's law: V = ?", options: ["IR", "I/R", "R/I", "I+R"], correct: 0 },
            { question: "SI unit of resistance", options: ["Ohm (Ω)", "Ampere", "Volt", "Watt"], correct: 0 },
            { question: "Power formula", options: ["VI", "V/I", "I/V", "V+I"], correct: 0 },
            { question: "Series resistors: Total R = ?", options: ["R₁ + R₂", "R₁ × R₂", "1/R₁ + 1/R₂", "R₁/R₂"], correct: 0 },
            { question: "What is a conductor?", options: ["allows current flow", "blocks current", "stores charge", "generates current"], correct: 0 },
            
            // Waves
            { question: "Speed of light in vacuum", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"], correct: 0 },
            { question: "Wave equation: v = ?", options: ["fλ", "f/λ", "λ/f", "f+λ"], correct: 0 },
            { question: "Frequency unit", options: ["Hertz", "Meter", "Second", "Watt"], correct: 0 },
            { question: "What is refraction?", options: ["bending of light", "reflection of light", "absorption of light", "emission of light"], correct: 0 },
            { question: "Sound travels fastest in", options: ["solids", "liquids", "gases", "vacuum"], correct: 0 }
        ],
        
        chemistry: [
            // Atomic Structure
            { question: "Atomic number = number of", options: ["protons", "neutrons", "electrons", "nucleons"], correct: 0 },
            { question: "Mass number = protons + ?", options: ["neutrons", "electrons", "atoms", "molecules"], correct: 0 },
            { question: "Electron configuration of Na (11)", options: ["2,8,1", "2,8,2", "2,7,2", "2,8,8"], correct: 0 },
            { question: "Valency of oxygen", options: ["2", "1", "3", "4"], correct: 0 },
            { question: "What is an isotope?", options: ["same protons, different neutrons", "different protons", "same neutrons", "different electrons"], correct: 0 },
            
            // Chemical Bonding
            { question: "Ionic bond involves", options: ["electron transfer", "electron sharing", "no electrons", "proton transfer"], correct: 0 },
            { question: "Covalent bond involves", options: ["electron sharing", "electron transfer", "no electrons", "ion formation"], correct: 0 },
            { question: "Formula of water", options: ["H₂O", "HO", "H₃O", "H₂O₂"], correct: 0 },
            { question: "NaCl is an example of", options: ["ionic compound", "covalent compound", "metallic bond", "hydrogen bond"], correct: 0 },
            { question: "Valency of carbon", options: ["4", "2", "3", "1"], correct: 0 },
            
            // Acids and Bases
            { question: "pH of neutral solution", options: ["7", "0", "14", "1"], correct: 0 },
            { question: "pH < 7 indicates", options: ["acid", "base", "neutral", "salt"], correct: 0 },
            { question: "Which is a strong acid?", options: ["HCl", "CH₃COOH", "H₂O", "NaOH"], correct: 0 },
            { question: "Which is a base?", options: ["NaOH", "HCl", "H₂SO₄", "HNO₃"], correct: 0 },
            { question: "Acid + Base → ?", options: ["Salt + Water", "Oxide", "Metal", "Gas"], correct: 0 }
        ],
        
        biology: [
            // Cell Biology
            { question: "Powerhouse of the cell", options: ["mitochondria", "nucleus", "ribosome", "chloroplast"], correct: 0 },
            { question: "Controls cell activities", options: ["nucleus", "mitochondria", "cell membrane", "cytoplasm"], correct: 0 },
            { question: "Site of photosynthesis", options: ["chloroplast", "mitochondria", "nucleus", "ribosome"], correct: 0 },
            { question: "Cell membrane is", options: ["semi-permeable", "impermeable", "fully permeable", "non-permeable"], correct: 0 },
            { question: "What is mitosis?", options: ["cell division", "cell growth", "cell death", "cell movement"], correct: 0 },
            
            // Genetics
            { question: "DNA stands for", options: ["Deoxyribonucleic Acid", "Deoxyribose Acid", "Nucleic Acid", "Ribonucleic Acid"], correct: 0 },
            { question: "Gene is a unit of", options: ["heredity", "energy", "growth", "reproduction"], correct: 0 },
            { question: "Chromosome number in humans", options: ["46", "23", "48", "44"], correct: 0 },
            { question: "Dominant allele is represented by", options: ["capital letter", "small letter", "number", "symbol"], correct: 0 },
            { question: "What is a genotype?", options: ["genetic makeup", "physical appearance", "behavior", "environment"], correct: 0 }
        ]
    },
    
    grade11: {
        mathematics: [
            // Calculus Introduction
            { question: "Derivative of x²", options: ["2x", "x", "x²", "2"], correct: 0 },
            { question: "Derivative of constant", options: ["0", "1", "constant", "x"], correct: 0 },
            { question: "∫x dx = ?", options: ["x²/2 + C", "x + C", "x³/3 + C", "2x + C"], correct: 0 },
            { question: "Gradient of y = 5x + 2", options: ["5", "2", "7", "5x"], correct: 0 },
            { question: "Derivative of 3x³", options: ["9x²", "3x²", "x³", "9x"], correct: 0 },
            
            // Sequences and Series
            { question: "Next term: 2, 4, 6, 8, __", options: ["10", "12", "9", "16"], correct: 0 },
            { question: "Sum of first n natural numbers", options: ["n(n+1)/2", "n²", "2n", "n+1"], correct: 0 },
            { question: "Geometric sequence: 2, 6, 18, __", options: ["54", "24", "36", "72"], correct: 0 },
            { question: "Arithmetic mean of 10 and 20", options: ["15", "30", "10", "20"], correct: 0 },
            { question: "Common ratio in 3, 9, 27", options: ["3", "6", "9", "27"], correct: 0 },
            
            // Vectors
            { question: "Magnitude of vector (3,4)", options: ["5", "7", "12", "1"], correct: 0 },
            { question: "Unit vector has magnitude", options: ["1", "0", "∞", "variable"], correct: 0 },
            { question: "Dot product of perpendicular vectors", options: ["0", "1", "-1", "∞"], correct: 0 },
            { question: "Vector addition is", options: ["commutative", "not commutative", "undefined", "complex"], correct: 0 },
            { question: "Zero vector has magnitude", options: ["0", "1", "-1", "undefined"], correct: 0 }
        ],
        
        physics: [
            // Advanced Mechanics
            { question: "Impulse = ?", options: ["change in momentum", "force", "velocity", "acceleration"], correct: 0 },
            { question: "Conservation of momentum applies in", options: ["isolated system", "open system", "any system", "no system"], correct: 0 },
            { question: "Elastic collision conserves", options: ["KE and momentum", "only KE", "only momentum", "neither"], correct: 0 },
            { question: "Centripetal force formula", options: ["mv²/r", "mvr", "mr/v", "v/mr"], correct: 0 },
            { question: "Angular velocity unit", options: ["rad/s", "m/s", "Hz", "rpm"], correct: 0 },
            
            // Thermodynamics
            { question: "First law of thermodynamics", options: ["energy conservation", "entropy increase", "heat flow", "work done"], correct: 0 },
            { question: "Absolute zero is", options: ["-273°C", "0°C", "-100°C", "-200°C"], correct: 0 },
            { question: "Heat capacity unit", options: ["J/K", "J", "K", "W"], correct: 0 },
            { question: "Ideal gas equation: PV = ?", options: ["nRT", "RT", "nT", "T"], correct: 0 },
            { question: "Specific heat capacity unit", options: ["J/(kg·K)", "J/K", "J/kg", "K/J"], correct: 0 }
        ],
        
        chemistry: [
            // Organic Chemistry
            { question: "General formula of alkanes", options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙHₙ", "CₙH₂ₙ₋₂"], correct: 0 },
            { question: "Functional group in alcohols", options: ["-OH", "-COOH", "-CHO", "-CO-"], correct: 0 },
            { question: "Methane formula", options: ["CH₄", "C₂H₆", "C₃H₈", "CH₃"], correct: 0 },
            { question: "Isomers have", options: ["same formula, different structure", "different formula", "same structure", "no relation"], correct: 0 },
            { question: "Saturated hydrocarbons are", options: ["alkanes", "alkenes", "alkynes", "aromatics"], correct: 0 },
            
            // Chemical Kinetics
            { question: "Catalyst affects", options: ["reaction rate", "equilibrium position", "yield", "temperature"], correct: 0 },
            { question: "Activation energy is", options: ["minimum energy needed", "maximum energy", "average energy", "total energy"], correct: 0 },
            { question: "Increasing temperature", options: ["increases rate", "decreases rate", "no effect", "stops reaction"], correct: 0 },
            { question: "Rate of reaction depends on", options: ["concentration", "color", "taste", "smell"], correct: 0 },
            { question: "Catalyst is", options: ["not consumed", "consumed", "produced", "changed"], correct: 0 }
        ],
        
        biology: [
            // Evolution
            { question: "Natural selection was proposed by", options: ["Darwin", "Mendel", "Watson", "Lamarck"], correct: 0 },
            { question: "Survival of the", options: ["fittest", "strongest", "largest", "oldest"], correct: 0 },
            { question: "Adaptation helps organisms", options: ["survive", "die", "migrate", "hibernate"], correct: 0 },
            { question: "Fossils provide evidence of", options: ["evolution", "creation", "extinction only", "nothing"], correct: 0 },
            { question: "Variation is caused by", options: ["mutation", "adaptation", "selection", "extinction"], correct: 0 },
            
            // Ecology
            { question: "Producers are", options: ["plants", "herbivores", "carnivores", "decomposers"], correct: 0 },
            { question: "Food chain starts with", options: ["producer", "consumer", "decomposer", "predator"], correct: 0 },
            { question: "Decomposers include", options: ["bacteria", "plants", "herbivores", "carnivores"], correct: 0 },
            { question: "Trophic level 1 is", options: ["producers", "herbivores", "carnivores", "decomposers"], correct: 0 },
            { question: "Energy flow in ecosystem is", options: ["one-way", "cyclic", "bidirectional", "random"], correct: 0 }
        ]
    },
    
    grade12: {
        mathematics: [
            // Advanced Calculus
            { question: "∫sin(x) dx = ?", options: ["-cos(x) + C", "cos(x) + C", "sin(x) + C", "-sin(x) + C"], correct: 0 },
            { question: "d/dx[ln(x)] = ?", options: ["1/x", "x", "ln(x)", "e^x"], correct: 0 },
            { question: "∫e^x dx = ?", options: ["e^x + C", "xe^x + C", "e^(x+1) + C", "ln(x) + C"], correct: 0 },
            { question: "Derivative of sin(x)", options: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"], correct: 0 },
            { question: "Chain rule: d/dx[f(g(x))] = ?", options: ["f'(g(x))·g'(x)", "f'(x)·g'(x)", "f(x)·g(x)", "f'(x)+g'(x)"], correct: 0 },
            
            // Probability
            { question: "P(A∪B) = P(A) + P(B) - ?", options: ["P(A∩B)", "P(A)", "P(B)", "0"], correct: 0 },
            { question: "Probability range", options: ["0 to 1", "-1 to 1", "0 to ∞", "any value"], correct: 0 },
            { question: "P(certain event) = ?", options: ["1", "0", "0.5", "∞"], correct: 0 },
            { question: "P(impossible event) = ?", options: ["0", "1", "0.5", "-1"], correct: 0 },
            { question: "Independent events: P(A∩B) = ?", options: ["P(A)·P(B)", "P(A)+P(B)", "P(A)-P(B)", "P(A)/P(B)"], correct: 0 },
            
            // Matrices
            { question: "Identity matrix has", options: ["1s on diagonal", "0s on diagonal", "all 1s", "all 0s"], correct: 0 },
            { question: "Determinant of 2×2 matrix [a b; c d]", options: ["ad-bc", "ac-bd", "ab-cd", "ad+bc"], correct: 0 },
            { question: "Matrix multiplication is", options: ["not commutative", "commutative", "undefined", "always zero"], correct: 0 },
            { question: "Transpose of [a b; c d]", options: ["[a c; b d]", "[d c; b a]", "[b a; d c]", "[a b; c d]"], correct: 0 },
            { question: "Inverse exists if determinant ≠", options: ["0", "1", "-1", "∞"], correct: 0 }
        ],
        
        physics: [
            // Modern Physics
            { question: "E = mc² relates", options: ["mass and energy", "force and mass", "energy and power", "mass and velocity"], correct: 0 },
            { question: "Photoelectric effect shows light is", options: ["particle", "wave", "both", "neither"], correct: 0 },
            { question: "Planck's constant unit", options: ["J·s", "J", "s", "W"], correct: 0 },
            { question: "Quantum of light is", options: ["photon", "electron", "proton", "neutron"], correct: 0 },
            { question: "Uncertainty principle by", options: ["Heisenberg", "Einstein", "Planck", "Bohr"], correct: 0 },
            
            // Nuclear Physics
            { question: "Alpha particle is", options: ["He nucleus", "electron", "proton", "neutron"], correct: 0 },
            { question: "Beta particle is", options: ["electron", "proton", "neutron", "photon"], correct: 0 },
            { question: "Half-life is time for", options: ["half to decay", "all to decay", "quarter to decay", "none to decay"], correct: 0 },
            { question: "Nuclear fission is", options: ["splitting nucleus", "joining nuclei", "electron emission", "photon emission"], correct: 0 },
            { question: "Nuclear fusion occurs in", options: ["sun", "earth core", "atmosphere", "ocean"], correct: 0 }
        ],
        
        chemistry: [
            // Equilibrium
            { question: "At equilibrium, rate forward = rate", options: ["backward", "zero", "infinite", "forward"], correct: 0 },
            { question: "Le Chatelier's principle: system opposes", options: ["change", "equilibrium", "reaction", "products"], correct: 0 },
            { question: "Kc is", options: ["equilibrium constant", "rate constant", "gas constant", "Boltzmann constant"], correct: 0 },
            { question: "Increasing pressure favors", options: ["fewer moles", "more moles", "no change", "stops reaction"], correct: 0 },
            { question: "Catalyst affects", options: ["rate only", "equilibrium only", "both", "neither"], correct: 0 },
            
            // Electrochemistry
            { question: "Oxidation is", options: ["loss of electrons", "gain of electrons", "no change", "proton transfer"], correct: 0 },
            { question: "Reduction is", options: ["gain of electrons", "loss of electrons", "no change", "neutron gain"], correct: 0 },
            { question: "Anode is", options: ["positive", "negative", "neutral", "variable"], correct: 0 },
            { question: "Cathode is", options: ["negative", "positive", "neutral", "variable"], correct: 0 },
            { question: "Electrolysis requires", options: ["electricity", "heat", "light", "pressure"], correct: 0 }
        ],
        
        biology: [
            // Human Physiology
            { question: "Insulin is produced by", options: ["pancreas", "liver", "kidney", "heart"], correct: 0 },
            { question: "Nephron is found in", options: ["kidney", "liver", "heart", "lung"], correct: 0 },
            { question: "Alveoli are in", options: ["lungs", "heart", "kidney", "liver"], correct: 0 },
            { question: "Hemoglobin carries", options: ["oxygen", "carbon dioxide", "nitrogen", "hydrogen"], correct: 0 },
            { question: "Synapse is between", options: ["neurons", "muscles", "bones", "organs"], correct: 0 },
            
            // Biotechnology
            { question: "PCR is used for", options: ["DNA amplification", "protein synthesis", "cell division", "gene deletion"], correct: 0 },
            { question: "Genetic engineering involves", options: ["DNA manipulation", "cell culture", "breeding", "selection"], correct: 0 },
            { question: "Plasmid is found in", options: ["bacteria", "virus", "plant", "animal"], correct: 0 },
            { question: "Restriction enzyme", options: ["cuts DNA", "joins DNA", "copies DNA", "destroys DNA"], correct: 0 },
            { question: "GMO stands for", options: ["Genetically Modified Organism", "Gene Modification Organism", "Genetic Mutation Organism", "Gene Mapping Organism"], correct: 0 }
        ]
    }
};


// Adding other subjects for Senior Secondary
seniorQuestions.grade10.cre = [
    { question: "Prophets in Old Testament were", options: ["God's messengers", "kings", "priests", "soldiers"], correct: 0 },
    { question: "Prophet who anointed David", options: ["Samuel", "Nathan", "Elijah", "Elisha"], correct: 0 },
    { question: "King David's son who built temple", options: ["Solomon", "Absalom", "Rehoboam", "Jeroboam"], correct: 0 },
    { question: "Prophet taken to heaven in chariot", options: ["Elijah", "Elisha", "Isaiah", "Jeremiah"], correct: 0 },
    { question: "Prophet who saw valley of dry bones", options: ["Ezekiel", "Daniel", "Isaiah", "Jeremiah"], correct: 0 },
    { question: "Prophet swallowed by fish", options: ["Jonah", "Daniel", "Ezekiel", "Hosea"], correct: 0 },
    { question: "Prophet who interpreted dreams", options: ["Daniel", "Joseph", "Ezekiel", "Isaiah"], correct: 0 },
    { question: "Major prophets include", options: ["Isaiah, Jeremiah, Ezekiel", "Hosea, Joel, Amos", "Jonah, Micah, Nahum", "Haggai, Zechariah, Malachi"], correct: 0 },
    { question: "Wisdom literature includes", options: ["Proverbs, Ecclesiastes", "Genesis, Exodus", "Matthew, Mark", "Romans, Corinthians"], correct: 0 },
    { question: "Psalms were written mainly by", options: ["David", "Solomon", "Moses", "Samuel"], correct: 0 }
];

seniorQuestions.grade10.ire = [
    { question: "Seerah refers to", options: ["Prophet's biography", "Quran", "Hadith", "Fiqh"], correct: 0 },
    { question: "Hadith is", options: ["Prophet's sayings", "Quran verses", "Islamic law", "prayer"], correct: 0 },
    { question: "Sunnah refers to", options: ["Prophet's practices", "Quran only", "prayer only", "fasting only"], correct: 0 },
    { question: "Sahih Bukhari is a collection of", options: ["Hadith", "Quran verses", "prayers", "laws"], correct: 0 },
    { question: "Fiqh means", options: ["Islamic jurisprudence", "prayer", "fasting", "charity"], correct: 0 },
    { question: "Shariah is", options: ["Islamic law", "prayer", "fasting", "pilgrimage"], correct: 0 },
    { question: "Ijma means", options: ["consensus", "analogy", "Quran", "Hadith"], correct: 0 },
    { question: "Qiyas means", options: ["analogy", "consensus", "Quran", "Hadith"], correct: 0 },
    { question: "Sources of Islamic law include", options: ["Quran and Sunnah", "only Quran", "only Hadith", "only Ijma"], correct: 0 },
    { question: "Tafsir is", options: ["Quran interpretation", "Hadith collection", "prayer", "fasting"], correct: 0 }
];

seniorQuestions.grade10.agriculture = [
    { question: "Agroforestry combines", options: ["trees and crops", "only trees", "only crops", "only animals"], correct: 0 },
    { question: "Contour plowing prevents", options: ["soil erosion", "weeds", "pests", "diseases"], correct: 0 },
    { question: "Terracing is used on", options: ["slopes", "flat land", "valleys", "swamps"], correct: 0 },
    { question: "Mulching helps to", options: ["conserve moisture", "increase erosion", "attract pests", "reduce fertility"], correct: 0 },
    { question: "Cover crops protect", options: ["soil", "animals", "buildings", "tools"], correct: 0 },
    { question: "Green manure is", options: ["plowed-in plants", "animal waste", "chemical fertilizer", "compost"], correct: 0 },
    { question: "Organic farming avoids", options: ["chemicals", "water", "sunlight", "soil"], correct: 0 },
    { question: "IPM stands for", options: ["Integrated Pest Management", "Insect Prevention Method", "Internal Plant Mechanism", "Improved Planting Method"], correct: 0 },
    { question: "Biological control uses", options: ["natural enemies", "chemicals", "fire", "water"], correct: 0 },
    { question: "Crop insurance protects against", options: ["losses", "profits", "sales", "purchases"], correct: 0 }
];

seniorQuestions.grade10.homescience = [
    { question: "Adolescence is period of", options: ["rapid growth", "slow growth", "no growth", "decline"], correct: 0 },
    { question: "Puberty involves", options: ["physical changes", "no changes", "mental changes only", "emotional changes only"], correct: 0 },
    { question: "Peer pressure can be", options: ["positive or negative", "only positive", "only negative", "neutral"], correct: 0 },
    { question: "Self-esteem is", options: ["how you value yourself", "how others value you", "your wealth", "your appearance"], correct: 0 },
    { question: "Assertiveness means", options: ["expressing yourself confidently", "being aggressive", "being passive", "being silent"], correct: 0 },
    { question: "Conflict resolution involves", options: ["finding solutions", "fighting", "avoiding", "ignoring"], correct: 0 },
    { question: "Communication skills include", options: ["listening and speaking", "only speaking", "only listening", "only writing"], correct: 0 },
    { question: "Decision making involves", options: ["weighing options", "random choice", "no thinking", "following others"], correct: 0 },
    { question: "Goal setting helps to", options: ["achieve objectives", "waste time", "avoid work", "procrastinate"], correct: 0 },
    { question: "Time management means", options: ["using time wisely", "wasting time", "having no schedule", "sleeping more"], correct: 0 }
];

seniorQuestions.grade10.business = [
    { question: "Entrepreneur is", options: ["risk taker", "employee", "consumer", "government worker"], correct: 0 },
    { question: "Business plan includes", options: ["goals and strategies", "only goals", "only strategies", "nothing"], correct: 0 },
    { question: "SWOT analysis examines", options: ["Strengths, Weaknesses, Opportunities, Threats", "Sales, Wages, Operations, Taxes", "Supply, Workers, Output, Trade", "Stock, Wealth, Orders, Transport"], correct: 0 },
    { question: "Market research helps to", options: ["understand customers", "avoid customers", "increase costs", "reduce sales"], correct: 0 },
    { question: "Target market is", options: ["specific customer group", "all people", "no one", "competitors"], correct: 0 },
    { question: "Marketing mix includes", options: ["Product, Price, Place, Promotion", "only Product", "only Price", "only Place"], correct: 0 },
    { question: "Branding helps to", options: ["identify products", "confuse customers", "increase costs", "reduce quality"], correct: 0 },
    { question: "Advertising aims to", options: ["inform and persuade", "confuse", "hide products", "increase costs"], correct: 0 },
    { question: "Customer service involves", options: ["meeting customer needs", "ignoring customers", "overcharging", "poor quality"], correct: 0 },
    { question: "Quality control ensures", options: ["standards are met", "poor products", "high costs", "low sales"], correct: 0 }
];

// Grade 11
seniorQuestions.grade11.cre = [
    { question: "Sermon on the Mount includes", options: ["Beatitudes", "Ten Commandments", "Lord's Prayer only", "Parables"], correct: 0 },
    { question: "Beatitudes start with", options: ["Blessed are", "Woe to", "Happy are", "Cursed are"], correct: 0 },
    { question: "Jesus taught using", options: ["parables", "only commands", "only laws", "only prayers"], correct: 0 },
    { question: "Parable of Lost Son teaches", options: ["forgiveness", "revenge", "punishment", "rejection"], correct: 0 },
    { question: "Parable of Sower teaches about", options: ["receiving God's word", "farming", "money", "power"], correct: 0 },
    { question: "Greatest miracle of Jesus", options: ["resurrection", "walking on water", "feeding 5000", "healing blind"], correct: 0 },
    { question: "Last Supper instituted", options: ["Holy Communion", "Baptism", "Confirmation", "Marriage"], correct: 0 },
    { question: "Pentecost brought", options: ["Holy Spirit", "Jesus", "angels", "prophets"], correct: 0 },
    { question: "Paul was converted on road to", options: ["Damascus", "Jerusalem", "Rome", "Athens"], correct: 0 },
    { question: "Paul wrote letters to", options: ["churches", "kings", "prophets", "angels"], correct: 0 }
];

seniorQuestions.grade11.ire = [
    { question: "Ihsan means", options: ["excellence in worship", "faith", "submission", "charity"], correct: 0 },
    { question: "Tawakkul means", options: ["trust in Allah", "prayer", "fasting", "charity"], correct: 0 },
    { question: "Sabr means", options: ["patience", "prayer", "fasting", "charity"], correct: 0 },
    { question: "Shukr means", options: ["gratitude", "prayer", "fasting", "charity"], correct: 0 },
    { question: "Tawbah means", options: ["repentance", "prayer", "fasting", "charity"], correct: 0 },
    { question: "Halal means", options: ["permissible", "forbidden", "doubtful", "obligatory"], correct: 0 },
    { question: "Haram means", options: ["forbidden", "permissible", "recommended", "optional"], correct: 0 },
    { question: "Makruh means", options: ["disliked", "forbidden", "obligatory", "recommended"], correct: 0 },
    { question: "Mustahabb means", options: ["recommended", "obligatory", "forbidden", "disliked"], correct: 0 },
    { question: "Fard means", options: ["obligatory", "recommended", "permissible", "forbidden"], correct: 0 }
];

seniorQuestions.grade11.agriculture = [
    { question: "Hydroponics is growing plants in", options: ["water", "soil", "air", "sand"], correct: 0 },
    { question: "Greenhouse provides", options: ["controlled environment", "natural conditions", "no protection", "only shade"], correct: 0 },
    { question: "Drip irrigation saves", options: ["water", "time", "money", "labor"], correct: 0 },
    { question: "Precision agriculture uses", options: ["technology", "traditional methods", "no tools", "manual labor"], correct: 0 },
    { question: "Sustainable agriculture focuses on", options: ["long-term productivity", "short-term gains", "maximum chemicals", "soil depletion"], correct: 0 },
    { question: "Organic certification requires", options: ["no synthetic chemicals", "any chemicals", "maximum pesticides", "no standards"], correct: 0 },
    { question: "Value addition increases", options: ["product worth", "production cost", "waste", "losses"], correct: 0 },
    { question: "Agribusiness combines", options: ["agriculture and business", "only farming", "only business", "only marketing"], correct: 0 },
    { question: "Cooperative farming involves", options: ["group effort", "individual work", "no cooperation", "competition"], correct: 0 },
    { question: "Contract farming provides", options: ["guaranteed market", "no market", "uncertain prices", "no support"], correct: 0 }
];

seniorQuestions.grade11.homescience = [
    { question: "Family planning helps to", options: ["space children", "have many children", "avoid marriage", "delay marriage"], correct: 0 },
    { question: "Prenatal care is care during", options: ["pregnancy", "after birth", "before marriage", "childhood"], correct: 0 },
    { question: "Postnatal care is care", options: ["after birth", "during pregnancy", "before pregnancy", "during labor"], correct: 0 },
    { question: "Exclusive breastfeeding for", options: ["6 months", "1 month", "1 year", "2 years"], correct: 0 },
    { question: "Immunization prevents", options: ["diseases", "growth", "development", "nutrition"], correct: 0 },
    { question: "Child development includes", options: ["physical, mental, social", "only physical", "only mental", "only social"], correct: 0 },
    { question: "Parenting styles include", options: ["authoritative, permissive, authoritarian", "only strict", "only lenient", "only neglectful"], correct: 0 },
    { question: "Discipline should be", options: ["consistent and fair", "harsh", "absent", "random"], correct: 0 },
    { question: "Child abuse can be", options: ["physical, emotional, neglect", "only physical", "only emotional", "only neglect"], correct: 0 },
    { question: "Children's rights include right to", options: ["education", "work", "marry", "vote"], correct: 0 }
];

seniorQuestions.grade11.business = [
    { question: "Limited liability means", options: ["limited loss", "unlimited loss", "no loss", "maximum loss"], correct: 0 },
    { question: "Shareholders own", options: ["company shares", "company debts", "nothing", "everything"], correct: 0 },
    { question: "Dividend is", options: ["share of profit", "share of loss", "loan", "tax"], correct: 0 },
    { question: "Board of directors", options: ["manage company", "own company", "audit company", "tax company"], correct: 0 },
    { question: "Annual General Meeting is for", options: ["shareholders", "customers", "suppliers", "competitors"], correct: 0 },
    { question: "Memorandum of Association contains", options: ["company objectives", "daily operations", "employee names", "customer list"], correct: 0 },
    { question: "Articles of Association contain", options: ["internal rules", "external rules", "no rules", "government rules"], correct: 0 },
    { question: "Public company shares are", options: ["traded publicly", "not traded", "private", "secret"], correct: 0 },
    { question: "Private company shares are", options: ["not publicly traded", "publicly traded", "free", "unlimited"], correct: 0 },
    { question: "Cooperative is owned by", options: ["members", "government", "one person", "shareholders"], correct: 0 }
];

// Grade 12
seniorQuestions.grade12.cre = [
    { question: "Christian ethics are based on", options: ["Bible teachings", "culture", "tradition", "personal opinion"], correct: 0 },
    { question: "Sanctity of life means life is", options: ["sacred", "worthless", "temporary", "meaningless"], correct: 0 },
    { question: "Christian view on abortion", options: ["against", "supports", "neutral", "encourages"], correct: 0 },
    { question: "Christian view on euthanasia", options: ["against", "supports", "neutral", "encourages"], correct: 0 },
    { question: "Christian marriage is", options: ["permanent union", "temporary", "optional", "contract"], correct: 0 },
    { question: "Christian view on divorce", options: ["discouraged", "encouraged", "required", "celebrated"], correct: 0 },
    { question: "Christian stewardship involves", options: ["caring for creation", "exploiting resources", "wasting resources", "ignoring environment"], correct: 0 },
    { question: "Social justice means", options: ["fairness for all", "inequality", "discrimination", "oppression"], correct: 0 },
    { question: "Christian view on wealth", options: ["use wisely", "hoard", "waste", "worship"], correct: 0 },
    { question: "Christian service involves", options: ["helping others", "self-centeredness", "pride", "greed"], correct: 0 }
];

seniorQuestions.grade12.ire = [
    { question: "Islamic economics prohibits", options: ["interest (riba)", "trade", "profit", "business"], correct: 0 },
    { question: "Riba means", options: ["interest/usury", "trade", "profit", "charity"], correct: 0 },
    { question: "Islamic banking is based on", options: ["profit-sharing", "interest", "gambling", "speculation"], correct: 0 },
    { question: "Zakat rate on wealth is", options: ["2.5%", "5%", "10%", "20%"], correct: 0 },
    { question: "Zakat is given to", options: ["poor and needy", "rich", "government", "banks"], correct: 0 },
    { question: "Islamic inheritance law ensures", options: ["fair distribution", "all to eldest", "all to males", "random distribution"], correct: 0 },
    { question: "Islamic view on gambling", options: ["forbidden", "allowed", "encouraged", "recommended"], correct: 0 },
    { question: "Islamic view on alcohol", options: ["forbidden", "allowed", "encouraged", "recommended"], correct: 0 },
    { question: "Islamic dress code emphasizes", options: ["modesty", "fashion", "luxury", "exposure"], correct: 0 },
    { question: "Islamic family law emphasizes", options: ["rights and duties", "only rights", "only duties", "no rules"], correct: 0 }
];

seniorQuestions.grade12.agriculture = [
    { question: "Climate change affects", options: ["crop production", "nothing", "only animals", "only soil"], correct: 0 },
    { question: "Carbon farming aims to", options: ["reduce emissions", "increase emissions", "ignore climate", "waste resources"], correct: 0 },
    { question: "Drought-resistant crops help in", options: ["dry areas", "wet areas", "cold areas", "hot areas"], correct: 0 },
    { question: "Biotechnology in agriculture includes", options: ["GMOs", "traditional breeding", "no technology", "manual labor"], correct: 0 },
    { question: "Food security means", options: ["adequate food for all", "food shortage", "food waste", "food export"], correct: 0 },
    { question: "Agricultural extension provides", options: ["farmer education", "seeds only", "tools only", "loans only"], correct: 0 },
    { question: "Farm mechanization increases", options: ["efficiency", "labor needs", "costs only", "losses"], correct: 0 },
    { question: "Post-harvest losses occur", options: ["after harvesting", "before planting", "during planting", "during growth"], correct: 0 },
    { question: "Agricultural policy guides", options: ["sector development", "nothing", "only exports", "only imports"], correct: 0 },
    { question: "Agricultural subsidies help", options: ["farmers", "consumers only", "government", "exporters only"], correct: 0 }
];

seniorQuestions.grade12.homescience = [
    { question: "Entrepreneurship in home science includes", options: ["catering, tailoring", "only cooking", "only sewing", "nothing"], correct: 0 },
    { question: "Food service management involves", options: ["planning and organizing", "only cooking", "only serving", "only cleaning"], correct: 0 },
    { question: "Menu planning considers", options: ["nutrition and cost", "only taste", "only cost", "only appearance"], correct: 0 },
    { question: "Textile care includes", options: ["washing and storage", "only washing", "only ironing", "only folding"], correct: 0 },
    { question: "Fashion design involves", options: ["creativity and skill", "only drawing", "only sewing", "only buying"], correct: 0 },
    { question: "Interior decoration considers", options: ["space and function", "only color", "only furniture", "only cost"], correct: 0 },
    { question: "Home management involves", options: ["organizing resources", "only cleaning", "only cooking", "only decorating"], correct: 0 },
    { question: "Consumer education helps", options: ["make wise choices", "spend more", "waste money", "buy anything"], correct: 0 },
    { question: "Hospitality industry includes", options: ["hotels and restaurants", "only hotels", "only restaurants", "only homes"], correct: 0 },
    { question: "Career opportunities in home science include", options: ["dietitian, designer, chef", "only teaching", "only cooking", "only sewing"], correct: 0 }
];

seniorQuestions.grade12.business = [
    { question: "E-commerce is", options: ["online business", "traditional business", "no business", "illegal business"], correct: 0 },
    { question: "Digital marketing uses", options: ["internet", "newspapers only", "radio only", "TV only"], correct: 0 },
    { question: "Social media marketing reaches", options: ["wide audience", "no one", "few people", "only youth"], correct: 0 },
    { question: "Business ethics involve", options: ["moral principles", "no principles", "illegal practices", "unfair practices"], correct: 0 },
    { question: "Corporate social responsibility means", options: ["giving back to society", "taking from society", "ignoring society", "exploiting society"], correct: 0 },
    { question: "Globalization increases", options: ["international trade", "isolation", "barriers", "restrictions"], correct: 0 },
    { question: "International trade involves", options: ["exports and imports", "only exports", "only imports", "no trade"], correct: 0 },
    { question: "Exchange rate affects", options: ["international trade", "local trade only", "nothing", "domestic prices only"], correct: 0 },
    { question: "Business innovation involves", options: ["new ideas", "old methods", "no change", "copying others"], correct: 0 },
    { question: "Strategic management involves", options: ["long-term planning", "short-term only", "no planning", "random decisions"], correct: 0 }
];
