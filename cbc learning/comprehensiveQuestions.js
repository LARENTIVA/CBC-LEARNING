// High-Quality Hand-Crafted CBC Questions
// Diverse, curriculum-aligned questions for Junior Secondary

const comprehensiveQuestions = {
    grade7: {
        mathematics: [
            // Integers
            { question: "What is -5 + 8?", options: ["3", "-3", "13", "-13"], correct: 0, explanation: "When adding a negative and positive number, subtract the smaller from the larger and keep the sign of the larger: 8 - 5 = 3", hint: "Think of it as: 8 - 5 = 3" },
            { question: "Calculate: -12 - (-7)", options: ["-19", "-5", "5", "19"], correct: 1, explanation: "Subtracting a negative is the same as adding: -12 - (-7) = -12 + 7 = -5", hint: "Two negatives make a positive" },
            { question: "What is -3 × 4?", options: ["-12", "12", "-7", "7"], correct: 0, explanation: "When multiplying a negative by a positive, the result is negative: -3 × 4 = -12", hint: "Negative × Positive = Negative" },
            { question: "Divide: -20 ÷ 5", options: ["-4", "4", "-15", "15"], correct: 0, explanation: "When dividing a negative by a positive, the result is negative: -20 ÷ 5 = -4", hint: "Negative ÷ Positive = Negative" },
            { question: "Which is the smallest? -8, -3, 0, 5", options: ["-8", "-3", "0", "5"], correct: 0, explanation: "On a number line, numbers to the left are smaller. -8 is furthest left, so it's the smallest.", hint: "The more negative, the smaller the number" },
            
            // Fractions
            { question: "Simplify: 12/16", options: ["3/4", "6/8", "2/3", "4/5"], correct: 0, explanation: "Divide both numerator and denominator by their GCD (4): 12÷4 = 3, 16÷4 = 4, so 12/16 = 3/4", hint: "Find the greatest common divisor" },
            { question: "What is 1/2 + 1/4?", options: ["3/4", "2/6", "1/3", "2/4"], correct: 0, explanation: "Find common denominator (4): 1/2 = 2/4, then 2/4 + 1/4 = 3/4", hint: "Convert to common denominator first" },
            { question: "Calculate: 2/3 × 3/4", options: ["1/2", "5/7", "6/12", "2/4"], correct: 0, explanation: "Multiply numerators and denominators: (2×3)/(3×4) = 6/12 = 1/2", hint: "Multiply across, then simplify" },
            { question: "What is 3/5 ÷ 2?", options: ["3/10", "6/5", "3/7", "5/6"], correct: 0 },
            { question: "Convert 0.75 to a fraction", options: ["3/4", "7/5", "75/10", "3/5"], correct: 0 },
            
            // Decimals
            { question: "What is 3.5 + 2.8?", options: ["6.3", "5.3", "6.13", "5.13"], correct: 0 },
            { question: "Calculate: 5.6 - 2.9", options: ["2.7", "3.7", "2.3", "8.5"], correct: 0 },
            { question: "What is 0.5 × 0.4?", options: ["0.2", "0.9", "2.0", "0.02"], correct: 0 },
            { question: "Divide: 6.4 ÷ 0.8", options: ["8", "0.8", "80", "5.6"], correct: 0 },
            { question: "Round 7.456 to 1 decimal place", options: ["7.5", "7.4", "7.46", "8.0"], correct: 0 },
            
            // Percentages
            { question: "What is 25% of 80?", options: ["20", "25", "30", "15"], correct: 0 },
            { question: "Convert 0.6 to a percentage", options: ["60%", "6%", "0.6%", "600%"], correct: 0 },
            { question: "Find 15% of 200", options: ["30", "15", "45", "20"], correct: 0 },
            { question: "What percentage is 12 out of 48?", options: ["25%", "20%", "30%", "15%"], correct: 0 },
            { question: "Increase 50 by 20%", options: ["60", "70", "55", "65"], correct: 0 },
            
            // Algebra
            { question: "Solve: x + 5 = 12", options: ["7", "17", "5", "12"], correct: 0 },
            { question: "If 2x = 14, what is x?", options: ["7", "14", "28", "12"], correct: 0 },
            { question: "Simplify: 3x + 2x", options: ["5x", "6x", "5x²", "3x²"], correct: 0 },
            { question: "What is 4a - a?", options: ["3a", "4a", "5a", "3"], correct: 0 },
            { question: "Solve: x/3 = 5", options: ["15", "8", "2", "5"], correct: 0 },
            
            // Geometry
            { question: "How many sides does a hexagon have?", options: ["6", "5", "7", "8"], correct: 0 },
            { question: "What is the sum of angles in a triangle?", options: ["180°", "360°", "90°", "270°"], correct: 0 },
            { question: "Area of a rectangle: length 8cm, width 5cm", options: ["40 cm²", "26 cm²", "13 cm²", "45 cm²"], correct: 0 },
            { question: "Perimeter of a square with side 9cm", options: ["36 cm", "81 cm", "18 cm", "27 cm"], correct: 0 },
            { question: "What is a right angle?", options: ["90°", "180°", "45°", "60°"], correct: 0 }
        ],
        
        english: [
            // Grammar
            { question: "Choose the correct verb: She ___ to school daily", options: ["goes", "go", "going", "gone"], correct: 0 },
            { question: "Plural of 'child'", options: ["children", "childs", "childes", "child's"], correct: 0 },
            { question: "Past tense of 'run'", options: ["ran", "runned", "running", "runs"], correct: 0 },
            { question: "Which is a pronoun?", options: ["he", "run", "happy", "quickly"], correct: 0 },
            { question: "Identify the adjective: The big dog barked", options: ["big", "dog", "barked", "the"], correct: 0 },
            
            // Vocabulary
            { question: "Synonym of 'happy'", options: ["joyful", "sad", "angry", "tired"], correct: 0 },
            { question: "Antonym of 'hot'", options: ["cold", "warm", "cool", "heat"], correct: 0 },
            { question: "What does 'brave' mean?", options: ["courageous", "scared", "weak", "lazy"], correct: 0 },
            { question: "Opposite of 'difficult'", options: ["easy", "hard", "tough", "complex"], correct: 0 },
            { question: "Meaning of 'enormous'", options: ["very large", "very small", "medium", "tiny"], correct: 0 },
            
            // Comprehension
            { question: "A story about someone's life is called a", options: ["biography", "novel", "poem", "drama"], correct: 0 },
            { question: "The main character in a story is the", options: ["protagonist", "antagonist", "narrator", "author"], correct: 0 },
            { question: "What is a metaphor?", options: ["comparing without using 'like' or 'as'", "using like or as", "exaggeration", "sound words"], correct: 0 },
            { question: "A group of lines in a poem is called a", options: ["stanza", "verse", "chapter", "paragraph"], correct: 0 },
            { question: "What is alliteration?", options: ["repetition of initial sounds", "rhyming words", "exaggeration", "comparison"], correct: 0 },
            
            // Punctuation
            { question: "Which needs a capital letter?", options: ["Monday", "month", "morning", "moon"], correct: 0 },
            { question: "End a question with", options: ["?", ".", "!", ","], correct: 0 },
            { question: "Use an apostrophe in", options: ["it's (it is)", "its (possessive)", "cats (plural)", "runs (verb)"], correct: 0 },
            { question: "Separate items in a list with", options: [",", ".", ";", ":"], correct: 0 },
            { question: "Show excitement with", options: ["!", "?", ".", ","], correct: 0 }
        ],
        
        kiswahili: [
            // Sarufi (Grammar)
            { question: "Wingi wa 'mti' ni", options: ["miti", "wati", "viti", "mati"], correct: 0 },
            { question: "Umoja wa 'watu' ni", options: ["mtu", "kitu", "utu", "watu"], correct: 0 },
            { question: "Kitenzi katika sentensi: Juma anasoma", options: ["anasoma", "Juma", "soma", "ana"], correct: 0 },
            { question: "Kivumishi katika: Gari kubwa", options: ["kubwa", "gari", "la", "ni"], correct: 0 },
            { question: "Wakati uliopita wa 'kusoma'", options: ["alisoma", "anasoma", "atasoma", "kusoma"], correct: 0 },
            
            // Msamiati (Vocabulary)
            { question: "Kinyume cha 'kubwa'", options: ["kidogo", "kirefu", "kizuri", "kikubwa"], correct: 0 },
            { question: "Maana ya 'haraka'", options: ["upesi", "polepole", "taratibu", "kimya"], correct: 0 },
            { question: "Kifani cha 'furaha'", options: ["shangwe", "huzuni", "hasira", "hofu"], correct: 0 },
            { question: "Kinyume cha 'juu'", options: ["chini", "mbali", "karibu", "nyuma"], correct: 0 },
            { question: "Maana ya 'shujaa'", options: ["jasiri", "mwoga", "mvivu", "mchoyo"], correct: 0 },
            
            // Ngeli (Noun Classes)
            { question: "Ngeli ya 'mtoto'", options: ["M-WA", "KI-VI", "M-MI", "U-N"], correct: 0 },
            { question: "Ngeli ya 'kitabu'", options: ["KI-VI", "M-WA", "M-MI", "U-N"], correct: 0 },
            { question: "Wingi wa 'kiti'", options: ["viti", "miti", "witi", "nyiti"], correct: 0 },
            { question: "Umoja wa 'miti'", options: ["mti", "kiti", "uti", "witi"], correct: 0 },
            { question: "Ngeli ya 'uji'", options: ["U-N", "M-MI", "KI-VI", "M-WA"], correct: 0 }
        ],
        
        science: [
            // Biology
            { question: "What is the basic unit of life?", options: ["cell", "tissue", "organ", "organism"], correct: 0, explanation: "The cell is the smallest unit that can perform all life processes. All living things are made of one or more cells.", hint: "Think of the building blocks of life" },
            { question: "Process by which plants make food", options: ["photosynthesis", "respiration", "digestion", "excretion"], correct: 0, explanation: "Photosynthesis is the process where plants use sunlight, water, and CO₂ to make glucose (food) and release oxygen.", hint: "Photo = light, synthesis = making" },
            { question: "What do plants need for photosynthesis?", options: ["sunlight, water, CO₂", "oxygen only", "soil only", "darkness"], correct: 0, explanation: "Plants need three main things: sunlight (energy), water (H₂O), and carbon dioxide (CO₂) to make glucose and oxygen.", hint: "Remember: light, water, and air" },
            { question: "Which organ pumps blood?", options: ["heart", "lungs", "liver", "kidney"], correct: 0 },
            { question: "What is the largest organ in the human body?", options: ["skin", "liver", "heart", "brain"], correct: 0 },
            
            // Chemistry
            { question: "What is H₂O?", options: ["water", "oxygen", "hydrogen", "carbon dioxide"], correct: 0 },
            { question: "What is the chemical symbol for oxygen?", options: ["O", "Ox", "O₂", "H"], correct: 0 },
            { question: "Boiling point of water", options: ["100°C", "0°C", "50°C", "200°C"], correct: 0 },
            { question: "What is CO₂?", options: ["carbon dioxide", "carbon monoxide", "oxygen", "water"], correct: 0 },
            { question: "Freezing point of water", options: ["0°C", "100°C", "-10°C", "32°C"], correct: 0 },
            
            // Physics
            { question: "What is the SI unit of force?", options: ["Newton", "Joule", "Watt", "Meter"], correct: 0 },
            { question: "Speed of light is approximately", options: ["300,000 km/s", "3,000 km/s", "30,000 km/s", "3 million km/s"], correct: 0 },
            { question: "What is gravity?", options: ["force pulling objects down", "force pushing up", "type of energy", "form of light"], correct: 0 },
            { question: "Which is a renewable energy source?", options: ["solar", "coal", "oil", "natural gas"], correct: 0 },
            { question: "What is friction?", options: ["force opposing motion", "force causing motion", "type of energy", "form of heat"], correct: 0 },
            
            // Environment
            { question: "What is the water cycle?", options: ["continuous movement of water", "water storage", "water pollution", "water treatment"], correct: 0 },
            { question: "Which gas do plants release?", options: ["oxygen", "carbon dioxide", "nitrogen", "hydrogen"], correct: 0 },
            { question: "What causes day and night?", options: ["Earth's rotation", "Earth's revolution", "Moon's movement", "Sun's movement"], correct: 0 },
            { question: "How many planets in our solar system?", options: ["8", "7", "9", "10"], correct: 0 },
            { question: "What is deforestation?", options: ["cutting down forests", "planting trees", "forest fires", "forest growth"], correct: 0 }
        ],
        
        socialstudies: [
            // Geography
            { question: "What is the capital of Kenya?", options: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"], correct: 0 },
            { question: "Largest ocean in the world", options: ["Pacific", "Atlantic", "Indian", "Arctic"], correct: 0 },
            { question: "How many continents are there?", options: ["7", "5", "6", "8"], correct: 0 },
            { question: "Longest river in Africa", options: ["Nile", "Congo", "Niger", "Zambezi"], correct: 0 },
            { question: "Mount Kenya is found in which county?", options: ["Kirinyaga", "Nairobi", "Mombasa", "Kisumu"], correct: 0 },
            
            // History
            { question: "Kenya gained independence in", options: ["1963", "1960", "1964", "1962"], correct: 0 },
            { question: "First president of Kenya", options: ["Jomo Kenyatta", "Daniel Moi", "Mwai Kibaki", "Uhuru Kenyatta"], correct: 0 },
            { question: "Maasai Mara is famous for", options: ["wildlife", "beaches", "mountains", "forests"], correct: 0 },
            { question: "Which country colonized Kenya?", options: ["Britain", "Germany", "France", "Portugal"], correct: 0 },
            { question: "Kenya's national language", options: ["Kiswahili", "English", "Kikuyu", "Luo"], correct: 0 },
            
            // Civics
            { question: "How many branches of government?", options: ["3", "2", "4", "5"], correct: 0 },
            { question: "Who is the head of state in Kenya?", options: ["President", "Prime Minister", "Governor", "Senator"], correct: 0 },
            { question: "What is a constitution?", options: ["supreme law", "government building", "political party", "court"], correct: 0 },
            { question: "Voting age in Kenya", options: ["18", "21", "16", "25"], correct: 0 },
            { question: "What does democracy mean?", options: ["rule by the people", "rule by one person", "rule by military", "rule by kings"], correct: 0 }
        ]
    },
    
    grade8: {
        mathematics: [
            // Advanced Algebra
            { question: "Solve: 3x - 7 = 14", options: ["7", "21", "14", "3"], correct: 0 },
            { question: "Expand: 2(x + 3)", options: ["2x + 6", "2x + 3", "x + 6", "2x + 5"], correct: 0 },
            { question: "Factorize: 6x + 9", options: ["3(2x + 3)", "6(x + 9)", "3(2x + 9)", "2(3x + 3)"], correct: 0 },
            { question: "If y = 2x + 1 and x = 3, find y", options: ["7", "5", "6", "8"], correct: 0 },
            { question: "Solve: x² = 25", options: ["±5", "5", "25", "±25"], correct: 0 },
            
            // Ratios and Proportions
            { question: "Simplify ratio 12:18", options: ["2:3", "3:2", "4:6", "6:9"], correct: 0 },
            { question: "If 3:x = 6:8, find x", options: ["4", "2", "12", "16"], correct: 0 },
            { question: "Share 60 in ratio 2:3", options: ["24 and 36", "20 and 40", "30 and 30", "15 and 45"], correct: 0 },
            { question: "What is 1:4 as a percentage?", options: ["25%", "4%", "40%", "14%"], correct: 0 },
            { question: "If 5 pens cost 100, cost of 8 pens?", options: ["160", "150", "200", "180"], correct: 0 },
            
            // Geometry
            { question: "Area of triangle: base 10cm, height 6cm", options: ["30 cm²", "60 cm²", "16 cm²", "20 cm²"], correct: 0 },
            { question: "Circumference of circle, radius 7cm (π=22/7)", options: ["44 cm", "154 cm", "22 cm", "88 cm"], correct: 0 },
            { question: "Volume of cube with side 4cm", options: ["64 cm³", "16 cm³", "48 cm³", "12 cm³"], correct: 0 },
            { question: "Pythagoras: If a=3, b=4, find c", options: ["5", "7", "6", "8"], correct: 0 },
            { question: "Sum of angles in a quadrilateral", options: ["360°", "180°", "540°", "270°"], correct: 0 },
            
            // Statistics
            { question: "Mean of 2, 4, 6, 8, 10", options: ["6", "5", "7", "8"], correct: 0 },
            { question: "Median of 3, 7, 5, 9, 1", options: ["5", "7", "3", "9"], correct: 0 },
            { question: "Mode of 2, 3, 3, 4, 5, 3, 6", options: ["3", "4", "2", "5"], correct: 0 },
            { question: "Range of 10, 15, 8, 20, 12", options: ["12", "20", "8", "15"], correct: 0 },
            { question: "What is probability of getting heads?", options: ["1/2", "1/4", "1/3", "2/3"], correct: 0 }
        ],
        
        english: [
            // Advanced Grammar
            { question: "Identify the adverb: She sings beautifully", options: ["beautifully", "sings", "she", "beautiful"], correct: 0 },
            { question: "Which is in passive voice?", options: ["The ball was kicked", "He kicked the ball", "Kick the ball", "Kicking the ball"], correct: 0 },
            { question: "Correct form: Neither John nor Mary ___ here", options: ["is", "are", "were", "be"], correct: 0 },
            { question: "Which is a compound sentence?", options: ["I ran and jumped", "I ran", "Running fast", "To run"], correct: 0 },
            { question: "Identify the conjunction: I stayed home because it rained", options: ["because", "stayed", "home", "rained"], correct: 0 },
            
            // Literary Devices
            { question: "Example of personification", options: ["The wind whispered", "As brave as a lion", "Very very big", "Buzz buzz"], correct: 0 },
            { question: "What is a simile?", options: ["comparison using like/as", "comparison without like/as", "exaggeration", "repetition"], correct: 0 },
            { question: "Identify hyperbole", options: ["I'm so hungry I could eat a horse", "The cat meowed", "She is kind", "He ran fast"], correct: 0 },
            { question: "What is onomatopoeia?", options: ["words that imitate sounds", "rhyming words", "repeated sounds", "comparisons"], correct: 0 },
            { question: "Example of alliteration", options: ["Peter Piper picked", "The cat sat", "I am happy", "She runs fast"], correct: 0 }
        ],
        
        science: [
            // Advanced Biology
            { question: "What is mitosis?", options: ["cell division", "cell growth", "cell death", "cell movement"], correct: 0 },
            { question: "Function of red blood cells", options: ["carry oxygen", "fight disease", "clot blood", "produce hormones"], correct: 0 },
            { question: "What is DNA?", options: ["genetic material", "type of protein", "cell membrane", "energy molecule"], correct: 0 },
            { question: "Which system controls the body?", options: ["nervous", "digestive", "respiratory", "circulatory"], correct: 0 },
            { question: "What is an ecosystem?", options: ["living and non-living things interacting", "only plants", "only animals", "only water"], correct: 0 },
            
            // Chemistry
            { question: "What is an atom?", options: ["smallest unit of element", "type of molecule", "chemical reaction", "form of energy"], correct: 0 },
            { question: "pH of neutral solution", options: ["7", "0", "14", "1"], correct: 0 },
            { question: "What is oxidation?", options: ["loss of electrons", "gain of electrons", "no change", "chemical bond"], correct: 0 },
            { question: "Which is an acid?", options: ["HCl", "NaOH", "H₂O", "NaCl"], correct: 0 },
            { question: "What is a catalyst?", options: ["speeds up reaction", "slows reaction", "stops reaction", "no effect"], correct: 0 }
        ]
    },
    
    grade9: {
        mathematics: [
            // Advanced Topics
            { question: "Solve: 2x² - 8 = 0", options: ["±2", "±4", "2", "4"], correct: 0 },
            { question: "What is sin(30°)?", options: ["1/2", "√3/2", "1", "0"], correct: 0 },
            { question: "Gradient of line y = 3x + 2", options: ["3", "2", "5", "1"], correct: 0 },
            { question: "Expand: (x + 2)(x + 3)", options: ["x² + 5x + 6", "x² + 6", "2x + 5", "x² + 5"], correct: 0 },
            { question: "Factorize: x² - 9", options: ["(x+3)(x-3)", "(x+9)(x-1)", "x(x-9)", "(x-3)²"], correct: 0 },
            
            // Functions
            { question: "If f(x) = 2x + 1, find f(3)", options: ["7", "6", "5", "8"], correct: 0 },
            { question: "Domain of f(x) = 1/x excludes", options: ["0", "1", "-1", "all numbers"], correct: 0 },
            { question: "What is the inverse of y = x + 2?", options: ["y = x - 2", "y = 2 - x", "y = x/2", "y = 2x"], correct: 0 },
            { question: "Range of f(x) = x² for real x", options: ["y ≥ 0", "all real", "y > 0", "y < 0"], correct: 0 },
            { question: "If f(x) = x², what is f(-2)?", options: ["4", "-4", "2", "-2"], correct: 0 }
        ],
        
        science: [
            // Physics
            { question: "Newton's first law is about", options: ["inertia", "acceleration", "action-reaction", "gravity"], correct: 0 },
            { question: "Formula for kinetic energy", options: ["½mv²", "mgh", "mv", "ma"], correct: 0 },
            { question: "What is work?", options: ["force × distance", "force × time", "mass × velocity", "power × time"], correct: 0 },
            { question: "SI unit of power", options: ["Watt", "Joule", "Newton", "Pascal"], correct: 0 },
            { question: "What is momentum?", options: ["mass × velocity", "force × time", "mass × acceleration", "force × distance"], correct: 0 },
            
            // Chemistry
            { question: "What is a mole?", options: ["6.02×10²³ particles", "unit of mass", "type of reaction", "chemical bond"], correct: 0 },
            { question: "Valency of carbon", options: ["4", "2", "3", "1"], correct: 0 },
            { question: "What is electrolysis?", options: ["decomposition using electricity", "chemical reaction", "physical change", "nuclear reaction"], correct: 0 },
            { question: "Which is a noble gas?", options: ["Helium", "Oxygen", "Nitrogen", "Hydrogen"], correct: 0 },
            { question: "What is an isotope?", options: ["same element, different mass", "different element", "same mass", "chemical compound"], correct: 0 }
        ]
    }
};


// Adding other CBC subjects for Grades 7-9
comprehensiveQuestions.grade7.cre = [
    // Old Testament
    { question: "Who was the first man created by God?", options: ["Adam", "Noah", "Abraham", "Moses"], correct: 0 },
    { question: "Where did God place Adam and Eve?", options: ["Garden of Eden", "Egypt", "Canaan", "Babylon"], correct: 0 },
    { question: "Who built the ark?", options: ["Noah", "Abraham", "Moses", "David"], correct: 0 },
    { question: "How many days did it rain during the flood?", options: ["40", "7", "100", "365"], correct: 0 },
    { question: "God called Abraham from", options: ["Ur", "Egypt", "Canaan", "Babylon"], correct: 0 },
    { question: "Abraham's wife was", options: ["Sarah", "Rebecca", "Rachel", "Leah"], correct: 0 },
    { question: "Isaac's son who sold his birthright", options: ["Esau", "Jacob", "Joseph", "Benjamin"], correct: 0 },
    { question: "Joseph was sold by his brothers to", options: ["Egypt", "Canaan", "Babylon", "Assyria"], correct: 0 },
    { question: "Moses was found in a basket by", options: ["Pharaoh's daughter", "his mother", "his sister", "a servant"], correct: 0 },
    { question: "God appeared to Moses in a", options: ["burning bush", "cloud", "dream", "vision"], correct: 0 },
    
    // Ten Commandments
    { question: "How many commandments did God give Moses?", options: ["10", "7", "12", "5"], correct: 0 },
    { question: "First commandment: You shall have no other", options: ["gods", "idols", "images", "names"], correct: 0 },
    { question: "Remember the ___ day to keep it holy", options: ["Sabbath", "Sunday", "Monday", "Friday"], correct: 0 },
    { question: "Honor your father and", options: ["mother", "brother", "sister", "teacher"], correct: 0 },
    { question: "You shall not", options: ["kill", "run", "sleep", "eat"], correct: 0 },
    
    // Christian Living
    { question: "The Bible has how many books?", options: ["66", "39", "27", "100"], correct: 0 },
    { question: "Old Testament has how many books?", options: ["39", "27", "66", "50"], correct: 0 },
    { question: "New Testament has how many books?", options: ["27", "39", "66", "50"], correct: 0 },
    { question: "First book of the Bible", options: ["Genesis", "Exodus", "Matthew", "Psalms"], correct: 0 },
    { question: "Last book of the Bible", options: ["Revelation", "Jude", "John", "Acts"], correct: 0 }
];

comprehensiveQuestions.grade7.ire = [
    // Islamic Basics
    { question: "How many pillars of Islam?", options: ["5", "3", "7", "10"], correct: 0 },
    { question: "First pillar of Islam", options: ["Shahada", "Salat", "Zakat", "Hajj"], correct: 0 },
    { question: "Muslims pray ___ times a day", options: ["5", "3", "7", "2"], correct: 0 },
    { question: "Fasting month in Islam", options: ["Ramadan", "Shawwal", "Muharram", "Rajab"], correct: 0 },
    { question: "Pilgrimage to Mecca is called", options: ["Hajj", "Umrah", "Zakat", "Salat"], correct: 0 },
    { question: "Holy book of Islam", options: ["Quran", "Bible", "Torah", "Hadith"], correct: 0 },
    { question: "Prophet Muhammad was born in", options: ["Mecca", "Medina", "Jerusalem", "Cairo"], correct: 0 },
    { question: "Direction Muslims face during prayer", options: ["Qibla", "East", "West", "North"], correct: 0 },
    { question: "Charity in Islam is called", options: ["Zakat", "Sadaqah", "Hajj", "Salat"], correct: 0 },
    { question: "Islamic greeting is", options: ["Assalamu Alaikum", "Hello", "Good morning", "Hi"], correct: 0 },
    
    // Prophets
    { question: "First prophet in Islam", options: ["Adam", "Noah", "Abraham", "Muhammad"], correct: 0 },
    { question: "Last prophet in Islam", options: ["Muhammad", "Jesus", "Moses", "Abraham"], correct: 0 },
    { question: "Prophet who built the Kaaba", options: ["Ibrahim", "Muhammad", "Musa", "Isa"], correct: 0 },
    { question: "Prophet who parted the sea", options: ["Musa", "Ibrahim", "Nuh", "Isa"], correct: 0 },
    { question: "Prophet known for patience", options: ["Ayyub", "Yusuf", "Musa", "Ibrahim"], correct: 0 }
];

comprehensiveQuestions.grade7.agriculture = [
    // Soil
    { question: "Best soil for farming", options: ["loam", "clay", "sand", "gravel"], correct: 0 },
    { question: "Soil with largest particles", options: ["sand", "clay", "silt", "loam"], correct: 0 },
    { question: "Soil that holds most water", options: ["clay", "sand", "gravel", "stones"], correct: 0 },
    { question: "Adding organic matter to soil", options: ["composting", "burning", "flooding", "drying"], correct: 0 },
    { question: "Soil erosion is caused by", options: ["water and wind", "plants", "animals", "fertilizer"], correct: 0 },
    
    // Crops
    { question: "Maize is a ___ crop", options: ["cereal", "legume", "vegetable", "fruit"], correct: 0 },
    { question: "Beans are ___ crops", options: ["legumes", "cereals", "vegetables", "fruits"], correct: 0 },
    { question: "Crops grown for sale", options: ["cash crops", "food crops", "cover crops", "green crops"], correct: 0 },
    { question: "Crops grown for food", options: ["food crops", "cash crops", "cover crops", "fiber crops"], correct: 0 },
    { question: "Planting seeds in rows", options: ["drilling", "broadcasting", "transplanting", "dibbling"], correct: 0 },
    
    // Animals
    { question: "Cattle are kept for", options: ["milk and meat", "eggs", "wool", "honey"], correct: 0 },
    { question: "Chickens are kept for", options: ["eggs and meat", "milk", "wool", "leather"], correct: 0 },
    { question: "Sheep provide", options: ["wool and meat", "milk only", "eggs", "honey"], correct: 0 },
    { question: "Bees produce", options: ["honey", "milk", "eggs", "wool"], correct: 0 },
    { question: "Young cow is called", options: ["calf", "kid", "lamb", "chick"], correct: 0 },
    
    // Tools
    { question: "Tool for digging", options: ["jembe", "panga", "rake", "sickle"], correct: 0 },
    { question: "Tool for cutting grass", options: ["panga", "jembe", "rake", "spade"], correct: 0 },
    { question: "Tool for harvesting cereals", options: ["sickle", "jembe", "panga", "rake"], correct: 0 },
    { question: "Tool for leveling soil", options: ["rake", "jembe", "panga", "sickle"], correct: 0 },
    { question: "Tool for making holes", options: ["dibber", "rake", "panga", "sickle"], correct: 0 }
];

comprehensiveQuestions.grade7.homescience = [
    // Nutrition
    { question: "Nutrients that give energy", options: ["carbohydrates", "vitamins", "minerals", "water"], correct: 0 },
    { question: "Nutrients for body building", options: ["proteins", "carbohydrates", "fats", "water"], correct: 0 },
    { question: "Vitamin for good eyesight", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], correct: 0 },
    { question: "Vitamin from sunlight", options: ["Vitamin D", "Vitamin A", "Vitamin C", "Vitamin E"], correct: 0 },
    { question: "Mineral for strong bones", options: ["calcium", "iron", "iodine", "zinc"], correct: 0 },
    { question: "Mineral in blood", options: ["iron", "calcium", "iodine", "zinc"], correct: 0 },
    { question: "Main source of carbohydrates", options: ["ugali", "meat", "milk", "vegetables"], correct: 0 },
    { question: "Main source of proteins", options: ["meat", "ugali", "sugar", "oil"], correct: 0 },
    { question: "Lack of vitamin C causes", options: ["scurvy", "rickets", "anemia", "goiter"], correct: 0 },
    { question: "Lack of iron causes", options: ["anemia", "scurvy", "rickets", "goiter"], correct: 0 },
    
    // Food Preparation
    { question: "Boiling water temperature", options: ["100°C", "50°C", "0°C", "200°C"], correct: 0 },
    { question: "Method of cooking in water", options: ["boiling", "frying", "roasting", "baking"], correct: 0 },
    { question: "Method of cooking in oil", options: ["frying", "boiling", "steaming", "baking"], correct: 0 },
    { question: "Cooking in an oven", options: ["baking", "boiling", "frying", "steaming"], correct: 0 },
    { question: "Cooking using steam", options: ["steaming", "boiling", "frying", "roasting"], correct: 0 },
    
    // Hygiene
    { question: "Wash hands before", options: ["eating", "sleeping", "playing", "reading"], correct: 0 },
    { question: "Brush teeth ___ times a day", options: ["2", "1", "5", "10"], correct: 0 },
    { question: "Germs cause", options: ["diseases", "health", "growth", "energy"], correct: 0 },
    { question: "Clean water prevents", options: ["diseases", "hunger", "cold", "heat"], correct: 0 },
    { question: "Cover food to prevent", options: ["contamination", "cooking", "cooling", "heating"], correct: 0 }
];

