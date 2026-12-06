# Yuvakrishna M — Developer Portfolio

A classic obsidian-black and metallic-silver 3D modern portfolio built with zero external runtime dependencies.

## Structure
- `index.html` — Semantic layout with hero, 3D showcase, profile, filterable project grid, capabilities, research/leadership, case-study modal, and contact.
- `styles.css` — Obsidian black, frosted glassmorphism, chrome typography, and 3D perspective card styling.
- `portfolio-data.js` — Centralized data file for easy future updates (new projects, internships, certifications, links).
- `script.js` — Interactive 3D metallic polyhedron canvas, pointer-driven 3D card tilt, domain filters, and modal controller.

## Updating for Future Details
Edit `portfolio-data.js` to add new projects, skills, research papers, or contact links—no HTML changes needed.

## Local Preview
Run any static file server inside this directory:
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
