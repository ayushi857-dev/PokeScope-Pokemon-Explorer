# ⚡ Pokémon Viewer

Look up any Pokémon by name or number from the PokeAPI, with artwork, types and animated base-stat bars.

![⚡ Pokémon Viewer screenshot](screenshot.png)

## ✨ Features
- Search by name or Pokédex number
- Quick-pick chips and previous/next navigation
- Type badges in their own colours
- Animated stat bars and floating artwork
- Falls back with a friendly message if the API cannot be reached

## 🛠 Tech Stack
- HTML5, CSS3 (keyframes, transitions, custom properties)
- Vanilla JavaScript

## 🚀 How to Run
Open `index.html` in your browser. No build step or dependencies needed.

## 📂 Structure
```
46-pokemon-viewer/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Calling a public REST API with `fetch`
- Encoding user input in a URL
- Animating bars after the DOM has painted (double `requestAnimationFrame`)
