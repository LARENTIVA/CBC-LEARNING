// Professional Diagram Renderer for Quiz Questions
// Creates actual visual diagrams using SVG

const DiagramRenderer = {
    // Render diagram based on type
    render: function(diagramType, data) {
        const container = document.createElement('div');
        container.className = 'diagram-container';
        container.style.cssText = `
            width: 100%;
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        `;
        
        let svg = '';
        
        switch(diagramType) {
            case 'triangle':
                svg = this.drawTriangle(data);
                break;
            case 'circle':
                svg = this.drawCircle(data);
                break;
            case 'rectangle':
                svg = this.drawRectangle(data);
                break;
            case 'graph':
                svg = this.drawGraph(data);
                break;
            case 'cell':
                svg = this.drawCell(data);
                break;
            case 'heart':
                svg = this.drawHeart(data);
                break;
            case 'circuit':
                svg = this.drawCircuit(data);
                break;
            case 'atom':
                svg = this.drawAtom(data);
                break;
            default:
                svg = this.drawPlaceholder(data);
        }
        
        container.innerHTML = svg;
        return container;
    },
    
    // Draw triangle with labels
    drawTriangle: function(data) {
        const { a = 3, b = 4, c = 5, showLabels = true } = data;
        return `
            <svg viewBox="0 0 400 300" style="width: 100%; height: auto;">
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
                    </marker>
                </defs>
                
                <!-- Triangle -->
                <polygon points="50,250 350,250 200,50" 
                    fill="#e3f2fd" stroke="#1976d2" stroke-width="3"/>
                
                <!-- Right angle marker -->
                <rect x="45" y="235" width="15" height="15" 
                    fill="none" stroke="#1976d2" stroke-width="2"/>
                
                <!-- Labels -->
                ${showLabels ? `
                    <text x="200" y="30" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">A</text>
                    <text x="30" y="270" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">B</text>
                    <text x="370" y="270" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">C</text>
                    
                    <!-- Side lengths -->
                    <text x="120" y="160" font-size="20" fill="#d32f2f">a = ${a}cm</text>
                    <text x="260" y="160" font-size="20" fill="#d32f2f">b = ${b}cm</text>
                    <text x="200" y="280" font-size="20" fill="#d32f2f">c = ${c}cm</text>
                ` : ''}
            </svg>
        `;
    },
    
    // Draw circle with radius/diameter
    drawCircle: function(data) {
        const { radius = 7, showRadius = true, showDiameter = false } = data;
        return `
            <svg viewBox="0 0 400 400" style="width: 100%; height: auto;">
                <!-- Circle -->
                <circle cx="200" cy="200" r="${radius * 10}" 
                    fill="#fff3e0" stroke="#f57c00" stroke-width="3"/>
                
                <!-- Center point -->
                <circle cx="200" cy="200" r="5" fill="#d32f2f"/>
                <text x="210" y="205" font-size="18" fill="#333">O</text>
                
                ${showRadius ? `
                    <!-- Radius line -->
                    <line x1="200" y1="200" x2="${200 + radius * 10}" y2="200" 
                        stroke="#1976d2" stroke-width="2"/>
                    <text x="${200 + radius * 5}" y="190" font-size="20" fill="#1976d2" font-weight="bold">
                        r = ${radius}cm
                    </text>
                ` : ''}
                
                ${showDiameter ? `
                    <!-- Diameter line -->
                    <line x1="${200 - radius * 10}" y1="200" x2="${200 + radius * 10}" y2="200" 
                        stroke="#388e3c" stroke-width="2" stroke-dasharray="5,5"/>
                    <text x="200" y="230" text-anchor="middle" font-size="20" fill="#388e3c" font-weight="bold">
                        d = ${radius * 2}cm
                    </text>
                ` : ''}
                
                <!-- Labels -->
                <text x="200" y="30" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">
                    Circle
                </text>
            </svg>
        `;
    },
    
    // Draw rectangle with dimensions
    drawRectangle: function(data) {
        const { length = 8, width = 5 } = data;
        const scale = 20;
        return `
            <svg viewBox="0 0 400 300" style="width: 100%; height: auto;">
                <!-- Rectangle -->
                <rect x="${200 - length * scale / 2}" y="${150 - width * scale / 2}" 
                    width="${length * scale}" height="${width * scale}"
                    fill="#e8f5e9" stroke="#388e3c" stroke-width="3"/>
                
                <!-- Dimension lines -->
                <line x1="${200 - length * scale / 2}" y1="${150 + width * scale / 2 + 20}" 
                    x2="${200 + length * scale / 2}" y2="${150 + width * scale / 2 + 20}"
                    stroke="#d32f2f" stroke-width="2" marker-start="url(#arrowhead)" marker-end="url(#arrowhead)"/>
                <text x="200" y="${150 + width * scale / 2 + 40}" text-anchor="middle" 
                    font-size="20" fill="#d32f2f" font-weight="bold">
                    Length = ${length}cm
                </text>
                
                <line x1="${200 + length * scale / 2 + 20}" y1="${150 - width * scale / 2}" 
                    x2="${200 + length * scale / 2 + 20}" y2="${150 + width * scale / 2}"
                    stroke="#1976d2" stroke-width="2" marker-start="url(#arrowhead)" marker-end="url(#arrowhead)"/>
                <text x="${200 + length * scale / 2 + 35}" y="150" 
                    font-size="20" fill="#1976d2" font-weight="bold" writing-mode="tb">
                    Width = ${width}cm
                </text>
                
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="5" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
                    </marker>
                </defs>
            </svg>
        `;
    },
    
    // Draw coordinate graph
    drawGraph: function(data) {
        const { points = [{x: 2, y: 3, label: 'A'}], showGrid = true } = data;
        return `
            <svg viewBox="0 0 400 400" style="width: 100%; height: auto;">
                <!-- Grid -->
                ${showGrid ? `
                    ${Array.from({length: 9}, (_, i) => `
                        <line x1="${50 + i * 35}" y1="50" x2="${50 + i * 35}" y2="350" 
                            stroke="#e0e0e0" stroke-width="1"/>
                        <line x1="50" y1="${50 + i * 35}" x2="350" y2="${50 + i * 35}" 
                            stroke="#e0e0e0" stroke-width="1"/>
                    `).join('')}
                ` : ''}
                
                <!-- Axes -->
                <line x1="50" y1="200" x2="350" y2="200" stroke="#333" stroke-width="2"/>
                <line x1="200" y1="50" x2="200" y2="350" stroke="#333" stroke-width="2"/>
                
                <!-- Axis labels -->
                <text x="370" y="205" font-size="18" font-weight="bold">x</text>
                <text x="205" y="40" font-size="18" font-weight="bold">y</text>
                
                <!-- Origin -->
                <text x="185" y="220" font-size="16">0</text>
                
                <!-- Scale markers -->
                ${Array.from({length: 5}, (_, i) => `
                    <text x="${200 + (i + 1) * 35}" y="220" font-size="14" text-anchor="middle">${i + 1}</text>
                    <text x="${200 - (i + 1) * 35}" y="220" font-size="14" text-anchor="middle">${-(i + 1)}</text>
                    <text x="185" y="${200 - (i + 1) * 35 + 5}" font-size="14" text-anchor="end">${i + 1}</text>
                    <text x="185" y="${200 + (i + 1) * 35 + 5}" font-size="14" text-anchor="end">${-(i + 1)}</text>
                `).join('')}
                
                <!-- Points -->
                ${points.map(p => `
                    <circle cx="${200 + p.x * 35}" cy="${200 - p.y * 35}" r="6" fill="#d32f2f"/>
                    <text x="${200 + p.x * 35 + 10}" y="${200 - p.y * 35 - 10}" 
                        font-size="18" font-weight="bold" fill="#d32f2f">
                        ${p.label}(${p.x},${p.y})
                    </text>
                `).join('')}
            </svg>
        `;
    },
    
    // Draw plant/animal cell
    drawCell: function(data) {
        const { type = 'plant' } = data;
        if (type === 'plant') {
            return `
                <svg viewBox="0 0 400 300" style="width: 100%; height: auto;">
                    <!-- Cell wall -->
                    <rect x="50" y="50" width="300" height="200" 
                        fill="#c8e6c9" stroke="#2e7d32" stroke-width="4" rx="10"/>
                    
                    <!-- Cell membrane -->
                    <rect x="60" y="60" width="280" height="180" 
                        fill="#e8f5e9" stroke="#388e3c" stroke-width="2" rx="8"/>
                    
                    <!-- Nucleus -->
                    <circle cx="200" cy="150" r="40" fill="#bbdefb" stroke="#1976d2" stroke-width="3"/>
                    <text x="200" y="155" text-anchor="middle" font-size="14" font-weight="bold">Nucleus</text>
                    
                    <!-- Chloroplasts -->
                    <ellipse cx="120" cy="100" rx="20" ry="12" fill="#81c784" stroke="#2e7d32" stroke-width="2"/>
                    <ellipse cx="280" cy="120" rx="20" ry="12" fill="#81c784" stroke="#2e7d32" stroke-width="2"/>
                    <ellipse cx="150" cy="200" rx="20" ry="12" fill="#81c784" stroke="#2e7d32" stroke-width="2"/>
                    <text x="120" y="130" text-anchor="middle" font-size="12">Chloroplast</text>
                    
                    <!-- Vacuole -->
                    <ellipse cx="280" cy="180" rx="50" ry="40" fill="#fff9c4" stroke="#f57f17" stroke-width="2"/>
                    <text x="280" y="185" text-anchor="middle" font-size="12">Vacuole</text>
                    
                    <!-- Mitochondria -->
                    <ellipse cx="120" cy="180" rx="15" ry="8" fill="#ffccbc" stroke="#d84315" stroke-width="2"/>
                    <text x="120" y="210" text-anchor="middle" font-size="11">Mitochondria</text>
                    
                    <!-- Title -->
                    <text x="200" y="30" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">
                        Plant Cell
                    </text>
                </svg>
            `;
        }
    },
    
    // Draw simple circuit
    drawCircuit: function(data) {
        const { type = 'series' } = data;
        return `
            <svg viewBox="0 0 400 300" style="width: 100%; height: auto;">
                <!-- Battery -->
                <line x1="50" y1="150" x2="80" y2="150" stroke="#333" stroke-width="3"/>
                <line x1="80" y1="130" x2="80" y2="170" stroke="#333" stroke-width="4"/>
                <line x1="90" y1="140" x2="90" y2="160" stroke="#333" stroke-width="4"/>
                <text x="70" y="120" font-size="14" font-weight="bold">Battery</text>
                
                <!-- Wire -->
                <line x1="90" y1="150" x2="150" y2="150" stroke="#333" stroke-width="3"/>
                
                <!-- Bulb -->
                <circle cx="200" cy="150" r="30" fill="#fff9c4" stroke="#f57f17" stroke-width="3"/>
                <text x="200" y="155" text-anchor="middle" font-size="14" font-weight="bold">💡</text>
                <text x="200" y="200" text-anchor="middle" font-size="14">Bulb</text>
                
                <!-- Wire -->
                <line x1="230" y1="150" x2="290" y2="150" stroke="#333" stroke-width="3"/>
                
                <!-- Switch -->
                <line x1="290" y1="150" x2="310" y2="130" stroke="#333" stroke-width="3"/>
                <circle cx="290" cy="150" r="4" fill="#333"/>
                <circle cx="310" cy="130" r="4" fill="#333"/>
                <text x="300" y="120" font-size="14" font-weight="bold">Switch</text>
                
                <!-- Wire back -->
                <line x1="310" y1="130" x2="350" y2="130" stroke="#333" stroke-width="3"/>
                <line x1="350" y1="130" x2="350" y2="150" stroke="#333" stroke-width="3"/>
                <line x1="350" y1="150" x2="50" y2="150" stroke="#333" stroke-width="3"/>
                
                <!-- Title -->
                <text x="200" y="30" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">
                    Simple Circuit
                </text>
            </svg>
        `;
    },
    
    // Draw atom
    drawAtom: function(data) {
        const { protons = 6, neutrons = 6, electrons = 6 } = data;
        return `
            <svg viewBox="0 0 400 400" style="width: 100%; height: auto;">
                <!-- Nucleus -->
                <circle cx="200" cy="200" r="40" fill="#ffccbc" stroke="#d84315" stroke-width="3"/>
                <text x="200" y="195" text-anchor="middle" font-size="14" font-weight="bold">
                    ${protons}p
                </text>
                <text x="200" y="210" text-anchor="middle" font-size="14" font-weight="bold">
                    ${neutrons}n
                </text>
                
                <!-- Electron shells -->
                <circle cx="200" cy="200" r="80" fill="none" stroke="#1976d2" stroke-width="2" stroke-dasharray="5,5"/>
                <circle cx="200" cy="200" r="120" fill="none" stroke="#1976d2" stroke-width="2" stroke-dasharray="5,5"/>
                
                <!-- Electrons -->
                ${Array.from({length: Math.min(electrons, 2)}, (_, i) => `
                    <circle cx="${200 + 80 * Math.cos(i * Math.PI)}" 
                        cy="${200 + 80 * Math.sin(i * Math.PI)}" 
                        r="8" fill="#2196f3" stroke="#0d47a1" stroke-width="2"/>
                `).join('')}
                
                ${Array.from({length: Math.max(0, electrons - 2)}, (_, i) => `
                    <circle cx="${200 + 120 * Math.cos(i * Math.PI / 2)}" 
                        cy="${200 + 120 * Math.sin(i * Math.PI / 2)}" 
                        r="8" fill="#2196f3" stroke="#0d47a1" stroke-width="2"/>
                `).join('')}
                
                <!-- Labels -->
                <text x="200" y="30" text-anchor="middle" font-size="24" font-weight="bold" fill="#333">
                    Atom Structure
                </text>
                <text x="200" y="360" text-anchor="middle" font-size="16" fill="#666">
                    Protons: ${protons} | Neutrons: ${neutrons} | Electrons: ${electrons}
                </text>
            </svg>
        `;
    },
    
    // Placeholder for unsupported types
    drawPlaceholder: function(data) {
        return `
            <svg viewBox="0 0 400 300" style="width: 100%; height: auto;">
                <rect width="400" height="300" fill="#f5f5f5"/>
                <text x="200" y="150" text-anchor="middle" font-size="24" fill="#666">
                    Diagram: ${data.description || 'Visual representation'}
                </text>
            </svg>
        `;
    }
};
