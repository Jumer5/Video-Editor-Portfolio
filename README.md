# Video Editor Portfolio — V1

## Run locally
1. Extract the ZIP and open the extracted Video-Editor-Portfolio folder in VS Code (File > Open Folder).
2. In Extensions, search for Live Server by Ritwick Dey and install it. Right-click index.html > Open with Live Server. Your default browser opens a local HTTP address.
3. Alternatively, if Python 3 is installed, open Terminal > New Terminal and run `python -m http.server 8000` (or `python3 -m http.server 8000` on macOS/Linux). Open http://localhost:8000. Stop with Ctrl+C.
4. Save edits and refresh the browser. The visual layout also works by double-clicking index.html, but YouTube embeds can fail with file:// URLs, so use HTTP for testing playback.

## Edit your content
Open content.js. Replace the sample name, bio, skills and project details. Paste a YouTube URL between the quotes after `youtube:`. Unlisted videos can be embedded if embedding is permitted; they are not confidential. Use only work you are authorised to show. The sample project titles/roles are fictional and the SVG thumbnails are placeholders, not actual work.

Put your JPG/WebP thumbnails in assets and change the thumbnail path, e.g. `assets/my-film.jpg`. Add your PDF résumé to assets and set resume to `assets/resume.pdf`. Add contact links; empty fields are hidden. Keep commas and quotation marks intact. Copy a complete project object to add another project. Categories are generated automatically. Use 16:9 thumbnails for the grid.

## Files
- index.html: page sections
- style.css: visual design and responsive layout
- content.js: all personal details and project data
- script.js: renders projects, filtering and YouTube playback
- assets/: local placeholder thumbnails; replace them with your own stills

## Before publishing
Replace every sample field, test each video with embedding allowed, verify the site on a phone and desktop, verify email and résumé links. Keep only authorised public-facing assets in the repository. No GitHub account or deployment is required for local testing.
Portfolio deployment refresh