comprehensiveQuestions.grade7.business = [
    // Basic Concepts
    { question: "Exchange of goods for money", options: ["trade", "barter", "gift", "loan"], correct: 0 },
    { question: "Exchange of goods for goods", options: ["barter", "trade", "sale", "purchase"], correct: 0 },
    { question: "Person who buys goods", options: ["customer", "seller", "trader", "producer"], correct: 0 },
    { question: "Person who sells goods", options: ["seller", "customer", "buyer", "consumer"], correct: 0 },
    { question: "Place where goods are sold", options: ["market", "home", "school", "hospital"], correct: 0 },
    
    // Money
    { question: "Currency of Kenya", options: ["Shilling", "Dollar", "Pound", "Euro"], correct: 0 },
    { question: "100 cents make", options: ["1 shilling", "10 shillings", "1000 shillings", "50 shillings"], correct: 0 },
    { question: "Keeping money in a bank", options: ["saving", "spending", "borrowing", "lending"], correct: 0 },
    { question: "Taking money from a bank", options: ["withdrawal", "deposit", "saving", "investment"], correct: 0 },
    { question: "Money earned from work", options: ["income", "expense", "profit", "loss"], correct: 0 },
    
    // Business Types
    { question: "Business owned by one person", options: ["sole proprietorship", "partnership", "company", "cooperative"], correct: 0 },
    { question: "Business owned by two or more", options: ["partnership", "sole proprietorship", "company", "trust"], correct: 0 },
    { question: "Goods bought for resale", options: ["stock", "assets", "capital", "profit"], correct: 0 },
    { question: "Money used to start business", options: ["capital", "profit", "loss", "expense"], correct: 0 },
    { question: "Income minus expenses", options: ["profit", "loss", "capital", "revenue"], correct: 0 }
];

