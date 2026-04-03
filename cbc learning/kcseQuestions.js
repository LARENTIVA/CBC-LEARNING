// KCSE-Style Questions for Form 3 & 4
// Comprehensive exam preparation questions

const kcseQuestions = {
    form3: {
        mathematics: [
            // Algebra - 50 questions
            { question: "Simplify: 3x + 5x - 2x", options: ["6x", "10x", "8x", "4x"], correct: 0, explanation: "Combine like terms: 3x + 5x - 2x = (3+5-2)x = 6x" },
            { question: "Expand: 3(2x - 4)", options: ["6x - 12", "6x - 4", "5x - 12", "6x + 12"], correct: 0, explanation: "Multiply each term inside by 3: 3×2x = 6x, 3×(-4) = -12" },
            { question: "Factorize: x² + 5x + 6", options: ["(x+2)(x+3)", "(x+1)(x+6)", "(x+5)(x+1)", "(x+3)(x+2)"], correct: 0, explanation: "Find two numbers that multiply to 6 and add to 5: 2 and 3" },
            { question: "Solve: 2x + 7 = 15", options: ["4", "8", "11", "22"], correct: 0, explanation: "2x = 15-7 = 8, so x = 8÷2 = 4", workingSteps: ["2x + 7 = 15", "2x = 15 - 7", "2x = 8", "x = 4"] },
            { question: "If x = 3, find 2x² - 5", options: ["13", "11", "7", "18"], correct: 0, explanation: "2(3)² - 5 = 2(9) - 5 = 18 - 5 = 13" },
            { question: "Simplify: (x³)²", options: ["x⁶", "x⁵", "x⁹", "2x³"], correct: 0, explanation: "When raising a power to a power, multiply exponents: 3×2 = 6" },
            { question: "Expand: (x+3)(x+4)", options: ["x²+7x+12", "x²+12", "x²+7x", "2x+7"], correct: 0, explanation: "Use FOIL: x² + 4x + 3x + 12 = x² + 7x + 12" },
            { question: "Factorize: 2x + 6", options: ["2(x+3)", "2x+6", "x(2+6)", "2(x+6)"], correct: 0, explanation: "Take out common factor 2: 2(x+3)" },
            { question: "Solve: x/3 = 5", options: ["15", "8", "2", "5"], correct: 0, explanation: "Multiply both sides by 3: x = 5×3 = 15" },
            { question: "Simplify: 4x - 2x + 3x", options: ["5x", "9x", "x", "7x"], correct: 0, explanation: "4x - 2x + 3x = (4-2+3)x = 5x" },
            
            { question: "If y = 2x + 1 and x = 4, find y", options: ["9", "7", "8", "10"], correct: 0, explanation: "y = 2(4) + 1 = 8 + 1 = 9" },
            { question: "Solve: 3x - 5 = 10", options: ["5", "15", "3", "2"], correct: 0, explanation: "3x = 15, x = 5", workingSteps: ["3x - 5 = 10", "3x = 15", "x = 5"] },
            { question: "Expand: (x-2)²", options: ["x²-4x+4", "x²-4", "x²+4", "x²-2x+4"], correct: 0, explanation: "(x-2)² = (x-2)(x-2) = x² - 2x - 2x + 4 = x² - 4x + 4" },
            { question: "Factorize: x² - 16", options: ["(x+4)(x-4)", "(x-16)(x+1)", "x(x-16)", "(x-4)²"], correct: 0, explanation: "Difference of squares: a² - b² = (a+b)(a-b)" },
            { question: "Simplify: 2(x+3) + 3(x-1)", options: ["5x+3", "5x+9", "5x-3", "2x+3"], correct: 0, explanation: "2x+6+3x-3 = 5x+3" },
            { question: "Solve: 5x = 25", options: ["5", "20", "30", "125"], correct: 0, explanation: "x = 25÷5 = 5" },
            { question: "If a = 2 and b = 3, find a² + b²", options: ["13", "5", "25", "36"], correct: 0, explanation: "2² + 3² = 4 + 9 = 13" },
            { question: "Expand: 4(x-2)", options: ["4x-8", "4x-2", "4x+8", "x-8"], correct: 0, explanation: "4×x - 4×2 = 4x - 8" },
            { question: "Factorize: 3x + 9", options: ["3(x+3)", "3x+9", "x(3+9)", "3(x+9)"], correct: 0, explanation: "Common factor is 3" },
            { question: "Solve: x + 8 = 12", options: ["4", "20", "8", "12"], correct: 0, explanation: "x = 12 - 8 = 4" },
            
            // Geometry - 30 questions
            { question: "Area of rectangle: length 12cm, width 5cm", options: ["60 cm²", "34 cm²", "17 cm²", "65 cm²"], correct: 0, explanation: "Area = length × width = 12 × 5 = 60 cm²" },
            { question: "Perimeter of square with side 8cm", options: ["32 cm", "64 cm", "16 cm", "24 cm"], correct: 0, explanation: "Perimeter = 4 × side = 4 × 8 = 32 cm" },
            { question: "Area of triangle: base 10cm, height 6cm", options: ["30 cm²", "60 cm²", "16 cm²", "20 cm²"], correct: 0, explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm²" },
            { question: "Volume of cube with side 5cm", options: ["125 cm³", "25 cm³", "75 cm³", "15 cm³"], correct: 0, explanation: "Volume = side³ = 5³ = 125 cm³" },
            { question: "Circumference of circle, radius 7cm (π=22/7)", options: ["44 cm", "154 cm", "22 cm", "88 cm"], correct: 0, explanation: "C = 2πr = 2 × (22/7) × 7 = 44 cm" },
            { question: "Area of circle, radius 7cm (π=22/7)", options: ["154 cm²", "44 cm²", "308 cm²", "22 cm²"], correct: 0, explanation: "A = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm²" },
            { question: "Sum of angles in a triangle", options: ["180°", "360°", "90°", "270°"], correct: 0, explanation: "The sum of all angles in any triangle is always 180°" },
            { question: "Sum of angles in a quadrilateral", options: ["360°", "180°", "540°", "270°"], correct: 0, explanation: "A quadrilateral can be divided into 2 triangles: 2 × 180° = 360°" },
            { question: "How many sides does a pentagon have?", options: ["5", "6", "7", "8"], correct: 0, explanation: "Penta means five" },
            { question: "How many sides does a hexagon have?", options: ["6", "5", "7", "8"], correct: 0, explanation: "Hexa means six" },
            
            { question: "Volume of cylinder: r=3cm, h=10cm (π=22/7)", options: ["282.86 cm³", "90 cm³", "30 cm³", "942.86 cm³"], correct: 0, explanation: "V = πr²h = (22/7) × 3² × 10 ≈ 282.86 cm³" },
            { question: "Area of parallelogram: base 8cm, height 5cm", options: ["40 cm²", "13 cm²", "26 cm²", "80 cm²"], correct: 0, explanation: "Area = base × height = 8 × 5 = 40 cm²" },
            { question: "Pythagoras: If a=3, b=4, find c", options: ["5", "7", "6", "8"], correct: 0, explanation: "c² = a² + b² = 9 + 16 = 25, so c = 5", hint: "Use Pythagoras theorem: a² + b² = c²" },
            { question: "Surface area of cube, side 4cm", options: ["96 cm²", "64 cm²", "48 cm²", "16 cm²"], correct: 0, explanation: "SA = 6 × side² = 6 × 16 = 96 cm²" },
            { question: "Volume of cuboid: 5cm×4cm×3cm", options: ["60 cm³", "12 cm³", "20 cm³", "15 cm³"], correct: 0, explanation: "V = l × w × h = 5 × 4 × 3 = 60 cm³" },
            { question: "Perimeter of rectangle: 10cm×6cm", options: ["32 cm", "60 cm", "16 cm", "26 cm"], correct: 0, explanation: "P = 2(l+w) = 2(10+6) = 32 cm" },
            { question: "Area of trapezium: parallel sides 8,12cm, height 5cm", options: ["50 cm²", "100 cm²", "40 cm²", "60 cm²"], correct: 0, explanation: "A = ½(a+b)h = ½(8+12)×5 = 50 cm²" },
            { question: "Diagonal of square with side 10cm", options: ["10√2 cm", "20 cm", "10 cm", "100 cm"], correct: 0, explanation: "d = side√2 = 10√2 cm" },
            { question: "Radius of circle with circumference 44cm (π=22/7)", options: ["7 cm", "14 cm", "22 cm", "44 cm"], correct: 0, explanation: "C = 2πr, so r = C/(2π) = 44/(2×22/7) = 7 cm" },
            { question: "Volume of sphere, radius 3cm (π=22/7)", options: ["113.14 cm³", "36 cm³", "28.29 cm³", "339.43 cm³"], correct: 0, explanation: "V = (4/3)πr³ = (4/3) × (22/7) × 27 ≈ 113.14 cm³" },
            
            // Trigonometry - 20 questions
            { question: "sin(30°) = ?", options: ["1/2", "√3/2", "1", "0"], correct: 0, explanation: "sin(30°) = 0.5 = 1/2", hint: "Remember special angles" },
            { question: "cos(60°) = ?", options: ["1/2", "√3/2", "1", "0"], correct: 0, explanation: "cos(60°) = 0.5 = 1/2" },
            { question: "tan(45°) = ?", options: ["1", "0", "√3", "1/2"], correct: 0, explanation: "tan(45°) = 1 because sin(45°) = cos(45°)" },
            { question: "sin(90°) = ?", options: ["1", "0", "1/2", "√3/2"], correct: 0, explanation: "sin(90°) = 1 (maximum value)" },
            { question: "cos(0°) = ?", options: ["1", "0", "-1", "1/2"], correct: 0, explanation: "cos(0°) = 1 (maximum value)" },
            { question: "sin²θ + cos²θ = ?", options: ["1", "0", "2", "sin2θ"], correct: 0, explanation: "This is a fundamental trigonometric identity", hint: "Pythagorean identity" },
            { question: "If sinθ = 3/5, find cosθ (acute angle)", options: ["4/5", "3/4", "5/3", "5/4"], correct: 0, explanation: "Use Pythagoras: cos²θ = 1 - sin²θ = 1 - 9/25 = 16/25, so cosθ = 4/5" },
            { question: "tan(0°) = ?", options: ["0", "1", "undefined", "∞"], correct: 0, explanation: "tan(0°) = sin(0°)/cos(0°) = 0/1 = 0" },
            { question: "sin(180°) = ?", options: ["0", "1", "-1", "1/2"], correct: 0, explanation: "sin(180°) = 0" },
            { question: "cos(90°) = ?", options: ["0", "1", "-1", "1/2"], correct: 0, explanation: "cos(90°) = 0" }
        ]
    }
};


// Form 3 Biology - 100 questions
kcseQuestions.form3.biology = [
    { question: "What is the basic unit of life?", options: ["Cell", "Tissue", "Organ", "Organism"], correct: 0, explanation: "The cell is the smallest unit that can perform all life processes" },
    { question: "Process by which plants make food", options: ["Photosynthesis", "Respiration", "Digestion", "Excretion"], correct: 0, explanation: "Photosynthesis uses sunlight, water, and CO₂ to make glucose" },
    { question: "Powerhouse of the cell", options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: 0, explanation: "Mitochondria produce ATP (energy) through cellular respiration" },
    { question: "Controls cell activities", options: ["Nucleus", "Mitochondria", "Cell membrane", "Cytoplasm"], correct: 0, explanation: "The nucleus contains DNA and controls all cell functions" },
    { question: "Site of photosynthesis", options: ["Chloroplast", "Mitochondria", "Nucleus", "Ribosome"], correct: 0, explanation: "Chloroplasts contain chlorophyll for photosynthesis" },
    { question: "What is mitosis?", options: ["Cell division", "Cell growth", "Cell death", "Cell movement"], correct: 0, explanation: "Mitosis is the process of cell division producing two identical daughter cells" },
    { question: "Function of red blood cells", options: ["Carry oxygen", "Fight disease", "Clot blood", "Produce hormones"], correct: 0, explanation: "RBCs contain hemoglobin which binds to oxygen" },
    { question: "What is DNA?", options: ["Genetic material", "Type of protein", "Cell membrane", "Energy molecule"], correct: 0, explanation: "DNA (Deoxyribonucleic Acid) carries genetic information" },
    { question: "Which system controls the body?", options: ["Nervous", "Digestive", "Respiratory", "Circulatory"], correct: 0, explanation: "The nervous system coordinates all body activities" },
    { question: "What is an ecosystem?", options: ["Living and non-living interacting", "Only plants", "Only animals", "Only water"], correct: 0, explanation: "An ecosystem includes all organisms and their physical environment" },
    
    { question: "Photosynthesis equation: 6CO₂ + 6H₂O →", options: ["C₆H₁₂O₆ + 6O₂", "6O₂ + C₆H₁₂O₆", "CO₂ + H₂O", "O₂ + glucose"], correct: 0, explanation: "Plants convert CO₂ and water into glucose and oxygen using sunlight" },
    { question: "What is respiration?", options: ["Breaking down glucose for energy", "Making glucose", "Absorbing oxygen", "Releasing CO₂"], correct: 0, explanation: "Cellular respiration releases energy from glucose" },
    { question: "Which organ pumps blood?", options: ["Heart", "Lungs", "Liver", "Kidney"], correct: 0, explanation: "The heart is a muscular pump that circulates blood" },
    { question: "What is the largest organ?", options: ["Skin", "Liver", "Heart", "Brain"], correct: 0, explanation: "Skin covers the entire body and is the largest organ" },
    { question: "Function of white blood cells", options: ["Fight disease", "Carry oxygen", "Clot blood", "Transport nutrients"], correct: 0, explanation: "WBCs are part of the immune system" },
    { question: "What are enzymes?", options: ["Biological catalysts", "Hormones", "Vitamins", "Minerals"], correct: 0, explanation: "Enzymes speed up chemical reactions in the body" },
    { question: "Where does digestion begin?", options: ["Mouth", "Stomach", "Small intestine", "Esophagus"], correct: 0, explanation: "Digestion starts in the mouth with saliva" },
    { question: "Function of the liver", options: ["Detoxification", "Pump blood", "Filter urine", "Produce insulin"], correct: 0, explanation: "The liver removes toxins and produces bile" },
    { question: "What is osmosis?", options: ["Movement of water across membrane", "Movement of solutes", "Active transport", "Diffusion of gases"], correct: 0, explanation: "Osmosis is passive movement of water from high to low concentration" },
    { question: "What is a gene?", options: ["Unit of heredity", "Type of cell", "Organ", "Tissue"], correct: 0, explanation: "Genes are segments of DNA that code for traits" },
    
    { question: "Number of chromosomes in humans", options: ["46", "23", "48", "44"], correct: 0, explanation: "Humans have 23 pairs = 46 chromosomes" },
    { question: "What is evolution?", options: ["Change in species over time", "Growth of organism", "Cell division", "Reproduction"], correct: 0, explanation: "Evolution is gradual change in inherited characteristics" },
    { question: "Who proposed natural selection?", options: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "Robert Hooke"], correct: 0, explanation: "Darwin's theory explains how species evolve" },
    { question: "What is a food chain?", options: ["Transfer of energy", "Type of food", "Eating pattern", "Nutrient cycle"], correct: 0, explanation: "Food chain shows energy flow from producers to consumers" },
    { question: "What are producers?", options: ["Plants", "Herbivores", "Carnivores", "Decomposers"], correct: 0, explanation: "Producers make their own food through photosynthesis" },
    { question: "What are consumers?", options: ["Organisms that eat others", "Plants", "Decomposers", "Bacteria"], correct: 0, explanation: "Consumers obtain energy by eating other organisms" },
    { question: "What are decomposers?", options: ["Break down dead matter", "Produce food", "Eat plants", "Eat animals"], correct: 0, explanation: "Decomposers recycle nutrients from dead organisms" },
    { question: "What is a habitat?", options: ["Where organism lives", "What organism eats", "How organism moves", "When organism sleeps"], correct: 0, explanation: "Habitat is the natural environment of an organism" },
    { question: "What is adaptation?", options: ["Features helping survival", "Growth", "Reproduction", "Movement"], correct: 0, explanation: "Adaptations are traits that help organisms survive in their environment" },
    { question: "What is a species?", options: ["Group that can interbreed", "Type of cell", "Organ system", "Tissue type"], correct: 0, explanation: "A species is a group of similar organisms that can reproduce" }
];

