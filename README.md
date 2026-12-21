# Chess Opening Trainer

A lightweight, pure HTML, CSS, and JavaScript web app for studying and practicing 10-move main lines across 10 major chess openings.

## Features

- **10 Opening Repertoires:**
  - Ruy Lopez
  - Italian Game
  - Sicilian Defense
  - Scandinavian Defense
  - French Defense
  - Caro-Kann Defense
  - Queen's Gambit
  - King's Indian Defense
  - Nimzo-Indian Defense
  - English Opening
- **Step-by-Step Navigation:** Move forward (`Next->`), backward (`<-Back`), reset to the starting position (`Reset`), or switch openings from the dropdown.
- **Castling Support:** Handles kingside and queenside castling for both White and Black when rendering board states and practice targets.
- **Practice Mode:** Toggle `Practice Mode: ON/OFF` to test recall on the board:
  - Select the expected piece to highlight it and display pseudo-legal move hint dots (plus the castling target if needed).
  - Click the expected destination square to advance the move.
  - Wrong clicks flash the square red (`.wrong`) and display a green SVG arrow (`#moveArrowLayer`) showing the intended move.
- **Live Notation Status:** Displays the active opening, move SAN, and step progress below the board.

## Project Structure

```text
chess opening trainer/
├── index.html   # Layout, controls, 8x8 board wrapper, and SVG arrow overlay
├── style.css    # Grid board styling, piece symbols, hints, error flash, and arrow styles
├── script.js    # Opening move data, board state renderer, navigation, and practice logic
└── README.md    # Project documentation
## Current Limitations & Next Ideas

- **Pseudo-Legal vs. Full Rules Engine:** Hints show piece movement/capture squares without full check, pin, or en passant validation.
- **Planned Improvements:** Board orientation flip (White/Black view), move-list panel with clickable SAN history, and keyboard arrow-key navigation.