// Grade 8 additional subjects
comprehensiveQuestions.grade8.cre = [
    { question: "Jesus was born in", options: ["Bethlehem", "Nazareth", "Jerusalem", "Egypt"], correct: 0 },
    { question: "Jesus' mother was", options: ["Mary", "Martha", "Elizabeth", "Sarah"], correct: 0 },
    { question: "Jesus' earthly father", options: ["Joseph", "David", "Abraham", "Moses"], correct: 0 },
    { question: "Jesus was baptized by", options: ["John the Baptist", "Peter", "Paul", "James"], correct: 0 },
    { question: "Jesus performed his first miracle at", options: ["Cana", "Jerusalem", "Bethlehem", "Nazareth"], correct: 0 },
    { question: "How many disciples did Jesus have?", options: ["12", "10", "7", "5"], correct: 0 },
    { question: "Jesus was crucified in", options: ["Jerusalem", "Bethlehem", "Nazareth", "Cana"], correct: 0 },
    { question: "Jesus rose on the ___ day", options: ["third", "first", "seventh", "fortieth"], correct: 0 },
    { question: "The Lord's Prayer starts with", options: ["Our Father", "Dear God", "Holy Father", "Almighty God"], correct: 0 },
    { question: "Love your neighbor as", options: ["yourself", "God", "family", "friends"], correct: 0 }
];

