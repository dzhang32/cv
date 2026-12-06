# CLAUDE.md

David Zhang's CV. No build system: Claude renders the CV with the `create-cv` skill
(`.claude/skills/create-cv/`).

## Rules

- `data/cv.yaml` is the only source of CV content. Change content there, never in `docs/`.
- `docs/` is generated output (`index.html`, `cv.css`, `dz_cv.pdf`) and is committed,
  because CI only publishes it. After any change to data or template, regenerate with
  the skill before committing.
- Change the look in `.claude/skills/create-cv/templates/default/cv.css`, not in
  `docs/cv.css`, which is a copy.
- Keep `data/cv.yaml` entries newest first within each section; the template renders
  in file order.
- PDF printing needs Google Chrome (`scripts/print_pdf.sh` finds it, or set `CHROME`).

## Git

- Conventional commit prefixes (`feat:`, `fix:`, `docs:`, `build:`, `refactor:`).
- Commit straight to `main`. Pushing changes under `docs/` triggers the deploy to `gh-pages`.
- A second clone lives in iCloud
  (`~/Library/Mobile Documents/com~apple~CloudDocs/Documents/dz_home/work/side/cv`).
  Run `git pull` there after pushing.
