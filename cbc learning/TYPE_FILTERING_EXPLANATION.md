# Question Type Filtering System

## Overview
The quiz system now strictly enforces question type filtering. When a user selects a specific question type (diagram, multiple-choice, essay, calculation), ONLY questions of that type will be shown.

## How It Works

### 1. Question Type Field
Each question object has an optional `type` field:
```javascript
{ 
  question: "...", 
  options: [...], 
  correct: N,
  type: 'diagram'  // or 'multiple-choice', 'essay', 'calculation'
}
```

### 2. Default Behavior
If a question object **does NOT have a `type` field**, it defaults to `'multiple-choice'`:
```javascript
const qType = q.type || 'multiple-choice';  // Line 2127 in app.js
```

### 3. Filtering Logic (app.js, lines 2090-2102)

When `startQuiz()` runs:

```javascript
// BEFORE passing to getRandomQuestions()
let typeFilteredQuestions = allQuestions;
if (questionType && questionType !== 'all') {
    typeFilteredQuestions = allQuestions.filter(q => {
        const qType = q.type || 'multiple-choice';
        return qType === questionType;  // STRICT filtering
    });
    
    if (typeFilteredQuestions.length === 0) {
        console.warn(`No ${questionType} questions found...`);
        typeFilteredQuestions = allQuestions;  // Fallback only if zero questions
    }
}
```

### 4. Question Type Options

The quiz settings allow users to select:
- **All Types** (no filtering)
- **Multiple Choice** (questions without type field, or type: 'multiple-choice')
- **Diagram-based** (type: 'diagram' only)
- **Calculations** (type: 'calculation')
- **Essay Questions** (type: 'essay')

## What Questions Have What Types?

### type: 'diagram'
- visualDiagramQuestions.js (mathematics, chemistry, physics, biology diagrams)
- additionalDiagramQuestions.js (advanced diagrams)
- All have `diagramData` field for SVG rendering

### type: 'multiple-choice' (Default)
- englishQuestions_*.js
- mathQuestions_*.js  
- scienceQuestions_*.js
- kiswahiliQuestions_*.js
- socialStudiesQuestions_*.js
- All MCQs without explicit type default to this

### type: 'essay' / type: 'calculation'
Currently limited; would need to be added to specific question files if essay/calculation questions exist

## Rendering

### For Diagram Questions
Uses DiagramRenderer.render() to create SVG visualizations
- Renders triangle, circle, rectangle, graph, cell, heart, circuit, atom types
- Each diagram type has specific data structure

### For Multiple-Choice Questions
Standard HTML buttons for options

## Subject-Grade Coverage

Note: Not all subjects have all question types for all grades.

**Example:**
- Pre-Primary (PP1-PP2): Mainly multiple-choice MCQs (no essays)
- Primary (Grade 1-6): Multiple-choice MCQs + some diagram questions for math/science
- Junior Secondary (Grade 7-9): MCQs + diagrams (especially math, science)
- Senior Secondary (Grade 10-12): Full variety including diagrams

## If No Questions of Selected Type Exist

User gets warning in browser console and quiz shows ALL available questions (fallback).

This prevents empty quizzes but warns developers/testers of coverage gaps.

---

## Changes Made

1. **app.js - startQuiz()** (lines 2090-2102): Added type filtering BEFORE selection
2. **app.js - getRandomQuestions()** (lines 2118-2130): Updated to handle default type
3. **index.html**: Reordered scripts so data loads before diagramRenderer
4. **visualDiagramQuestions.js**: Already has type: 'diagram' on all diagram questions
5. **MCQ files**: Default to type: 'multiple-choice' if not specified