comprehensiveQuestions.grade8.ire = [
    { question: "Quran was revealed to Prophet Muhammad over", options: ["23 years", "10 years", "40 years", "50 years"], correct: 0 },
    { question: "First revelation was in cave", options: ["Hira", "Thawr", "Uhud", "Badr"], correct: 0 },
    { question: "Angel who brought revelation", options: ["Jibril", "Mikail", "Israfil", "Azrail"], correct: 0 },
    { question: "Quran has ___ chapters", options: ["114", "100", "30", "200"], correct: 0 },
    { question: "Longest chapter in Quran", options: ["Al-Baqarah", "Al-Fatiha", "Al-Ikhlas", "An-Nas"], correct: 0 },
    { question: "Shortest chapter in Quran", options: ["Al-Kawthar", "Al-Fatiha", "Al-Baqarah", "Al-Ikhlas"], correct: 0 },
    { question: "First chapter of Quran", options: ["Al-Fatiha", "Al-Baqarah", "Al-Ikhlas", "An-Nas"], correct: 0 },
    { question: "Hijra was migration to", options: ["Medina", "Mecca", "Jerusalem", "Cairo"], correct: 0 },
    { question: "Islamic calendar starts from", options: ["Hijra", "birth of Prophet", "first revelation", "conquest of Mecca"], correct: 0 },
    { question: "Friday prayer is called", options: ["Jumu'ah", "Fajr", "Dhuhr", "Asr"], correct: 0 }
];

