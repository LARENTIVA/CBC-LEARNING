// High-Quality Questions for Primary Grades (PP1-Grade 6)

const primaryQuestions = {
    pp1: {
        language: [
            { question: "Which letter comes after A?", options: ["B", "C", "D", "A"], correct: 0 },
            { question: "What sound does 'C' make?", options: ["kuh", "suh", "tuh", "puh"], correct: 0 },
            { question: "Which is a vowel?", options: ["A", "B", "C", "D"], correct: 0 },
            { question: "How many letters in 'CAT'?", options: ["3", "2", "4", "5"], correct: 0 },
            { question: "First letter of 'DOG'", options: ["D", "O", "G", "C"], correct: 0 },
            { question: "Which letter is round?", options: ["O", "A", "T", "L"], correct: 0 },
            { question: "Last letter of 'BUS'", options: ["S", "B", "U", "A"], correct: 0 },
            { question: "Which is a Capital Letter?", options: ["A", "a", "b", "c"], correct: 0 },
            { question: "Match: 🍎 starts with", options: ["A", "B", "C", "D"], correct: 0 },
            { question: "Which letter has a tail?", options: ["Q", "O", "C", "U"], correct: 0 }
        ],
        mathematics: [
            { question: "Count: 🌟🌟🌟", options: ["3", "2", "4", "5"], correct: 0 },
            { question: "What comes after 5?", options: ["6", "4", "7", "3"], correct: 0 },
            { question: "1 + 1 = ?", options: ["2", "1", "3", "0"], correct: 0 },
            { question: "Which is bigger: 3 or 5?", options: ["5", "3", "same", "none"], correct: 0 },
            { question: "Count: 🎈🎈🎈🎈", options: ["4", "3", "5", "2"], correct: 0 },
            { question: "2 + 1 = ?", options: ["3", "2", "4", "1"], correct: 0 },
            { question: "How many: ⭐⭐", options: ["2", "1", "3", "4"], correct: 0 },
            { question: "What is 5 - 1?", options: ["4", "5", "6", "3"], correct: 0 },
            { question: "Which is smallest: 2, 4, 1?", options: ["1", "2", "4", "same"], correct: 0 },
            { question: "3 + 2 = ?", options: ["5", "4", "6", "3"], correct: 0 }
        ]
    },
    
    pp2: {
        language: [
            { question: "Rhymes with 'cat'", options: ["bat", "dog", "sun", "car"], correct: 0 },
            { question: "Opposite of 'big'", options: ["small", "large", "huge", "tall"], correct: 0 },
            { question: "A baby dog is a", options: ["puppy", "kitten", "calf", "chick"], correct: 0 },
            { question: "Which is a color?", options: ["red", "run", "jump", "eat"], correct: 0 },
            { question: "Plural of 'cat'", options: ["cats", "cat", "cates", "caties"], correct: 0 },
            { question: "Which is an animal?", options: ["cow", "car", "cup", "cap"], correct: 0 },
            { question: "Opposite of 'hot'", options: ["cold", "warm", "cool", "heat"], correct: 0 },
            { question: "A baby cat is a", options: ["kitten", "puppy", "calf", "chick"], correct: 0 },
            { question: "Which is a fruit?", options: ["apple", "carrot", "potato", "onion"], correct: 0 },
            { question: "Rhymes with 'sun'", options: ["run", "moon", "star", "sky"], correct: 0 }
        ],
        mathematics: [
            { question: "10 - 5 = ?", options: ["5", "15", "10", "0"], correct: 0 },
            { question: "Count by 2s: 2, 4, 6, __", options: ["8", "7", "9", "10"], correct: 0 },
            { question: "5 + 5 = ?", options: ["10", "5", "15", "0"], correct: 0 },
            { question: "Which is even?", options: ["4", "3", "5", "7"], correct: 0 },
            { question: "7 - 3 = ?", options: ["4", "10", "3", "7"], correct: 0 },
            { question: "What comes before 10?", options: ["9", "11", "8", "10"], correct: 0 },
            { question: "6 + 4 = ?", options: ["10", "2", "8", "12"], correct: 0 },
            { question: "Which is odd?", options: ["5", "2", "4", "6"], correct: 0 },
            { question: "8 - 2 = ?", options: ["6", "10", "4", "8"], correct: 0 },
            { question: "Count by 5s: 5, 10, __", options: ["15", "20", "12", "14"], correct: 0 }
        ]
    },
    
    grade1: {
        mathematics: [
            { question: "15 + 5 = ?", options: ["20", "10", "25", "15"], correct: 0 },
            { question: "20 - 8 = ?", options: ["12", "28", "18", "10"], correct: 0 },
            { question: "How many tens in 30?", options: ["3", "30", "10", "0"], correct: 0 },
            { question: "Which is greater: 45 or 54?", options: ["54", "45", "same", "none"], correct: 0 },
            { question: "12 + 8 = ?", options: ["20", "4", "18", "22"], correct: 0 },
            { question: "25 - 10 = ?", options: ["15", "35", "25", "20"], correct: 0 },
            { question: "Count by 10s: 10, 20, 30, __", options: ["40", "35", "50", "31"], correct: 0 },
            { question: "What is half of 10?", options: ["5", "10", "20", "2"], correct: 0 },
            { question: "18 + 2 = ?", options: ["20", "16", "22", "18"], correct: 0 },
            { question: "30 - 15 = ?", options: ["15", "45", "30", "20"], correct: 0 }
        ],
        english: [
            { question: "A, E, I, O, __ (vowels)", options: ["U", "Y", "W", "X"], correct: 0 },
            { question: "Opposite of 'up'", options: ["down", "top", "high", "over"], correct: 0 },
            { question: "Which is a verb?", options: ["run", "red", "big", "happy"], correct: 0 },
            { question: "Plural of 'box'", options: ["boxes", "boxs", "box", "boxies"], correct: 0 },
            { question: "Which is a noun?", options: ["book", "run", "fast", "very"], correct: 0 },
            { question: "Past tense of 'jump'", options: ["jumped", "jump", "jumping", "jumps"], correct: 0 },
            { question: "Which needs capital: monday or month?", options: ["monday", "month", "both", "neither"], correct: 0 },
            { question: "Opposite of 'day'", options: ["night", "morning", "evening", "noon"], correct: 0 },
            { question: "Which is an adjective?", options: ["big", "run", "quickly", "and"], correct: 0 },
            { question: "Rhymes with 'book'", options: ["look", "back", "bike", "ball"], correct: 0 }
        ]
    },
    
    grade2: {
        mathematics: [
            { question: "24 + 16 = ?", options: ["40", "38", "42", "30"], correct: 0 },
            { question: "50 - 23 = ?", options: ["27", "73", "33", "23"], correct: 0 },
            { question: "3 × 2 = ?", options: ["6", "5", "8", "9"], correct: 0 },
            { question: "10 ÷ 2 = ?", options: ["5", "8", "12", "20"], correct: 0 },
            { question: "What is 1/2 of 20?", options: ["10", "20", "5", "40"], correct: 0 },
            { question: "35 + 25 = ?", options: ["60", "50", "70", "55"], correct: 0 },
            { question: "48 - 19 = ?", options: ["29", "67", "39", "19"], correct: 0 },
            { question: "4 × 3 = ?", options: ["12", "7", "15", "10"], correct: 0 },
            { question: "How many sides in a square?", options: ["4", "3", "5", "6"], correct: 0 },
            { question: "What time: clock shows 3:00", options: ["3 o'clock", "2 o'clock", "4 o'clock", "12 o'clock"], correct: 0 }
        ],
        english: [
            { question: "Which is correct: 'He go' or 'He goes'?", options: ["He goes", "He go", "both", "neither"], correct: 0 },
            { question: "Synonym of 'big'", options: ["large", "small", "tiny", "little"], correct: 0 },
            { question: "Which is a sentence?", options: ["I like apples.", "like apples", "I like", "apples like"], correct: 0 },
            { question: "Plural of 'mouse'", options: ["mice", "mouses", "mouse", "mices"], correct: 0 },
            { question: "Which is a question?", options: ["Where are you?", "I am here.", "Come here.", "Hello there."], correct: 0 },
            { question: "Opposite of 'fast'", options: ["slow", "quick", "rapid", "speedy"], correct: 0 },
            { question: "Which needs a period?", options: ["I am happy", "Are you happy", "How happy", "So happy"], correct: 0 },
            { question: "Past tense of 'eat'", options: ["ate", "eated", "eating", "eats"], correct: 0 },
            { question: "Which is a pronoun?", options: ["she", "run", "happy", "table"], correct: 0 },
            { question: "Antonym of 'happy'", options: ["sad", "glad", "joyful", "cheerful"], correct: 0 }
        ]
    },
    
    grade3: {
        mathematics: [
            { question: "125 + 75 = ?", options: ["200", "150", "250", "100"], correct: 0 },
            { question: "300 - 145 = ?", options: ["155", "445", "165", "145"], correct: 0 },
            { question: "7 × 8 = ?", options: ["56", "54", "63", "48"], correct: 0 },
            { question: "36 ÷ 6 = ?", options: ["6", "30", "42", "5"], correct: 0 },
            { question: "What is 1/4 of 100?", options: ["25", "50", "75", "100"], correct: 0 },
            { question: "Round 47 to nearest 10", options: ["50", "40", "45", "47"], correct: 0 },
            { question: "9 × 6 = ?", options: ["54", "56", "63", "48"], correct: 0 },
            { question: "72 ÷ 8 = ?", options: ["9", "8", "10", "7"], correct: 0 },
            { question: "Perimeter of square, side 5cm", options: ["20 cm", "25 cm", "10 cm", "15 cm"], correct: 0 },
            { question: "What is 0.5 as a fraction?", options: ["1/2", "1/5", "5/10", "2/5"], correct: 0 }
        ],
        english: [
            { question: "Which is a compound word?", options: ["rainbow", "rain", "bow", "color"], correct: 0 },
            { question: "Correct spelling", options: ["beautiful", "beutiful", "beatiful", "beautyful"], correct: 0 },
            { question: "Which is a preposition?", options: ["under", "run", "happy", "very"], correct: 0 },
            { question: "Plural of 'leaf'", options: ["leaves", "leafs", "leaf", "leafes"], correct: 0 },
            { question: "Which is a contraction?", options: ["don't", "do not", "does not", "did not"], correct: 0 },
            { question: "Synonym of 'small'", options: ["tiny", "large", "huge", "big"], correct: 0 },
            { question: "Which is an exclamation?", options: ["Wow!", "Hello.", "Are you?", "I am."], correct: 0 },
            { question: "Past tense of 'go'", options: ["went", "goed", "going", "goes"], correct: 0 },
            { question: "Which is a conjunction?", options: ["and", "run", "happy", "the"], correct: 0 },
            { question: "Antonym of 'old'", options: ["new", "ancient", "aged", "elderly"], correct: 0 }
        ]
    },
    
    grade4: {
        mathematics: [
            { question: "456 + 287 = ?", options: ["743", "733", "753", "643"], correct: 0 },
            { question: "1000 - 456 = ?", options: ["544", "1456", "554", "444"], correct: 0 },
            { question: "12 × 11 = ?", options: ["132", "122", "142", "112"], correct: 0 },
            { question: "144 ÷ 12 = ?", options: ["12", "11", "13", "10"], correct: 0 },
            { question: "What is 3/4 of 80?", options: ["60", "40", "20", "80"], correct: 0 },
            { question: "0.25 + 0.75 = ?", options: ["1.0", "0.5", "1.5", "0.1"], correct: 0 },
            { question: "Area of rectangle: 8cm × 5cm", options: ["40 cm²", "13 cm²", "26 cm²", "45 cm²"], correct: 0 },
            { question: "What is 20% of 50?", options: ["10", "20", "5", "15"], correct: 0 },
            { question: "15 × 12 = ?", options: ["180", "170", "190", "160"], correct: 0 },
            { question: "Convert 2.5 to fraction", options: ["5/2", "2/5", "25/10", "1/2"], correct: 0 }
        ],
        english: [
            { question: "Which is a metaphor?", options: ["Time is money", "As fast as light", "Very quick", "Running fast"], correct: 0 },
            { question: "Correct form: 'She ___ to school'", options: ["goes", "go", "going", "gone"], correct: 0 },
            { question: "Which is an adverb?", options: ["quickly", "quick", "quickness", "quicker"], correct: 0 },
            { question: "Plural of 'knife'", options: ["knives", "knifes", "knife", "knifves"], correct: 0 },
            { question: "Which shows possession?", options: ["John's book", "Johns book", "John book", "Book John"], correct: 0 },
            { question: "Synonym of 'brave'", options: ["courageous", "scared", "weak", "timid"], correct: 0 },
            { question: "Which is a simile?", options: ["As cold as ice", "Very cold", "Ice cold", "Freezing"], correct: 0 },
            { question: "Past tense of 'write'", options: ["wrote", "writed", "writing", "writes"], correct: 0 },
            { question: "Which is an interjection?", options: ["Ouch!", "The", "Run", "Happy"], correct: 0 },
            { question: "Antonym of 'difficult'", options: ["easy", "hard", "tough", "complex"], correct: 0 }
        ],
        science: [
            { question: "What do plants need to grow?", options: ["water, sunlight, air", "only water", "only sunlight", "only soil"], correct: 0 },
            { question: "Which is a mammal?", options: ["dog", "fish", "bird", "insect"], correct: 0 },
            { question: "What is evaporation?", options: ["water turning to vapor", "water freezing", "water boiling", "water melting"], correct: 0 },
            { question: "Which is a solid?", options: ["ice", "water", "steam", "air"], correct: 0 },
            { question: "What is the sun?", options: ["a star", "a planet", "a moon", "a comet"], correct: 0 }
        ]
    },
    
    grade5: {
        mathematics: [
            { question: "2345 + 1876 = ?", options: ["4221", "4121", "4321", "4211"], correct: 0 },
            { question: "5000 - 2347 = ?", options: ["2653", "7347", "2753", "2553"], correct: 0 },
            { question: "25 × 16 = ?", options: ["400", "350", "450", "375"], correct: 0 },
            { question: "225 ÷ 15 = ?", options: ["15", "14", "16", "13"], correct: 0 },
            { question: "Simplify: 18/24", options: ["3/4", "9/12", "6/8", "2/3"], correct: 0 },
            { question: "2.5 × 4 = ?", options: ["10", "8", "12", "6"], correct: 0 },
            { question: "What is 15% of 200?", options: ["30", "15", "45", "20"], correct: 0 },
            { question: "LCM of 4 and 6", options: ["12", "24", "8", "6"], correct: 0 },
            { question: "HCF of 12 and 18", options: ["6", "12", "18", "3"], correct: 0 },
            { question: "Volume of cube, side 3cm", options: ["27 cm³", "9 cm³", "18 cm³", "12 cm³"], correct: 0 }
        ],
        english: [
            { question: "Which is in passive voice?", options: ["The cake was eaten", "I ate the cake", "Eating cake", "To eat cake"], correct: 0 },
            { question: "Identify the subject: The dog barked", options: ["dog", "barked", "the", "dog barked"], correct: 0 },
            { question: "Which is a complex sentence?", options: ["I stayed home because it rained", "I stayed home", "It rained", "Home and rain"], correct: 0 },
            { question: "Correct form: 'Neither John nor Mary ___'", options: ["is", "are", "were", "be"], correct: 0 },
            { question: "Which is personification?", options: ["The wind whispered", "Like the wind", "Very windy", "Wind blows"], correct: 0 },
            { question: "Synonym of 'ancient'", options: ["old", "new", "modern", "recent"], correct: 0 },
            { question: "Which is a prefix?", options: ["un-", "-ful", "-ness", "-ly"], correct: 0 },
            { question: "Past perfect: 'I ___ finished'", options: ["had", "have", "has", "having"], correct: 0 },
            { question: "Which is a suffix?", options: ["-ness", "un-", "re-", "pre-"], correct: 0 },
            { question: "Antonym of 'generous'", options: ["selfish", "kind", "giving", "caring"], correct: 0 }
        ],
        science: [
            { question: "What is photosynthesis?", options: ["plants making food", "plants breathing", "plants growing", "plants dying"], correct: 0 },
            { question: "Which is a conductor?", options: ["copper", "wood", "plastic", "rubber"], correct: 0 },
            { question: "What is the heart's function?", options: ["pump blood", "digest food", "breathe air", "think"], correct: 0 },
            { question: "Which is renewable energy?", options: ["solar", "coal", "oil", "gas"], correct: 0 },
            { question: "What causes seasons?", options: ["Earth's tilt", "distance from sun", "moon phases", "rotation"], correct: 0 }
        ]
    },
    
    grade6: {
        mathematics: [
            { question: "Solve: 3x + 5 = 20", options: ["5", "15", "25", "10"], correct: 0 },
            { question: "What is 2³?", options: ["8", "6", "9", "4"], correct: 0 },
            { question: "Ratio 15:20 simplified", options: ["3:4", "5:4", "15:20", "1:2"], correct: 0 },
            { question: "Mean of 10, 20, 30, 40", options: ["25", "20", "30", "15"], correct: 0 },
            { question: "Area of triangle: base 10, height 8", options: ["40", "80", "18", "20"], correct: 0 },
            { question: "Circumference formula", options: ["2πr", "πr²", "2r", "πd²"], correct: 0 },
            { question: "What is √64?", options: ["8", "32", "16", "4"], correct: 0 },
            { question: "Convert 3/5 to decimal", options: ["0.6", "0.5", "0.3", "0.35"], correct: 0 },
            { question: "Probability of coin heads", options: ["1/2", "1/4", "1/3", "2/3"], correct: 0 },
            { question: "Solve: 2(x + 3) = 14", options: ["4", "7", "5", "8"], correct: 0 }
        ],
        english: [
            { question: "Which is a gerund?", options: ["Swimming is fun", "I swim", "Swim fast", "To swim"], correct: 0 },
            { question: "Identify the clause: When I arrived, he left", options: ["When I arrived", "he left", "I arrived", "When"], correct: 0 },
            { question: "Which is indirect speech?", options: ["He said he was tired", "He said 'I am tired'", "'I am tired'", "He is tired"], correct: 0 },
            { question: "What is an idiom?", options: ["phrase with figurative meaning", "literal phrase", "question", "statement"], correct: 0 },
            { question: "Which is hyperbole?", options: ["I'm starving", "I'm hungry", "I need food", "I want to eat"], correct: 0 },
            { question: "Synonym of 'meticulous'", options: ["careful", "careless", "messy", "lazy"], correct: 0 },
            { question: "Which is a participle?", options: ["running water", "run fast", "to run", "runs"], correct: 0 },
            { question: "Correct form: 'If I ___ rich'", options: ["were", "was", "am", "be"], correct: 0 },
            { question: "Which is onomatopoeia?", options: ["buzz", "bee", "fly", "insect"], correct: 0 },
            { question: "Antonym of 'abundant'", options: ["scarce", "plenty", "many", "lots"], correct: 0 }
        ],
        science: [
            { question: "What is a cell?", options: ["basic unit of life", "organ", "tissue", "system"], correct: 0 },
            { question: "Which is an acid?", options: ["lemon juice", "water", "milk", "sugar"], correct: 0 },
            { question: "What is gravity?", options: ["force pulling down", "force pushing up", "energy", "light"], correct: 0 },
            { question: "Which planet is closest to sun?", options: ["Mercury", "Venus", "Earth", "Mars"], correct: 0 },
            { question: "What is condensation?", options: ["vapor to liquid", "liquid to vapor", "solid to liquid", "liquid to solid"], correct: 0 }
        ]
    }
};
