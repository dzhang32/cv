---
name: create-cv
description: Generates David's CV from data/cv.yaml. Fills the default HTML template, writes docs/index.html and docs/cv.css, prints docs/dz_cv.pdf with headless Chrome, and checks the PDF pages for layout problems. TRIGGER when the user asks to create, build, rebuild, regenerate, render, or update the CV or its PDF, or says they changed cv.yaml and want the output refreshed. SKIP for edits to the CV content alone (edit data/cv.yaml directly), cover letters, job-tailored CVs, and changes to the template design.
---

# Create CV

Last updated: 2026-12-06

Turns `data/cv.yaml` into the published CV: `docs/index.html` (the GitHub Pages site) and
`docs/dz_cv.pdf`. Run every command from the repo root. Skill paths below are relative to
`.claude/skills/create-cv/`.

## Workflow

Copy this checklist and tick it off:

```
- [ ] 1: Read the data and the template
- [ ] 2: Write docs/index.html
- [ ] 3: Copy the CSS and print the PDF
- [ ] 4: Check the PDF; fix and repeat until it is clean
```

**1: Read the data and the template.** Read `data/cv.yaml` and
`templates/default/template.html`. The template comments say which YAML field fills
each `{{SLOT}}` and which blocks repeat.

**2: Write `docs/index.html`.** Fill the template and follow these rules:
- Render only the four sections that the template lists, in its order. Other YAML
  sections (`teaching_positions`, `conferences`) stay in the data and are not rendered.
- Include only entries with `in_cv: true`. Keep YAML order. Do not sort.
- Dates go in `.date`. Put the later year first:

  | YAML                       | HTML                                     |
  | -------------------------- | ---------------------------------------- |
  | `start: 2022`, `end: 2024` | `<span>2024</span><span>2022</span>`     |
  | `start: 2024`, `end: null` | `<span>Present</span><span>2024</span>`  |
  | `start: null`, `end: 2021` | `<span>2021</span>`                      |
  | `start: 2022`, `end: 2022` | `<span>2022</span>`                      |
  | `start: null`, `end: null` | empty `<div class="date"></div>`         |

- Copy text exactly as written. Do not fix typos or reword. Report a typo you notice in
  the Output instead.
- Convert markdown to HTML: links to `<a href>`, `**x**` to `<strong>x</strong>`, and
  `\*` to `*`. Escape `&` in URLs as `&amp;`.
- A contact `text` that is a bare email becomes `<a href="mailto:EMAIL">EMAIL</a>`.
- Leave out `.place` when `institution` is null and `.location` when `location` is null.
- Delete every template comment. No `{{` may remain.

**3: Copy the CSS and print the PDF.** Run:

```bash
cp .claude/skills/create-cv/templates/default/cv.css docs/cv.css
.claude/skills/create-cv/scripts/print_pdf.sh docs/index.html docs/dz_cv.pdf
```

The script needs Google Chrome. If it reports that Chrome is missing, tell the user and stop.

**4: Check the PDF.** Read `docs/dz_cv.pdf` with the Read tool and look at each page:
- every rendered entry is present, with its dates beside the timeline dot
- no entry is split across pages and no heading sits alone at the foot of a page
- the sidebar background reaches the top and bottom of each page
- icons show, and the fonts are not a fallback. Run
  `strings docs/dz_cv.pdf | grep -o 'FontName /[A-Za-z0-9+-]*' | sort -u` and expect
  Roboto, Hahmlet, and FontAwesome5

If a check fails, fix `docs/index.html` or `templates/default/cv.css` (copy the CSS
again after you change it), print again, and check again. Fix a CSS issue in the
template, not only in `docs/cv.css`, so the next run keeps the fix.

## Output

One line, then only the items that need action:

```
Built the CV: docs/index.html, docs/dz_cv.pdf (N pages).
- Issue: <problem left unfixed, and why>
- Typo in data/cv.yaml: <text> -> <suggested fix>
Commit docs/ and push to main to publish.
```

N is the real page count. Leave out the issue and typo lines when there are none. Do not list the checks that passed.