comprehensiveQuestions.grade8.agriculture = [
    { question: "Rotation of crops prevents", options: ["soil exhaustion", "rain", "sunshine", "wind"], correct: 0 },
    { question: "Growing one crop continuously", options: ["monoculture", "rotation", "intercropping", "mixed farming"], correct: 0 },
    { question: "Growing two crops together", options: ["intercropping", "monoculture", "rotation", "fallow"], correct: 0 },
    { question: "Leaving land unplanted", options: ["fallowing", "rotation", "intercropping", "monoculture"], correct: 0 },
    { question: "Artificial watering of crops", options: ["irrigation", "drainage", "flooding", "spraying"], correct: 0 },
    { question: "Removing excess water", options: ["drainage", "irrigation", "flooding", "watering"], correct: 0 },
    { question: "Unwanted plants in farm", options: ["weeds", "crops", "trees", "grass"], correct: 0 },
    { question: "Chemicals that kill weeds", options: ["herbicides", "pesticides", "fungicides", "fertilizers"], correct: 0 },
    { question: "Chemicals that kill pests", options: ["pesticides", "herbicides", "fungicides", "fertilizers"], correct: 0 },
    { question: "Substances that improve soil", options: ["fertilizers", "pesticides", "herbicides", "fungicides"], correct: 0 }
];