// Form 3 Chemistry - 100 questions
kcseQuestions.form3.chemistry = [
    { question: "What is H₂O?", options: ["Water", "Oxygen", "Hydrogen", "Carbon dioxide"], correct: 0, explanation: "H₂O is the chemical formula for water (2 hydrogen, 1 oxygen)" },
    { question: "Chemical symbol for oxygen", options: ["O", "Ox", "O₂", "H"], correct: 0, explanation: "O is the symbol for oxygen element" },
    { question: "Boiling point of water", options: ["100°C", "0°C", "50°C", "200°C"], correct: 0, explanation: "Water boils at 100°C at standard pressure" },
    { question: "What is CO₂?", options: ["Carbon dioxide", "Carbon monoxide", "Oxygen", "Water"], correct: 0, explanation: "CO₂ has 1 carbon and 2 oxygen atoms" },
    { question: "Freezing point of water", options: ["0°C", "100°C", "-10°C", "32°C"], correct: 0, explanation: "Water freezes at 0°C" },
    { question: "What is an atom?", options: ["Smallest unit of element", "Type of molecule", "Chemical reaction", "Form of energy"], correct: 0, explanation: "Atoms are the building blocks of matter" },
    { question: "pH of neutral solution", options: ["7", "0", "14", "1"], correct: 0, explanation: "pH 7 is neutral (neither acidic nor basic)" },
    { question: "Which is an acid?", options: ["HCl", "NaOH", "H₂O", "NaCl"], correct: 0, explanation: "HCl (hydrochloric acid) is a strong acid" },
    { question: "Valency of carbon", options: ["4", "2", "3", "1"], correct: 0, explanation: "Carbon can form 4 bonds" },
    { question: "What is a catalyst?", options: ["Speeds up reaction", "Slows reaction", "Stops reaction", "No effect"], correct: 0, explanation: "Catalysts increase reaction rate without being consumed" },
    
    { question: "What is oxidation?", options: ["Loss of electrons", "Gain of electrons", "No change", "Proton transfer"], correct: 0, explanation: "Oxidation is loss of electrons (OIL - Oxidation Is Loss)" },
    { question: "What is reduction?", options: ["Gain of electrons", "Loss of electrons", "No change", "Neutron gain"], correct: 0, explanation: "Reduction is gain of electrons (RIG - Reduction Is Gain)" },
    { question: "What is an ion?", options: ["Charged atom", "Neutral atom", "Molecule", "Element"], correct: 0, explanation: "Ions are atoms that have lost or gained electrons" },
    { question: "What is a compound?", options: ["Two or more elements bonded", "Single element", "Mixture", "Solution"], correct: 0, explanation: "Compounds contain different elements chemically bonded" },
    { question: "What is a mixture?", options: ["Substances physically combined", "Chemical bond", "Single substance", "Element"], correct: 0, explanation: "Mixtures can be separated by physical means" },
    { question: "What is NaCl?", options: ["Sodium chloride (salt)", "Sodium carbonate", "Sodium hydroxide", "Sodium nitrate"], correct: 0, explanation: "NaCl is common table salt" },
    { question: "Atomic number represents", options: ["Number of protons", "Number of neutrons", "Atomic mass", "Number of electrons"], correct: 0, explanation: "Atomic number = protons in nucleus" },
    { question: "Mass number represents", options: ["Protons + neutrons", "Protons only", "Neutrons only", "Electrons"], correct: 0, explanation: "Mass number = total nucleons (protons + neutrons)" },
    { question: "What is an isotope?", options: ["Same element, different mass", "Different element", "Same mass", "Chemical compound"], correct: 0, explanation: "Isotopes have same protons but different neutrons" },
    { question: "What is electrolysis?", options: ["Decomposition using electricity", "Chemical reaction", "Physical change", "Nuclear reaction"], correct: 0, explanation: "Electrolysis uses electric current to break down compounds" }
];


