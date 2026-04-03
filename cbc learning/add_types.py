#!/usr/bin/env python3
import os
import re

files_to_update = [
    'mathQuestions_primary.js', 'englishQuestions_primary.js', 
    'englishQuestions_junior.js', 'englishQuestions_senior.js', 
    'englishQuestions_form.js', 'mathQuestions_junior.js', 
    'mathQuestions_senior.js', 'scienceQuestions_primary.js', 
    'scienceQuestions_junior.js', 'kiswahiliQuestions_primary.js', 
    'socialStudiesQuestions_primary.js'
]

# Use the directory where the script is located
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

for filename in files_to_update:
    if not os.path.exists(filename):
        print(f'✗ {filename} - NOT FOUND')
        continue
    
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if already has type fields
    if "type: 'multiple-choice'" in content or 'type:' in content:
        print(f'- {filename} - Already has type field')
        continue
    
    # Replace pattern: { question: "...", options: [...], correct: N }
    # With: { question: "...", options: [...], correct: N, type: 'multiple-choice' }
    pattern = r'(correct:\s*\d+)\s*([,\}])'
    replacement = r"\1, type: 'multiple-choice'\2"
    
    updated = re.sub(pattern, replacement, content)
    
    if updated != content:
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(updated)
        count = len(re.findall(pattern, content))
        print(f'✓ {filename} - Added type to {count} questions')
    else:
        print(f'- {filename} - No pattern match found')

print('\nDone!')