comprehensiveQuestions.grade8.homescience = [
    { question: "Balanced diet contains", options: ["all nutrients", "only proteins", "only carbohydrates", "only vitamins"], correct: 0 },
    { question: "Eating too much causes", options: ["obesity", "malnutrition", "anemia", "scurvy"], correct: 0 },
    { question: "Eating too little causes", options: ["malnutrition", "obesity", "diabetes", "cancer"], correct: 0 },
    { question: "Kwashiorkor is caused by lack of", options: ["proteins", "carbohydrates", "vitamins", "water"], correct: 0 },
    { question: "Marasmus is caused by lack of", options: ["all nutrients", "proteins only", "vitamins only", "water only"], correct: 0 },
    { question: "Food poisoning is caused by", options: ["bacteria", "vitamins", "proteins", "water"], correct: 0 },
    { question: "Preserve food by removing water", options: ["drying", "freezing", "canning", "smoking"], correct: 0 },
    { question: "Preserve food by cooling", options: ["refrigeration", "drying", "smoking", "salting"], correct: 0 },
    { question: "Preserve food using smoke", options: ["smoking", "drying", "freezing", "canning"], correct: 0 },
    { question: "Preserve food using salt", options: ["salting", "drying", "smoking", "freezing"], correct: 0 }
];

