// Advanced Question Types: Calculations, Diagrams, Essays
// For higher grades with more complex content

const advancedQuestions = {
    grade7: {
        mathematics: {
            calculations: [
                {
                    question: 'Solve for x: 2x + 5 = 15',
                    type: 'calculation',
                    answer: '5',
                    difficulty: 'easy',
                    workingSteps: ['2x + 5 = 15', '2x = 15 - 5', '2x = 10', 'x = 5']
                },
                {
                    question: 'Calculate the area of a rectangle with length 12cm and width 8cm',
                    type: 'calculation',
                    answer: '96',
                    unit: 'cm²',
                    difficulty: 'easy'
                },
                {
                    question: 'If a = 3 and b = 4, find the value of a² + b²',
                    type: 'calculation',
                    answer: '25',
                    difficulty: 'medium',
                    workingSteps: ['a² = 3² = 9', 'b² = 4² = 16', 'a² + b² = 9 + 16 = 25']
                },
                {
                    question: 'Solve: 3(x - 2) = 12',
                    type: 'calculation',
                    answer: '6',
                    difficulty: 'medium'
                },
                {
                    question: 'Find the perimeter of a square with side 7cm',
                    type: 'calculation',
                    answer: '28',
                    unit: 'cm',
                    difficulty: 'easy'
                }
            ],
            essays: [
                {
                    question: 'Explain the difference between a rational and an irrational number. Give two examples of each.',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 50,
                    rubric: ['Definition of rational numbers', 'Definition of irrational numbers', 'Examples provided', 'Clear explanation']
                },
                {
                    question: 'Describe the steps to solve a linear equation. Use an example to illustrate your answer.',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 75
                }
            ]
        },
        science: {
            diagrams: [
                {
                    question: 'Label the parts of a plant cell shown in the diagram',
                    type: 'diagram',
                    difficulty: 'medium',
                    diagramDescription: '🔬 [Cell Diagram: Shows nucleus, cell membrane, cytoplasm, mitochondria, chloroplast]',
                    expectedLabels: ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Mitochondria', 'Chloroplast']
                },
                {
                    question: 'Identify the parts of the water cycle in the diagram',
                    type: 'diagram',
                    difficulty: 'easy',
                    diagramDescription: '☁️ [Water Cycle: Shows evaporation, condensation, precipitation, collection]',
                    expectedLabels: ['Evaporation', 'Condensation', 'Precipitation', 'Collection']
                }
            ],
            essays: [
                {
                    question: 'Explain the process of photosynthesis. Include the raw materials needed and products formed.',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 100,
                    rubric: ['Raw materials mentioned', 'Process explained', 'Products identified', 'Role of sunlight']
                },
                {
                    question: 'Describe three ways humans impact the environment. Suggest solutions for each.',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 150
                }
            ]
        },
        english: {
            essays: [
                {
                    question: 'Write a composition about "A Day I Will Never Forget". (250-300 words)',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 250,
                    maxWords: 300,
                    rubric: ['Introduction', 'Body paragraphs', 'Conclusion', 'Grammar', 'Vocabulary']
                },
                {
                    question: 'Explain the difference between a simile and a metaphor. Give three examples of each.',
                    type: 'essay',
                    difficulty: 'easy',
                    minWords: 100
                }
            ]
        }
    },
    grade10: {
        mathematics: {
            calculations: [
                {
                    question: 'Solve the quadratic equation: x² - 5x + 6 = 0',
                    type: 'calculation',
                    answer: 'x = 2 or x = 3',
                    difficulty: 'hard',
                    workingSteps: ['Factor: (x - 2)(x - 3) = 0', 'x - 2 = 0 or x - 3 = 0', 'x = 2 or x = 3']
                },
                {
                    question: 'Find dy/dx if y = 3x² + 2x - 5',
                    type: 'calculation',
                    answer: '6x + 2',
                    difficulty: 'hard'
                },
                {
                    question: 'Calculate sin(30°) + cos(60°)',
                    type: 'calculation',
                    answer: '1',
                    difficulty: 'medium',
                    workingSteps: ['sin(30°) = 0.5', 'cos(60°) = 0.5', '0.5 + 0.5 = 1']
                },
                {
                    question: 'Integrate: ∫(2x + 3)dx',
                    type: 'calculation',
                    answer: 'x² + 3x + C',
                    difficulty: 'hard'
                }
            ],
            essays: [
                {
                    question: 'Explain the concept of limits in calculus. Why are they important?',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 150
                },
                {
                    question: 'Describe the relationship between differentiation and integration. Include examples.',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 200
                }
            ]
        },
        chemistry: {
            calculations: [
                {
                    question: 'Calculate the number of moles in 44g of CO₂ (Molar mass = 44g/mol)',
                    type: 'calculation',
                    answer: '1',
                    unit: 'mol',
                    difficulty: 'medium'
                },
                {
                    question: 'Balance the equation: H₂ + O₂ → H₂O',
                    type: 'calculation',
                    answer: '2H₂ + O₂ → 2H₂O',
                    difficulty: 'medium'
                },
                {
                    question: 'Calculate the pH of a solution with [H⁺] = 1×10⁻³ M',
                    type: 'calculation',
                    answer: '3',
                    difficulty: 'hard'
                }
            ],
            diagrams: [
                {
                    question: 'Draw and label the structure of a methane molecule (CH₄)',
                    type: 'diagram',
                    difficulty: 'medium',
                    diagramDescription: '⚗️ [Methane structure: Central carbon with 4 hydrogen atoms]'
                }
            ],
            essays: [
                {
                    question: 'Explain the process of electrolysis of water. Include the half-equations at each electrode.',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 150
                },
                {
                    question: 'Discuss the properties and uses of alkanes. Give specific examples.',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 200
                }
            ]
        },
        physics: {
            calculations: [
                {
                    question: 'A car accelerates from rest to 20m/s in 5 seconds. Calculate the acceleration.',
                    type: 'calculation',
                    answer: '4',
                    unit: 'm/s²',
                    difficulty: 'medium',
                    workingSteps: ['a = (v - u)/t', 'a = (20 - 0)/5', 'a = 4 m/s²']
                },
                {
                    question: 'Calculate the kinetic energy of a 2kg object moving at 10m/s',
                    type: 'calculation',
                    answer: '100',
                    unit: 'J',
                    difficulty: 'medium',
                    workingSteps: ['KE = ½mv²', 'KE = ½(2)(10)²', 'KE = ½(2)(100)', 'KE = 100J']
                },
                {
                    question: 'Using Ohm\'s law, find the current when V=12V and R=4Ω',
                    type: 'calculation',
                    answer: '3',
                    unit: 'A',
                    difficulty: 'easy'
                }
            ],
            diagrams: [
                {
                    question: 'Draw a circuit diagram showing a battery, resistor, and ammeter in series',
                    type: 'diagram',
                    difficulty: 'medium',
                    diagramDescription: '⚡ [Circuit with battery, resistor, and ammeter in series]'
                }
            ],
            essays: [
                {
                    question: 'Explain Newton\'s three laws of motion with real-life examples for each.',
                    type: 'essay',
                    difficulty: 'medium',
                    minWords: 200
                }
            ]
        },
        biology: {
            diagrams: [
                {
                    question: 'Label the parts of the human heart shown in the diagram',
                    type: 'diagram',
                    difficulty: 'hard',
                    diagramDescription: '❤️ [Heart diagram showing chambers, valves, and major vessels]',
                    expectedLabels: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle', 'Aorta', 'Pulmonary artery']
                }
            ],
            essays: [
                {
                    question: 'Explain the process of DNA replication. Why is it important?',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 200
                },
                {
                    question: 'Describe the theory of natural selection. Use examples to support your answer.',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 250
                }
            ]
        }
    },
    grade12: {
        mathematics: {
            calculations: [
                {
                    question: 'Evaluate: lim(x→2) (x² - 4)/(x - 2)',
                    type: 'calculation',
                    answer: '4',
                    difficulty: 'hard',
                    workingSteps: ['Factor numerator: (x-2)(x+2)/(x-2)', 'Cancel (x-2)', 'lim(x→2) (x+2) = 4']
                },
                {
                    question: 'Find the derivative of f(x) = e^(2x)',
                    type: 'calculation',
                    answer: '2e^(2x)',
                    difficulty: 'hard'
                }
            ],
            essays: [
                {
                    question: 'Discuss the applications of calculus in real life. Give at least three detailed examples.',
                    type: 'essay',
                    difficulty: 'hard',
                    minWords: 300
                }
            ]
        }
    }
};