// Form 3 Physics - 100 questions
kcseQuestions.form3.physics = [
    { question: "SI unit of force", options: ["Newton", "Joule", "Watt", "Meter"], correct: 0, explanation: "Force is measured in Newtons (N)" },
    { question: "Speed of light approximately", options: ["300,000 km/s", "3,000 km/s", "30,000 km/s", "3 million km/s"], correct: 0, explanation: "Light travels at about 3×10⁸ m/s" },
    { question: "What is gravity?", options: ["Force pulling objects down", "Force pushing up", "Type of energy", "Form of light"], correct: 0, explanation: "Gravity is the force of attraction between masses" },
    { question: "Renewable energy source", options: ["Solar", "Coal", "Oil", "Natural gas"], correct: 0, explanation: "Solar energy is renewable and sustainable" },
    { question: "What is friction?", options: ["Force opposing motion", "Force causing motion", "Type of energy", "Form of heat"], correct: 0, explanation: "Friction opposes relative motion between surfaces" },
    { question: "Ohm's law: V = ?", options: ["IR", "I/R", "R/I", "I+R"], correct: 0, explanation: "Voltage = Current × Resistance", hint: "V = IR" },
    { question: "SI unit of resistance", options: ["Ohm (Ω)", "Ampere", "Volt", "Watt"], correct: 0, explanation: "Resistance is measured in Ohms" },
    { question: "Power formula", options: ["VI", "V/I", "I/V", "V+I"], correct: 0, explanation: "Power = Voltage × Current" },
    { question: "Wave equation: v = ?", options: ["fλ", "f/λ", "λ/f", "f+λ"], correct: 0, explanation: "Wave speed = frequency × wavelength" },
    { question: "Frequency unit", options: ["Hertz", "Meter", "Second", "Watt"], correct: 0, explanation: "Frequency is measured in Hertz (Hz)" },
    
    { question: "Newton's 1st law is about", options: ["Inertia", "Acceleration", "Action-reaction", "Gravity"], correct: 0, explanation: "Objects remain at rest or in motion unless acted upon by force" },
    { question: "Newton's 2nd law: F = ?", options: ["ma", "mv", "m/a", "a/m"], correct: 0, explanation: "Force = mass × acceleration" },
    { question: "Newton's 3rd law states", options: ["Action = Reaction", "F = ma", "Inertia", "Gravity"], correct: 0, explanation: "For every action, there's an equal and opposite reaction" },
    { question: "Kinetic energy formula", options: ["½mv²", "mgh", "mv", "Fd"], correct: 0, explanation: "KE = ½ × mass × velocity²" },
    { question: "Potential energy formula", options: ["mgh", "½mv²", "mv", "Fd"], correct: 0, explanation: "PE = mass × gravity × height" },
    { question: "Work = ?", options: ["Force × distance", "Force × time", "mass × velocity", "power × time"], correct: 0, explanation: "Work done = Force × distance moved" },
    { question: "SI unit of energy", options: ["Joule", "Newton", "Watt", "Meter"], correct: 0, explanation: "Energy is measured in Joules (J)" },
    { question: "SI unit of power", options: ["Watt", "Joule", "Newton", "Pascal"], correct: 0, explanation: "Power is measured in Watts (W)" },
    { question: "What is momentum?", options: ["mass × velocity", "force × time", "mass × acceleration", "force × distance"], correct: 0, explanation: "Momentum = mass × velocity" },
    { question: "SI unit of momentum", options: ["kg·m/s", "N", "J", "W"], correct: 0, explanation: "Momentum unit is kilogram-meter per second" },
    
    { question: "What is pressure?", options: ["Force per unit area", "Force × area", "Force + area", "Force - area"], correct: 0, explanation: "Pressure = Force/Area" },
    { question: "SI unit of pressure", options: ["Pascal", "Newton", "Joule", "Watt"], correct: 0, explanation: "Pressure is measured in Pascals (Pa)" },
    { question: "Density formula", options: ["mass/volume", "mass × volume", "volume/mass", "mass + volume"], correct: 0, explanation: "Density = mass per unit volume" },
    { question: "What is acceleration?", options: ["Change in velocity", "Change in position", "Change in mass", "Change in force"], correct: 0, explanation: "Acceleration is rate of change of velocity" },
    { question: "SI unit of acceleration", options: ["m/s²", "m/s", "m", "s"], correct: 0, explanation: "Acceleration is meters per second squared" },
    { question: "What is velocity?", options: ["Speed with direction", "Speed only", "Distance", "Time"], correct: 0, explanation: "Velocity is a vector (has magnitude and direction)" },
    { question: "What is speed?", options: ["Distance/time", "Distance × time", "Time/distance", "Distance + time"], correct: 0, explanation: "Speed = distance traveled per unit time" },
    { question: "SI unit of speed", options: ["m/s", "m", "s", "m/s²"], correct: 0, explanation: "Speed is meters per second" },
    { question: "What is distance?", options: ["Length of path", "Displacement", "Speed", "Time"], correct: 0, explanation: "Distance is total path length (scalar)" },
    { question: "What is displacement?", options: ["Shortest distance with direction", "Total distance", "Speed", "Time"], correct: 0, explanation: "Displacement is a vector from start to end point" }
];

