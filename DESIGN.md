---
name: V Karthikeyan Portfolio
description: A wayfinding system for one person's work, in mocha, champagne and amber. Three painted lines carry the visitor from a directory board to the contact desk.
colors:
  mocha: "#6F4E37"
  mocha-deep: "#4B3324"
  champagne: "#E1C68E"
  amber: "#C8661F"
  latte: "#B8957A"
  espresso: "#17100C"
  surface: "#221813"
  surface-2: "#2D211A"
  ivory: "#F3E9DB"
  ivory-2: "#CDBDA9"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, min(1.8rem + 4.2vw, 9.6vh), 5.6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  sign:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.3rem, 1.6rem + 3vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  plate:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.35rem, 1.1rem + 0.9vw, 1.9rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.08em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, Overpass, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  lede:
    fontFamily: "Atkinson Hyperlegible Next, Overpass, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.05rem + 0.6vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
rounded:
  sign: "4px"
  panel: "8px"
  badge: "14px"
  chip: "50%"
spacing:
  s1: "8px"
  s2: "16px"
  s3: "24px"
  s4: "40px"
  s5: "64px"
  s6: "104px"
  gutter-desktop: "92px"
  gutter-mobile: "46px"
components:
  button-primary:
    backgroundColor: "{colors.champagne}"
    textColor: "{colors.espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.sign}"
    padding: "15px 20px 14px"
  button-primary-hover:
    backgroundColor: "{colors.ivory}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    rounded: "{rounded.sign}"
    padding: "15px 20px 14px"
  door-plate:
    backgroundColor: "{colors.mocha-deep}"
    textColor: "{colors.ivory}"
    typography: "{typography.plate}"
    padding: "16px 22px 15px"
  room:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.panel}"
  source-link:
    backgroundColor: "transparent"
    textColor: "{colors.champagne}"
    rounded: "{rounded.sign}"
    padding: "8px 12px 7px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ivory-2}"
    rounded: "3px"
    padding: "5px 9px 4px"
  input:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.sign}"
    padding: "12px 14px"
---

# Design System: V Karthikeyan Portfolio

## Overview

**Creative North Star: "Follow the line"**

The site is a wayfinding system rendered in the owner's brand: espresso ground, mocha signage, champagne and amber paint. A mocha directory board in the first viewport lists every project by track; three painted lines leave that board, turn down a lane on the left of the page, and branch into each chapter heading the way a floor stripe turns into a doorway. Projects come to the visitor sideways as they scroll, the toolkit shelf drifts past, and the mocha line itself becomes the career timeline.

The page alternates between the espresso floor and whole chapters painted in one colour: amber for the Rapha MedTech wing, mocha for Experience, champagne for the Toolkit, deep mocha for the contact desk.

**Key Characteristics:**
- Brand colours with fixed roles: mocha carries signage and the leadership line, champagne carries data and actions, amber carries biomedical work and the publication.
- Dark, warm and quiet; richness comes from whole fields of colour, never from glows or gradients.
- Overpass, from the Highway Gothic signage lineage, sets every sign and every figure; Atkinson Hyperlegible Next sets reading text.
- Motion is spatial: lines draw ahead of the reader, rooms move sideways, the portrait badge sways on its lanyard.

## Colors

### Primary
- **Mocha Brown** (`#6F4E37`): the Experience field. Its deep tone, **Deep Mocha** (`#4B3324`), is the sign bar, directory board, door plates and contact chapter. The Leadership line is mocha lifted to **Latte** (`#B8957A`) so it reads on espresso.

### Secondary
- **Champagne Gold** (`#E1C68E`): the Data & AI line, the Toolkit field, primary buttons, source links, fact labels and key figures.

### Tertiary
- **Burnt Amber** (`#C8661F`): the Biomedical & devices line, the Rapha MedTech field, the publication stamp and the "newly accepted" notice and the accepted-paper status. Text on amber is espresso (4.8:1), never ivory.

### Neutral
- **Espresso** (`#17100C`): ground, and the casing around every line.
- **Ivory / Ivory 2** (`#F3E9DB`, `#CDBDA9`): primary and secondary text on dark (15.7:1 and 10.3:1).
- **Surface / Surface 2** (`#221813`, `#2D211A`): rooms, cabinets, initiatives; screenshot wells.

