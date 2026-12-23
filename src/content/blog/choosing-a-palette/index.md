---
title: "Astro Theme Colors: Six Palettes and How to Add Yours"
description: "Compare the six built-in color palettes in this Astro theme, see how the choice is saved, and learn which five colors you need to add your own."
date: 2026-12-23
authors: ['vanam']
tags: ['design', 'customization', 'guide']
---

The template ships with six palettes. Three are dark and three are light. Each one uses a single accent color, and everything else is a shade of the background or the text.

## The six palettes

- **Night Ledger** is the default: near-black with an amber accent.
- **Carbon Copy** is a blue-grey dark palette with a light blue accent.
- **Verdigris** is a green-black palette with a mint accent.
- **Ledger Paper** is warm off-white with a brick red accent.
- **Blueprint** is cool light grey with a navy accent.
- **Manila** is the color of a paper folder, with a brown accent.

## How the choice is remembered

Open **Palette** in the header and pick one. The choice is saved in your browser's local storage and applied before the page paints, so a reload doesn't flash the default colors. Nothing is sent to a server.

## Add your own

A palette needs five colors:

- a background
- a text color
- an accent
- a muted text color
- a surface color for code blocks and menus

Borders are mixed from the text and background, so you don't pick those by hand. Start from the built-in palette closest to yours and change one value at a time.

## Check the contrast

Muted text is where most palettes fail. Dates, reading times and descriptions all use it, so it needs a contrast ratio of at least 4.5 to 1 against the background. Check the accent too, because links and the main button depend on it.

## Change the default

If most of your visitors read long articles in daylight, a light palette may be the better default. Visitors who have already picked a palette keep their choice.
