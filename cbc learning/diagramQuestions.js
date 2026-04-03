// Comprehensive Diagram Questions for All Grades
// Minimum 20+ diagrams per subject to ensure enough variety

const diagramQuestions = {
    grade7: {
        mathematics: [
            { question: '📐 [Triangle ABC: ∠A=60°, ∠B=60°, ∠C=?]\n\nWhat is the measure of angle C?', options: ['60°', '90°', '120°', '30°'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Sum of angles in triangle = 180°. So 60° + 60° + C = 180°, C = 60°', hint: 'Sum = 180°' },
            { question: '⭕ [Circle diagram]\n\nWhat is the line from center to edge called?', options: ['Radius', 'Diameter', 'Chord', 'Tangent'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Radius is the distance from center to any point on the circle' },
            { question: '📊 [Coordinate plane with point at (2,3)]\n\nWhat are the coordinates of point A?', options: ['(2,3)', '(3,2)', '(-2,3)', '(2,-3)'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'First number is x-coordinate, second is y-coordinate' },
            { question: '📐 [Angle showing 90°]\n\nWhat type of angle is this?', options: ['Right angle', 'Acute angle', 'Obtuse angle', 'Straight angle'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: '90° angle is called a right angle' },
            { question: '📏 [Rectangle: length=8cm, width=5cm]\n\nWhat is the perimeter?', options: ['26 cm', '40 cm', '13 cm', '32 cm'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Perimeter = 2(l+w) = 2(8+5) = 26 cm' },
            { question: '⬛ [Square: side=6cm]\n\nWhat is the area?', options: ['36 cm²', '24 cm', '12 cm²', '18 cm²'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Area = side² = 6² = 36 cm²' },
            { question: '═ [Two parallel lines with arrows]\n\nWhat are these lines called?', options: ['Parallel lines', 'Perpendicular lines', 'Intersecting lines', 'Skew lines'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Parallel lines never meet' },
            { question: '⬡ [Hexagon shape]\n\nHow many sides does this polygon have?', options: ['6', '5', '7', '8'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'A hexagon has 6 sides' },
            { question: '📐 [Triangle: base=10cm, height=6cm]\n\nWhat is the area?', options: ['30 cm²', '60 cm²', '16 cm²', '20 cm²'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Area = ½ × base × height = ½ × 10 × 6 = 30 cm²' },
            { question: '🦋 [Butterfly with vertical line through middle]\n\nHow many lines of symmetry?', options: ['1', '2', '3', '4'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Butterfly has one vertical line of symmetry' },
            { question: '📦 [3D cube drawing]\n\nWhat is this 3D shape called?', options: ['Cube', 'Cuboid', 'Pyramid', 'Prism'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'A cube has all equal sides' },
            { question: '📦 [Cube: side=4cm]\n\nWhat is the volume?', options: ['64 cm³', '16 cm³', '48 cm³', '12 cm³'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Volume = side³ = 4³ = 64 cm³' },
            { question: '📐 [Two angles: 30° and 60°]\n\nWhat is their sum?', options: ['90°', '180°', '45°', '120°'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: '30° + 60° = 90° (complementary angles)' },
            { question: '📐 [Quadrilateral: 90°, 80°, 110°, ?]\n\nWhat is the missing angle?', options: ['80°', '90°', '70°', '100°'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Sum of angles in quadrilateral = 360°. 90+80+110+x=360, x=80°' },
            { question: '⭕ [Circle: radius=7cm, π=22/7]\n\nWhat is the circumference?', options: ['44 cm', '154 cm', '22 cm', '88 cm'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'C = 2πr = 2 × (22/7) × 7 = 44 cm' },
            { question: '━━━ [Number line: 0 to 1 with mark at middle]\n\nWhat fraction is marked?', options: ['1/2', '1/4', '3/4', '1/3'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Middle of 0 and 1 is 1/2' },
            { question: '🔄 [Triangle and its mirror image]\n\nWhat transformation is shown?', options: ['Reflection', 'Rotation', 'Translation', 'Enlargement'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Mirror image shows reflection' },
            { question: '📐 [Trapezium: parallel sides 8cm, 12cm, height 5cm]\n\nWhat is the area?', options: ['50 cm²', '100 cm²', '40 cm²', '60 cm²'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Area = ½(a+b)h = ½(8+12)×5 = 50 cm²' },
            { question: '┼ [Two lines forming 90°]\n\nWhat are these lines called?', options: ['Perpendicular', 'Parallel', 'Oblique', 'Skew'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Perpendicular lines meet at 90°' },
            { question: '🗺️ [Map scale: 1cm = 10km]\n\nIf distance on map is 5cm, actual distance is?', options: ['50 km', '5 km', '15 km', '100 km'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: '5cm × 10km/cm = 50km' },
            { question: 'Identify isosceles triangle', type: 'diagram', difficulty: 'easy', diagramDescription: '📐 [Triangle with two equal sides marked]' }
        ],
        
        science: [
            { question: 'Label plant cell parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🔬 [Cell: nucleus, membrane, cytoplasm, mitochondria, chloroplast]' },
            { question: 'Identify water cycle stages', type: 'diagram', difficulty: 'easy', diagramDescription: '☁️ [Cycle: evaporation, condensation, precipitation, collection]' },
            { question: 'Label digestive system', type: 'diagram', difficulty: 'medium', diagramDescription: '🫁 [System: mouth, esophagus, stomach, intestines]' },
            { question: 'Identify flower parts', type: 'diagram', difficulty: 'easy', diagramDescription: '🌸 [Flower: petal, sepal, stamen, pistil, ovary]' },
            { question: 'Label Earth layers', type: 'diagram', difficulty: 'medium', diagramDescription: '🌍 [Earth: crust, mantle, outer core, inner core]' },
            { question: 'Identify eye parts', type: 'diagram', difficulty: 'hard', diagramDescription: '👁️ [Eye: cornea, iris, pupil, lens, retina, optic nerve]' },
            { question: 'Label skeleton parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🦴 [Skeleton: skull, ribs, spine, pelvis, femur]' },
            { question: 'Identify food chain', type: 'diagram', difficulty: 'easy', diagramDescription: '🌿 [Chain: grass→rabbit→fox→decomposer]' },
            { question: 'Label tooth structure', type: 'diagram', difficulty: 'medium', diagramDescription: '🦷 [Tooth: enamel, dentine, pulp, root]' },
            { question: 'Identify solar system', type: 'diagram', difficulty: 'easy', diagramDescription: '☀️ [Planets: Mercury, Venus, Earth, Mars...]' },
            { question: 'Label seed parts', type: 'diagram', difficulty: 'easy', diagramDescription: '🌱 [Seed: seed coat, embryo, cotyledon]' },
            { question: 'Identify rock cycle', type: 'diagram', difficulty: 'medium', diagramDescription: '🪨 [Cycle: igneous→sedimentary→metamorphic]' },
            { question: 'Label leaf structure', type: 'diagram', difficulty: 'medium', diagramDescription: '🍃 [Leaf: blade, veins, petiole, midrib]' },
            { question: 'Identify simple machine', type: 'diagram', difficulty: 'easy', diagramDescription: '⚙️ [Lever with fulcrum, load, effort]' },
            { question: 'Label ear parts', type: 'diagram', difficulty: 'hard', diagramDescription: '👂 [Ear: outer, middle, inner ear, eardrum, cochlea]' },
            { question: 'Identify states of matter', type: 'diagram', difficulty: 'easy', diagramDescription: '💧 [Solid→Liquid→Gas transitions]' },
            { question: 'Label root system', type: 'diagram', difficulty: 'easy', diagramDescription: '🌱 [Root: tap root, lateral roots, root hairs]' },
            { question: 'Identify ecosystem', type: 'diagram', difficulty: 'medium', diagramDescription: '🌳 [Forest ecosystem with producers, consumers]' },
            { question: 'Label insect parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🐝 [Insect: head, thorax, abdomen, wings, legs]' },
            { question: 'Identify weather symbols', type: 'diagram', difficulty: 'easy', diagramDescription: '☀️ [Symbols: sunny, cloudy, rainy, windy]' },
            { question: 'Label fish parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🐟 [Fish: fins, gills, scales, tail]' },
            { question: 'Identify magnet poles', type: 'diagram', difficulty: 'easy', diagramDescription: '🧲 [Magnet: North and South poles marked]' },
            { question: 'Label bird parts', type: 'diagram', difficulty: 'easy', diagramDescription: '🦅 [Bird: beak, wings, feathers, talons]' },
            { question: 'Identify circuit symbols', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Symbols: battery, bulb, switch, wire]' },
            { question: 'Label human body systems', type: 'diagram', difficulty: 'hard', diagramDescription: '🫀 [Body outline showing major systems]' }
        ]
    },
    
    grade8: {
        mathematics: [
            { question: 'Calculate composite shape area', type: 'diagram', difficulty: 'hard', diagramDescription: '📏 [L-shape: 10×6 + 4×3]' },
            { question: 'Identify transformation type', type: 'diagram', difficulty: 'medium', diagramDescription: '🔄 [Triangle ABC→A\'B\'C\']' },
            { question: 'Label bar graph parts', type: 'diagram', difficulty: 'easy', diagramDescription: '📊 [Graph: axes, bars, title, scale]' },
            { question: 'Calculate parallelogram area', type: 'diagram', difficulty: 'medium', diagramDescription: '▱ [Base=12cm, height=7cm]' },
            { question: 'Identify angle bisector', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Angle with line dividing equally]' },
            { question: 'Find Pythagoras theorem', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Right triangle: a=3, b=4, c=?]' },
            { question: 'Label pie chart sections', type: 'diagram', difficulty: 'easy', diagramDescription: '🥧 [Circle divided: 25%, 30%, 45%]' },
            { question: 'Calculate sphere volume', type: 'diagram', difficulty: 'hard', diagramDescription: '⚽ [Sphere: radius=6cm]' },
            { question: 'Identify congruent triangles', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Two identical triangles]' },
            { question: 'Find line of best fit', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Scatter plot with trend]' },
            { question: 'Label coordinate quadrants', type: 'diagram', difficulty: 'easy', diagramDescription: '📊 [X-Y plane divided into 4]' },
            { question: 'Calculate rhombus area', type: 'diagram', difficulty: 'medium', diagramDescription: '◇ [Diagonals: 8cm, 6cm]' },
            { question: 'Identify similar triangles', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Two proportional triangles]' },
            { question: 'Find median on graph', type: 'diagram', difficulty: 'medium', diagramDescription: '📊 [Data set plotted]' },
            { question: 'Label histogram parts', type: 'diagram', difficulty: 'medium', diagramDescription: '📊 [Frequency distribution graph]' },
            { question: 'Calculate pyramid volume', type: 'diagram', difficulty: 'hard', diagramDescription: '🔺 [Square base=6cm, height=9cm]' },
            { question: 'Identify rotation center', type: 'diagram', difficulty: 'medium', diagramDescription: '🔄 [Shape rotated 90°]' },
            { question: 'Find probability on tree', type: 'diagram', difficulty: 'hard', diagramDescription: '🌳 [Probability tree diagram]' },
            { question: 'Label box plot parts', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [Box: min, Q1, median, Q3, max]' },
            { question: 'Calculate torus volume', type: 'diagram', difficulty: 'hard', diagramDescription: '🍩 [Donut shape with dimensions]' },
            { question: 'Identify tessellation', type: 'diagram', difficulty: 'medium', diagramDescription: '🔲 [Repeating pattern]' },
            { question: 'Find enlargement scale', type: 'diagram', difficulty: 'medium', diagramDescription: '🔍 [Small and large similar shapes]' },
            { question: 'Label Venn diagram', type: 'diagram', difficulty: 'easy', diagramDescription: '⭕⭕ [Two overlapping circles]' },
            { question: 'Calculate frustum volume', type: 'diagram', difficulty: 'hard', diagramDescription: '🪣 [Truncated cone]' },
            { question: 'Identify reflection line', type: 'diagram', difficulty: 'medium', diagramDescription: '🪞 [Shape and mirror image]' }
        ],
        
        science: [
            { question: 'Label heart chambers', type: 'diagram', difficulty: 'hard', diagramDescription: '❤️ [Heart: atria, ventricles, vessels]' },
            { question: 'Identify animal cell parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🔬 [Cell: nucleus, membrane, organelles]' },
            { question: 'Label respiratory system', type: 'diagram', difficulty: 'medium', diagramDescription: '🫁 [System: nose, trachea, lungs]' },
            { question: 'Identify moon phases', type: 'diagram', difficulty: 'easy', diagramDescription: '🌙 [8 phases from new to full]' },
            { question: 'Label blood vessels', type: 'diagram', difficulty: 'medium', diagramDescription: '🩸 [Artery, vein, capillary]' },
            { question: 'Identify photosynthesis', type: 'diagram', difficulty: 'medium', diagramDescription: '🌿 [Inputs: CO₂, H₂O, light → glucose, O₂]' },
            { question: 'Label kidney structure', type: 'diagram', difficulty: 'hard', diagramDescription: '🫘 [Kidney: cortex, medulla, pelvis]' },
            { question: 'Identify food web', type: 'diagram', difficulty: 'medium', diagramDescription: '🕸️ [Complex feeding relationships]' },
            { question: 'Label brain parts', type: 'diagram', difficulty: 'hard', diagramDescription: '🧠 [Brain: cerebrum, cerebellum, stem]' },
            { question: 'Identify cell division', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Mitosis stages]' },
            { question: 'Label volcano structure', type: 'diagram', difficulty: 'medium', diagramDescription: '🌋 [Volcano: crater, vent, magma chamber]' },
            { question: 'Identify energy pyramid', type: 'diagram', difficulty: 'medium', diagramDescription: '🔺 [Producers→consumers→top predators]' },
            { question: 'Label human muscles', type: 'diagram', difficulty: 'hard', diagramDescription: '💪 [Major muscle groups]' },
            { question: 'Identify carbon cycle', type: 'diagram', difficulty: 'hard', diagramDescription: '♻️ [CO₂ cycle through ecosystem]' },
            { question: 'Label microscope parts', type: 'diagram', difficulty: 'medium', diagramDescription: '🔬 [Microscope: lens, stage, focus]' },
            { question: 'Identify eclipse types', type: 'diagram', difficulty: 'medium', diagramDescription: '🌑 [Solar and lunar eclipse]' },
            { question: 'Label DNA structure', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Double helix with base pairs]' },
            { question: 'Identify reflex arc', type: 'diagram', difficulty: 'hard', diagramDescription: '⚡ [Stimulus→receptor→neuron→effector]' },
            { question: 'Label plant reproduction', type: 'diagram', difficulty: 'medium', diagramDescription: '🌸 [Pollination and fertilization]' },
            { question: 'Identify tectonic plates', type: 'diagram', difficulty: 'medium', diagramDescription: '🌍 [Earth\'s major plates]' },
            { question: 'Label enzyme action', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Enzyme-substrate complex]' },
            { question: 'Identify biomes', type: 'diagram', difficulty: 'medium', diagramDescription: '🌍 [World biomes map]' },
            { question: 'Label nephron structure', type: 'diagram', difficulty: 'hard', diagramDescription: '🫘 [Kidney filtration unit]' },
            { question: 'Identify osmosis', type: 'diagram', difficulty: 'medium', diagramDescription: '💧 [Water movement across membrane]' },
            { question: 'Label human joints', type: 'diagram', difficulty: 'medium', diagramDescription: '🦴 [Types: hinge, ball-socket, pivot]' }
        ]
    },
    
    grade9: {
        mathematics: [
            { question: 'Identify quadratic graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Parabola with vertex, axis]' },
            { question: 'Label trig ratios', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Right triangle: sin, cos, tan]' },
            { question: 'Identify 3D shape nets', type: 'diagram', difficulty: 'medium', diagramDescription: '📦 [Unfolded prism]' },
            { question: 'Calculate surface area', type: 'diagram', difficulty: 'hard', diagramDescription: '📦 [Rectangular prism dimensions]' },
            { question: 'Label function graph', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [Linear function y=mx+c]' },
            { question: 'Identify circle theorems', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Circle with chords, tangents]' },
            { question: 'Calculate arc length', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Circle sector with angle]' },
            { question: 'Label vector diagram', type: 'diagram', difficulty: 'medium', diagramDescription: '➡️ [Vectors with magnitude, direction]' },
            { question: 'Identify sine curve', type: 'diagram', difficulty: 'medium', diagramDescription: '〰️ [y=sin(x) graph]' },
            { question: 'Calculate sector area', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Circle sector: radius, angle]' },
            { question: 'Label exponential graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [y=2^x curve]' },
            { question: 'Identify bearing diagram', type: 'diagram', difficulty: 'medium', diagramDescription: '🧭 [Compass with angles]' },
            { question: 'Calculate compound shape', type: 'diagram', difficulty: 'hard', diagramDescription: '📏 [Semicircle + rectangle]' },
            { question: 'Label matrix operations', type: 'diagram', difficulty: 'hard', diagramDescription: '🔢 [Matrix addition/multiplication]' },
            { question: 'Identify locus', type: 'diagram', difficulty: 'hard', diagramDescription: '📐 [Path of moving point]' },
            { question: 'Calculate hemisphere volume', type: 'diagram', difficulty: 'hard', diagramDescription: '⚪ [Half sphere: radius given]' },
            { question: 'Label inequality graph', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [Shaded region y>2x+1]' },
            { question: 'Identify tangent to circle', type: 'diagram', difficulty: 'medium', diagramDescription: '⭕ [Circle with tangent line]' },
            { question: 'Calculate prism volume', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Triangular prism]' },
            { question: 'Label simultaneous equations', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Two lines intersecting]' },
            { question: 'Identify cosine curve', type: 'diagram', difficulty: 'medium', diagramDescription: '〰️ [y=cos(x) graph]' },
            { question: 'Calculate annulus area', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Ring: outer r=8, inner r=5]' },
            { question: 'Label reciprocal graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [y=1/x hyperbola]' },
            { question: 'Identify construction', type: 'diagram', difficulty: 'medium', diagramDescription: '📐 [Perpendicular bisector]' },
            { question: 'Calculate composite solid', type: 'diagram', difficulty: 'hard', diagramDescription: '📦 [Cylinder + cone]' }
        ],
        
        science: [
            { question: 'Label skeleton system', type: 'diagram', difficulty: 'hard', diagramDescription: '🦴 [Full skeleton with major bones]' },
            { question: 'Identify neuron parts', type: 'diagram', difficulty: 'hard', diagramDescription: '🧠 [Neuron: dendrites, axon, terminals]' },
            { question: 'Label periodic table', type: 'diagram', difficulty: 'medium', diagramDescription: '⚛️ [Element box: number, symbol, mass]' },
            { question: 'Identify atomic structure', type: 'diagram', difficulty: 'medium', diagramDescription: '⚛️ [Atom: nucleus, electrons, shells]' },
            { question: 'Label circuit diagram', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Series circuit with components]' },
            { question: 'Identify wave properties', type: 'diagram', difficulty: 'medium', diagramDescription: '〰️ [Wave: amplitude, wavelength, frequency]' },
            { question: 'Label digestive enzymes', type: 'diagram', difficulty: 'hard', diagramDescription: '🫁 [Digestive system with enzyme locations]' },
            { question: 'Identify chemical bonding', type: 'diagram', difficulty: 'hard', diagramDescription: '🔗 [Ionic vs covalent bonds]' },
            { question: 'Label electromagnetic spectrum', type: 'diagram', difficulty: 'medium', diagramDescription: '🌈 [EM waves: radio to gamma]' },
            { question: 'Identify genetics diagram', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Punnett square]' },
            { question: 'Label human hormones', type: 'diagram', difficulty: 'hard', diagramDescription: '🫀 [Endocrine glands]' },
            { question: 'Identify force diagram', type: 'diagram', difficulty: 'medium', diagramDescription: '➡️ [Forces on object]' },
            { question: 'Label nitrogen cycle', type: 'diagram', difficulty: 'hard', diagramDescription: '♻️ [N₂ cycle in ecosystem]' },
            { question: 'Identify pH scale', type: 'diagram', difficulty: 'easy', diagramDescription: '🌡️ [Scale 0-14: acids, neutral, bases]' },
            { question: 'Label human reproduction', type: 'diagram', difficulty: 'hard', diagramDescription: '🫄 [Male and female systems]' },
            { question: 'Identify states changes', type: 'diagram', difficulty: 'medium', diagramDescription: '💧 [Melting, freezing, evaporation]' },
            { question: 'Label immune system', type: 'diagram', difficulty: 'hard', diagramDescription: '🦠 [White blood cells, antibodies]' },
            { question: 'Identify energy transfers', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Energy flow diagram]' },
            { question: 'Label cell respiration', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Glucose→ATP process]' },
            { question: 'Identify rock types', type: 'diagram', difficulty: 'medium', diagramDescription: '🪨 [Igneous, sedimentary, metamorphic]' },
            { question: 'Label human senses', type: 'diagram', difficulty: 'medium', diagramDescription: '👁️👂👃👅✋ [5 sense organs]' },
            { question: 'Identify parallel circuit', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Parallel branches]' },
            { question: 'Label protein synthesis', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [DNA→RNA→protein]' },
            { question: 'Identify lever types', type: 'diagram', difficulty: 'medium', diagramDescription: '⚙️ [Class 1, 2, 3 levers]' },
            { question: 'Label human evolution', type: 'diagram', difficulty: 'hard', diagramDescription: '🦍 [Evolutionary tree]' }
        ]
    }
};


// Grade 10-12 Diagram Questions
diagramQuestions.grade10 = {
    mathematics: [
        { question: 'Label quadratic function', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Parabola: vertex, roots, axis]' },
        { question: 'Identify circle equation', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Circle on coordinate plane]' },
        { question: 'Calculate 3D surface area', type: 'diagram', difficulty: 'hard', diagramDescription: '📦 [Composite 3D shape]' },
        { question: 'Label trigonometric circle', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Unit circle with angles]' },
        { question: 'Identify polynomial graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Cubic function curve]' },
        { question: 'Calculate solid revolution', type: 'diagram', difficulty: 'hard', diagramDescription: '🔄 [Shape rotated around axis]' },
        { question: 'Label conic sections', type: 'diagram', difficulty: 'hard', diagramDescription: '📐 [Circle, ellipse, parabola, hyperbola]' },
        { question: 'Identify vector addition', type: 'diagram', difficulty: 'medium', diagramDescription: '➡️ [Parallelogram law]' },
        { question: 'Calculate integration area', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Area under curve]' },
        { question: 'Label matrix transformation', type: 'diagram', difficulty: 'hard', diagramDescription: '🔢 [Shape before/after transformation]' },
        { question: 'Identify logarithmic graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [y=log(x) curve]' },
        { question: 'Calculate sphere section', type: 'diagram', difficulty: 'hard', diagramDescription: '⚪ [Spherical cap]' },
        { question: 'Label polar coordinates', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [r, θ system]' },
        { question: 'Identify arithmetic sequence', type: 'diagram', difficulty: 'medium', diagramDescription: '📊 [Linear pattern graph]' },
        { question: 'Calculate ellipse area', type: 'diagram', difficulty: 'hard', diagramDescription: '⭕ [Ellipse with axes]' },
        { question: 'Label binomial expansion', type: 'diagram', difficulty: 'hard', diagramDescription: '🔢 [Pascal\'s triangle]' },
        { question: 'Identify geometric sequence', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [Exponential pattern]' },
        { question: 'Calculate torus surface', type: 'diagram', difficulty: 'hard', diagramDescription: '🍩 [Donut with dimensions]' },
        { question: 'Label complex plane', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [Real and imaginary axes]' },
        { question: 'Identify modulus function', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [y=|x| V-shape]' }
    ],
    
    physics: [
        { question: 'Label simple circuit', type: 'diagram', difficulty: 'easy', diagramDescription: '⚡ [Battery, resistor, ammeter, voltmeter]' },
        { question: 'Identify forces on slope', type: 'diagram', difficulty: 'medium', diagramDescription: '📦 [Inclined plane with forces]' },
        { question: 'Label wave diagram', type: 'diagram', difficulty: 'easy', diagramDescription: '〰️ [Crest, trough, amplitude, wavelength]' },
        { question: 'Identify lens ray diagram', type: 'diagram', difficulty: 'hard', diagramDescription: '🔍 [Convex lens with rays]' },
        { question: 'Label series circuit', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Components in series]' },
        { question: 'Identify parallel circuit', type: 'diagram', difficulty: 'medium', diagramDescription: '⚡ [Components in parallel]' },
        { question: 'Label pendulum motion', type: 'diagram', difficulty: 'medium', diagramDescription: '⏱️ [Pendulum with forces]' },
        { question: 'Identify projectile path', type: 'diagram', difficulty: 'hard', diagramDescription: '🎯 [Parabolic trajectory]' },
        { question: 'Label transformer', type: 'diagram', difficulty: 'hard', diagramDescription: '🔌 [Primary, secondary coils]' },
        { question: 'Identify magnetic field', type: 'diagram', difficulty: 'medium', diagramDescription: '🧲 [Field lines around magnet]' },
        { question: 'Label pulley system', type: 'diagram', difficulty: 'medium', diagramDescription: '⚙️ [Mechanical advantage]' },
        { question: 'Identify refraction', type: 'diagram', difficulty: 'medium', diagramDescription: '💡 [Light bending at boundary]' },
        { question: 'Label electric motor', type: 'diagram', difficulty: 'hard', diagramDescription: '⚡ [Coil, magnet, commutator]' },
        { question: 'Identify reflection', type: 'diagram', difficulty: 'easy', diagramDescription: '🪞 [Incident and reflected rays]' },
        { question: 'Label spring system', type: 'diagram', difficulty: 'medium', diagramDescription: '🔗 [Hooke\'s law setup]' },
        { question: 'Identify diffraction', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Wave spreading]' },
        { question: 'Label generator', type: 'diagram', difficulty: 'hard', diagramDescription: '⚡ [AC generator parts]' },
        { question: 'Identify interference', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Wave superposition]' },
        { question: 'Label cathode ray tube', type: 'diagram', difficulty: 'hard', diagramDescription: '📺 [Electron beam path]' },
        { question: 'Identify pressure in fluids', type: 'diagram', difficulty: 'medium', diagramDescription: '💧 [Pressure at depth]' }
    ],
    
    chemistry: [
        { question: 'Label atom structure', type: 'diagram', difficulty: 'easy', diagramDescription: '⚛️ [Nucleus, protons, neutrons, electrons]' },
        { question: 'Identify lab apparatus', type: 'diagram', difficulty: 'medium', diagramDescription: '🧪 [Beaker, flask, burette, pipette]' },
        { question: 'Label distillation setup', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Complete distillation apparatus]' },
        { question: 'Identify ionic bonding', type: 'diagram', difficulty: 'medium', diagramDescription: '🔗 [Electron transfer]' },
        { question: 'Label covalent bonding', type: 'diagram', difficulty: 'medium', diagramDescription: '🔗 [Electron sharing]' },
        { question: 'Identify pH indicators', type: 'diagram', difficulty: 'easy', diagramDescription: '🌡️ [Color changes 0-14]' },
        { question: 'Label titration setup', type: 'diagram', difficulty: 'medium', diagramDescription: '🧪 [Burette, flask, indicator]' },
        { question: 'Identify electron config', type: 'diagram', difficulty: 'hard', diagramDescription: '⚛️ [Shell diagram for element]' },
        { question: 'Label filtration setup', type: 'diagram', difficulty: 'easy', diagramDescription: '🧪 [Funnel, filter paper, flask]' },
        { question: 'Identify oxidation states', type: 'diagram', difficulty: 'hard', diagramDescription: '⚛️ [Electron loss/gain]' },
        { question: 'Label chromatography', type: 'diagram', difficulty: 'medium', diagramDescription: '🧪 [Paper chromatography setup]' },
        { question: 'Identify reaction types', type: 'diagram', difficulty: 'medium', diagramDescription: '⚗️ [Synthesis, decomposition, etc]' },
        { question: 'Label crystallization', type: 'diagram', difficulty: 'medium', diagramDescription: '🧪 [Evaporation setup]' },
        { question: 'Identify metallic bonding', type: 'diagram', difficulty: 'medium', diagramDescription: '🔗 [Sea of electrons]' },
        { question: 'Label electrolysis cell', type: 'diagram', difficulty: 'hard', diagramDescription: '🔋 [Anode, cathode, electrolyte]' },
        { question: 'Identify isomers', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Same formula, different structure]' },
        { question: 'Label Haber process', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Ammonia production]' },
        { question: 'Identify functional groups', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Alcohol, carboxylic acid, etc]' },
        { question: 'Label fractional distillation', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Crude oil separation]' },
        { question: 'Identify redox reaction', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Electron transfer diagram]' }
    ],
    
    biology: [
        { question: 'Label mitosis stages', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Prophase, metaphase, anaphase, telophase]' },
        { question: 'Identify DNA structure', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Double helix with base pairs]' },
        { question: 'Label leaf cross-section', type: 'diagram', difficulty: 'medium', diagramDescription: '🍃 [Epidermis, palisade, spongy, stomata]' },
        { question: 'Identify kidney nephron', type: 'diagram', difficulty: 'hard', diagramDescription: '🫘 [Filtration unit]' },
        { question: 'Label meiosis stages', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Meiosis I and II]' },
        { question: 'Identify food web', type: 'diagram', difficulty: 'medium', diagramDescription: '🕸️ [Complex ecosystem]' },
        { question: 'Label human brain', type: 'diagram', difficulty: 'hard', diagramDescription: '🧠 [Cerebrum, cerebellum, stem]' },
        { question: 'Identify protein synthesis', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Transcription, translation]' },
        { question: 'Label human heart', type: 'diagram', difficulty: 'hard', diagramDescription: '❤️ [Chambers, valves, vessels]' },
        { question: 'Identify enzyme action', type: 'diagram', difficulty: 'medium', diagramDescription: '🔬 [Lock and key model]' },
        { question: 'Label human eye', type: 'diagram', difficulty: 'medium', diagramDescription: '👁️ [Cornea, lens, retina]' },
        { question: 'Identify cell membrane', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Phospholipid bilayer]' },
        { question: 'Label human ear', type: 'diagram', difficulty: 'hard', diagramDescription: '👂 [Outer, middle, inner]' },
        { question: 'Identify photosynthesis', type: 'diagram', difficulty: 'medium', diagramDescription: '🌿 [Light and dark reactions]' },
        { question: 'Label human lungs', type: 'diagram', difficulty: 'medium', diagramDescription: '🫁 [Bronchi, alveoli]' },
        { question: 'Identify genetic cross', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Punnett square]' },
        { question: 'Label human liver', type: 'diagram', difficulty: 'medium', diagramDescription: '🫀 [Lobes, vessels]' },
        { question: 'Identify nitrogen cycle', type: 'diagram', difficulty: 'hard', diagramDescription: '♻️ [N₂ fixation, nitrification]' },
        { question: 'Label human stomach', type: 'diagram', difficulty: 'medium', diagramDescription: '🫁 [Layers, sphincters]' },
        { question: 'Identify carbon cycle', type: 'diagram', difficulty: 'medium', diagramDescription: '♻️ [CO₂ in ecosystem]' }
    ]
};

diagramQuestions.grade11 = {
    mathematics: [
        { question: 'Label derivative graph', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Function and its derivative]' },
        { question: 'Identify integral area', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Definite integral region]' },
        { question: 'Calculate volume revolution', type: 'diagram', difficulty: 'hard', diagramDescription: '🔄 [Solid of revolution]' },
        { question: 'Label sequence convergence', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Converging series]' },
        { question: 'Identify limit behavior', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Function approaching limit]' },
        { question: 'Calculate arc length', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Curve with length]' },
        { question: 'Label parametric curve', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [x(t), y(t) plot]' },
        { question: 'Identify tangent line', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [Curve with tangent]' },
        { question: 'Calculate surface revolution', type: 'diagram', difficulty: 'hard', diagramDescription: '🔄 [Surface area]' },
        { question: 'Label vector field', type: 'diagram', difficulty: 'hard', diagramDescription: '➡️ [Arrows showing field]' },
        { question: 'Identify critical points', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Maxima, minima, inflection]' },
        { question: 'Calculate double integral', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [3D region]' },
        { question: 'Label Riemann sum', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [Rectangles under curve]' },
        { question: 'Identify discontinuity', type: 'diagram', difficulty: 'medium', diagramDescription: '📈 [Function with jump]' },
        { question: 'Calculate work integral', type: 'diagram', difficulty: 'hard', diagramDescription: '➡️ [Force along path]' }
    ],
    
    physics: [
        { question: 'Label EM spectrum', type: 'diagram', difficulty: 'medium', diagramDescription: '🌈 [Radio to gamma rays]' },
        { question: 'Identify transformer', type: 'diagram', difficulty: 'hard', diagramDescription: '🔌 [Step-up/down]' },
        { question: 'Label projectile motion', type: 'diagram', difficulty: 'hard', diagramDescription: '🎯 [Velocity components]' },
        { question: 'Identify AC circuit', type: 'diagram', difficulty: 'hard', diagramDescription: '⚡ [RLC circuit]' },
        { question: 'Label photoelectric effect', type: 'diagram', difficulty: 'hard', diagramDescription: '💡 [Photon ejecting electron]' },
        { question: 'Identify standing wave', type: 'diagram', difficulty: 'medium', diagramDescription: '〰️ [Nodes and antinodes]' },
        { question: 'Label Doppler effect', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Frequency shift]' },
        { question: 'Identify heat engine', type: 'diagram', difficulty: 'hard', diagramDescription: '🔥 [Carnot cycle]' },
        { question: 'Label nuclear decay', type: 'diagram', difficulty: 'hard', diagramDescription: '☢️ [Alpha, beta, gamma]' },
        { question: 'Identify interference pattern', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Double slit]' },
        { question: 'Label momentum collision', type: 'diagram', difficulty: 'medium', diagramDescription: '💥 [Before and after]' },
        { question: 'Identify energy levels', type: 'diagram', difficulty: 'hard', diagramDescription: '⚛️ [Atomic transitions]' },
        { question: 'Label simple harmonic', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [SHM graph]' },
        { question: 'Identify Lenz\'s law', type: 'diagram', difficulty: 'hard', diagramDescription: '🧲 [Induced current]' },
        { question: 'Label centripetal force', type: 'diagram', difficulty: 'medium', diagramDescription: '🔄 [Circular motion]' }
    ],
    
    chemistry: [
        { question: 'Label organic structures', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Alkane, alkene, alkyne]' },
        { question: 'Identify chemical bonds', type: 'diagram', difficulty: 'medium', diagramDescription: '🔗 [Ionic, covalent, metallic]' },
        { question: 'Label titration curve', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [pH vs volume]' },
        { question: 'Identify isomers', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Structural, geometric]' },
        { question: 'Label reaction mechanism', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Step-by-step]' },
        { question: 'Identify functional groups', type: 'diagram', difficulty: 'medium', diagramDescription: '⚗️ [Alcohol, aldehyde, etc]' },
        { question: 'Label equilibrium shift', type: 'diagram', difficulty: 'hard', diagramDescription: '⚖️ [Le Chatelier]' },
        { question: 'Identify benzene structure', type: 'diagram', difficulty: 'medium', diagramDescription: '⚗️ [Aromatic ring]' },
        { question: 'Label energy profile', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Activation energy]' },
        { question: 'Identify polymer structure', type: 'diagram', difficulty: 'hard', diagramDescription: '🔗 [Repeating units]' },
        { question: 'Label buffer system', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Weak acid/base]' },
        { question: 'Identify stereoisomers', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Optical isomers]' },
        { question: 'Label Born-Haber cycle', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [Lattice energy]' },
        { question: 'Identify reaction types', type: 'diagram', difficulty: 'medium', diagramDescription: '⚗️ [Addition, substitution]' },
        { question: 'Label electrochemical cell', type: 'diagram', difficulty: 'hard', diagramDescription: '🔋 [Galvanic cell]' }
    ],
    
    biology: [
        { question: 'Label food chain', type: 'diagram', difficulty: 'easy', diagramDescription: '🌿 [Producer to decomposer]' },
        { question: 'Identify human brain', type: 'diagram', difficulty: 'hard', diagramDescription: '🧠 [Lobes and functions]' },
        { question: 'Label nitrogen cycle', type: 'diagram', difficulty: 'hard', diagramDescription: '♻️ [Complete cycle]' },
        { question: 'Identify genetic inheritance', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Pedigree chart]' },
        { question: 'Label human endocrine', type: 'diagram', difficulty: 'hard', diagramDescription: '🫀 [Glands and hormones]' },
        { question: 'Identify evolution tree', type: 'diagram', difficulty: 'hard', diagramDescription: '🌳 [Phylogenetic tree]' },
        { question: 'Label human immune', type: 'diagram', difficulty: 'hard', diagramDescription: '🦠 [Immune response]' },
        { question: 'Identify ecological pyramid', type: 'diagram', difficulty: 'medium', diagramDescription: '🔺 [Energy/biomass]' },
        { question: 'Label human reproduction', type: 'diagram', difficulty: 'hard', diagramDescription: '🫄 [Male/female systems]' },
        { question: 'Identify gene expression', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [DNA to protein]' },
        { question: 'Label human circulation', type: 'diagram', difficulty: 'hard', diagramDescription: '❤️ [Systemic/pulmonary]' },
        { question: 'Identify ecosystem', type: 'diagram', difficulty: 'medium', diagramDescription: '🌍 [Biotic/abiotic]' },
        { question: 'Label human nervous', type: 'diagram', difficulty: 'hard', diagramDescription: '🧠 [CNS and PNS]' },
        { question: 'Identify cell signaling', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Signal transduction]' },
        { question: 'Label human excretion', type: 'diagram', difficulty: 'medium', diagramDescription: '🫘 [Kidney function]' }
    ]
};

diagramQuestions.grade12 = {
    mathematics: [
        { question: 'Label complex integration', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Contour integral]' },
        { question: 'Identify Fourier series', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Periodic function]' },
        { question: 'Calculate triple integral', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [3D volume]' },
        { question: 'Label differential equation', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Solution curves]' },
        { question: 'Identify Taylor series', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Approximation]' },
        { question: 'Calculate line integral', type: 'diagram', difficulty: 'hard', diagramDescription: '➡️ [Vector field]' },
        { question: 'Label Laplace transform', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [Time to frequency]' },
        { question: 'Identify phase portrait', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [System dynamics]' },
        { question: 'Calculate flux integral', type: 'diagram', difficulty: 'hard', diagramDescription: '➡️ [Through surface]' },
        { question: 'Label eigenvalue problem', type: 'diagram', difficulty: 'hard', diagramDescription: '🔢 [Matrix transformation]' }
    ],
    
    physics: [
        { question: 'Label nuclear reactor', type: 'diagram', difficulty: 'hard', diagramDescription: '☢️ [Fission reactor]' },
        { question: 'Identify AC generator', type: 'diagram', difficulty: 'hard', diagramDescription: '⚡ [Rotating coil]' },
        { question: 'Label quantum levels', type: 'diagram', difficulty: 'hard', diagramDescription: '⚛️ [Energy states]' },
        { question: 'Identify particle collision', type: 'diagram', difficulty: 'hard', diagramDescription: '💥 [Feynman diagram]' },
        { question: 'Label semiconductor', type: 'diagram', difficulty: 'hard', diagramDescription: '🔌 [P-N junction]' },
        { question: 'Identify wave-particle', type: 'diagram', difficulty: 'hard', diagramDescription: '〰️ [Duality experiment]' },
        { question: 'Label nuclear fusion', type: 'diagram', difficulty: 'hard', diagramDescription: '☀️ [Fusion reaction]' },
        { question: 'Identify relativity', type: 'diagram', difficulty: 'hard', diagramDescription: '🚀 [Spacetime diagram]' },
        { question: 'Label transistor', type: 'diagram', difficulty: 'hard', diagramDescription: '🔌 [NPN/PNP]' },
        { question: 'Identify black body', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Radiation curve]' }
    ],
    
    chemistry: [
        { question: 'Label electrochemical', type: 'diagram', difficulty: 'hard', diagramDescription: '🔋 [Voltaic cell]' },
        { question: 'Identify reaction mechanism', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Intermediate steps]' },
        { question: 'Label equilibrium constant', type: 'diagram', difficulty: 'hard', diagramDescription: '⚖️ [Kc expression]' },
        { question: 'Identify molecular orbital', type: 'diagram', difficulty: 'hard', diagramDescription: '⚛️ [MO diagram]' },
        { question: 'Label thermochemistry', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Enthalpy diagram]' },
        { question: 'Identify crystal structure', type: 'diagram', difficulty: 'hard', diagramDescription: '💎 [Lattice structure]' },
        { question: 'Label redox titration', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Potential vs volume]' },
        { question: 'Identify catalysis', type: 'diagram', difficulty: 'hard', diagramDescription: '⚗️ [Energy pathway]' },
        { question: 'Label phase diagram', type: 'diagram', difficulty: 'hard', diagramDescription: '📊 [P-T diagram]' },
        { question: 'Identify spectroscopy', type: 'diagram', difficulty: 'hard', diagramDescription: '📈 [Absorption spectrum]' }
    ],
    
    biology: [
        { question: 'Label human endocrine', type: 'diagram', difficulty: 'hard', diagramDescription: '🫀 [All glands]' },
        { question: 'Identify meiosis stages', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Complete meiosis]' },
        { question: 'Label genetic engineering', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [Gene cloning]' },
        { question: 'Identify immune response', type: 'diagram', difficulty: 'hard', diagramDescription: '🦠 [Antibody production]' },
        { question: 'Label human metabolism', type: 'diagram', difficulty: 'hard', diagramDescription: '🔬 [Metabolic pathways]' },
        { question: 'Identify evolution evidence', type: 'diagram', difficulty: 'hard', diagramDescription: '🦴 [Comparative anatomy]' },
        { question: 'Label human homeostasis', type: 'diagram', difficulty: 'hard', diagramDescription: '🌡️ [Feedback loops]' },
        { question: 'Identify biotechnology', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [PCR process]' },
        { question: 'Label human development', type: 'diagram', difficulty: 'hard', diagramDescription: '🫄 [Embryo stages]' },
        { question: 'Identify genetic mutation', type: 'diagram', difficulty: 'hard', diagramDescription: '🧬 [DNA changes]' }
    ]
};


// Form 3 & Form 4 Diagram Questions (8-4-4 System)
diagramQuestions.form3 = {
    mathematics: [
        { question: '📐 [Right triangle: sides a=3cm, b=4cm, c=?]\n\nUsing Pythagoras theorem, find c:', options: ['5 cm', '7 cm', '6 cm', '8 cm'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'c² = a² + b² = 9 + 16 = 25, so c = 5 cm', hint: 'Use a² + b² = c²' },
        { question: '⭕ [Circle with radius 7cm, π=22/7]\n\nWhat is the area?', options: ['154 cm²', '44 cm²', '308 cm²', '22 cm²'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Area = πr² = (22/7) × 7² = 154 cm²' },
        { question: '📊 [Quadratic graph y = x² - 4]\n\nWhere does it cross the x-axis?', options: ['x = ±2', 'x = ±4', 'x = 0', 'x = ±1'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'When y=0: x² - 4 = 0, x² = 4, x = ±2' },
        { question: '📐 [Triangle with angles: 60°, 80°, ?]\n\nWhat is the third angle?', options: ['40°', '50°', '30°', '20°'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Sum of angles = 180°. 60 + 80 + x = 180, x = 40°' },
        { question: '📏 [Cylinder: radius=3cm, height=10cm]\n\nWhat is the volume? (π=22/7)', options: ['282.86 cm³', '90 cm³', '30 cm³', '942.86 cm³'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'V = πr²h = (22/7) × 9 × 10 ≈ 282.86 cm³' },
        { question: '📐 [Parallelogram: base=8cm, height=5cm]\n\nWhat is the area?', options: ['40 cm²', '13 cm²', '26 cm²', '80 cm²'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Area = base × height = 8 × 5 = 40 cm²' },
        { question: '⭕ [Circle with diameter 14cm]\n\nWhat is the radius?', options: ['7 cm', '14 cm', '28 cm', '3.5 cm'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Radius = diameter ÷ 2 = 14 ÷ 2 = 7 cm' },
        { question: '📊 [Linear graph: y = 2x + 3]\n\nWhat is the gradient?', options: ['2', '3', '5', '1'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'In y = mx + c, m is the gradient. Here m = 2' },
        { question: '📐 [Trapezium: parallel sides 6cm, 10cm, height 4cm]\n\nWhat is the area?', options: ['32 cm²', '64 cm²', '24 cm²', '40 cm²'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Area = ½(a+b)h = ½(6+10)×4 = 32 cm²' },
        { question: '📦 [Cuboid: 5cm×4cm×3cm]\n\nWhat is the volume?', options: ['60 cm³', '12 cm³', '20 cm³', '15 cm³'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'V = l × w × h = 5 × 4 × 3 = 60 cm³' },
        { question: '📐 [Angle showing 45°]\n\nWhat type of angle is this?', options: ['Acute', 'Right', 'Obtuse', 'Reflex'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Angles less than 90° are acute' },
        { question: '⭕ [Sector of circle: radius=7cm, angle=90°]\n\nWhat fraction of the circle?', options: ['1/4', '1/2', '1/3', '3/4'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: '90° out of 360° = 90/360 = 1/4' },
        { question: '📊 [Bar graph showing: A=10, B=15, C=20]\n\nWhat is the total?', options: ['45', '35', '50', '40'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: '10 + 15 + 20 = 45' },
        { question: '📐 [Equilateral triangle with side 6cm]\n\nWhat is the perimeter?', options: ['18 cm', '12 cm', '24 cm', '36 cm'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Perimeter = 3 × side = 3 × 6 = 18 cm' },
        { question: '📏 [Cone: radius=3cm, height=4cm]\n\nWhat is the slant height?', options: ['5 cm', '7 cm', '6 cm', '4 cm'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'l² = r² + h² = 9 + 16 = 25, l = 5 cm' }
    ],
    
    biology: [
        { question: '🔬 [Plant cell diagram]\n\nWhich part contains chlorophyll?', options: ['Chloroplast', 'Nucleus', 'Mitochondria', 'Vacuole'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Chloroplasts contain chlorophyll for photosynthesis' },
        { question: '❤️ [Heart diagram showing chambers]\n\nWhich chamber pumps blood to the body?', options: ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Left ventricle pumps oxygenated blood to the body' },
        { question: '🫁 [Digestive system diagram]\n\nWhere does digestion begin?', options: ['Mouth', 'Stomach', 'Small intestine', 'Esophagus'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Digestion starts in the mouth with saliva' },
        { question: '🌸 [Flower diagram]\n\nWhich part produces pollen?', options: ['Stamen', 'Pistil', 'Petal', 'Sepal'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Stamen is the male part that produces pollen' },
        { question: '🧬 [DNA double helix]\n\nWhat shape is DNA?', options: ['Double helix', 'Single strand', 'Circle', 'Triangle'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'DNA has a double helix structure' },
        { question: '🔬 [Cell division diagram showing 4 stages]\n\nWhat process is shown?', options: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Mitosis produces two identical daughter cells' },
        { question: '🫀 [Blood vessel cross-section]\n\nWhich vessel has thick walls?', options: ['Artery', 'Vein', 'Capillary', 'Lymph vessel'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Arteries have thick walls to withstand high pressure' },
        { question: '🌿 [Food chain: Grass→Rabbit→Fox]\n\nWhat is the grass?', options: ['Producer', 'Consumer', 'Decomposer', 'Predator'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Plants are producers - they make their own food' },
        { question: '👁️ [Eye diagram]\n\nWhich part focuses light?', options: ['Lens', 'Retina', 'Pupil', 'Cornea'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'The lens focuses light onto the retina' },
        { question: '🦴 [Skeleton diagram]\n\nWhat protects the brain?', options: ['Skull', 'Ribs', 'Spine', 'Pelvis'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'The skull protects the brain' }
    ],
    
    chemistry: [
        { question: '⚛️ [Atom diagram: nucleus with electrons]\n\nWhat is in the nucleus?', options: ['Protons and neutrons', 'Only electrons', 'Only protons', 'Only neutrons'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Nucleus contains protons and neutrons' },
        { question: '🧪 [Distillation apparatus]\n\nWhat does the condenser do?', options: ['Cools vapor to liquid', 'Heats liquid', 'Filters solution', 'Mixes chemicals'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Condenser cools vapor back to liquid' },
        { question: '⚗️ [Periodic table element box: 6, C, 12]\n\nWhat does 6 represent?', options: ['Atomic number', 'Mass number', 'Neutrons', 'Electrons'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Atomic number = number of protons' },
        { question: '🔗 [Ionic bonding: Na+ and Cl-]\n\nWhat type of bond is shown?', options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Ionic bonds form between ions' },
        { question: '⚛️ [Electron configuration: 2,8,1]\n\nWhich element is this?', options: ['Sodium', 'Chlorine', 'Oxygen', 'Carbon'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Sodium has 11 electrons: 2,8,1' },
        { question: '🧪 [pH scale: 0-14]\n\nWhat pH is neutral?', options: ['7', '0', '14', '1'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'pH 7 is neutral' },
        { question: '⚗️ [Titration setup]\n\nWhat measures the volume added?', options: ['Burette', 'Beaker', 'Flask', 'Pipette'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Burette measures volume of titrant added' },
        { question: '🔗 [Covalent bond: H-H]\n\nWhat is shared?', options: ['Electrons', 'Protons', 'Neutrons', 'Ions'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Covalent bonds share electrons' },
        { question: '⚛️ [Methane structure: CH₄]\n\nHow many bonds does carbon form?', options: ['4', '2', '3', '1'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Carbon forms 4 bonds' },
        { question: '🧪 [Filtration setup]\n\nWhat stays on the filter paper?', options: ['Residue', 'Filtrate', 'Solution', 'Solvent'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Residue (solid) stays on filter paper' }
    ],
    
    physics: [
        { question: '⚡ [Simple circuit: battery, bulb, switch]\n\nWhat provides energy?', options: ['Battery', 'Bulb', 'Switch', 'Wire'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Battery provides electrical energy' },
        { question: '🔍 [Ray diagram: convex lens]\n\nWhat type of image forms?', options: ['Real and inverted', 'Virtual and upright', 'No image', 'Same size'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Convex lens forms real, inverted image' },
        { question: '〰️ [Wave diagram]\n\nWhat is the distance between crests?', options: ['Wavelength', 'Amplitude', 'Frequency', 'Period'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Wavelength is distance between successive crests' },
        { question: '🧲 [Magnet with N and S poles]\n\nOpposite poles do what?', options: ['Attract', 'Repel', 'Nothing', 'Neutralize'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Opposite poles attract' },
        { question: '⚡ [Series circuit with 3 bulbs]\n\nIf one bulb breaks, what happens?', options: ['All go off', 'Others stay on', 'Get brighter', 'Nothing'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'In series, breaking one breaks the circuit' },
        { question: '📐 [Inclined plane with object]\n\nWhich force pulls down?', options: ['Weight', 'Normal force', 'Friction', 'Tension'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Weight (gravity) pulls objects down' },
        { question: '🔌 [Parallel circuit with 2 bulbs]\n\nIf one bulb breaks, what happens?', options: ['Other stays on', 'Both go off', 'Get dimmer', 'Short circuit'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'In parallel, each bulb has its own path' },
        { question: '〰️ [Transverse wave]\n\nWhat is the maximum displacement?', options: ['Amplitude', 'Wavelength', 'Frequency', 'Speed'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Amplitude is maximum displacement from rest' },
        { question: '🪞 [Plane mirror reflection]\n\nAngle of incidence = ?', options: ['Angle of reflection', 'Twice reflection', 'Half reflection', 'Zero'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Law of reflection: angles are equal' },
        { question: '⚡ [Ammeter in circuit]\n\nWhat does it measure?', options: ['Current', 'Voltage', 'Resistance', 'Power'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Ammeter measures electric current' }
    ]
};

diagramQuestions.form4 = {
    mathematics: [
        { question: '📈 [Graph: y = x² with vertex at (0,0)]\n\nWhat is the vertex?', options: ['(0,0)', '(1,1)', '(0,1)', '(1,0)'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Vertex of y = x² is at origin (0,0)' },
        { question: '📐 [Vector diagram: a = 3i + 4j]\n\nWhat is the magnitude?', options: ['5', '7', '12', '1'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: '|a| = √(3² + 4²) = √25 = 5' },
        { question: '📊 [Sine curve: y = sin(x)]\n\nWhat is the maximum value?', options: ['1', '0', '2', '∞'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'sin(x) ranges from -1 to 1, max is 1' },
        { question: '⭕ [Circle: (x-2)² + (y-3)² = 25]\n\nWhat is the center?', options: ['(2,3)', '(-2,-3)', '(5,5)', '(0,0)'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Circle equation: (x-h)² + (y-k)² = r², center is (h,k)' },
        { question: '📈 [Differentiation: tangent to curve]\n\nWhat does dy/dx represent?', options: ['Gradient', 'Area', 'Volume', 'Distance'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'dy/dx is the gradient of the tangent' },
        { question: '📐 [3D coordinate system]\n\nHow many axes?', options: ['3', '2', '4', '1'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: '3D has x, y, and z axes' },
        { question: '📊 [Integration: area under curve]\n\nWhat does ∫f(x)dx represent?', options: ['Area', 'Gradient', 'Maximum', 'Minimum'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Integration finds area under curve' },
        { question: '📐 [Triangle with sides 5, 12, 13]\n\nWhat type of triangle?', options: ['Right-angled', 'Equilateral', 'Isosceles', 'Scalene'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: '5² + 12² = 13², so it\'s right-angled' },
        { question: '⭕ [Sector: radius=10cm, angle=60°]\n\nWhat is the arc length? (π=3.14)', options: ['10.47 cm', '20 cm', '5 cm', '15 cm'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Arc = (θ/360) × 2πr = (60/360) × 2π(10) ≈ 10.47' },
        { question: '📈 [Exponential graph: y = 2^x]\n\nWhat happens as x increases?', options: ['Increases rapidly', 'Decreases', 'Stays constant', 'Oscillates'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Exponential functions grow rapidly' }
    ],
    
    biology: [
        { question: '🧬 [Mitosis stages diagram]\n\nIn which stage do chromosomes align?', options: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Chromosomes align at equator in metaphase' },
        { question: '🧬 [DNA replication diagram]\n\nWhat enzyme unzips DNA?', options: ['Helicase', 'Polymerase', 'Ligase', 'Primase'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Helicase unwinds the DNA double helix' },
        { question: '🌿 [Photosynthesis diagram]\n\nWhere does light reaction occur?', options: ['Thylakoid', 'Stroma', 'Nucleus', 'Mitochondria'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Light reactions occur in thylakoid membranes' },
        { question: '❤️ [Circulatory system]\n\nWhich vessel carries blood from heart to lungs?', options: ['Pulmonary artery', 'Aorta', 'Vena cava', 'Pulmonary vein'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Pulmonary artery carries deoxygenated blood to lungs' },
        { question: '🧬 [Punnett square: Aa × Aa]\n\nWhat ratio of dominant phenotype?', options: ['3:1', '1:1', '2:1', '4:0'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'AA, Aa, Aa show dominant; aa shows recessive = 3:1' },
        { question: '🫘 [Kidney nephron]\n\nWhere does filtration occur?', options: ['Glomerulus', 'Loop of Henle', 'Collecting duct', 'Ureter'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Blood filtration occurs in glomerulus' },
        { question: '🧠 [Brain diagram]\n\nWhich part controls balance?', options: ['Cerebellum', 'Cerebrum', 'Medulla', 'Hypothalamus'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Cerebellum coordinates balance and movement' },
        { question: '🌿 [Nitrogen cycle]\n\nWhat converts N₂ to NH₃?', options: ['Nitrogen fixation', 'Nitrification', 'Denitrification', 'Assimilation'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Nitrogen fixation converts N₂ to ammonia' },
        { question: '🔬 [Cell membrane]\n\nWhat is the structure called?', options: ['Phospholipid bilayer', 'Protein layer', 'Carbohydrate layer', 'Lipid monolayer'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Cell membrane is a phospholipid bilayer' },
        { question: '🧬 [Meiosis diagram]\n\nHow many daughter cells produced?', options: ['4', '2', '8', '1'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Meiosis produces 4 haploid cells' }
    ],
    
    chemistry: [
        { question: '⚛️ [Electrochemical cell]\n\nWhere does oxidation occur?', options: ['Anode', 'Cathode', 'Salt bridge', 'Electrolyte'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Oxidation occurs at the anode' },
        { question: '⚗️ [Organic molecule: benzene ring]\n\nHow many carbon atoms?', options: ['6', '5', '7', '8'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Benzene has 6 carbon atoms in a ring' },
        { question: '🔗 [Molecular orbital diagram]\n\nWhat type of bond is strongest?', options: ['Triple bond', 'Double bond', 'Single bond', 'Hydrogen bond'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Triple bonds are strongest covalent bonds' },
        { question: '⚛️ [Energy level diagram]\n\nWhat is the lowest energy level?', options: ['Ground state', 'Excited state', 'Ionized state', 'Transition state'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Ground state is the lowest energy level' },
        { question: '🧪 [Titration curve]\n\nWhat is the equivalence point?', options: ['Where acid = base', 'Start of titration', 'End of titration', 'pH = 7'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Equivalence point: moles of acid = moles of base' },
        { question: '⚗️ [Alkane structure: CH₃-CH₂-CH₃]\n\nWhat is this compound?', options: ['Propane', 'Ethane', 'Butane', 'Methane'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Propane has 3 carbon atoms' },
        { question: '⚛️ [Electron dot structure: H₂O]\n\nHow many lone pairs on oxygen?', options: ['2', '1', '3', '0'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Oxygen in water has 2 lone pairs' },
        { question: '🔗 [Hydrogen bonding diagram]\n\nWhat causes hydrogen bonding?', options: ['Electronegativity difference', 'Ionic attraction', 'Metallic bonding', 'Van der Waals'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Hydrogen bonds form due to electronegativity' },
        { question: '⚗️ [Reaction mechanism]\n\nWhat is the intermediate?', options: ['Temporary species', 'Final product', 'Reactant', 'Catalyst'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Intermediate forms temporarily during reaction' },
        { question: '⚛️ [Periodic table group]\n\nWhat are Group 1 elements called?', options: ['Alkali metals', 'Halogens', 'Noble gases', 'Transition metals'], correct: 0, type: 'diagram', difficulty: 'easy', explanation: 'Group 1 elements are alkali metals' }
    ],
    
    physics: [
        { question: '🔌 [Transformer diagram]\n\nWhat does it change?', options: ['Voltage', 'Current only', 'Resistance', 'Power'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Transformers change voltage levels' },
        { question: '🌈 [EM spectrum]\n\nWhich has highest frequency?', options: ['Gamma rays', 'Radio waves', 'Visible light', 'Microwaves'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Gamma rays have highest frequency' },
        { question: '⚡ [AC generator]\n\nWhat produces the current?', options: ['Rotating coil in magnetic field', 'Battery', 'Capacitor', 'Resistor'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'AC generator uses electromagnetic induction' },
        { question: '☢️ [Nuclear decay]\n\nWhat is alpha particle?', options: ['Helium nucleus', 'Electron', 'Photon', 'Neutron'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Alpha particle is a helium nucleus (2p, 2n)' },
        { question: '〰️ [Standing wave]\n\nWhat are the stationary points?', options: ['Nodes', 'Antinodes', 'Crests', 'Troughs'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Nodes are points of zero displacement' },
        { question: '⚡ [Photoelectric effect]\n\nWhat is emitted?', options: ['Electrons', 'Protons', 'Neutrons', 'Photons'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Light causes emission of electrons' },
        { question: '🔍 [Lens formula diagram]\n\nWhat is focal length?', options: ['Distance from lens to focus', 'Distance to object', 'Distance to image', 'Lens thickness'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Focal length is distance from lens to focal point' },
        { question: '⚡ [RLC circuit]\n\nWhat is resonance?', options: ['XL = XC', 'R = 0', 'V = 0', 'I = 0'], correct: 0, type: 'diagram', difficulty: 'hard', explanation: 'Resonance occurs when inductive and capacitive reactances are equal' },
        { question: '🎯 [Projectile motion]\n\nWhat is the path shape?', options: ['Parabola', 'Straight line', 'Circle', 'Ellipse'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Projectiles follow parabolic paths' },
        { question: '⚡ [Cathode ray tube]\n\nWhat are cathode rays?', options: ['Electrons', 'Protons', 'Photons', 'Neutrons'], correct: 0, type: 'diagram', difficulty: 'medium', explanation: 'Cathode rays are streams of electrons' }
    ]
};