comprehensiveQuestions.grade8.business = [
    { question: "Document showing goods sold", options: ["invoice", "receipt", "cheque", "voucher"], correct: 0 },
    { question: "Document showing payment made", options: ["receipt", "invoice", "cheque", "voucher"], correct: 0 },
    { question: "Written order to bank to pay", options: ["cheque", "receipt", "invoice", "voucher"], correct: 0 },
    { question: "Book recording sales", options: ["sales journal", "cash book", "ledger", "invoice"], correct: 0 },
    { question: "Book recording cash", options: ["cash book", "sales journal", "ledger", "invoice"], correct: 0 },
    { question: "Buying on credit means", options: ["pay later", "pay now", "no payment", "free goods"], correct: 0 },
    { question: "Selling on credit means", options: ["receive payment later", "receive payment now", "no payment", "free goods"], correct: 0 },
    { question: "Money owed to business", options: ["debtor", "creditor", "asset", "liability"], correct: 0 },
    { question: "Money business owes", options: ["creditor", "debtor", "asset", "capital"], correct: 0 },
    { question: "Things business owns", options: ["assets", "liabilities", "expenses", "losses"], correct: 0 }
];

// Grade 9 additional subjects
comprehensiveQuestions.grade9.cre = [
    { question: "Fruit of the Spirit includes", options: ["love, joy, peace", "anger, hate, fear", "pride, envy, greed", "laziness, doubt, worry"], correct: 0 },
    { question: "Greatest commandment is", options: ["love God", "don't steal", "don't lie", "honor parents"], correct: 0 },
    { question: "Second greatest commandment", options: ["love your neighbor", "don't kill", "don't steal", "honor parents"], correct: 0 },
    { question: "Golden Rule: Do unto others", options: ["as you want done to you", "before they do to you", "better than they do", "what they deserve"], correct: 0 },
    { question: "Parable of the Good", options: ["Samaritan", "Shepherd", "Father", "Servant"], correct: 0 }
];

