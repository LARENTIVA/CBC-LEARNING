// Visual Diagram Questions with Actual SVG Diagrams
// Professional, large, clear diagrams for competitive quality

const visualDiagramQuestions = {
    form3: {
        mathematics: [
            {
                question: 'Using Pythagoras theorem, find the length of side c:',
                options: ['5 cm', '7 cm', '6 cm', '8 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                topic: 'Pythagoras Theorem',
                diagramData: { type: 'triangle', a: 3, b: 4, c: 5, showLabels: true },
                explanation: 'c² = a² + b² = 3² + 4² = 9 + 16 = 25, so c = √25 = 5 cm',
                hint: 'Use the Pythagorean theorem: a² + b² = c²'
            },
            {
                question: 'What is the area of this circle?',
                options: ['154 cm²', '44 cm²', '308 cm²', '22 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 7, showRadius: true },
                explanation: 'Area = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm²',
                hint: 'Use formula: A = πr²'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['26 cm', '40 cm', '13 cm', '32 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 8, width: 5 },
                explanation: 'Perimeter = 2(length + width) = 2(8 + 5) = 2(13) = 26 cm',
                hint: 'P = 2(l + w)'
            },
            {
                question: 'What are the coordinates of point A?',
                options: ['(2, 3)', '(3, 2)', '(-2, 3)', '(2, -3)'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 2, y: 3, label: 'A'}], showGrid: true },
                explanation: 'Point A is at x=2, y=3, written as (2, 3)',
                hint: 'Coordinates are written as (x, y)'
            },
            {
                question: 'What is the area of this rectangle?',
                options: ['35 cm²', '24 cm', '70 cm²', '12 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 7, width: 5 },
                explanation: 'Area = length × width = 7 × 5 = 35 cm²',
                hint: 'A = l × w'
            },
            {
                question: 'What is the diameter of this circle?',
                options: ['20 cm', '10 cm', '40 cm', '5 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circle', radius: 10, showRadius: true, showDiameter: true },
                explanation: 'Diameter = 2 × radius = 2 × 10 = 20 cm',
                hint: 'd = 2r'
            },
            {
                question: 'Using Pythagoras theorem, find the hypotenuse:',
                options: ['13 cm', '10 cm', '15 cm', '11 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 5, b: 12, c: 13, showLabels: true },
                explanation: 'c² = a² + b² = 5² + 12² = 25 + 144 = 169, so c = √169 = 13 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the circumference of this circle? (Use π = 22/7)',
                options: ['66 cm', '33 cm', '346.5 cm²', '132 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 10.5, showRadius: true },
                explanation: 'Circumference = 2πr = 2 × (22/7) × 10.5 = 66 cm',
                hint: 'C = 2πr'
            },
            {
                question: 'What is the area of this triangle?',
                options: ['30 cm²', '60 cm²', '15 cm²', '45 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'triangle', a: 6, b: 10, c: 11.66, showLabels: true },
                explanation: 'Area = ½ × base × height = ½ × 10 × 6 = 30 cm²',
                hint: 'A = ½bh'
            },
            {
                question: 'Find the missing side using Pythagoras theorem:',
                options: ['17 cm', '15 cm', '20 cm', '13 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 8, b: 15, c: 17, showLabels: true },
                explanation: 'c² = a² + b² = 8² + 15² = 64 + 225 = 289, so c = √289 = 17 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the area of this circle? (Use π = 3.14)',
                options: ['50.24 cm²', '25.12 cm', '100.48 cm²', '12.56 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 4, showRadius: true },
                explanation: 'Area = πr² = 3.14 × 4² = 3.14 × 16 = 50.24 cm²',
                hint: 'A = πr²'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['30 cm', '45 cm', '15 cm', '60 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 10, width: 5 },
                explanation: 'Perimeter = 2(l + w) = 2(10 + 5) = 2(15) = 30 cm',
                hint: 'P = 2(l + w)'
            },
            {
                question: 'What are the coordinates of point C?',
                options: ['(-3, -2)', '(3, 2)', '(-3, 2)', '(3, -2)'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: -3, y: -2, label: 'C'}], showGrid: true },
                explanation: 'Point C is at x=-3, y=-2, written as (-3, -2)',
                hint: 'Both coordinates are negative'
            },
            {
                question: 'What is the circumference of this circle? (Use π = 3.14)',
                options: ['25.12 cm', '50.24 cm²', '12.56 cm', '6.28 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 4, showRadius: true },
                explanation: 'Circumference = 2πr = 2 × 3.14 × 4 = 25.12 cm',
                hint: 'C = 2πr'
            },
            {
                question: 'Using Pythagoras theorem, find the hypotenuse:',
                options: ['10 cm', '8 cm', '12 cm', '14 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'triangle', a: 6, b: 8, c: 10, showLabels: true },
                explanation: 'c² = a² + b² = 6² + 8² = 36 + 64 = 100, so c = √100 = 10 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the area of this rectangle?',
                options: ['72 cm²', '34 cm', '144 cm²', '36 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 12, width: 6 },
                explanation: 'Area = length × width = 12 × 6 = 72 cm²',
                hint: 'A = l × w'
            },
            {
                question: 'What is the gradient of the line through these points?',
                options: ['3', '2', '1', '4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'graph', points: [{x: 0, y: 0, label: 'O'}, {x: 2, y: 6, label: 'P'}], showGrid: true },
                explanation: 'Gradient = (y₂-y₁)/(x₂-x₁) = (6-0)/(2-0) = 6/2 = 3',
                hint: 'Gradient = rise/run'
            },
            {
                question: 'What is the diameter of this circle?',
                options: ['16 cm', '8 cm', '32 cm', '4 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circle', radius: 8, showRadius: true, showDiameter: true },
                explanation: 'Diameter = 2 × radius = 2 × 8 = 16 cm',
                hint: 'd = 2r'
            },
            {
                question: 'Find the missing side c:',
                options: ['25 cm', '20 cm', '30 cm', '15 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 7, b: 24, c: 25, showLabels: true },
                explanation: 'c² = a² + b² = 7² + 24² = 49 + 576 = 625, so c = √625 = 25 cm',
                hint: 'Use Pythagoras theorem'
            },
            {
                question: 'What is the area of this circle? (Use π = 22/7)',
                options: ['38.5 cm²', '22 cm', '77 cm²', '11 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 3.5, showRadius: true },
                explanation: 'Area = πr² = (22/7) × 3.5² = (22/7) × 12.25 = 38.5 cm²',
                hint: 'A = πr²'
            }
        ],
        
        biology: [
            {
                question: 'Which organelle contains chlorophyll for photosynthesis?',
                options: ['Chloroplast', 'Nucleus', 'Mitochondria', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Chloroplasts contain chlorophyll which captures light energy for photosynthesis',
                hint: 'Look for the green organelles'
            },
            {
                question: 'Which organelle is the powerhouse of the cell?',
                options: ['Mitochondria', 'Nucleus', 'Chloroplast', 'Ribosome'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'Mitochondria produce ATP (energy) through cellular respiration',
                hint: 'It produces energy for the cell'
            },
            {
                question: 'What is the control center of this cell?',
                options: ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The nucleus contains DNA and controls all cell activities',
                hint: 'It contains genetic information'
            },
            {
                question: 'Which organelle produces energy for the cell?',
                options: ['Mitochondria', 'Chloroplast', 'Ribosome', 'Golgi body'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'Mitochondria are the powerhouse of the cell, producing ATP through respiration',
                hint: 'Known as the powerhouse'
            },
            {
                question: 'What structure gives plant cells their rigid shape?',
                options: ['Cell wall', 'Cell membrane', 'Cytoplasm', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The cell wall is a rigid outer layer that provides structure and support',
                hint: 'It\'s outside the cell membrane'
            },
            {
                question: 'Which part of the cell controls what enters and exits?',
                options: ['Cell membrane', 'Cell wall', 'Nucleus', 'Cytoplasm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The cell membrane is selectively permeable, controlling substance movement',
                hint: 'It\'s the outer boundary of animal cells'
            },
            {
                question: 'What is the jelly-like substance inside the cell?',
                options: ['Cytoplasm', 'Nucleus', 'Vacuole', 'Cell membrane'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Cytoplasm is the gel-like substance where organelles are suspended',
                hint: 'It fills the cell interior'
            },
            {
                question: 'Which organelle stores water and nutrients in plant cells?',
                options: ['Vacuole', 'Nucleus', 'Chloroplast', 'Mitochondria'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The large central vacuole stores water, nutrients, and waste products',
                hint: 'It\'s the largest organelle in plant cells'
            },
            {
                question: 'What gives plants their green color?',
                options: ['Chloroplast', 'Mitochondria', 'Nucleus', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Chloroplasts contain chlorophyll, the green pigment for photosynthesis',
                hint: 'Contains chlorophyll'
            },
            {
                question: 'Which cell type has chloroplasts?',
                options: ['Plant cell', 'Animal cell', 'Both', 'Neither'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Only plant cells have chloroplasts for photosynthesis',
                hint: 'Only one type makes its own food'
            },
            {
                question: 'What is the function of mitochondria?',
                options: ['Cellular respiration', 'Photosynthesis', 'Protein synthesis', 'Storage'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'Mitochondria perform cellular respiration to produce ATP (energy)',
                hint: 'Energy production'
            },
            {
                question: 'Which organelle contains genetic material?',
                options: ['Nucleus', 'Mitochondria', 'Chloroplast', 'Ribosome'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The nucleus contains DNA, the genetic material of the cell',
                hint: 'Control center with DNA'
            },
            {
                question: 'What is the main difference between plant and animal cells?',
                options: ['Plant cells have cell walls', 'Animal cells have nucleus', 'Plant cells have no membrane', 'Animal cells are larger'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Plant cells have cell walls, chloroplasts, and large vacuoles that animal cells lack',
                hint: 'Think about structure'
            },
            {
                question: 'Where does photosynthesis occur in plant cells?',
                options: ['Chloroplast', 'Mitochondria', 'Nucleus', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Photosynthesis occurs in chloroplasts where light energy is converted to chemical energy',
                hint: 'Green organelles'
            },
            {
                question: 'What surrounds and protects the nucleus?',
                options: ['Nuclear membrane', 'Cell wall', 'Cytoplasm', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The nuclear membrane (nuclear envelope) surrounds and protects the nucleus',
                hint: 'Membrane around the nucleus'
            },
            {
                question: 'Which cell structure is responsible for protein synthesis?',
                options: ['Ribosome', 'Nucleus', 'Mitochondria', 'Chloroplast'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'Ribosomes are the sites of protein synthesis in cells',
                hint: 'Makes proteins'
            },
            {
                question: 'What maintains cell shape and provides support?',
                options: ['Cell wall', 'Cell membrane', 'Nucleus', 'Mitochondria'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The cell wall provides structural support and maintains cell shape',
                hint: 'Rigid outer layer'
            },
            {
                question: 'Which organelle packages and transports proteins?',
                options: ['Golgi body', 'Nucleus', 'Mitochondria', 'Chloroplast'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The Golgi body (Golgi apparatus) packages and transports proteins',
                hint: 'Post office of the cell'
            },
            {
                question: 'What is the function of the cell membrane?',
                options: ['Controls entry and exit', 'Produces energy', 'Stores DNA', 'Makes proteins'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The cell membrane controls what enters and exits the cell (selective permeability)',
                hint: 'Gatekeeper of the cell'
            },
            {
                question: 'Where is most of the cell\'s DNA located?',
                options: ['Nucleus', 'Mitochondria', 'Chloroplast', 'Cytoplasm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Most DNA is located in the nucleus, though some is in mitochondria and chloroplasts',
                hint: 'Control center'
            },
            {
                question: 'What do plant cells use to make their own food?',
                options: ['Chloroplasts', 'Mitochondria', 'Nucleus', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Chloroplasts use sunlight to make food through photosynthesis',
                hint: 'Photosynthesis organelle'
            }
        ],
        
        chemistry: [
            {
                question: 'What particles are in the nucleus of this atom?',
                options: ['Protons and neutrons', 'Only electrons', 'Only protons', 'Only neutrons'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'The nucleus contains protons (positive) and neutrons (neutral)',
                hint: 'Electrons orbit outside the nucleus'
            },
            {
                question: 'How many electrons does this sodium atom have?',
                options: ['11', '23', '12', '10'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 11, neutrons: 12, electrons: 11 },
                explanation: 'Sodium has atomic number 11, meaning 11 protons and 11 electrons',
                hint: 'Count all the orbiting particles'
            },
            {
                question: 'What is the atomic number of this helium atom?',
                options: ['2', '4', '6', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 2, neutrons: 2, electrons: 2 },
                explanation: 'Atomic number equals the number of protons, which is 2 for helium',
                hint: 'Atomic number = number of protons'
            },
            {
                question: 'How many valence electrons does this oxygen atom have?',
                options: ['6', '8', '2', '4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'Oxygen has 8 electrons: 2 in first shell, 6 in outer shell (valence)',
                hint: 'Count electrons in the outermost shell'
            },
            {
                question: 'What is the atomic number of this carbon atom?',
                options: ['6', '12', '4', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Atomic number equals the number of protons, which is 6 for carbon',
                hint: 'Count protons in nucleus'
            },
            {
                question: 'How many neutrons does this carbon atom have?',
                options: ['6', '12', '4', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'This carbon-12 atom has 6 neutrons in its nucleus',
                hint: 'Count neutral particles in nucleus'
            },
            {
                question: 'What is the mass number of this oxygen atom?',
                options: ['16', '8', '24', '10'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'Mass number = protons + neutrons = 8 + 8 = 16',
                hint: 'Add protons and neutrons'
            },
            {
                question: 'How many electrons are in the first shell?',
                options: ['2', '8', '4', '6'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'The first electron shell can hold a maximum of 2 electrons',
                hint: 'Innermost shell'
            },
            {
                question: 'What is the electron configuration of this sodium atom?',
                options: ['2,8,1', '2,8,2', '2,8', '2,6,3'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 11, neutrons: 12, electrons: 11 },
                explanation: 'Sodium has 11 electrons: 2 in first shell, 8 in second, 1 in third',
                hint: 'Count electrons in each shell'
            },
            {
                question: 'How many protons does this nitrogen atom have?',
                options: ['7', '14', '5', '9'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 7, neutrons: 7, electrons: 7 },
                explanation: 'Nitrogen has atomic number 7, meaning 7 protons',
                hint: 'Atomic number = protons'
            },
            {
                question: 'What particles orbit around the nucleus?',
                options: ['Electrons', 'Protons', 'Neutrons', 'Photons'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Electrons orbit around the nucleus in shells',
                hint: 'Negative particles'
            },
            {
                question: 'How many electrons does this neon atom have?',
                options: ['10', '20', '8', '12'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 10, neutrons: 10, electrons: 10 },
                explanation: 'Neon has atomic number 10, meaning 10 protons and 10 electrons',
                hint: 'Same as number of protons'
            },
            {
                question: 'What is the charge of the nucleus?',
                options: ['Positive', 'Negative', 'Neutral', 'Variable'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'The nucleus is positive because it contains protons (positive charge)',
                hint: 'Protons are positive'
            },
            {
                question: 'How many valence electrons does this nitrogen atom have?',
                options: ['5', '7', '2', '3'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 7, neutrons: 7, electrons: 7 },
                explanation: 'Nitrogen has 7 electrons: 2 in first shell, 5 in outer shell',
                hint: 'Count outer shell electrons'
            },
            {
                question: 'What makes an atom electrically neutral?',
                options: ['Equal protons and electrons', 'Equal protons and neutrons', 'More electrons', 'More protons'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'An atom is neutral when it has equal numbers of protons (+) and electrons (-)',
                hint: 'Balance of charges'
            },
            {
                question: 'How many electrons can the second shell hold?',
                options: ['8', '2', '18', '4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 10, neutrons: 10, electrons: 10 },
                explanation: 'The second electron shell can hold a maximum of 8 electrons',
                hint: 'Octet rule'
            },
            {
                question: 'What is the electron configuration of this helium atom?',
                options: ['2', '2,8', '1', '2,2'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 2, neutrons: 2, electrons: 2 },
                explanation: 'Helium has 2 electrons, both in the first shell',
                hint: 'Simplest noble gas'
            },
            {
                question: 'How many neutrons does this sodium atom have?',
                options: ['12', '11', '23', '1'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 11, neutrons: 12, electrons: 11 },
                explanation: 'This sodium-23 atom has 12 neutrons (mass 23 - 11 protons = 12 neutrons)',
                hint: 'Mass number - atomic number'
            },
            {
                question: 'What determines the element type?',
                options: ['Number of protons', 'Number of neutrons', 'Number of electrons', 'Mass number'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'The number of protons (atomic number) determines what element it is',
                hint: 'Atomic number'
            },
            {
                question: 'How many valence electrons does this carbon atom have?',
                options: ['4', '6', '2', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Carbon has 6 electrons: 2 in first shell, 4 in outer shell (valence)',
                hint: 'Outer shell electrons'
            },
            {
                question: 'What is the mass number of this helium atom?',
                options: ['4', '2', '6', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 2, neutrons: 2, electrons: 2 },
                explanation: 'Mass number = protons + neutrons = 2 + 2 = 4',
                hint: 'Protons + neutrons'
            },
            {
                question: 'Which shell is closest to the nucleus?',
                options: ['First shell', 'Second shell', 'Third shell', 'Valence shell'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'The first shell (K shell) is closest to the nucleus',
                hint: 'Innermost layer'
            },
            {
                question: 'What is the electron configuration of this oxygen atom?',
                options: ['2,6', '2,8', '2,4', '2,2,4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'Oxygen has 8 electrons: 2 in first shell, 6 in second shell',
                hint: 'Count electrons per shell'
            }
        ],
        
        physics: [
            {
                question: 'In this circuit, what provides the electrical energy?',
                options: ['Battery', 'Bulb', 'Switch', 'Wire'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'The battery is the source of electrical energy in the circuit',
                hint: 'Look for the power source'
            },
            {
                question: 'What type of circuit is this?',
                options: ['Series circuit', 'Parallel circuit', 'Mixed circuit', 'Short circuit'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'In a series circuit, components are connected in a single path',
                hint: 'One continuous path'
            },
            {
                question: 'In this circuit, if one bulb fails, what happens to the others?',
                options: ['All go off', 'Others stay on', 'Others get brighter', 'Nothing changes'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'In series circuits, breaking one component breaks the entire circuit',
                hint: 'Think about the single path'
            },
            {
                question: 'What component controls the circuit?',
                options: ['Switch', 'Battery', 'Bulb', 'Wire'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'The switch opens and closes the circuit to control electricity flow',
                hint: 'Turns circuit on/off'
            },
            {
                question: 'What converts electrical energy to light?',
                options: ['Bulb', 'Battery', 'Switch', 'Wire'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'The bulb converts electrical energy into light and heat energy',
                hint: 'Produces light'
            },
            {
                question: 'In a series circuit, how does current flow?',
                options: ['Same through all components', 'Different in each component', 'Only through battery', 'Only through bulbs'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'In series circuits, the same current flows through all components',
                hint: 'One path for current'
            },
            {
                question: 'What provides the push for electrons to flow?',
                options: ['Battery', 'Bulb', 'Switch', 'Wire'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'The battery provides voltage (electrical pressure) to push electrons',
                hint: 'Source of voltage'
            },
            {
                question: 'In this parallel circuit, if one bulb fails, what happens?',
                options: ['Others stay on', 'All go off', 'Others get dimmer', 'Circuit breaks'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, each component has its own path, so others continue working',
                hint: 'Multiple paths'
            },
            {
                question: 'What type of circuit has multiple paths?',
                options: ['Parallel', 'Series', 'Simple', 'Complex'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'Parallel circuits have multiple paths for current to flow',
                hint: 'More than one route'
            },
            {
                question: 'What conducts electricity in the circuit?',
                options: ['Wire', 'Switch', 'Bulb', 'Air'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'Wires are conductors that allow electricity to flow through the circuit',
                hint: 'Connects components'
            },
            {
                question: 'In a parallel circuit, how is voltage distributed?',
                options: ['Same across all branches', 'Divided among branches', 'Only in first branch', 'Increases in each branch'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, voltage is the same across all branches',
                hint: 'Equal voltage'
            },
            {
                question: 'What happens when you add more bulbs in series?',
                options: ['Bulbs get dimmer', 'Bulbs get brighter', 'No change', 'Circuit breaks'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'Adding bulbs in series increases resistance, making all bulbs dimmer',
                hint: 'More resistance'
            },
            {
                question: 'Which circuit type is used in homes?',
                options: ['Parallel', 'Series', 'Both', 'Neither'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'Homes use parallel circuits so appliances work independently',
                hint: 'Independent operation'
            },
            {
                question: 'What is the symbol for a battery in a circuit?',
                options: ['Long and short lines', 'Circle', 'Cross', 'Zigzag'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'A battery is shown as parallel lines (long positive, short negative)',
                hint: 'Two parallel lines'
            },
            {
                question: 'What does a closed switch allow?',
                options: ['Current to flow', 'Current to stop', 'Voltage to increase', 'Resistance to decrease'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'A closed switch completes the circuit, allowing current to flow',
                hint: 'Completes the path'
            },
            {
                question: 'In series, how is resistance affected?',
                options: ['Total resistance increases', 'Total resistance decreases', 'No change', 'Becomes zero'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'In series, total resistance = R₁ + R₂ + R₃... (resistances add up)',
                hint: 'Resistances add'
            },
            {
                question: 'What happens when switch is open?',
                options: ['No current flows', 'Current flows', 'Bulbs get brighter', 'Battery drains'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'An open switch breaks the circuit, stopping current flow',
                hint: 'Breaks the circuit'
            },
            {
                question: 'Which circuit is more reliable?',
                options: ['Parallel', 'Series', 'Both equal', 'Neither'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'Parallel circuits are more reliable because one failure doesn\'t affect others',
                hint: 'Independent paths'
            },
            {
                question: 'What energy transformation occurs in a bulb?',
                options: ['Electrical to light', 'Light to electrical', 'Chemical to electrical', 'Mechanical to electrical'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'Bulbs convert electrical energy into light and heat energy',
                hint: 'Energy conversion'
            },
            {
                question: 'In parallel, how is current distributed?',
                options: ['Divides among branches', 'Same in all branches', 'Only in first branch', 'Stops flowing'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, current divides among the branches',
                hint: 'Splits up'
            },
            {
                question: 'What is the purpose of a circuit?',
                options: ['Complete path for current', 'Store electricity', 'Generate electricity', 'Measure voltage'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'A circuit provides a complete path for electric current to flow',
                hint: 'Path for electrons'
            },
            {
                question: 'What happens to bulbs in parallel when one is removed?',
                options: ['Others stay same brightness', 'Others get dimmer', 'Others get brighter', 'All go off'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel, removing one bulb doesn\'t affect the others\' brightness',
                hint: 'Independent operation'
            }
        ]
    },
    
    form4: {
        mathematics: [
            {
                question: 'What is the gradient of this line?',
                options: ['2', '3', '1', '4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 0, y: 0, label: 'O'}, {x: 2, y: 4, label: 'A'}], showGrid: true },
                explanation: 'Gradient = rise/run = (4-0)/(2-0) = 4/2 = 2',
                hint: 'Gradient = change in y / change in x'
            },
            {
                question: 'What is the circumference of this circle? (Use π = 22/7)',
                options: ['44 cm', '154 cm', '22 cm', '88 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 7, showRadius: true, showDiameter: true },
                explanation: 'Circumference = 2πr = 2 × (22/7) × 7 = 44 cm',
                hint: 'C = 2πr or C = πd'
            },
            {
                question: 'What is the area of this circle? (Use π = 22/7)',
                options: ['616 cm²', '88 cm', '308 cm²', '1232 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circle', radius: 14, showRadius: true },
                explanation: 'Area = πr² = (22/7) × 14² = (22/7) × 196 = 616 cm²',
                hint: 'A = πr²'
            },
            {
                question: 'Using Pythagoras theorem, find side c:',
                options: ['20 cm', '16 cm', '24 cm', '18 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 12, b: 16, c: 20, showLabels: true },
                explanation: 'c² = a² + b² = 12² + 16² = 144 + 256 = 400, so c = √400 = 20 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['38 cm', '76 cm', '19 cm', '133 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 14, width: 5 },
                explanation: 'Perimeter = 2(l + w) = 2(14 + 5) = 2(19) = 38 cm',
                hint: 'P = 2(l + w)'
            },
            {
                question: 'What are the coordinates of point B?',
                options: ['(4, -2)', '(-4, 2)', '(2, 4)', '(-2, -4)'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 4, y: -2, label: 'B'}], showGrid: true },
                explanation: 'Point B is at x=4, y=-2, written as (4, -2)',
                hint: 'Negative y means below x-axis'
            }
        ],
        
        biology: [
            {
                question: 'Identify the green organelles in this plant cell:',
                options: ['Chloroplasts', 'Mitochondria', 'Vacuoles', 'Nuclei'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Chloroplasts are green organelles that perform photosynthesis',
                hint: 'They contain chlorophyll'
            },
            {
                question: 'Which structure controls what enters and leaves the cell?',
                options: ['Cell membrane', 'Cell wall', 'Nucleus', 'Cytoplasm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The cell membrane is selectively permeable and controls substance movement',
                hint: 'It\'s the outer boundary'
            },
            {
                question: 'What is the jelly-like substance filling the cell?',
                options: ['Cytoplasm', 'Nucleus', 'Vacuole', 'Cell membrane'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Cytoplasm is the gel-like substance where organelles are suspended',
                hint: 'It fills the space inside the cell'
            }
        ],
        
        chemistry: [
            {
                question: 'How many electrons are in the outer shell of this carbon atom?',
                options: ['4', '2', '6', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Carbon has 6 electrons: 2 in first shell, 4 in outer shell',
                hint: 'First shell holds 2, second shell holds up to 8'
            },
            {
                question: 'What is the mass number of this carbon atom?',
                options: ['12', '6', '18', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Mass number = protons + neutrons = 6 + 6 = 12',
                hint: 'Add protons and neutrons'
            },
            {
                question: 'How many electrons can the first shell hold?',
                options: ['2', '8', '4', '6'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'The first electron shell can hold a maximum of 2 electrons',
                hint: 'Look at the innermost shell'
            },
            {
                question: 'What is the electron configuration of this neon atom?',
                options: ['2,8', '2,6', '2,8,2', '2,4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 10, neutrons: 10, electrons: 10 },
                explanation: 'Neon has 10 electrons: 2 in first shell, 8 in second shell',
                hint: 'Count electrons in each shell'
            }
        ],
        
        physics: [
            {
                question: 'If one bulb breaks in this circuit, what happens to the other?',
                options: ['Stays on', 'Goes off', 'Gets brighter', 'Gets dimmer'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, each component has its own path, so others continue working',
                hint: 'Think about parallel vs series circuits'
            },
            {
                question: 'What type of circuit is shown?',
                options: ['Parallel circuit', 'Series circuit', 'Mixed circuit', 'Open circuit'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, components are connected across multiple paths',
                hint: 'Multiple paths for current'
            },
            {
                question: 'What is the advantage of this circuit type?',
                options: ['Components work independently', 'Uses less power', 'Simpler to build', 'Cheaper materials'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'Parallel circuits allow components to work independently - if one fails, others continue',
                hint: 'Think about what happens when one component fails'
            }
        ]
    },
    
    // Additional CBC Diagram Questions (Grades 7-9)
    grade7: {
        mathematics: [
            {
                question: 'What is the area of this triangle?',
                options: ['24 cm²', '48 cm²', '12 cm²', '36 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'triangle', a: 6, b: 8, c: 10, showLabels: true },
                explanation: 'Area = ½ × base × height = ½ × 8 × 6 = 24 cm²',
                hint: 'Use formula: A = ½bh'
            },
            {
                question: 'What is the diameter of this circle?',
                options: ['14 cm', '7 cm', '21 cm', '28 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circle', radius: 7, showRadius: true, showDiameter: true },
                explanation: 'Diameter = 2 × radius = 2 × 7 = 14 cm',
                hint: 'd = 2r'
            },
            {
                question: 'What is the area of this rectangle?',
                options: ['48 cm²', '28 cm', '24 cm²', '96 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 12, width: 4 },
                explanation: 'Area = length × width = 12 × 4 = 48 cm²',
                hint: 'A = l × w'
            },
            {
                question: 'What is the slope of the line passing through these points?',
                options: ['1', '2', '0.5', '3'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 1, y: 1, label: 'A'}, {x: 3, y: 3, label: 'B'}], showGrid: true },
                explanation: 'Slope = (y₂-y₁)/(x₂-x₁) = (3-1)/(3-1) = 2/2 = 1',
                hint: 'Slope = rise/run'
            },
            {
                question: 'What is the circumference of this circle? (Use π = 3.14)',
                options: ['31.4 cm', '15.7 cm', '78.5 cm', '50 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 5, showRadius: true },
                explanation: 'Circumference = 2πr = 2 × 3.14 × 5 = 31.4 cm',
                hint: 'C = 2πr'
            }
        ],
        
        science: [
            {
                question: 'Which part of the plant cell stores water and nutrients?',
                options: ['Vacuole', 'Nucleus', 'Chloroplast', 'Cell wall'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'The large central vacuole stores water, nutrients, and waste products',
                hint: 'It\'s the largest organelle in plant cells'
            },
            {
                question: 'In this circuit, what controls the flow of electricity?',
                options: ['Switch', 'Battery', 'Bulb', 'Wire'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'The switch opens and closes the circuit to control electricity flow',
                hint: 'It can turn the circuit on or off'
            }
        ]
    },
    
    grade8: {
        mathematics: [
            {
                question: 'Using Pythagoras theorem, find the length of the hypotenuse:',
                options: ['13 cm', '10 cm', '15 cm', '12 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'triangle', a: 5, b: 12, c: 13, showLabels: true },
                explanation: 'c² = a² + b² = 5² + 12² = 25 + 144 = 169, so c = √169 = 13 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the area of this circle? (Use π = 3.14)',
                options: ['78.5 cm²', '31.4 cm', '157 cm²', '15.7 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 5, showRadius: true },
                explanation: 'Area = πr² = 3.14 × 5² = 3.14 × 25 = 78.5 cm²',
                hint: 'A = πr²'
            },
            {
                question: 'What are the coordinates of point B?',
                options: ['(-3, 2)', '(3, 2)', '(-3, -2)', '(2, -3)'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: -3, y: 2, label: 'B'}], showGrid: true },
                explanation: 'Point B is at x=-3, y=2, written as (-3, 2)',
                hint: 'Negative x means left of origin'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['34 cm', '60 cm', '17 cm', '68 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 12, width: 5 },
                explanation: 'Perimeter = 2(l + w) = 2(12 + 5) = 2(17) = 34 cm',
                hint: 'P = 2(l + w)'
            }
        ],
        
        science: [
            {
                question: 'Which organelle is the powerhouse of the cell?',
                options: ['Mitochondria', 'Nucleus', 'Chloroplast', 'Ribosome'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'Mitochondria produce energy (ATP) through cellular respiration',
                hint: 'It produces energy for the cell'
            },
            {
                question: 'How many protons does this carbon atom have?',
                options: ['6', '12', '4', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Carbon has atomic number 6, meaning 6 protons',
                hint: 'Count the particles in the nucleus center'
            },
            {
                question: 'In this parallel circuit, if one bulb burns out, what happens to the other?',
                options: ['Stays lit', 'Goes out', 'Gets brighter', 'Gets dimmer'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, each component has its own path, so others continue working',
                hint: 'Each bulb has its own path to the battery'
            }
        ]
    },
    
    grade9: {
        mathematics: [
            {
                question: 'What is the gradient of this line?',
                options: ['3', '2', '1', '4'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 0, y: 0, label: 'O'}, {x: 1, y: 3, label: 'A'}], showGrid: true },
                explanation: 'Gradient = rise/run = (3-0)/(1-0) = 3/1 = 3',
                hint: 'Gradient = change in y / change in x'
            },
            {
                question: 'Using Pythagoras theorem, find the missing side:',
                options: ['15 cm', '17 cm', '13 cm', '20 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 9, b: 12, c: 15, showLabels: true },
                explanation: 'c² = a² + b² = 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the area of this circle? (Use π = 22/7)',
                options: ['616 cm²', '88 cm', '308 cm²', '44 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circle', radius: 14, showRadius: true },
                explanation: 'Area = πr² = (22/7) × 14² = (22/7) × 196 = 616 cm²',
                hint: 'A = πr²'
            }
        ],
        
        science: [
            {
                question: 'What is the total number of electrons in this oxygen atom?',
                options: ['8', '16', '6', '10'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'Oxygen has atomic number 8, meaning 8 protons and 8 electrons',
                hint: 'Count all the orbiting particles'
            },
            {
                question: 'Which part of the plant cell performs photosynthesis?',
                options: ['Chloroplast', 'Mitochondria', 'Nucleus', 'Vacuole'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Chloroplasts contain chlorophyll and perform photosynthesis',
                hint: 'It\'s green and captures sunlight'
            },
            {
                question: 'In this series circuit, what happens if one bulb burns out?',
                options: ['All bulbs go off', 'Other bulbs stay on', 'Other bulbs get brighter', 'Nothing happens'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'In a series circuit, all components share one path, so if one breaks, the circuit is broken',
                hint: 'Think about the path of electricity'
            },
            {
                question: 'How many neutrons does this carbon atom have?',
                options: ['6', '12', '4', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 6, neutrons: 6, electrons: 6 },
                explanation: 'Carbon-12 has 6 protons and 6 neutrons in its nucleus',
                hint: 'Count the particles in the nucleus'
            }
        ]
    },
    
    // Additional comprehensive SVG questions for all grades
    grade10: {
        mathematics: [
            {
                question: 'What is the area of this circle? (Use π = 3.14)',
                options: ['314 cm²', '628 cm²', '157 cm²', '100 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 10, showRadius: true },
                explanation: 'Area = πr² = 3.14 × 10² = 3.14 × 100 = 314 cm²',
                hint: 'A = πr²'
            },
            {
                question: 'Using Pythagoras theorem, find the hypotenuse:',
                options: ['25 cm', '20 cm', '30 cm', '17 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 15, b: 20, c: 25, showLabels: true },
                explanation: 'c² = a² + b² = 15² + 20² = 225 + 400 = 625, so c = √625 = 25 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['42 cm', '84 cm', '21 cm', '168 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 15, width: 6 },
                explanation: 'Perimeter = 2(l + w) = 2(15 + 6) = 2(21) = 42 cm',
                hint: 'P = 2(l + w)'
            },
            {
                question: 'What is the gradient of the line through these points?',
                options: ['2', '0.5', '1', '3'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: 1, y: 2, label: 'A'}, {x: 3, y: 6, label: 'B'}], showGrid: true },
                explanation: 'Gradient = (y₂-y₁)/(x₂-x₁) = (6-2)/(3-1) = 4/2 = 2',
                hint: 'Gradient = rise/run'
            }
        ],
        
        science: [
            {
                question: 'Which organelle is the control center of the cell?',
                options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'animal' },
                explanation: 'The nucleus contains DNA and controls all cell activities',
                hint: 'It contains genetic material'
            },
            {
                question: 'How many electrons are in the outer shell of this nitrogen atom?',
                options: ['5', '7', '3', '8'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'atom', protons: 7, neutrons: 7, electrons: 7 },
                explanation: 'Nitrogen has 7 electrons: 2 in first shell, 5 in outer shell',
                hint: 'First shell holds 2, count the rest'
            },
            {
                question: 'In this parallel circuit, if one bulb burns out, what happens?',
                options: ['Other bulbs stay on', 'All bulbs go off', 'Other bulbs get dimmer', 'Circuit short-circuits'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circuit', circuitType: 'parallel' },
                explanation: 'In parallel circuits, each component has its own path to the battery',
                hint: 'Each bulb has an independent path'
            }
        ]
    },
    
    grade11: {
        mathematics: [
            {
                question: 'What is the circumference of this circle? (Use π = 22/7)',
                options: ['88 cm', '44 cm', '176 cm', '616 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'circle', radius: 14, showRadius: true, showDiameter: true },
                explanation: 'Circumference = 2πr = 2 × (22/7) × 14 = 88 cm',
                hint: 'C = 2πr'
            },
            {
                question: 'Find the missing side using Pythagoras theorem:',
                options: ['17 cm', '15 cm', '20 cm', '13 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'triangle', a: 8, b: 15, c: 17, showLabels: true },
                explanation: 'c² = a² + b² = 8² + 15² = 64 + 225 = 289, so c = √289 = 17 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the area of this rectangle?',
                options: ['120 cm²', '44 cm', '240 cm²', '60 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 15, width: 8 },
                explanation: 'Area = length × width = 15 × 8 = 120 cm²',
                hint: 'A = l × w'
            },
            {
                question: 'What are the coordinates of point C?',
                options: ['(-4, 5)', '(4, 5)', '(-4, -5)', '(5, -4)'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'graph', points: [{x: -4, y: 5, label: 'C'}], showGrid: true },
                explanation: 'Point C is at x=-4, y=5, written as (-4, 5)',
                hint: 'Read x first, then y'
            }
        ],
        
        science: [
            {
                question: 'What is the atomic number of this oxygen atom?',
                options: ['8', '16', '6', '10'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'atom', protons: 8, neutrons: 8, electrons: 8 },
                explanation: 'Atomic number equals the number of protons, which is 8',
                hint: 'Count the protons in the nucleus'
            },
            {
                question: 'Which cell type is shown in this diagram?',
                options: ['Plant cell', 'Animal cell', 'Bacterial cell', 'Fungal cell'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'cell', cellType: 'plant' },
                explanation: 'Plant cells have cell walls, chloroplasts, and large vacuoles',
                hint: 'Look for the cell wall and chloroplasts'
            }
        ]
    },
    
    grade12: {
        mathematics: [
            {
                question: 'What is the area of this circle? (Use π = 22/7)',
                options: ['1386 cm²', '693 cm²', '132 cm', '2772 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'hard',
                diagramData: { type: 'circle', radius: 21, showRadius: true },
                explanation: 'Area = πr² = (22/7) × 21² = (22/7) × 441 = 1386 cm²',
                hint: 'A = πr²'
            },
            {
                question: 'Using Pythagoras theorem, find side c:',
                options: ['10 cm', '8 cm', '12 cm', '14 cm'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'triangle', a: 6, b: 8, c: 10, showLabels: true },
                explanation: 'c² = a² + b² = 6² + 8² = 36 + 64 = 100, so c = √100 = 10 cm',
                hint: 'Use a² + b² = c²'
            },
            {
                question: 'What is the perimeter of this rectangle?',
                options: ['50 cm', '100 cm', '25 cm', '250 cm²'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'rectangle', length: 18, width: 7 },
                explanation: 'Perimeter = 2(l + w) = 2(18 + 7) = 2(25) = 50 cm',
                hint: 'P = 2(l + w)'
            }
        ],
        
        science: [
            {
                question: 'How many protons does this neon atom have?',
                options: ['10', '20', '8', '12'],
                correct: 0,
                type: 'diagram',
                difficulty: 'medium',
                diagramData: { type: 'atom', protons: 10, neutrons: 10, electrons: 10 },
                explanation: 'Neon has atomic number 10, meaning 10 protons',
                hint: 'Atomic number = number of protons'
            },
            {
                question: 'What type of circuit is shown?',
                options: ['Series circuit', 'Parallel circuit', 'Mixed circuit', 'Short circuit'],
                correct: 0,
                type: 'diagram',
                difficulty: 'easy',
                diagramData: { type: 'circuit', circuitType: 'series' },
                explanation: 'Components connected in a single path form a series circuit',
                hint: 'One path for electricity'
            }
        ]
    }
};

// Export the questions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = visualDiagramQuestions;
}