// Function to get advanced questions by type
function getAdvancedQuestions(grade, subject, type = 'all', difficulty = 'mixed') {
    const questions = [];
    const gradeQuestions = advancedQuestions[grade]?.[subject];
    
    if (!gradeQuestions) return [];
    
    // Collect questions based on type
    if (type === 'all' || type === 'calculation') {
        if (gradeQuestions.calculations) {
            questions.push(...gradeQuestions.calculations.filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
    }
    
    if (type === 'diagram') {
        // When diagram type is selected, ONLY load SVG visual diagram questions
        if (typeof visualDiagramQuestions !== 'undefined' && visualDiagramQuestions[grade]?.[subject]) {
            questions.push(...visualDiagramQuestions[grade][subject].filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
    } else if (type === 'all') {
        // For 'all' type, include all diagram sources
        // First check visual diagram questions (with SVG rendering)
        if (typeof visualDiagramQuestions !== 'undefined' && visualDiagramQuestions[grade]?.[subject]) {
            questions.push(...visualDiagramQuestions[grade][subject].filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
        // Then check dedicated diagram questions file
        if (typeof diagramQuestions !== 'undefined' && diagramQuestions[grade]?.[subject]) {
            questions.push(...diagramQuestions[grade][subject].filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
        // Add additional diagram questions
        if (typeof additionalDiagramQuestions !== 'undefined' && additionalDiagramQuestions[grade]?.[subject]) {
            questions.push(...additionalDiagramQuestions[grade][subject].filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
        // Finally check advancedQuestions diagrams
        if (gradeQuestions.diagrams) {
            questions.push(...gradeQuestions.diagrams.filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
    }
    
    if (type === 'all' || type === 'essay') {
        if (gradeQuestions.essays) {
            questions.push(...gradeQuestions.essays.filter(q => 
                difficulty === 'mixed' || q.difficulty === difficulty
            ));
        }
    }
    
    return questions;
}

console.log('Advanced Questions Loaded!');


// Additional Diagram Questions for All Grades

// Grade 7 Mathematics Diagrams
advancedQuestions.grade7.mathematics.diagrams = [
    {
        question: 'Identify the angles in this triangle diagram',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '📐 [Triangle ABC with angles marked: ∠A = 60°, ∠B = 60°, ∠C = ?]',
        expectedLabels: ['60°', '60°', '60°'],
        hint: 'Sum of angles in a triangle = 180°'
    },
    {
        question: 'Label the parts of this circle',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '⭕ [Circle showing: center point, radius line, diameter line, circumference]',
        expectedLabels: ['Center', 'Radius', 'Diameter', 'Circumference']
    },
    {
        question: 'Identify the coordinates on this graph',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '📊 [Coordinate plane with points: A(2,3), B(-1,4), C(0,-2)]',
        expectedLabels: ['(2,3)', '(-1,4)', '(0,-2)']
    },
    {
        question: 'Name the types of angles shown',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '📐 [Four angles: 90°, 45°, 180°, 120°]',
        expectedLabels: ['Right angle', 'Acute angle', 'Straight angle', 'Obtuse angle']
    }
];

// Grade 8 Mathematics Diagrams
advancedQuestions.grade8 = advancedQuestions.grade8 || {};
advancedQuestions.grade8.mathematics = advancedQuestions.grade8.mathematics || {};
advancedQuestions.grade8.mathematics.diagrams = [
    {
        question: 'Calculate the area of this composite shape',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '📏 [L-shaped figure: Rectangle 10×6 with Rectangle 4×3 attached]',
        expectedLabels: ['60 cm²', '12 cm²', 'Total: 72 cm²']
    },
    {
        question: 'Identify the transformation shown',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🔄 [Triangle ABC and its image A\'B\'C\' after transformation]',
        expectedLabels: ['Reflection', 'Rotation', 'Translation']
    },
    {
        question: 'Label the parts of this bar graph',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '📊 [Bar graph showing: x-axis, y-axis, bars, title, scale]',
        expectedLabels: ['X-axis', 'Y-axis', 'Bars', 'Title', 'Scale']
    }
];

// Grade 9 Mathematics Diagrams
advancedQuestions.grade9 = advancedQuestions.grade9 || {};
advancedQuestions.grade9.mathematics = advancedQuestions.grade9.mathematics || {};
advancedQuestions.grade9.mathematics.diagrams = [
    {
        question: 'Identify the quadratic function graph',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '📈 [Parabola opening upward with vertex at (0,-1)]',
        expectedLabels: ['Vertex', 'Axis of symmetry', 'y-intercept', 'x-intercepts']
    },
    {
        question: 'Label the trigonometric ratios in this right triangle',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '📐 [Right triangle with angle θ, opposite, adjacent, hypotenuse marked]',
        expectedLabels: ['Opposite', 'Adjacent', 'Hypotenuse', 'sin θ', 'cos θ', 'tan θ']
    },
    {
        question: 'Identify the parts of this 3D shape',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '📦 [Rectangular prism showing: length, width, height, faces, edges, vertices]',
        expectedLabels: ['Length', 'Width', 'Height', 'Face', 'Edge', 'Vertex']
    }
];

// Grade 7 Science Additional Diagrams
advancedQuestions.grade7.science.diagrams.push(
    {
        question: 'Label the parts of the human digestive system',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🫁 [Digestive system: mouth, esophagus, stomach, small intestine, large intestine]',
        expectedLabels: ['Mouth', 'Esophagus', 'Stomach', 'Small intestine', 'Large intestine']
    },
    {
        question: 'Identify the parts of a flower',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '🌸 [Flower diagram: petal, sepal, stamen, pistil, ovary]',
        expectedLabels: ['Petal', 'Sepal', 'Stamen', 'Pistil', 'Ovary']
    },
    {
        question: 'Label the layers of the Earth',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🌍 [Earth cross-section: crust, mantle, outer core, inner core]',
        expectedLabels: ['Crust', 'Mantle', 'Outer core', 'Inner core']
    },
    {
        question: 'Identify the parts of the human eye',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '👁️ [Eye diagram: cornea, iris, pupil, lens, retina, optic nerve]',
        expectedLabels: ['Cornea', 'Iris', 'Pupil', 'Lens', 'Retina', 'Optic nerve']
    }
);

// Grade 8 Science Diagrams
advancedQuestions.grade8.science = advancedQuestions.grade8.science || {};
advancedQuestions.grade8.science.diagrams = [
    {
        question: 'Label the parts of the human heart',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '❤️ [Heart diagram: right atrium, right ventricle, left atrium, left ventricle, aorta, pulmonary artery]',
        expectedLabels: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle', 'Aorta', 'Pulmonary artery']
    },
    {
        question: 'Identify the parts of an animal cell',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🔬 [Animal cell: nucleus, cell membrane, cytoplasm, mitochondria, ribosomes]',
        expectedLabels: ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Mitochondria', 'Ribosomes']
    },
    {
        question: 'Label the parts of the respiratory system',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🫁 [Respiratory system: nose, trachea, bronchi, lungs, diaphragm]',
        expectedLabels: ['Nose', 'Trachea', 'Bronchi', 'Lungs', 'Diaphragm']
    },
    {
        question: 'Identify the phases of the moon',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '🌙 [Moon phases: new moon, crescent, first quarter, gibbous, full moon]',
        expectedLabels: ['New moon', 'Crescent', 'First quarter', 'Gibbous', 'Full moon']
    }
];

// Grade 9 Science Diagrams
advancedQuestions.grade9.science = advancedQuestions.grade9.science || {};
advancedQuestions.grade9.science.diagrams = [
    {
        question: 'Label the parts of the human skeleton',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🦴 [Skeleton: skull, ribs, spine, pelvis, femur, tibia]',
        expectedLabels: ['Skull', 'Ribs', 'Spine', 'Pelvis', 'Femur', 'Tibia']
    },
    {
        question: 'Identify the parts of a neuron',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧠 [Neuron: cell body, dendrites, axon, myelin sheath, axon terminals]',
        expectedLabels: ['Cell body', 'Dendrites', 'Axon', 'Myelin sheath', 'Axon terminals']
    },
    {
        question: 'Label the parts of the periodic table section',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '⚛️ [Periodic table element: atomic number, symbol, name, atomic mass]',
        expectedLabels: ['Atomic number', 'Symbol', 'Element name', 'Atomic mass']
    }
];

// Grade 10 Physics Diagrams
advancedQuestions.grade10.physics = advancedQuestions.grade10.physics || {};
advancedQuestions.grade10.physics.diagrams = [
    {
        question: 'Label the parts of this simple circuit',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '⚡ [Circuit diagram: battery, switch, resistor, ammeter, voltmeter]',
        expectedLabels: ['Battery', 'Switch', 'Resistor', 'Ammeter', 'Voltmeter']
    },
    {
        question: 'Identify the forces acting on this object',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '📦 [Box on inclined plane: weight, normal force, friction, applied force]',
        expectedLabels: ['Weight', 'Normal force', 'Friction', 'Applied force']
    },
    {
        question: 'Label the parts of a wave',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '〰️ [Wave diagram: crest, trough, amplitude, wavelength, frequency]',
        expectedLabels: ['Crest', 'Trough', 'Amplitude', 'Wavelength']
    },
    {
        question: 'Identify the ray diagram for a convex lens',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🔍 [Lens diagram: object, focal point, image, principal axis]',
        expectedLabels: ['Object', 'Focal point', 'Image', 'Principal axis']
    }
];

// Grade 10 Chemistry Diagrams
advancedQuestions.grade10.chemistry.diagrams.push(
    {
        question: 'Label the parts of an atom',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '⚛️ [Atom diagram: nucleus, protons, neutrons, electrons, electron shells]',
        expectedLabels: ['Nucleus', 'Protons', 'Neutrons', 'Electrons', 'Electron shells']
    },
    {
        question: 'Identify the apparatus in this lab setup',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🧪 [Lab setup: beaker, test tube, burette, pipette, conical flask]',
        expectedLabels: ['Beaker', 'Test tube', 'Burette', 'Pipette', 'Conical flask']
    },
    {
        question: 'Label the distillation apparatus',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '⚗️ [Distillation: round-bottom flask, condenser, thermometer, receiving flask]',
        expectedLabels: ['Round-bottom flask', 'Condenser', 'Thermometer', 'Receiving flask']
    }
);

// Grade 10 Biology Diagrams
advancedQuestions.grade10.biology = advancedQuestions.grade10.biology || {};
advancedQuestions.grade10.biology.diagrams = [
    {
        question: 'Label the stages of mitosis',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧬 [Mitosis stages: prophase, metaphase, anaphase, telophase]',
        expectedLabels: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase']
    },
    {
        question: 'Identify the parts of DNA structure',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧬 [DNA double helix: sugar-phosphate backbone, base pairs, hydrogen bonds]',
        expectedLabels: ['Sugar-phosphate backbone', 'Base pairs', 'Hydrogen bonds', 'Double helix']
    },
    {
        question: 'Label the parts of a leaf cross-section',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🍃 [Leaf section: epidermis, palisade layer, spongy layer, stomata, guard cells]',
        expectedLabels: ['Epidermis', 'Palisade layer', 'Spongy layer', 'Stomata', 'Guard cells']
    },
    {
        question: 'Identify the parts of the human kidney',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🫘 [Kidney: cortex, medulla, pelvis, ureter, nephron]',
        expectedLabels: ['Cortex', 'Medulla', 'Pelvis', 'Ureter', 'Nephron']
    }
];

// Grade 11 Physics Diagrams
advancedQuestions.grade11.physics = advancedQuestions.grade11.physics || {};
advancedQuestions.grade11.physics.diagrams = [
    {
        question: 'Label the electromagnetic spectrum',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🌈 [EM spectrum: radio, microwave, infrared, visible, UV, X-ray, gamma]',
        expectedLabels: ['Radio waves', 'Microwaves', 'Infrared', 'Visible light', 'Ultraviolet', 'X-rays', 'Gamma rays']
    },
    {
        question: 'Identify the parts of a transformer',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🔌 [Transformer: primary coil, secondary coil, iron core, input, output]',
        expectedLabels: ['Primary coil', 'Secondary coil', 'Iron core', 'Input voltage', 'Output voltage']
    },
    {
        question: 'Label the projectile motion diagram',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🎯 [Projectile path: initial velocity, horizontal component, vertical component, trajectory]',
        expectedLabels: ['Initial velocity', 'Horizontal component', 'Vertical component', 'Trajectory', 'Range']
    }
];

// Grade 11 Chemistry Diagrams
advancedQuestions.grade11.chemistry = advancedQuestions.grade11.chemistry || {};
advancedQuestions.grade11.chemistry.diagrams = [
    {
        question: 'Label the types of chemical bonds',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🔗 [Bonding diagrams: ionic, covalent, metallic, hydrogen bonds]',
        expectedLabels: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond']
    },
    {
        question: 'Identify the organic compound structures',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '⚗️ [Organic structures: alkane, alkene, alkyne, benzene ring]',
        expectedLabels: ['Alkane', 'Alkene', 'Alkyne', 'Benzene']
    },
    {
        question: 'Label the titration setup',
        type: 'diagram',
        difficulty: 'medium',
        diagramDescription: '🧪 [Titration: burette, conical flask, indicator, solution]',
        expectedLabels: ['Burette', 'Conical flask', 'Indicator', 'Titrant', 'Analyte']
    }
];

// Grade 11 Biology Diagrams
advancedQuestions.grade11.biology = advancedQuestions.grade11.biology || {};
advancedQuestions.grade11.biology.diagrams = [
    {
        question: 'Label the food chain/web',
        type: 'diagram',
        difficulty: 'easy',
        diagramDescription: '🌿 [Food chain: producer → primary consumer → secondary consumer → tertiary consumer]',
        expectedLabels: ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer', 'Decomposer']
    },
    {
        question: 'Identify the parts of the human brain',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧠 [Brain: cerebrum, cerebellum, brain stem, hypothalamus, pituitary]',
        expectedLabels: ['Cerebrum', 'Cerebellum', 'Brain stem', 'Hypothalamus', 'Pituitary gland']
    },
    {
        question: 'Label the nitrogen cycle',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '♻️ [Nitrogen cycle: fixation, nitrification, assimilation, denitrification]',
        expectedLabels: ['Nitrogen fixation', 'Nitrification', 'Assimilation', 'Denitrification']
    }
];

// Grade 12 Physics Diagrams
advancedQuestions.grade12.physics = advancedQuestions.grade12.physics || {};
advancedQuestions.grade12.physics.diagrams = [
    {
        question: 'Label the nuclear reactor diagram',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '☢️ [Reactor: fuel rods, control rods, moderator, coolant, containment]',
        expectedLabels: ['Fuel rods', 'Control rods', 'Moderator', 'Coolant', 'Containment vessel']
    },
    {
        question: 'Identify the parts of an AC generator',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '⚡ [Generator: coil, magnet, slip rings, brushes, output]',
        expectedLabels: ['Rotating coil', 'Magnet', 'Slip rings', 'Brushes', 'AC output']
    }
];

// Grade 12 Chemistry Diagrams
advancedQuestions.grade12.chemistry = advancedQuestions.grade12.chemistry || {};
advancedQuestions.grade12.chemistry.diagrams = [
    {
        question: 'Label the electrochemical cell',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🔋 [Cell: anode, cathode, salt bridge, electrolyte, voltmeter]',
        expectedLabels: ['Anode', 'Cathode', 'Salt bridge', 'Electrolyte', 'Voltmeter']
    },
    {
        question: 'Identify the reaction mechanism steps',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '⚗️ [Mechanism: reactants, intermediate, transition state, products]',
        expectedLabels: ['Reactants', 'Intermediate', 'Transition state', 'Products', 'Activation energy']
    }
];

// Grade 12 Biology Diagrams
advancedQuestions.grade12.biology = advancedQuestions.grade12.biology || {};
advancedQuestions.grade12.biology.diagrams = [
    {
        question: 'Label the human endocrine system',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🫀 [Endocrine: pituitary, thyroid, adrenal, pancreas, gonads]',
        expectedLabels: ['Pituitary gland', 'Thyroid gland', 'Adrenal glands', 'Pancreas', 'Gonads']
    },
    {
        question: 'Identify the stages of meiosis',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧬 [Meiosis: prophase I, metaphase I, anaphase I, telophase I, then II]',
        expectedLabels: ['Prophase I', 'Metaphase I', 'Anaphase I', 'Telophase I', 'Meiosis II']
    },
    {
        question: 'Label the genetic engineering process',
        type: 'diagram',
        difficulty: 'hard',
        diagramDescription: '🧬 [Gene cloning: DNA extraction, restriction enzyme, plasmid, transformation]',
        expectedLabels: ['DNA extraction', 'Restriction enzyme', 'Plasmid vector', 'Transformation', 'Cloning']
    }
];
