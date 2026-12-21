# Curriculum vitae

My CV, hosted on [GitHub Pages](https://dzhang32.github.io/cv/) with a
[PDF download](https://github.com/dzhang32/cv/raw/gh-pages/dz_cv.pdf).

Claude Code generates it from a YAML data file and an HTML template, using the `create-cv` skill.

## Update the CV

1. Edit `data/cv.yaml`. Set `in_cv: false` to hide an entry without deleting it.
2. In Claude Code, run `/create-cv` (or ask "rebuild my CV").
3. Commit `data/` and `docs/`, then push to `main`. The workflow publishes `docs/`.

Requires [Google Chrome](https://www.google.com/chrome/) for PDF printing.
