import re
import os

files = [
    'mathQuestions_primary.js',
    'mathQuestions_junior.js',
    'mathQuestions_senior.js',
    'englishQuestions_primary.js',
    'englishQuestions_junior.js',
    'englishQuestions_senior.js',
    'englishQuestions_form.js',
    'englishQuestions_pp.js',
    'scienceQuestions_primary.js',
    'scienceQuestions_junior.js',
    'kiswahiliQuestions_primary.js',
    'socialStudiesQuestions_primary.js'
]

# Use the directory where the script is located
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

for fname in files:
    if not os.path.exists(fname):
        continue
    
    with open(fname, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    modified = False
    new_lines = []
    
    for line in lines:
        # Only process lines with question objects
        if 'question:' in line and 'options:' in line and 'correct:' in line:
            # Check if type field already exists
            if ", type:" not in line and "type: '" not in line:
                # Add type: 'multiple-choice' before the closing brace
                line = line.rstrip()
                if line.endswith('},') or line.endswith('}'):
                    line = line.replace(' },', ", type: 'multiple-choice' },")
                    line = line.replace(' }', ", type: 'multiple-choice' }")
                    modified = True
                line += '\n'
        
        new_lines.append(line)
    
    if modified:
        with open(fname, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)
        print(f'✓ {fname}')
    else:
        if 'multiple-choice' in ''.join(new_lines):
            print(f'- {fname} (already has types)')
        else:
            print(f'? {fname} (check manually)')
