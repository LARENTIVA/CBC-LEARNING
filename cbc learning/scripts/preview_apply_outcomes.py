#!/usr/bin/env python3
"""
Preview applying extracted KICD learning outcomes to the app.

What it does:
 - Reads `kicd_learning_outcomes.json` produced by the extractor.
 - Heuristically maps each extracted outcome to a grade (from filename) and subject (by keyword matching).
 - Writes `scripts/outcomes_preview.json` with a proposed mapping: { grade: { subject: outcome } }.
 - Writes `scripts/suggested_patch.txt` containing a safe code snippet and instructions to load/use the outcomes in `app.js`.

Usage:
  - Ensure `kicd_learning_outcomes.json` is in the project root (run the extractor first).
  - Run: `python scripts/preview_apply_outcomes.py`

This is a preview step only — it will not modify `app.js` or other code directly.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IN_FILE = ROOT / 'kicd_learning_outcomes.json'
OUT_PREVIEW = Path(__file__).resolve().parent / 'outcomes_preview.json'
OUT_SUGGEST = Path(__file__).resolve().parent / 'suggested_patch.txt'

SUBJECT_KEYWORDS = {
    'mathematics': ['math', 'mathematics', 'algebra', 'geometry', 'arithmetic', 'calculus', 'numbers', 'statistics'],
    'english': ['english', 'literacy', 'reading', 'writing', 'composition'],
    'kiswahili': ['kiswahili', 'swahili'],
    'science': ['science', 'integrated science', 'investigation'],
    'biology': ['biology', 'living', 'cells', 'organisms', 'plant', 'animal'],
    'chemistry': ['chemistry', 'chemical', 'reaction', 'atom', 'molecule'],
    'physics': ['physics', 'force', 'energy', 'wave', 'mechanics'],
    'history': ['history', 'past', 'colonial', 'mau mau', 'independence'],
    'geography': ['geography', 'map', 'climate', 'erosion', 'rivers'],
    'computer': ['computer', 'ict', 'digital', 'programming', 'html', 'cpu'],
    'business': ['business', 'profit', 'budget', 'market', 'enterprise', 'entrepreneur'],
    'agriculture': ['agriculture', 'crop', 'farming', 'soil', 'irrigation'],
    'health': ['health', 'hygiene', 'nutrition', 'disease'],
    'hygiene': ['hygiene', 'wash', 'sanitation'],
    'lifeskills': ['life skills', 'lifeskill', 'values', 'citizen', 'responsibility'],
    'creative': ['art', 'music', 'dance', 'creative', 'drama'],
    'religious': ['religion', 'religious', 'values', 'faith']
}


def infer_grade_from_filename(fname: str):
    lower = fname.lower()
    if 'pp1' in lower or 'pre-primary 1' in lower or 'preprimary1' in lower:
        return 'pp1'
    if 'pp2' in lower or 'pre-primary 2' in lower or 'preprimary2' in lower:
        return 'pp2'
    m = re.search(r'grade[_\- ]*(\d{1,2})', lower)
    if m:
        return f'grade{int(m.group(1))}'
    # fallback: search for 'grade' + number words
    for n in range(1,13):
        if f'grade {n}' in lower or f'grade{n}' in lower:
            return f'grade{n}'
    return None


def find_subject_for_outcome(outcome_text: str):
    lower = outcome_text.lower()
    for subj, keys in SUBJECT_KEYWORDS.items():
        for k in keys:
            if k in lower:
                return subj
    return None


def main():
    if not IN_FILE.exists():
        print('No', IN_FILE.name, 'found in project root. Run the extractor first and place the file here.')
        return

    data = json.load(open(IN_FILE, 'r', encoding='utf-8'))
    preview = {}

    for fname, info in data.items():
        outcomes = info.get('found_outcomes') or []
        grade = infer_grade_from_filename(fname)
        if not grade:
            # try to inspect the first outcome text for grade mentions
            textblob = ' '.join(outcomes[:2]).lower()
            gm = re.search(r'grade\s*(\d{1,2})', textblob)
            if gm:
                grade = f'grade{int(gm.group(1))}'

        if not grade:
            grade = 'unknown'

        preview.setdefault(grade, {})

        for out in outcomes:
            subj = find_subject_for_outcome(out)
            if subj:
                # if subject not already assigned for this grade, set it
                if subj not in preview[grade]:
                    preview[grade][subj] = out.strip()

    # Save preview JSON
    with open(OUT_PREVIEW, 'w', encoding='utf-8') as f:
        json.dump(preview, f, ensure_ascii=False, indent=2)

    # Create suggested patch file with instructions/snippet
    snippet = '''
// Suggested integration (add near top of app.js, before using getLearningOutcomeFor):
fetch('kicd_learning_outcomes.json')
  .then(r => r.json())
  .then(data => { window.kicd_learning_outcomes = data; })
  .catch(() => { window.kicd_learning_outcomes = {}; });

// Then modify getLearningOutcomeFor to first check for detailed mapping:
function getLearningOutcomeFor(gradeKey, subject) {
  const gradeMap = (window.kicd_learning_outcomes && window.kicd_learning_outcomes[gradeKey]) || {};
  if (gradeMap && gradeMap[subject]) return gradeMap[subject];
  // fallback to existing pragmatic mappings...
  // (keep the existing function body here)
}

// The file `scripts/outcomes_preview.json` contains a suggested mapping you can review.
'''

    with open(OUT_SUGGEST, 'w', encoding='utf-8') as f:
        f.write('Preview generated from ' + IN_FILE.name + '\n\n')
        f.write('Proposed grade→subject mappings are in `scripts/outcomes_preview.json`\n\n')
        f.write(snippet)

    print('Preview written to', OUT_PREVIEW)
    print('Suggested integration snippet written to', OUT_SUGGEST)


if __name__ == '__main__':
    main()
