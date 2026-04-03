#!/usr/bin/env python3
"""
Extract 'learning outcome' sections from KICD PDF files placed in ./kicd_pdfs

Usage:
  - Put downloaded PDF files (from KICD pages) into the folder `kicd_pdfs/`.
  - Install dependencies: `pip install -r requirements.txt`.
  - Run: `python scripts/extract_kicd_outcomes.py`.

Output: writes `kicd_learning_outcomes.json` to the repository root.
"""
import os
import re
import json
from pathlib import Path

try:
    import pdfplumber
except Exception:
    print('Missing dependency: pdfplumber. Run `pip install -r requirements.txt`')
    raise


PDF_DIR = Path(__file__).resolve().parents[1] / 'kicd_pdfs'
OUT_FILE = Path(__file__).resolve().parents[1] / 'kicd_learning_outcomes.json'


def extract_text_from_pdf(path: Path) -> str:
    text_parts = []
    try:
        with pdfplumber.open(str(path)) as pdf:
            for page in pdf.pages:
                try:
                    text = page.extract_text()
                    if text:
                        text_parts.append(text)
                except Exception:
                    continue
    except Exception as e:
        print(f'Error opening {path.name}:', e)
    return '\n\n'.join(text_parts)


def find_learning_outcomes(text: str) -> list:
    if not text:
        return []

    lowered = text.lower()
    patterns = [r'learning outcomes', r'learning outcome', r'learning objectives', r'objectives']

    findings = []
    for pat in patterns:
        for m in re.finditer(pat, lowered):
            start = max(0, m.start() - 200)
            # Look ahead for next heading-like gap or double newline after the match
            tail = lowered[m.end():m.end()+2000]
            # try to capture until two consecutive newlines or until 1000 chars
            m2 = re.search(r'\n\s*\n', tail)
            end = m.end() + (m2.start() if m2 else min(1000, len(tail)))
            snippet = text[start:end].strip()
            # cleanup whitespace
            snippet = re.sub(r'\s{2,}', ' ', snippet)
            findings.append(snippet)

    # Additionally try to find enumerated lists that likely represent outcomes
    list_patterns = [r'\n\s*\d+\.|\n\s*\d+\)', r'\n\s*\-\s', r'\n\s*•\s']
    for lp in list_patterns:
        for m in re.finditer(lp, text):
            start = max(0, m.start()-100)
            end = min(len(text), m.start()+400)
            snippet = text[start:end].strip()
            snippet = re.sub(r'\s{2,}', ' ', snippet)
            findings.append(snippet)

    # Deduplicate and limit
    cleaned = []
    for f in findings:
        if f and f not in cleaned:
            cleaned.append(f)
    return cleaned[:10]


def main():
    PDF_DIR.mkdir(exist_ok=True)
    results = {}
    files = sorted([p for p in PDF_DIR.iterdir() if p.suffix.lower() == '.pdf'])
    if not files:
        print('No PDFs found in', PDF_DIR)
        print('Please download KICD PDF files into that folder and re-run the script.')
        return

    for pdf in files:
        print('Processing', pdf.name)
        text = extract_text_from_pdf(pdf)
        outcomes = find_learning_outcomes(text)
        results[pdf.name] = {
            'file': pdf.name,
            'found_outcomes': outcomes
        }

    with open(OUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print('Extraction completed. Results written to', OUT_FILE)


if __name__ == '__main__':
    main()
