# MediQuick - Emergency First-Aid App

**MediQuick** is a high-performance, offline-first web application designed for rapid access to life-saving instructions. It is built with zero external dependencies to ensure maximum speed and reliability in critical situations.

## Features

- **Zero-Bloat Performance**: Built using only Vanilla HTML5, CSS3, and JavaScript. No frameworks or libraries are required.
- **High-Contrast Emergency Mode**: Includes a toggleable mode for high-stress, low-visibility situations, utilizing a Black/Yellow high-contrast color scheme.
- **Glassmorphism Design**: Implements a modern, clean aesthetic using standard CSS backdrop-filters.
- **CPR Rhythm Guide**: Features a visual metronome animation calibrated to 100-120 BPM to assist with CPR administration.
- **Mobile-First**: Optimized layout and interaction design for one-handed use on mobile devices.
- **Offline-First**: Automatically caches all instructions to the device's LocalStorage on first load, ensuring availability without an internet connection.
- **Interactive Animations**: Step-by-step instructions animate into view as the user scrolls, maintaining focus on the current task.

## How to Run

To run the application with full offline capabilities (Service Worker), it is recommended to serve the files using a local web server.

### Options:

1.  **VS Code Live Server**: Right-click `index.html` and select "Open with Live Server".
2.  **Python**: Run `python -m http.server` in the project directory and navigate to `http://localhost:8000`.
3.  **Direct Open**: You can also open `index.html` directly in a browser, but some offline features may not initialize due to browser security restrictions on the `file://` protocol.

## Browser Support

This application requires a browser that supports:

- ES6 JavaScript
- CSS Variables
- Backdrop Filter (supported by most modern browsers)
- Intersection Observer API

## Structure

- `index.html`: Contains the main application structure and markup.
- `styles.css`: Defines the design system, animations, and responsive layout rules.
- `script.js`: Handles application logic, data storage, and dynamic content rendering.
