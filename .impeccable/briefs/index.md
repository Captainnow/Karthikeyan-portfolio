# Surface brief: index.html (portfolio home)

Scope: the whole single-page portfolio. Visitor mode: **Experience**.
Audience: recruiters and hiring managers in health-tech, data and product roles; startup founders; academic reviewers. Mostly desktop in office daylight, plus phones arriving from LinkedIn.
Job: within one viewport, know who Karthikeyan is and see all of his work; then go deep on any project and reach him.
Constraints: static HTML/CSS/JS, deployed on Vercel from repo root; no build step. Facts come from the incumbent site, old_portfolio/ and the owner's GitHub (profile README and repo READMEs). Title is "Project Manager, Technology". Round 2 (owner, 10 Dec 2026): brand palette pinned to mocha brown (primary), champagne gold (secondary), burnt amber (accent); keep the wayfinding structure and recolour; richer, more professional copy; feature top GitHub work with source links; cut the MySQL web compiler; celebrate the accepted IEEE Sensors Journal paper (co-author, flexible capacitive ACL sensor; exact title and DOI not yet supplied); new portrait supplied.
User pins: modern; three-colour coding (primary, secondary, accent); scroll storytelling; "invisible magic" carousels (no arrows, no dots; content moves sideways with the visitor's own scrolling or swiping).

## Direction contract

THESIS: The portfolio is a hospital wayfinding system. Three painted floor lines, one per track of his work, start at a directory board and carry the visitor down the page; every chapter is a place the lines lead to. Refuses the category default: dark ground, gold accent, bento grid, card rows, generic timeline.

OWN-WORLD: Espresso ground (#17100C) with ivory text (#F3E9DB). Mocha brown #6F4E37 (primary) and its deep tone #4B3324 own the signage: sign bar, directory board, door plates, contact chapter, and the Experience field. Champagne gold #E1C68E (secondary) is the Data & AI line, the Toolkit field, actions and labels. Burnt amber #C8661F (accent) is the Biomedical line, the Rapha MedTech field and the publication stamp. The Leadership line is mocha lifted to latte #B8957A so it reads on espresso. Overpass for every sign and heading; Atkinson Hyperlegible Next for reading, with figures set in Overpass. Components are signs: directory board, route chips, door plates, a staff ID badge on a lanyard, authored SVG pictograms.

STORY: The visitor reads the thesis, scans the directory to see every project by track, follows the lines through projects (sideways), the Rapha MedTech wing, his record (the mocha line is the timeline), research, toolkit, and arrives at the exit desk to email him.

FIRST VIEWPORT: Sign bar on top. Headline "Engineering the systems behind better clinical decisions." up to ~5.6rem across the left two-thirds, role line naming the IEEE Sensors Journal acceptance, primary action "Start a conversation" plus "Follow the lines". Portrait staff badge hangs from the sign bar at the right (wide screens). Full-width mocha-deep directory board below (its header carries the "Newly accepted: IEEE Sensors Journal" notice): three rows, each led by its colour stripe, listing destinations as links. The three stripes leave the board's left edge and turn down the gutter.

FORM: Wayfinding floor lines, position 1 of 7 on my ordered list. seed: none (pinned). Round 1: the owner picked "Wayfinding (my pick)" over the rolled Fundus direction. Round 2: the owner answered "Keep the structure, recolour" ("Keep the directory, the three lines and the scroll-driven carousels; rebuild in rich espresso, champagne and amber, with a more premium, editorial finish."), which pins world and first surface. Raise kept from the declined PCB challenger: every colour is a layer with one job.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Signature interaction and motion grammar
- Lines draw down the gutter just ahead of the reader (scroll-linked dash offset); at each chapter a branch turns off the line into the heading and ends in a station dot.
- Projects: pinned track on desktop; vertical scroll moves the departments sideways. On touch or reduced motion: native swipe with snap, next panel peeking. No arrows, no dots.
- Toolkit: a second sideways shelf, scroll-linked drift, no pinning.
- One orchestrated entrance in the hero (lines run in from the board). Everything else is visible by default.