comprehensiveQuestions.grade9.ire = [
    { question: "Belief in one God is", options: ["Tawhid", "Shirk", "Iman", "Islam"], correct: 0 },
    { question: "Associating partners with Allah is", options: ["Shirk", "Tawhid", "Iman", "Taqwa"], correct: 0 },
    { question: "Faith in Islam is called", options: ["Iman", "Islam", "Ihsan", "Tawhid"], correct: 0 },
    { question: "Consciousness of Allah is", options: ["Taqwa", "Iman", "Islam", "Shirk"], correct: 0 },
    { question: "Articles of faith are", options: ["6", "5", "7", "10"], correct: 0 }
];

comprehensiveQuestions.grade9.agriculture = [
    { question: "Keeping farm records helps in", options: ["planning", "planting", "harvesting", "selling"], correct: 0 },
    { question: "Farm budget shows", options: ["income and expenses", "only income", "only expenses", "only profit"], correct: 0 },
    { question: "Gross profit is", options: ["sales minus cost", "sales only", "cost only", "expenses only"], correct: 0 },
    { question: "Net profit is", options: ["gross profit minus expenses", "sales only", "cost only", "gross profit only"], correct: 0 },
    { question: "Break-even point is when", options: ["income equals expenses", "profit is high", "loss occurs", "no sales"], correct: 0 }
];

comprehensiveQuestions.grade9.homescience = [
    { question: "Consumer rights include right to", options: ["safety", "buy anything", "return goods anytime", "free goods"], correct: 0 },
    { question: "Consumer responsibilities include", options: ["read labels", "complain always", "return used goods", "demand discounts"], correct: 0 },
    { question: "Budget helps to", options: ["plan spending", "spend more", "avoid saving", "borrow money"], correct: 0 },
    { question: "Impulse buying is", options: ["unplanned purchase", "planned purchase", "necessary purchase", "wise purchase"], correct: 0 },
    { question: "Wise shopping means", options: ["compare prices", "buy expensive", "buy without thinking", "buy everything"], correct: 0 }
];

comprehensiveQuestions.grade9.business = [
    { question: "Demand is", options: ["willingness to buy", "ability to sell", "production", "consumption"], correct: 0 },
    { question: "Supply is", options: ["willingness to sell", "ability to buy", "consumption", "demand"], correct: 0 },
    { question: "When demand increases, price", options: ["increases", "decreases", "stays same", "disappears"], correct: 0 },
    { question: "When supply increases, price", options: ["decreases", "increases", "stays same", "disappears"], correct: 0 },
    { question: "Market equilibrium is when", options: ["demand equals supply", "demand exceeds supply", "supply exceeds demand", "no trade"], correct: 0 }
];
