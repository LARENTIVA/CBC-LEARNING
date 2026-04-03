// Helper script to add topic fields to questions
// This demonstrates the topic organization structure

// Topic mapping for Form 3 Mathematics
const form3MathTopics = {
    'Pythagoras Theorem': ['pythagoras', 'hypotenuse', 'right triangle', 'theorem'],
    'Circle Properties': ['circle', 'radius', 'diameter', 'circumference', 'area of.*circle'],
    'Rectangle & Quadrilaterals': ['rectangle', 'perimeter', 'area of.*rectangle', 'quadrilateral'],
    'Coordinate Geometry': ['coordinates', 'point', 'graph', 'gradient', 'slope'],
    'Triangles': ['triangle', 'area of.*triangle'],
    '3D Shapes': ['volume', 'surface area', 'cylinder', 'cone', 'sphere']
};

// Topic mapping for Form 3 Biology
const form3BiologyTopics = {
    'Cell Structure': ['cell', 'organelle', 'plant cell', 'animal cell'],
    'Cell Organelles': ['nucleus', 'mitochondria', 'chloroplast', 'vacuole', 'membrane', 'cytoplasm'],
    'Photosynthesis': ['photosynthesis', 'chlorophyll', 'green'],
    'Cell Functions': ['control center', 'powerhouse', 'energy', 'DNA']
};

// Topic mapping for Form 3 Chemistry
const form3ChemistryTopics = {
    'Atomic Structure': ['atom', 'nucleus', 'proton', 'neutron', 'electron'],
    'Electron Configuration': ['electron', 'shell', 'valence', 'configuration'],
    'Periodic Table': ['atomic number', 'mass number', 'element'],
    'Atomic Particles': ['particles', 'charge', 'neutral']
};

// Topic mapping for Form 3 Physics
const form3PhysicsTopics = {
    'Electric Circuits': ['circuit', 'series', 'parallel'],
    'Circuit Components': ['battery', 'bulb', 'switch', 'wire'],
    'Current & Voltage': ['current', 'voltage', 'flow'],
    'Resistance': ['resistance', 'resistor'],
    'Energy': ['energy', 'electrical', 'light', 'heat']
};

// Function to assign topic based on question text
function assignTopic(question, topicMap) {
    const questionText = question.question.toLowerCase();
    
    for (const [topic, keywords] of Object.entries(topicMap)) {
        for (const keyword of keywords) {
            const regex = new RegExp(keyword, 'i');
            if (regex.test(questionText)) {
                return topic;
            }
        }
    }
    
    return 'General'; // Default topic
}

// Example usage:
// const question = { question: 'Using Pythagoras theorem...' };
// const topic = assignTopic(question, form3MathTopics);
// question.topic = topic;

console.log('Topic assignment helper loaded');
console.log('Use assignTopic(question, topicMap) to add topics to questions');