### Named Rules
**The Role Rule.** Each brand colour keeps its role everywhere: champagne is data and action, amber is biomedical and news, mocha is signage and leadership. Never use them as interchangeable decoration.

**The Casing Rule.** Every line and branch is drawn twice, an espresso casing then the paint, so crossings stay legible and a line still reads over a field of its own colour.

## Typography

**Sign Font:** Overpass (variable), self-hosted. **Reading Font:** Atkinson Hyperlegible Next (variable), self-hosted.

### Hierarchy
- **Display** (800, up to 5.6rem, capped by viewport height): the hero thesis only.
- **Sign** (800, up to 4.5rem): chapter headings, always with a station dot and a pictogram tile.
- **Plate** (800, up to 1.9rem): door plates on rooms and initiatives.
- **Label** (700, 0.82rem, uppercase, 0.08em, champagne): fact and meta terms, tags.
- **Body** (400, 1.0625rem, 1.62) at a 62–70ch measure; **Lede** (500, up to 1.5rem).

### Named Rules
**The Figure Rule.** Atkinson draws a slashed zero, so every figure in running text is wrapped in `.num` and set in Overpass.

**The Plain Word Rule.** Chapter headings are plain names (Projects, Research, Experience). No eyebrow labels above headings.

## Layout

A left lane (`--gutter`: 92px desktop, 46px mobile) is reserved on every row for the lines; content starts at the lane's edge in a 1360px wrap. Carousels clip at the lane. Chapters use 104px vertical padding (64px mobile). The projects walk pins below the 58px sign bar for desktop pointers and stops when the last room reaches the lane; rooms fade as they pass it and the toolkit shelf masks its leaving cabinet. Touch, narrow screens and reduced motion get native swipe with snap and a 16px peek. The whole directory board stays inside the first viewport from 1024×768 up.

Breakpoints: 720px, 900px (walk becomes swipe), 1080px (two-column chapters stack), 1100px (portrait badge moves from the hero to About), 1120px (sign bar collapses to a Menu button).

## Elevation & Depth

Signs and fields are flat. Objects on the floor (rooms, initiatives, cabinets, the publication mark, the badge, the directory) carry one deep, soft shadow: `0 1px 2px rgba(0,0,0,0.3), 0 26px 50px -28px rgba(0,0,0,0.85)`, tinted toward the field on amber and champagne.

## Shapes

Signs 4px, content objects 8px, the badge 14px, route chips circles. Lines have round caps and soft quadratic corners.

## Components

### Buttons
Primary: champagne with espresso text, hover to ivory; the arrow nudges 4px. Outline: ivory hairline border, fills ivory on hover.

### Source links
Champagne outline buttons inside each project room ("Live platform", "Source", "Model research") with an external-link pictogram; they fill champagne on hover.

### Door plates and rooms
Deep mocha plate (route chips stacked left, title, subtitle) over a surface panel: screenshot in a well on the left; lead, list, tags and source links on the right.

### Directory Board (signature)
Deep mocha board, one row per line, with an amber "Newly accepted" notice in its header. Each row's terminus is where its SVG line leaves the board.

### Portrait Badge (signature)
Ivory ID card on a mocha lanyard, hanging from the sign bar on wide screens, with the owner's portrait and a three-colour edge. It sways with scroll velocity and stays still under reduced motion.

### Publication mark (signature)
A deep mocha plaque with a hairline inner frame, the journal name set large in champagne, and an amber "Accepted" stamp.

## Do's and Don'ts

### Do:
- **Do** route every new chapter off a line by giving its sign a `data-route`.
- **Do** keep the left lane empty of content at every width.
- **Do** paint whole chapters in one brand colour rather than sprinkling accents.
- **Do** link every project to its source when one exists.

### Don't:
- **Don't** add eyebrow or kicker labels above headings.
- **Don't** put ivory text on amber; use espresso.
- **Don't** add glows, gradients or glass to make it feel "premium".
- **Don't** add arrows or dots to the carousels.
- **Don't** state a paper title, DOI or date the owner has not supplied.
