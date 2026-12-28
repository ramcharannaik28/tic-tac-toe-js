Tic-Tac-Toe Web Game

A classic, responsive two-player Tic-Tac-Toe game built using vanilla HTML, CSS, and JavaScript.

Live Demo

Play the game directly in your browser: https://ramcharannaik28.github.io/tic-tac-toe-js/

Features

• Two-Player Gameplay: Alternating turns between Player O and Player X.
• Automatic Win Detection: Evaluates all 8 horizontal, vertical, and diagonal winning combinations after every move.
• Interactive Controls: Includes both a Reset Game button during play and a New Game button on the winner banner.
• Responsive Design: Uses viewport-relative units (vmin) and CSS Flexbox so the board scales cleanly on desktop and mobile screens.

Tech Stack

• HTML5: Semantic structure for the game grid, controls, and winner announcement banner.
• CSS3: Flexbox layout, custom color palette, and state toggling (.hide) for clean UI transitions.
• JavaScript (ES6+): DOM manipulation, querySelectorAll event listeners, and array-based win-pattern validation.

Project Structure

├── index.html   # Game board markup and UI containers
├── styles.css   # Responsive grid styling and button themes
└── script.js    # Turn logic, win detection, and reset handlers


How to Run Locally

1. Clone or download this repository (https://github.com/ramcharannaik28/tic-tac-toe-js).
2. Open index.html in any modern web browser.
3. Click any square on the 3x3 grid to start playing!
