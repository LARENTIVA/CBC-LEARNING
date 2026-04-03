// 8-4-4 System Questions for Form 3 and Form 4
// For the last cohort completing the old curriculum

const form344Questions = {
    form3: {
        mathematics: [
            // Algebra
            { question: "Solve: 3x - 7 = 2x + 5", options: ["12", "7", "5", "-2"], correct: 0 },
            { question: "Factorize: x² - 9", options: ["(x+3)(x-3)", "(x-9)(x+1)", "x(x-9)", "(x-3)²"], correct: 0 },
            { question: "Expand: (2x + 3)²", options: ["4x² + 12x + 9", "4x² + 9", "2x² + 12x + 9", "4x² + 6x + 9"], correct: 0 },
            { question: "Solve: x² - 5x + 6 = 0", options: ["x = 2 or 3", "x = 1 or 6", "x = -2 or -3", "x = 5 or 6"], correct: 0 },
            { question: "Simplify: (x³)²", options: ["x⁶", "x⁵", "x⁹", "2x³"], correct: 0 },
            
            // Geometry
            { question: "Area of circle, radius 7cm (π=22/7)", options: ["154 cm²", "44 cm²", "308 cm²", "22 cm²"], correct: 0 },
            { question: "Volume of cylinder: r=3cm, h=10cm", options: ["90π cm³", "30π cm³", "60π cm³", "9π cm³"], correct: 0 },
            { question: "Pythagoras: a=5, b=12, c=?", options: ["13", "17", "7", "15"], correct: 0 },
            { question: "Sum of interior angles of hexagon", options: ["720°", "540°", "360°", "900°"], correct: 0 },
            { question: "Surface area of cube, side 4cm", options: ["96 cm²", "64 cm²", "48 cm²", "16 cm²"], correct: 0 },
            
            // Trigonometry
            { question: "sin(30°) = ?", options: ["1/2", "√3/2", "1", "0"], correct: 0 },
            { question: "cos(60°) = ?", options: ["1/2", "√3/2", "1", "0"], correct: 0 },
            { question: "tan(45°) = ?", options: ["1", "0", "√3", "1/2"], correct: 0 },
            { question: "sin²θ + cos²θ = ?", options: ["1", "0", "2", "sin2θ"], correct: 0 },
            { question: "If sinθ = 3/5, find cosθ (acute)", options: ["4/5", "3/4", "5/3", "5/4"], correct: 0 },
            
            // Statistics
            { question: "Mean of 4, 6, 8, 10, 12", options: ["8", "6", "10", "7"], correct: 0 },
            { question: "Median of 3, 7, 5, 9, 1", options: ["5", "7", "3", "9"], correct: 0 },
            { question: "Mode of 2, 3, 3, 4, 5, 3, 6", options: ["3", "4", "2", "5"], correct: 0 },
            { question: "Range of 10, 15, 8, 20, 12", options: ["12", "20", "8", "15"], correct: 0 },
            { question: "Probability of getting 6 on die", options: ["1/6", "1/2", "1/3", "1/4"], correct: 0 }
        ],
        
        english: [
            { question: "Identify the adverb: She sings beautifully", options: ["beautifully", "sings", "she", "beautiful"], correct: 0 },
            { question: "Which is passive voice?", options: ["The ball was kicked", "He kicked the ball", "Kick the ball", "Kicking"], correct: 0 },
            { question: "Correct form: Neither John nor Mary ___ here", options: ["is", "are", "were", "be"], correct: 0 },
            { question: "Identify the conjunction: I stayed because it rained", options: ["because", "stayed", "it", "rained"], correct: 0 },
            { question: "Example of personification", options: ["The wind whispered", "As brave as lion", "Very big", "Buzz"], correct: 0 },
            { question: "What is a simile?", options: ["comparison using like/as", "comparison without like/as", "exaggeration", "repetition"], correct: 0 },
            { question: "Identify hyperbole", options: ["I'm so hungry I could eat a horse", "The cat meowed", "She is kind", "He ran"], correct: 0 },
            { question: "Past perfect: I ___ finished", options: ["had", "have", "has", "having"], correct: 0 },
            { question: "Which is a gerund?", options: ["Swimming is fun", "I swim", "Swim fast", "To swim"], correct: 0 },
            { question: "Synonym of 'meticulous'", options: ["careful", "careless", "messy", "lazy"], correct: 0 }
        ],
        
        kiswahili: [
            { question: "Wingi wa 'mti'", options: ["miti", "wati", "viti", "mati"], correct: 0 },
            { question: "Umoja wa 'watu'", options: ["mtu", "kitu", "utu", "watu"], correct: 0 },
            { question: "Wakati uliopita wa 'kusoma'", options: ["alisoma", "anasoma", "atasoma", "kusoma"], correct: 0 },
            { question: "Kinyume cha 'kubwa'", options: ["kidogo", "kirefu", "kizuri", "kikubwa"], correct: 0 },
            { question: "Maana ya 'haraka'", options: ["upesi", "polepole", "taratibu", "kimya"], correct: 0 },
            { question: "Ngeli ya 'mtoto'", options: ["M-WA", "KI-VI", "M-MI", "U-N"], correct: 0 },
            { question: "Ngeli ya 'kitabu'", options: ["KI-VI", "M-WA", "M-MI", "U-N"], correct: 0 },
            { question: "Wingi wa 'kiti'", options: ["viti", "miti", "witi", "nyiti"], correct: 0 },
            { question: "Kifani cha 'furaha'", options: ["shangwe", "huzuni", "hasira", "hofu"], correct: 0 },
            { question: "Kinyume cha 'juu'", options: ["chini", "mbali", "karibu", "nyuma"], correct: 0 }
        ],
        
        biology: [
            { question: "Basic unit of life", options: ["cell", "tissue", "organ", "organism"], correct: 0 },
            { question: "Process plants make food", options: ["photosynthesis", "respiration", "digestion", "excretion"], correct: 0 },
            { question: "Powerhouse of cell", options: ["mitochondria", "nucleus", "ribosome", "chloroplast"], correct: 0 },
            { question: "Controls cell activities", options: ["nucleus", "mitochondria", "membrane", "cytoplasm"], correct: 0 },
            { question: "Site of photosynthesis", options: ["chloroplast", "mitochondria", "nucleus", "ribosome"], correct: 0 },
            { question: "What is mitosis?", options: ["cell division", "cell growth", "cell death", "cell movement"], correct: 0 },
            { question: "Function of red blood cells", options: ["carry oxygen", "fight disease", "clot blood", "produce hormones"], correct: 0 },
            { question: "What is DNA?", options: ["genetic material", "protein", "membrane", "energy"], correct: 0 },
            { question: "Which system controls body?", options: ["nervous", "digestive", "respiratory", "circulatory"], correct: 0 },
            { question: "What is an ecosystem?", options: ["living and non-living interacting", "only plants", "only animals", "only water"], correct: 0 }
        ],
        
        chemistry: [
            { question: "What is H₂O?", options: ["water", "oxygen", "hydrogen", "carbon dioxide"], correct: 0 },
            { question: "Chemical symbol for oxygen", options: ["O", "Ox", "O₂", "H"], correct: 0 },
            { question: "Boiling point of water", options: ["100°C", "0°C", "50°C", "200°C"], correct: 0 },
            { question: "What is CO₂?", options: ["carbon dioxide", "carbon monoxide", "oxygen", "water"], correct: 0 },
            { question: "Freezing point of water", options: ["0°C", "100°C", "-10°C", "32°C"], correct: 0 },
            { question: "What is an atom?", options: ["smallest unit of element", "molecule", "reaction", "energy"], correct: 0 },
            { question: "pH of neutral solution", options: ["7", "0", "14", "1"], correct: 0 },
            { question: "Which is an acid?", options: ["HCl", "NaOH", "H₂O", "NaCl"], correct: 0 },
            { question: "Valency of carbon", options: ["4", "2", "3", "1"], correct: 0 },
            { question: "What is a catalyst?", options: ["speeds up reaction", "slows reaction", "stops reaction", "no effect"], correct: 0 }
        ],
        
        physics: [
            { question: "SI unit of force", options: ["Newton", "Joule", "Watt", "Meter"], correct: 0 },
            { question: "Speed of light approximately", options: ["300,000 km/s", "3,000 km/s", "30,000 km/s", "3 million km/s"], correct: 0 },
            { question: "What is gravity?", options: ["force pulling down", "force pushing up", "energy", "light"], correct: 0 },
            { question: "Renewable energy source", options: ["solar", "coal", "oil", "gas"], correct: 0 },
            { question: "What is friction?", options: ["force opposing motion", "force causing motion", "energy", "heat"], correct: 0 },
            { question: "Ohm's law: V = ?", options: ["IR", "I/R", "R/I", "I+R"], correct: 0 },
            { question: "SI unit of resistance", options: ["Ohm", "Ampere", "Volt", "Watt"], correct: 0 },
            { question: "Power formula", options: ["VI", "V/I", "I/V", "V+I"], correct: 0 },
            { question: "Wave equation: v = ?", options: ["fλ", "f/λ", "λ/f", "f+λ"], correct: 0 },
            { question: "Frequency unit", options: ["Hertz", "Meter", "Second", "Watt"], correct: 0 }
        ]
    },
    
    form4: {
        mathematics: [
            // Advanced Algebra
            { question: "Solve: x² - 7x + 12 = 0", options: ["x = 3 or 4", "x = 2 or 6", "x = 1 or 12", "x = -3 or -4"], correct: 0 },
            { question: "Simplify: (x² - 4)/(x - 2)", options: ["x + 2", "x - 2", "x² + 2", "2"], correct: 0 },
            { question: "If f(x) = 2x² - 3x + 1, find f(2)", options: ["3", "5", "7", "1"], correct: 0 },
            { question: "Solve simultaneously: x + y = 5, x - y = 1", options: ["x=3, y=2", "x=2, y=3", "x=4, y=1", "x=1, y=4"], correct: 0 },
            { question: "Expand: (x + 2)(x² - 2x + 4)", options: ["x³ + 8", "x³ - 8", "x³ + 2x² + 8", "x³ + 4"], correct: 0 },
            
            // Calculus
            { question: "Derivative of x³", options: ["3x²", "x²", "3x", "x³"], correct: 0 },
            { question: "Derivative of 5x²", options: ["10x", "5x", "10x²", "5"], correct: 0 },
            { question: "∫x dx = ?", options: ["x²/2 + C", "x + C", "x³/3 + C", "2x + C"], correct: 0 },
            { question: "Gradient of y = 3x + 2", options: ["3", "2", "5", "1"], correct: 0 },
            { question: "Derivative of constant", options: ["0", "1", "constant", "x"], correct: 0 },
            
            // Trigonometry
            { question: "sin(90°) = ?", options: ["1", "0", "1/2", "√3/2"], correct: 0 },
            { question: "cos(0°) = ?", options: ["1", "0", "-1", "1/2"], correct: 0 },
            { question: "tan(60°) = ?", options: ["√3", "1", "1/√3", "0"], correct: 0 },
            { question: "sin(180°) = ?", options: ["0", "1", "-1", "1/2"], correct: 0 },
            { question: "cos(90°) = ?", options: ["0", "1", "-1", "1/2"], correct: 0 },
            
            // Vectors
            { question: "Magnitude of vector (3,4)", options: ["5", "7", "12", "1"], correct: 0 },
            { question: "Unit vector has magnitude", options: ["1", "0", "∞", "variable"], correct: 0 },
            { question: "Dot product of perpendicular vectors", options: ["0", "1", "-1", "∞"], correct: 0 },
            { question: "Vector (2,3) + (1,4) = ?", options: ["(3,7)", "(2,7)", "(3,4)", "(1,1)"], correct: 0 },
            { question: "Zero vector has magnitude", options: ["0", "1", "-1", "undefined"], correct: 0 }
        ],
        
        english: [
            { question: "Which is in passive voice?", options: ["The book was read", "I read the book", "Reading books", "To read"], correct: 0 },
            { question: "Identify the subject: The dog barked loudly", options: ["dog", "barked", "loudly", "the"], correct: 0 },
            { question: "Which is a complex sentence?", options: ["I stayed home because it rained", "I stayed home", "It rained", "Home"], correct: 0 },
            { question: "Correct form: If I ___ rich, I would travel", options: ["were", "was", "am", "be"], correct: 0 },
            { question: "Which is personification?", options: ["The wind whispered secrets", "Like the wind", "Windy day", "Wind blows"], correct: 0 },
            { question: "What is an idiom?", options: ["phrase with figurative meaning", "literal phrase", "question", "statement"], correct: 0 },
            { question: "Which is hyperbole?", options: ["I've told you million times", "I told you", "Tell me", "Telling"], correct: 0 },
            { question: "Synonym of 'eloquent'", options: ["articulate", "silent", "confused", "unclear"], correct: 0 },
            { question: "Antonym of 'abundant'", options: ["scarce", "plenty", "many", "lots"], correct: 0 },
            { question: "Which is onomatopoeia?", options: ["buzz", "bee", "fly", "insect"], correct: 0 }
        ],
        
        kiswahili: [
            { question: "Andika kwa wingi: Mwalimu", options: ["Walimu", "Walimu", "Malimu", "Valimu"], correct: 0 },
            { question: "Wakati ujao wa 'kuandika'", options: ["ataandika", "anaandika", "aliandika", "kuandika"], correct: 0 },
            { question: "Kinyume cha 'hodari'", options: ["bovu", "zuri", "nzuri", "safi"], correct: 0 },
            { question: "Maana ya 'staajabu'", options: ["shangaa", "furaha", "huzuni", "hasira"], correct: 0 },
            { question: "Ngeli ya 'uji'", options: ["U-N", "M-MI", "KI-VI", "M-WA"], correct: 0 },
            { question: "Wingi wa 'jicho'", options: ["macho", "vicho", "nyicho", "micho"], correct: 0 },
            { question: "Kifani cha 'jasiri'", options: ["shujaa", "mwoga", "mvivu", "mchoyo"], correct: 0 },
            { question: "Kinyume cha 'gumu'", options: ["laini", "ngumu", "kali", "finyu"], correct: 0 },
            { question: "Maana ya 'dhihirika'", options: ["onekana", "ficha", "kimbia", "simama"], correct: 0 },
            { question: "Ngeli ya 'mahali'", options: ["PA", "KU", "M-MI", "KI-VI"], correct: 0 }
        ],
        
        biology: [
            { question: "What is mitosis?", options: ["cell division", "cell growth", "cell death", "cell movement"], correct: 0 },
            { question: "DNA stands for", options: ["Deoxyribonucleic Acid", "Deoxyribose Acid", "Nucleic Acid", "Ribonucleic Acid"], correct: 0 },
            { question: "Gene is unit of", options: ["heredity", "energy", "growth", "reproduction"], correct: 0 },
            { question: "Chromosome number in humans", options: ["46", "23", "48", "44"], correct: 0 },
            { question: "Dominant allele represented by", options: ["capital letter", "small letter", "number", "symbol"], correct: 0 },
            { question: "What is a genotype?", options: ["genetic makeup", "physical appearance", "behavior", "environment"], correct: 0 },
            { question: "Insulin produced by", options: ["pancreas", "liver", "kidney", "heart"], correct: 0 },
            { question: "Nephron found in", options: ["kidney", "liver", "heart", "lung"], correct: 0 },
            { question: "Alveoli are in", options: ["lungs", "heart", "kidney", "liver"], correct: 0 },
            { question: "Hemoglobin carries", options: ["oxygen", "carbon dioxide", "nitrogen", "hydrogen"], correct: 0 }
        ],
        
        chemistry: [
            { question: "What is a mole?", options: ["6.02×10²³ particles", "unit of mass", "reaction", "bond"], correct: 0 },
            { question: "Valency of oxygen", options: ["2", "1", "3", "4"], correct: 0 },
            { question: "What is electrolysis?", options: ["decomposition using electricity", "chemical reaction", "physical change", "nuclear reaction"], correct: 0 },
            { question: "Which is noble gas?", options: ["Helium", "Oxygen", "Nitrogen", "Hydrogen"], correct: 0 },
            { question: "What is isotope?", options: ["same element, different mass", "different element", "same mass", "compound"], correct: 0 },
            { question: "Oxidation is", options: ["loss of electrons", "gain of electrons", "no change", "proton transfer"], correct: 0 },
            { question: "Reduction is", options: ["gain of electrons", "loss of electrons", "no change", "neutron gain"], correct: 0 },
            { question: "Anode is", options: ["positive", "negative", "neutral", "variable"], correct: 0 },
            { question: "Cathode is", options: ["negative", "positive", "neutral", "variable"], correct: 0 },
            { question: "General formula of alkanes", options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙHₙ", "CₙH₂ₙ₋₂"], correct: 0 }
        ],
        
        physics: [
            { question: "Newton's 2nd law: F = ?", options: ["ma", "mv", "m/a", "a/m"], correct: 0 },
            { question: "SI unit of momentum", options: ["kg·m/s", "N", "J", "W"], correct: 0 },
            { question: "Kinetic energy formula", options: ["½mv²", "mgh", "mv", "Fd"], correct: 0 },
            { question: "Potential energy formula", options: ["mgh", "½mv²", "mv", "Fd"], correct: 0 },
            { question: "Work = ?", options: ["Force × distance", "Force × time", "mass × velocity", "power × time"], correct: 0 },
            { question: "Power = ?", options: ["Work/time", "Force × distance", "mass × velocity", "Energy"], correct: 0 },
            { question: "Momentum = ?", options: ["mass × velocity", "force × time", "mass × acceleration", "force × distance"], correct: 0 },
            { question: "Impulse = ?", options: ["change in momentum", "force", "velocity", "acceleration"], correct: 0 },
            { question: "E = mc² relates", options: ["mass and energy", "force and mass", "energy and power", "mass and velocity"], correct: 0 },
            { question: "Photoelectric effect shows light is", options: ["particle", "wave", "both", "neither"], correct: 0 }
        ]
    }
};


// Adding Computer Studies, Essays, Diagrams, and Difficult Questions

// Form 3 Computer Studies
form344Questions.form3.computer = [
    // Hardware & Software
    { question: "What is hardware?", options: ["Physical parts of computer", "Programs", "Data", "Internet"], correct: 0 },
    { question: "What is software?", options: ["Programs and applications", "Physical parts", "Monitor", "Keyboard"], correct: 0 },
    { question: "Which is input device?", options: ["Keyboard", "Monitor", "Printer", "Speaker"], correct: 0 },
    { question: "Which is output device?", options: ["Monitor", "Keyboard", "Mouse", "Scanner"], correct: 0 },
    { question: "CPU stands for", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Computer Processing Unit"], correct: 0 },
    { question: "RAM stands for", options: ["Random Access Memory", "Read Access Memory", "Random Application Memory", "Read Application Memory"], correct: 0 },
    { question: "ROM stands for", options: ["Read Only Memory", "Random Only Memory", "Read Output Memory", "Random Output Memory"], correct: 0 },
    { question: "Which stores data permanently?", options: ["Hard disk", "RAM", "Cache", "Register"], correct: 0 },
    { question: "1 GB equals", options: ["1024 MB", "1000 MB", "100 MB", "10 MB"], correct: 0 },
    { question: "Operating system example", options: ["Windows", "MS Word", "Excel", "PowerPoint"], correct: 0 },
    
    // Networking & Internet
    { question: "LAN stands for", options: ["Local Area Network", "Large Area Network", "Long Area Network", "Limited Area Network"], correct: 0 },
    { question: "WAN stands for", options: ["Wide Area Network", "World Area Network", "Wireless Area Network", "Web Area Network"], correct: 0 },
    { question: "WWW stands for", options: ["World Wide Web", "Wide World Web", "World Web Wide", "Web World Wide"], correct: 0 },
    { question: "HTTP stands for", options: ["HyperText Transfer Protocol", "High Transfer Protocol", "HyperText Transport Protocol", "High Text Protocol"], correct: 0 },
    { question: "Email stands for", options: ["Electronic Mail", "Electric Mail", "Easy Mail", "Express Mail"], correct: 0 },
    { question: "Which is a web browser?", options: ["Chrome", "Windows", "Excel", "PowerPoint"], correct: 0 },
    { question: "URL stands for", options: ["Uniform Resource Locator", "Universal Resource Locator", "Uniform Reference Locator", "Universal Reference Locator"], correct: 0 },
    { question: "IP address is used for", options: ["Identifying devices on network", "Printing", "Typing", "Saving files"], correct: 0 },
    { question: "Firewall is used for", options: ["Network security", "Printing", "Typing", "Gaming"], correct: 0 },
    { question: "Virus is", options: ["Malicious software", "Hardware", "Network", "Browser"], correct: 0 }
];

// Form 4 Computer Studies
form344Questions.form4.computer = [
    // Programming & Databases
    { question: "Algorithm is", options: ["Step-by-step procedure", "Programming language", "Computer hardware", "Network"], correct: 0 },
    { question: "Flowchart uses", options: ["Symbols to show steps", "Only text", "Only numbers", "Only pictures"], correct: 0 },
    { question: "Variable in programming", options: ["Stores data", "Deletes data", "Prints data", "Copies data"], correct: 0 },
    { question: "Loop is used for", options: ["Repeating instructions", "Stopping program", "Starting program", "Deleting data"], correct: 0 },
    { question: "IF statement is used for", options: ["Decision making", "Looping", "Printing", "Saving"], correct: 0 },
    { question: "Database is", options: ["Organized collection of data", "Random data", "Program", "Hardware"], correct: 0 },
    { question: "SQL stands for", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], correct: 0 },
    { question: "Primary key is", options: ["Unique identifier", "Foreign key", "Duplicate key", "Random key"], correct: 0 },
    { question: "Query is used to", options: ["Retrieve data", "Delete database", "Create hardware", "Install software"], correct: 0 },
    { question: "Table in database contains", options: ["Rows and columns", "Only rows", "Only columns", "Only cells"], correct: 0 },
    
    // Advanced Topics
    { question: "Cloud computing means", options: ["Internet-based computing", "Local computing", "Offline computing", "Hardware computing"], correct: 0 },
    { question: "AI stands for", options: ["Artificial Intelligence", "Automatic Intelligence", "Advanced Intelligence", "Applied Intelligence"], correct: 0 },
    { question: "Encryption is used for", options: ["Data security", "Data deletion", "Data printing", "Data copying"], correct: 0 },
    { question: "Backup is", options: ["Copy of data", "Deleting data", "Original data", "Lost data"], correct: 0 },
    { question: "Compiler converts", options: ["High-level to machine code", "Machine to high-level", "Data to program", "Program to data"], correct: 0 },
    { question: "Syntax error is", options: ["Programming mistake", "Hardware problem", "Network issue", "Virus"], correct: 0 },
    { question: "Debug means", options: ["Find and fix errors", "Create errors", "Ignore errors", "Delete program"], correct: 0 },
    { question: "Open source software", options: ["Free to use and modify", "Expensive", "Closed", "Private"], correct: 0 },
    { question: "Cache memory is", options: ["Fast temporary storage", "Permanent storage", "Slow storage", "No storage"], correct: 0 },
    { question: "Binary uses", options: ["0 and 1", "0 to 9", "A to Z", "All characters"], correct: 0 }
];

// Essay Questions for Form 3
form344Questions.form3.essays = {
    mathematics: [
        { question: "Explain the Pythagorean theorem and give two real-life applications.", type: "essay", difficulty: "medium", minWords: 100 },
        { question: "Describe the steps to solve a quadratic equation using the factorization method. Use an example.", type: "essay", difficulty: "medium", minWords: 150 },
        { question: "What is the difference between mean, median, and mode? When would you use each?", type: "essay", difficulty: "medium", minWords: 100 }
    ],
    english: [
        { question: "Write a composition about 'The Day I Will Never Forget' (350-450 words)", type: "essay", difficulty: "medium", minWords: 350, maxWords: 450 },
        { question: "Explain the difference between active and passive voice. Give three examples of each.", type: "essay", difficulty: "medium", minWords: 150 },
        { question: "Describe three literary devices used in poetry with examples.", type: "essay", difficulty: "medium", minWords: 200 }
    ],
    biology: [
        { question: "Explain the process of photosynthesis. Include the equation, raw materials, and products.", type: "essay", difficulty: "medium", minWords: 200 },
        { question: "Describe the structure and function of the human heart.", type: "essay", difficulty: "hard", minWords: 250 },
        { question: "Explain how natural selection leads to evolution. Give examples.", type: "essay", difficulty: "hard", minWords: 300 }
    ],
    chemistry: [
        { question: "Explain the difference between ionic and covalent bonding with examples.", type: "essay", difficulty: "medium", minWords: 200 },
        { question: "Describe the process of electrolysis of water. Include the equation and observations.", type: "essay", difficulty: "hard", minWords: 250 },
        { question: "What is the periodic table? Explain how elements are arranged and why.", type: "essay", difficulty: "medium", minWords: 200 }
    ],
    physics: [
        { question: "Explain Newton's three laws of motion with real-life examples.", type: "essay", difficulty: "medium", minWords: 250 },
        { question: "Describe how a simple electric circuit works. Include Ohm's law.", type: "essay", difficulty: "medium", minWords: 200 },
        { question: "What is energy? Explain different forms of energy and energy transformations.", type: "essay", difficulty: "medium", minWords: 250 }
    ]
};

// Essay Questions for Form 4
form344Questions.form4.essays = {
    mathematics: [
        { question: "Explain differentiation and its applications in real life. Include examples.", type: "essay", difficulty: "hard", minWords: 300 },
        { question: "Describe vectors and their applications in physics and engineering.", type: "essay", difficulty: "hard", minWords: 250 },
        { question: "What is integration? Explain how it relates to finding areas under curves.", type: "essay", difficulty: "hard", minWords: 300 }
    ],
    english: [
        { question: "Write an argumentative essay: 'Technology has done more harm than good to society' (450-550 words)", type: "essay", difficulty: "hard", minWords: 450, maxWords: 550 },
        { question: "Analyze the use of symbolism in literature. Give examples from books you have read.", type: "essay", difficulty: "hard", minWords: 400 },
        { question: "Discuss the importance of effective communication in the modern world.", type: "essay", difficulty: "medium", minWords: 350 }
    ],
    biology: [
        { question: "Explain the process of DNA replication and its importance in genetics.", type: "essay", difficulty: "hard", minWords: 350 },
        { question: "Describe the human immune system and how it protects against diseases.", type: "essay", difficulty: "hard", minWords: 400 },
        { question: "Explain genetic engineering: techniques, applications, and ethical concerns.", type: "essay", difficulty: "hard", minWords: 450 }
    ],
    chemistry: [
        { question: "Explain the concept of chemical equilibrium and Le Chatelier's principle.", type: "essay", difficulty: "hard", minWords: 300 },
        { question: "Describe organic chemistry: structure, nomenclature, and reactions of hydrocarbons.", type: "essay", difficulty: "hard", minWords: 400 },
        { question: "Explain electrochemistry: redox reactions, electrochemical cells, and applications.", type: "essay", difficulty: "hard", minWords: 350 }
    ],
    physics: [
        { question: "Explain the photoelectric effect and its significance in quantum physics.", type: "essay", difficulty: "hard", minWords: 300 },
        { question: "Describe electromagnetic induction and its applications in generators and transformers.", type: "essay", difficulty: "hard", minWords: 350 },
        { question: "Explain radioactivity: types of radiation, half-life, and applications.", type: "essay", difficulty: "hard", minWords: 400 }
    ]
};

// Diagram Questions for Form 3
form344Questions.form3.diagrams = {
    mathematics: [
        { question: "Draw and label a right-angled triangle showing opposite, adjacent, and hypotenuse", type: "diagram", difficulty: "easy", diagramDescription: "📐 [Right triangle with sides labeled for trigonometry]" },
        { question: "Sketch a circle and label: center, radius, diameter, chord, tangent, arc", type: "diagram", difficulty: "medium", diagramDescription: "⭕ [Circle with all parts labeled]" },
        { question: "Draw a coordinate plane and plot points: A(2,3), B(-1,4), C(-2,-3), D(3,-2)", type: "diagram", difficulty: "medium", diagramDescription: "📊 [Cartesian plane with plotted points]" },
        { question: "Sketch a quadratic graph y = x² and label: vertex, axis of symmetry, y-intercept", type: "diagram", difficulty: "hard", diagramDescription: "📈 [Parabola with key features]" }
    ],
    biology: [
        { question: "Draw and label a plant cell showing: cell wall, membrane, nucleus, chloroplast, vacuole", type: "diagram", difficulty: "medium", diagramDescription: "🔬 [Plant cell with organelles]" },
        { question: "Draw and label the human digestive system", type: "diagram", difficulty: "hard", diagramDescription: "🫁 [Digestive tract from mouth to anus]" },
        { question: "Sketch a flower and label: petal, sepal, stamen, pistil, ovary, stigma", type: "diagram", difficulty: "medium", diagramDescription: "🌸 [Flower structure]" },
        { question: "Draw the water cycle showing: evaporation, condensation, precipitation, collection", type: "diagram", difficulty: "easy", diagramDescription: "☁️ [Water cycle diagram]" }
    ],
    chemistry: [
        { question: "Draw an atom showing: nucleus, protons, neutrons, electrons, electron shells", type: "diagram", difficulty: "medium", diagramDescription: "⚛️ [Atomic structure]" },
        { question: "Draw a simple distillation apparatus and label all parts", type: "diagram", difficulty: "hard", diagramDescription: "⚗️ [Distillation setup]" },
        { question: "Draw ionic bonding between sodium and chlorine showing electron transfer", type: "diagram", difficulty: "hard", diagramDescription: "🔗 [NaCl formation]" },
        { question: "Sketch the pH scale from 0-14 showing acids, neutral, and bases", type: "diagram", difficulty: "easy", diagramDescription: "🌡️ [pH scale with examples]" }
    ],
    physics: [
        { question: "Draw a simple electric circuit with: battery, switch, bulb, ammeter", type: "diagram", difficulty: "easy", diagramDescription: "⚡ [Basic circuit diagram]" },
        { question: "Draw a ray diagram showing reflection in a plane mirror", type: "diagram", difficulty: "medium", diagramDescription: "🪞 [Incident and reflected rays]" },
        { question: "Sketch a wave showing: wavelength, amplitude, crest, trough", type: "diagram", difficulty: "easy", diagramDescription: "〰️ [Wave properties]" },
        { question: "Draw forces acting on an object on an inclined plane", type: "diagram", difficulty: "hard", diagramDescription: "📐 [Force diagram on slope]" }
    ]
};

// Diagram Questions for Form 4
form344Questions.form4.diagrams = {
    mathematics: [
        { question: "Draw a graph showing differentiation: function and its derivative", type: "diagram", difficulty: "hard", diagramDescription: "📈 [f(x) and f'(x) curves]" },
        { question: "Sketch a 3D coordinate system and plot a point (2,3,4)", type: "diagram", difficulty: "hard", diagramDescription: "📊 [3D axes with point]" },
        { question: "Draw vector addition using parallelogram law", type: "diagram", difficulty: "medium", diagramDescription: "➡️ [Two vectors and resultant]" },
        { question: "Sketch a sine and cosine curve on the same axes", type: "diagram", difficulty: "medium", diagramDescription: "〰️ [y=sin(x) and y=cos(x)]" }
    ],
    biology: [
        { question: "Draw and label the stages of mitosis: prophase, metaphase, anaphase, telophase", type: "diagram", difficulty: "hard", diagramDescription: "🧬 [Cell division stages]" },
        { question: "Draw DNA double helix structure showing base pairs", type: "diagram", difficulty: "hard", diagramDescription: "🧬 [DNA structure]" },
        { question: "Draw a food chain and food web in an ecosystem", type: "diagram", difficulty: "medium", diagramDescription: "🌿 [Energy flow diagram]" },
        { question: "Draw and label the human heart showing all chambers and major vessels", type: "diagram", difficulty: "hard", diagramDescription: "❤️ [Heart anatomy]" }
    ],
    chemistry: [
        { question: "Draw the structure of methane (CH₄) showing all bonds", type: "diagram", difficulty: "medium", diagramDescription: "⚗️ [Methane molecule]" },
        { question: "Draw an electrochemical cell showing anode, cathode, salt bridge", type: "diagram", difficulty: "hard", diagramDescription: "🔋 [Voltaic cell]" },
        { question: "Draw energy profile diagram for exothermic and endothermic reactions", type: "diagram", difficulty: "hard", diagramDescription: "📈 [Energy vs reaction progress]" },
        { question: "Draw the structure of benzene showing resonance", type: "diagram", difficulty: "hard", diagramDescription: "⚗️ [Benzene ring]" }
    ],
    physics: [
        { question: "Draw a transformer showing primary and secondary coils", type: "diagram", difficulty: "hard", diagramDescription: "🔌 [Transformer diagram]" },
        { question: "Draw the electromagnetic spectrum showing all types of radiation", type: "diagram", difficulty: "medium", diagramDescription: "🌈 [EM spectrum]" },
        { question: "Draw a ray diagram for a convex lens forming a real image", type: "diagram", difficulty: "hard", diagramDescription: "🔍 [Lens ray diagram]" },
        { question: "Draw a graph showing radioactive decay (half-life)", type: "diagram", difficulty: "hard", diagramDescription: "📉 [Exponential decay curve]" }
    ]
};

// Difficult/Challenging Questions for Form 3
form344Questions.form3.difficult = {
    mathematics: [
        { question: "If x² - 5x + 6 = 0 and y² - 7y + 12 = 0, find x + y (all possible values)", options: ["5, 6, 7, 8", "3, 4, 5", "2, 3, 4", "1, 2, 3"], correct: 0, difficulty: "hard" },
        { question: "A circle has equation (x-3)² + (y-4)² = 25. What is its center and radius?", options: ["(3,4), r=5", "(3,4), r=25", "(-3,-4), r=5", "(4,3), r=5"], correct: 0, difficulty: "hard" },
        { question: "Solve: 2^(x+1) = 32", options: ["x = 4", "x = 5", "x = 3", "x = 6"], correct: 0, difficulty: "hard" },
        { question: "If sin θ = 3/5 and θ is acute, find tan θ", options: ["3/4", "4/3", "5/3", "3/5"], correct: 0, difficulty: "hard" },
        { question: "Find the area between y = x² and y = 4 from x = 0 to x = 2", options: ["16/3", "8/3", "4", "8"], correct: 0, difficulty: "hard" }
    ],
    biology: [
        { question: "In a dihybrid cross (AaBb × AaBb), what ratio of offspring show both dominant traits?", options: ["9/16", "3/16", "1/16", "12/16"], correct: 0, difficulty: "hard" },
        { question: "Which process produces the most ATP per glucose molecule?", options: ["Aerobic respiration", "Anaerobic respiration", "Fermentation", "Glycolysis"], correct: 0, difficulty: "hard" },
        { question: "What is the role of tRNA in protein synthesis?", options: ["Brings amino acids to ribosome", "Carries genetic code", "Forms ribosome", "Produces energy"], correct: 0, difficulty: "hard" },
        { question: "In which phase of mitosis do chromosomes align at the equator?", options: ["Metaphase", "Prophase", "Anaphase", "Telophase"], correct: 0, difficulty: "hard" },
        { question: "What is the function of the loop of Henle in the kidney?", options: ["Concentrates urine", "Filters blood", "Produces urine", "Stores urine"], correct: 0, difficulty: "hard" }
    ],
    chemistry: [
        { question: "Calculate the pH of 0.01M HCl solution", options: ["2", "1", "3", "4"], correct: 0, difficulty: "hard" },
        { question: "What is the oxidation state of Cr in K₂Cr₂O₇?", options: ["+6", "+3", "+7", "+4"], correct: 0, difficulty: "hard" },
        { question: "Which has the highest boiling point: CH₄, NH₃, H₂O, HF?", options: ["H₂O", "HF", "NH₃", "CH₄"], correct: 0, difficulty: "hard" },
        { question: "In the reaction N₂ + 3H₂ ⇌ 2NH₃, increasing pressure favors", options: ["Forward reaction", "Backward reaction", "No change", "Both equally"], correct: 0, difficulty: "hard" },
        { question: "What is the hybridization of carbon in CH₄?", options: ["sp³", "sp²", "sp", "sp³d"], correct: 0, difficulty: "hard" }
    ],
    physics: [
        { question: "A 2kg object moving at 3m/s collides with a 3kg stationary object. If they stick together, find final velocity", options: ["1.2 m/s", "2 m/s", "3 m/s", "1.5 m/s"], correct: 0, difficulty: "hard" },
        { question: "Calculate the resistance of a wire if V = 12V and I = 0.5A", options: ["24 Ω", "6 Ω", "12 Ω", "0.5 Ω"], correct: 0, difficulty: "hard" },
        { question: "A wave has frequency 50Hz and wavelength 6m. Find its speed", options: ["300 m/s", "50 m/s", "6 m/s", "56 m/s"], correct: 0, difficulty: "hard" },
        { question: "Calculate kinetic energy of 5kg object moving at 4m/s", options: ["40 J", "20 J", "80 J", "10 J"], correct: 0, difficulty: "hard" },
        { question: "If power = 100W and time = 5s, calculate work done", options: ["500 J", "100 J", "20 J", "5 J"], correct: 0, difficulty: "hard" }
    ]
};

// Difficult/Challenging Questions for Form 4
form344Questions.form4.difficult = {
    mathematics: [
        { question: "Find dy/dx if y = x³ - 3x² + 2x - 1", options: ["3x² - 6x + 2", "x³ - 3x²", "3x² + 2", "x² - 6x"], correct: 0, difficulty: "hard" },
        { question: "Evaluate ∫(2x + 3)dx from x=0 to x=2", options: ["10", "8", "12", "6"], correct: 0, difficulty: "hard" },
        { question: "If vectors a = 3i + 4j and b = 5i - 12j, find |a + b|", options: ["10", "8", "13", "15"], correct: 0, difficulty: "hard" },
        { question: "Solve: log₂(x) + log₂(x-3) = 2", options: ["x = 4", "x = 3", "x = 5", "x = 2"], correct: 0, difficulty: "hard" },
        { question: "Find the equation of tangent to y = x² at point (2,4)", options: ["y = 4x - 4", "y = 2x", "y = 4x", "y = x + 2"], correct: 0, difficulty: "hard" }
    ],
    biology: [
        { question: "What is the probability of a colorblind son from carrier mother and normal father?", options: ["25%", "50%", "75%", "0%"], correct: 0, difficulty: "hard" },
        { question: "Which enzyme breaks the hydrogen bonds in DNA during replication?", options: ["Helicase", "DNA polymerase", "Ligase", "Primase"], correct: 0, difficulty: "hard" },
        { question: "In C4 plants, CO₂ is first fixed in", options: ["Mesophyll cells", "Bundle sheath cells", "Guard cells", "Epidermal cells"], correct: 0, difficulty: "hard" },
        { question: "What is the role of the SAN (sinoatrial node)?", options: ["Pacemaker of heart", "Pumps blood", "Filters blood", "Stores blood"], correct: 0, difficulty: "hard" },
        { question: "Which hormone stimulates milk production?", options: ["Prolactin", "Oxytocin", "Estrogen", "Progesterone"], correct: 0, difficulty: "hard" }
    ],
    chemistry: [
        { question: "Calculate molarity of solution with 2 moles in 500ml", options: ["4 M", "2 M", "1 M", "0.5 M"], correct: 0, difficulty: "hard" },
        { question: "What is the IUPAC name of CH₃CH₂CH₂OH?", options: ["Propan-1-ol", "Propanol", "Propane", "Propanone"], correct: 0, difficulty: "hard" },
        { question: "In the reaction 2SO₂ + O₂ ⇌ 2SO₃, Kc = [SO₃]²/([SO₂]²[O₂]). Increasing [O₂] will", options: ["Increase [SO₃]", "Decrease [SO₃]", "No change", "Stop reaction"], correct: 0, difficulty: "hard" },
        { question: "What is the oxidation number of S in H₂SO₄?", options: ["+6", "+4", "+2", "+8"], correct: 0, difficulty: "hard" },
        { question: "Which has the highest electronegativity?", options: ["Fluorine", "Oxygen", "Nitrogen", "Chlorine"], correct: 0, difficulty: "hard" }
    ],
    physics: [
        { question: "Calculate the energy of a photon with frequency 5×10¹⁴ Hz (h = 6.63×10⁻³⁴ Js)", options: ["3.3×10⁻¹⁹ J", "6.63×10⁻³⁴ J", "5×10¹⁴ J", "3.3×10⁻¹⁴ J"], correct: 0, difficulty: "hard" },
        { question: "A transformer has 100 turns in primary and 500 in secondary. If input is 240V, output is", options: ["1200 V", "240 V", "48 V", "600 V"], correct: 0, difficulty: "hard" },
        { question: "Calculate the half-life if 75% of a sample decays in 20 days", options: ["10 days", "20 days", "5 days", "15 days"], correct: 0, difficulty: "hard" },
        { question: "If object distance = 30cm and focal length = 10cm, find image distance (lens formula)", options: ["15 cm", "20 cm", "30 cm", "10 cm"], correct: 0, difficulty: "hard" },
        { question: "Calculate the force between two charges of 2μC and 3μC separated by 0.1m (k = 9×10⁹)", options: ["5.4 N", "6 N", "4.5 N", "3 N"], correct: 0, difficulty: "hard" }
    ]
};


// Adding missing subjects for Form 3 and Form 4

// Form 3 - Geography
form344Questions.form3.geography = [
    { question: "What is the capital of Kenya?", options: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"], correct: 0 },
    { question: "Largest ocean in the world", options: ["Pacific", "Atlantic", "Indian", "Arctic"], correct: 0 },
    { question: "How many continents are there?", options: ["7", "5", "6", "8"], correct: 0 },
    { question: "Longest river in Africa", options: ["Nile", "Congo", "Niger", "Zambezi"], correct: 0 },
    { question: "Mount Kenya is in which county?", options: ["Kirinyaga", "Nairobi", "Mombasa", "Kisumu"], correct: 0 },
    { question: "Equator passes through Kenya at", options: ["0° latitude", "23.5° N", "23.5° S", "66.5° N"], correct: 0 },
    { question: "Which is a cash crop?", options: ["Coffee", "Maize", "Beans", "Potatoes"], correct: 0 },
    { question: "Rift Valley was formed by", options: ["Faulting", "Folding", "Erosion", "Deposition"], correct: 0 },
    { question: "Lake Victoria is shared by", options: ["Kenya, Uganda, Tanzania", "Kenya, Ethiopia", "Kenya, Somalia", "Kenya only"], correct: 0 },
    { question: "What causes day and night?", options: ["Earth's rotation", "Earth's revolution", "Moon's movement", "Sun's movement"], correct: 0 }
];

// Form 3 - History
form344Questions.form3.history = [
    { question: "Kenya gained independence in", options: ["1963", "1960", "1964", "1962"], correct: 0 },
    { question: "First president of Kenya", options: ["Jomo Kenyatta", "Daniel Moi", "Mwai Kibaki", "Uhuru Kenyatta"], correct: 0 },
    { question: "Which country colonized Kenya?", options: ["Britain", "Germany", "France", "Portugal"], correct: 0 },
    { question: "Mau Mau fought for", options: ["Independence", "Land", "Freedom", "All above"], correct: 3 },
    { question: "Kenya became a republic in", options: ["1964", "1963", "1965", "1962"], correct: 0 },
    { question: "Who was the first Vice President?", options: ["Jaramogi Oginga Odinga", "Daniel Moi", "Mwai Kibaki", "Joseph Murumbi"], correct: 0 },
    { question: "KANU stands for", options: ["Kenya African National Union", "Kenya African National Unity", "Kenya Alliance National Union", "Kenya African Nations Union"], correct: 0 },
    { question: "Dedan Kimathi was a", options: ["Freedom fighter", "President", "Governor", "Chief"], correct: 0 },
    { question: "Lancaster House conferences were held in", options: ["London", "Nairobi", "Mombasa", "Kisumu"], correct: 0 },
    { question: "Kenya's national language", options: ["Kiswahili", "English", "Kikuyu", "Luo"], correct: 0 }
];

// Form 3 - CRE
form344Questions.form3.cre = [
    { question: "How many books in the Bible?", options: ["66", "39", "27", "100"], correct: 0 },
    { question: "Old Testament has how many books?", options: ["39", "27", "66", "50"], correct: 0 },
    { question: "New Testament has how many books?", options: ["27", "39", "66", "50"], correct: 0 },
    { question: "First book of the Bible", options: ["Genesis", "Exodus", "Matthew", "Psalms"], correct: 0 },
    { question: "Last book of the Bible", options: ["Revelation", "Jude", "John", "Acts"], correct: 0 },
    { question: "Jesus was born in", options: ["Bethlehem", "Nazareth", "Jerusalem", "Egypt"], correct: 0 },
    { question: "Jesus' mother was", options: ["Mary", "Martha", "Elizabeth", "Sarah"], correct: 0 },
    { question: "How many disciples did Jesus have?", options: ["12", "10", "7", "5"], correct: 0 },
    { question: "Jesus was baptized by", options: ["John the Baptist", "Peter", "Paul", "James"], correct: 0 },
    { question: "Greatest commandment is", options: ["Love God", "Don't steal", "Don't lie", "Honor parents"], correct: 0 }
];

// Form 3 - IRE
form344Questions.form3.ire = [
    { question: "How many pillars of Islam?", options: ["5", "3", "7", "10"], correct: 0 },
    { question: "First pillar of Islam", options: ["Shahada", "Salat", "Zakat", "Hajj"], correct: 0 },
    { question: "Muslims pray ___ times daily", options: ["5", "3", "7", "2"], correct: 0 },
    { question: "Fasting month in Islam", options: ["Ramadan", "Shawwal", "Muharram", "Rajab"], correct: 0 },
    { question: "Pilgrimage to Mecca is", options: ["Hajj", "Umrah", "Zakat", "Salat"], correct: 0 },
    { question: "Holy book of Islam", options: ["Quran", "Bible", "Torah", "Hadith"], correct: 0 },
    { question: "Prophet Muhammad born in", options: ["Mecca", "Medina", "Jerusalem", "Cairo"], correct: 0 },
    { question: "Direction Muslims face in prayer", options: ["Qibla", "East", "West", "North"], correct: 0 },
    { question: "Charity in Islam is", options: ["Zakat", "Sadaqah", "Hajj", "Salat"], correct: 0 },
    { question: "Islamic greeting is", options: ["Assalamu Alaikum", "Hello", "Good morning", "Hi"], correct: 0 }
];

// Form 3 - Agriculture
form344Questions.form3.agriculture = [
    { question: "Best soil for farming", options: ["Loam", "Clay", "Sand", "Gravel"], correct: 0 },
    { question: "Maize is a ___ crop", options: ["Cereal", "Legume", "Vegetable", "Fruit"], correct: 0 },
    { question: "Beans are ___ crops", options: ["Legumes", "Cereals", "Vegetables", "Fruits"], correct: 0 },
    { question: "Tool for digging", options: ["Jembe", "Panga", "Rake", "Sickle"], correct: 0 },
    { question: "Tool for cutting grass", options: ["Panga", "Jembe", "Rake", "Spade"], correct: 0 },
    { question: "Cattle are kept for", options: ["Milk and meat", "Eggs", "Wool", "Honey"], correct: 0 },
    { question: "Chickens are kept for", options: ["Eggs and meat", "Milk", "Wool", "Leather"], correct: 0 },
    { question: "Soil erosion is caused by", options: ["Water and wind", "Plants", "Animals", "Fertilizer"], correct: 0 },
    { question: "Composting adds", options: ["Organic matter", "Chemicals", "Water", "Air"], correct: 0 },
    { question: "Crop rotation prevents", options: ["Soil exhaustion", "Rain", "Sunshine", "Wind"], correct: 0 }
];

// Form 3 - Home Science
form344Questions.form3.homescience = [
    { question: "Nutrients that give energy", options: ["Carbohydrates", "Vitamins", "Minerals", "Water"], correct: 0 },
    { question: "Nutrients for body building", options: ["Proteins", "Carbohydrates", "Fats", "Water"], correct: 0 },
    { question: "Vitamin for good eyesight", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], correct: 0 },
    { question: "Vitamin from sunlight", options: ["Vitamin D", "Vitamin A", "Vitamin C", "Vitamin E"], correct: 0 },
    { question: "Mineral for strong bones", options: ["Calcium", "Iron", "Iodine", "Zinc"], correct: 0 },
    { question: "Mineral in blood", options: ["Iron", "Calcium", "Iodine", "Zinc"], correct: 0 },
    { question: "Boiling water temperature", options: ["100°C", "50°C", "0°C", "200°C"], correct: 0 },
    { question: "Method of cooking in water", options: ["Boiling", "Frying", "Roasting", "Baking"], correct: 0 },
    { question: "Wash hands before", options: ["Eating", "Sleeping", "Playing", "Reading"], correct: 0 },
    { question: "Balanced diet contains", options: ["All nutrients", "Only proteins", "Only carbs", "Only vitamins"], correct: 0 }
];

// Form 4 - Geography
form344Questions.form4.geography = [
    { question: "Latitude lines run", options: ["East-West", "North-South", "Diagonally", "Vertically"], correct: 0 },
    { question: "Longitude lines run", options: ["North-South", "East-West", "Diagonally", "Horizontally"], correct: 0 },
    { question: "Prime Meridian passes through", options: ["Greenwich", "Equator", "Kenya", "USA"], correct: 0 },
    { question: "International Date Line is at", options: ["180°", "0°", "90°", "45°"], correct: 0 },
    { question: "Tropics are at", options: ["23.5° N and S", "0°", "66.5° N and S", "90° N and S"], correct: 0 },
    { question: "Which causes seasons?", options: ["Earth's tilt", "Distance from sun", "Moon phases", "Rotation"], correct: 0 },
    { question: "Weathering is", options: ["Breaking down rocks", "Building rocks", "Moving rocks", "Melting rocks"], correct: 0 },
    { question: "Erosion is", options: ["Moving weathered material", "Breaking rocks", "Forming rocks", "Melting rocks"], correct: 0 },
    { question: "Deposition is", options: ["Laying down sediments", "Breaking rocks", "Moving rocks", "Weathering"], correct: 0 },
    { question: "Population density is", options: ["People per unit area", "Total population", "Birth rate", "Death rate"], correct: 0 }
];

// Form 4 - History
form344Questions.form4.history = [
    { question: "How many branches of government?", options: ["3", "2", "4", "5"], correct: 0 },
    { question: "Who is head of state in Kenya?", options: ["President", "Prime Minister", "Governor", "Senator"], correct: 0 },
    { question: "What is a constitution?", options: ["Supreme law", "Government building", "Political party", "Court"], correct: 0 },
    { question: "Voting age in Kenya", options: ["18", "21", "16", "25"], correct: 0 },
    { question: "What does democracy mean?", options: ["Rule by people", "Rule by one", "Rule by military", "Rule by kings"], correct: 0 },
    { question: "Legislature makes", options: ["Laws", "Judgments", "Policies", "Budgets"], correct: 0 },
    { question: "Executive implements", options: ["Laws", "Judgments", "Elections", "Votes"], correct: 0 },
    { question: "Judiciary interprets", options: ["Laws", "Policies", "Budgets", "Elections"], correct: 0 },
    { question: "Bill of Rights protects", options: ["Human rights", "Government", "Laws", "Courts"], correct: 0 },
    { question: "Devolution means", options: ["Power to counties", "Central power", "No power", "Foreign power"], correct: 0 }
];

// Form 4 - CRE
form344Questions.form4.cre = [
    { question: "Fruit of the Spirit includes", options: ["Love, joy, peace", "Anger, hate, fear", "Pride, envy, greed", "Laziness, doubt"], correct: 0 },
    { question: "Second greatest commandment", options: ["Love your neighbor", "Don't kill", "Don't steal", "Honor parents"], correct: 0 },
    { question: "Golden Rule: Do unto others", options: ["As you want done to you", "Before they do", "Better than they do", "What they deserve"], correct: 0 },
    { question: "Parable of the Good", options: ["Samaritan", "Shepherd", "Father", "Servant"], correct: 0 },
    { question: "Parable of Lost Son teaches", options: ["Forgiveness", "Revenge", "Punishment", "Rejection"], correct: 0 },
    { question: "Sermon on the Mount includes", options: ["Beatitudes", "Ten Commandments", "Parables", "Miracles"], correct: 0 },
    { question: "Beatitudes start with", options: ["Blessed are", "Woe to", "Happy are", "Cursed are"], correct: 0 },
    { question: "Last Supper instituted", options: ["Holy Communion", "Baptism", "Confirmation", "Marriage"], correct: 0 },
    { question: "Pentecost brought", options: ["Holy Spirit", "Jesus", "Angels", "Prophets"], correct: 0 },
    { question: "Paul was converted on road to", options: ["Damascus", "Jerusalem", "Rome", "Athens"], correct: 0 }
];

// Form 4 - IRE
form344Questions.form4.ire = [
    { question: "Belief in one God is", options: ["Tawhid", "Shirk", "Iman", "Islam"], correct: 0 },
    { question: "Associating partners with Allah", options: ["Shirk", "Tawhid", "Iman", "Taqwa"], correct: 0 },
    { question: "Faith in Islam is", options: ["Iman", "Islam", "Ihsan", "Tawhid"], correct: 0 },
    { question: "Consciousness of Allah is", options: ["Taqwa", "Iman", "Islam", "Shirk"], correct: 0 },
    { question: "Articles of faith are", options: ["6", "5", "7", "10"], correct: 0 },
    { question: "Quran revealed over", options: ["23 years", "10 years", "40 years", "50 years"], correct: 0 },
    { question: "Quran has ___ chapters", options: ["114", "100", "30", "200"], correct: 0 },
    { question: "Longest chapter in Quran", options: ["Al-Baqarah", "Al-Fatiha", "Al-Ikhlas", "An-Nas"], correct: 0 },
    { question: "Hijra was migration to", options: ["Medina", "Mecca", "Jerusalem", "Cairo"], correct: 0 },
    { question: "Friday prayer is", options: ["Jumu'ah", "Fajr", "Dhuhr", "Asr"], correct: 0 }
];

// Form 4 - Agriculture
form344Questions.form4.agriculture = [
    { question: "Agroforestry combines", options: ["Trees and crops", "Only trees", "Only crops", "Only animals"], correct: 0 },
    { question: "Contour plowing prevents", options: ["Soil erosion", "Weeds", "Pests", "Diseases"], correct: 0 },
    { question: "Terracing is used on", options: ["Slopes", "Flat land", "Valleys", "Swamps"], correct: 0 },
    { question: "Mulching helps", options: ["Conserve moisture", "Increase erosion", "Attract pests", "Reduce fertility"], correct: 0 },
    { question: "Green manure is", options: ["Plowed-in plants", "Animal waste", "Chemical fertilizer", "Compost"], correct: 0 },
    { question: "Organic farming avoids", options: ["Chemicals", "Water", "Sunlight", "Soil"], correct: 0 },
    { question: "IPM stands for", options: ["Integrated Pest Management", "Insect Prevention", "Internal Plant", "Improved Planting"], correct: 0 },
    { question: "Biological control uses", options: ["Natural enemies", "Chemicals", "Fire", "Water"], correct: 0 },
    { question: "Crop insurance protects against", options: ["Losses", "Profits", "Sales", "Purchases"], correct: 0 },
    { question: "Value addition increases", options: ["Product worth", "Production cost", "Waste", "Losses"], correct: 0 }
];

// Form 4 - Home Science
form344Questions.form4.homescience = [
    { question: "Adolescence is period of", options: ["Rapid growth", "Slow growth", "No growth", "Decline"], correct: 0 },
    { question: "Puberty involves", options: ["Physical changes", "No changes", "Mental only", "Emotional only"], correct: 0 },
    { question: "Peer pressure can be", options: ["Positive or negative", "Only positive", "Only negative", "Neutral"], correct: 0 },
    { question: "Self-esteem is", options: ["How you value yourself", "How others value you", "Your wealth", "Your appearance"], correct: 0 },
    { question: "Assertiveness means", options: ["Expressing confidently", "Being aggressive", "Being passive", "Being silent"], correct: 0 },
    { question: "Conflict resolution involves", options: ["Finding solutions", "Fighting", "Avoiding", "Ignoring"], correct: 0 },
    { question: "Communication skills include", options: ["Listening and speaking", "Only speaking", "Only listening", "Only writing"], correct: 0 },
    { question: "Decision making involves", options: ["Weighing options", "Random choice", "No thinking", "Following others"], correct: 0 },
    { question: "Goal setting helps", options: ["Achieve objectives", "Waste time", "Avoid work", "Procrastinate"], correct: 0 },
    { question: "Time management means", options: ["Using time wisely", "Wasting time", "No schedule", "Sleeping more"], correct: 0 }
];
