#!/usr/bin/env python3
"""
Normalize and rename KICD PDF files placed in `kicd_pdfs/`.

Behavior:
 - Scans filenames for grade indicators (e.g., 'grade 7', 'Grade7', 'pp1', 'pre-primary 2').
 - If filename match fails, extracts the first page text (requires pdfplumber) and searches for grade strings.
 - Renames files to a safe standardized pattern: `kicd-<gradekey>.pdf` where <gradekey> is one of
   `pp1`, `pp2`, `grade1`..`grade12` or `other-<originalname>` for unknowns.
 - Avoids overwriting existing files; if conflict appends `_1`, `_2`, etc.
 - Writes a mapping file `kicd_pdfs/rename_map.json` with old->new names.

Usage:
  - Place PDFs into `kicd_pdfs/` and run this script from the project root.
  - Requires the same environment used for `extract_kicd_outcomes.py`.

"""
from pathlib import Path
import re
import json
import sys

try:
    import pdfplumber
except Exception:
    print('pdfplumber is required. Install using `pip install -r requirements.txt`')
    raise


PDF_DIR = Path(__file__).resolve().parents[1] / 'kicd_pdfs'
PDF_DIR.mkdir(exist_ok=True)

GRADE_PATTERNS = [
    (re.compile(r'pp\s*1|pre[\- ]?primary\s*1|preprimary\s*1', re.I), 'pp1'),
    (re.compile(r'pp\s*2|pre[\- ]?primary\s*2|preprimary\s*2', re.I), 'pp2'),
]

for n in range(1, 13):
    # match 'grade 1', 'grade1', 'grade-one', 'grade_1'
    GRADE_PATTERNS.append((re.compile(rf'grade[\-_ ]*{n}\b|grade[\-_ ]*{n:02d}\b|\b{n}\b grade', re.I), f'grade{n}'))


def find_grade_in_text(text: str):
    if not text:
        return None
    for pat, key in GRADE_PATTERNS:
        if pat.search(text):
            return key
    # try spelled-out numbers for safety (one, two, three...)
    words_map = {
        'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12
    }
    lower = text.lower()
    for word,num in words_map.items():
        if re.search(rf'grade\W+{word}\b', lower):
            return f'grade{num}'
    return None


def safe_new_name(base: str, suffix: str = '.pdf') -> Path:
    candidate = PDF_DIR / (base + suffix)
    i = 1
    while candidate.exists():
        candidate = PDF_DIR / (f'{base}_{i}' + suffix)
        i += 1
    return candidate


def extract_first_page_text(path: Path) -> str:
    try:
        with pdfplumber.open(str(path)) as pdf:
            if len(pdf.pages) > 0:
                return pdf.pages[0].extract_text() or ''
    except Exception as e:
        print('Error reading', path.name, e)
    return ''


def main():
    files = sorted([p for p in PDF_DIR.iterdir() if p.suffix.lower() == '.pdf'])
    if not files:
        print('No PDF files found in', PDF_DIR)
        return

    mapping = {}
    for p in files:
        name = p.name
        print('Checking', name)
        # try filename first
        grade = None
        for pat,key in GRADE_PATTERNS:
            if pat.search(name):
                grade = key
                break

        # if not found, try scanning first page text
        if not grade:
            txt = extract_first_page_text(p)
            grade = find_grade_in_text(txt)

        if grade:
            newbase = f'kicd-{grade}'
        else:
            safe = re.sub(r'[^a-zA-Z0-9\-_.]', '-', name)
            newbase = f'kicd-other-{safe}'.rstrip('-')

        newpath = safe_new_name(newbase)
        try:
            p.rename(newpath)
            mapping[name] = newpath.name
            print('Renamed ->', newpath.name)
        except Exception as e:
            print('Could not rename', name, e)
            mapping[name] = None

    mapfile = PDF_DIR / 'rename_map.json'
    with open(mapfile, 'w', encoding='utf-8') as f:
        json.dump(mapping, f, ensure_ascii=False, indent=2)

    print('Rename complete. Map written to', mapfile)


if __name__ == '__main__':
    main()
