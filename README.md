# Anant Rastogi

Personal website: research, engineering, photography, running, and HYROX.

## Updating the site

- Edit `content.js` for shared portfolio text, experience, and media paths. Update the current project entries directly in `projects.html`.
- Each section has its own HTML page. Update the Autonomous Vehicle write-up in `projects/autonomous-vehicle/index.html`. To publish a demo, upload its MP4 to `media/`, set the filename and caption in that page’s video template, and remove the surrounding `<template>` tags. Duplicate the figure to add another clip.
- Add photos and videos under `media/`; use relative paths in `content.js`.
- `styles.css` contains the three visual themes; `app.js` renders shared content.
- Push reviewed changes to `main` to update GitHub Pages automatically.

## Local preview

Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000`.

Before publishing, check links and content, run `node --check app.js` and `node --check content.js`, and avoid committing credentials or private source documents.