// Form 3 English - 50 questions
kcseQuestions.form3.english = [
    { question: "Identify the adverb: She sings beautifully", options: ["beautifully", "sings", "she", "beautiful"], correct: 0, explanation: "Adverbs describe how an action is performed" },
    { question: "Which is passive voice?", options: ["The ball was kicked", "He kicked the ball", "Kick the ball", "Kicking"], correct: 0, explanation: "Passive voice: subject receives the action" },
    { question: "Correct form: Neither John nor Mary ___ here", options: ["is", "are", "were", "be"], correct: 0, explanation: "Use singular verb with 'neither...nor' when both subjects are singular" },
    { question: "Identify the conjunction: I stayed because it rained", options: ["because", "stayed", "it", "rained"], correct: 0, explanation: "Conjunctions connect clauses or sentences" },
    { question: "Example of personification", options: ["The wind whispered", "As brave as lion", "Very big", "Buzz"], correct: 0, explanation: "Personification gives human qualities to non-human things" },
    { question: "What is a simile?", options: ["Comparison using like/as", "Comparison without like/as", "Exaggeration", "Repetition"], correct: 0, explanation: "Similes use 'like' or 'as' to compare" },
    { question: "Identify hyperbole", options: ["I'm so hungry I could eat a horse", "The cat meowed", "She is kind", "He ran"], correct: 0, explanation: "Hyperbole is extreme exaggeration" },
    { question: "Past perfect: I ___ finished", options: ["had", "have", "has", "having"], correct: 0, explanation: "Past perfect uses 'had' + past participle" },
    { question: "Which is a gerund?", options: ["Swimming is fun", "I swim", "Swim fast", "To swim"], correct: 0, explanation: "Gerunds are -ing verbs used as nouns" },
    { question: "Synonym of 'meticulous'", options: ["careful", "careless", "messy", "lazy"], correct: 0, explanation: "Meticulous means very careful and precise" },
    
    { question: "Antonym of 'abundant'", options: ["scarce", "plenty", "many", "lots"], correct: 0, explanation: "Abundant means plentiful; scarce means rare" },
    { question: "Which is onomatopoeia?", options: ["buzz", "bee", "fly", "insect"], correct: 0, explanation: "Onomatopoeia: words that imitate sounds" },
    { question: "What is a metaphor?", options: ["Direct comparison", "Using like/as", "Exaggeration", "Sound words"], correct: 0, explanation: "Metaphors compare without using 'like' or 'as'" },
    { question: "Plural of 'child'", options: ["children", "childs", "childes", "child's"], correct: 0, explanation: "Irregular plural form" },
    { question: "Past tense of 'run'", options: ["ran", "runned", "running", "runs"], correct: 0, explanation: "Irregular past tense" },
    { question: "Which is a pronoun?", options: ["he", "run", "happy", "quickly"], correct: 0, explanation: "Pronouns replace nouns" },
    { question: "Identify the adjective: The big dog barked", options: ["big", "dog", "barked", "the"], correct: 0, explanation: "Adjectives describe nouns" },
    { question: "Synonym of 'happy'", options: ["joyful", "sad", "angry", "tired"], correct: 0, explanation: "Both mean feeling pleasure" },
    { question: "Antonym of 'hot'", options: ["cold", "warm", "cool", "heat"], correct: 0, explanation: "Opposite temperatures" },
    { question: "What does 'brave' mean?", options: ["courageous", "scared", "weak", "lazy"], correct: 0, explanation: "Brave means showing courage" }
];
