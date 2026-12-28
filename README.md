# DataMon

**DataMon** is a lightweight, single-page web application built with vanilla HTML, CSS, and JavaScript. Created as a hands-on project to practice asynchronous REST API fetching and dynamic DOM manipulation, it allows users to query creature databases across multiple franchises—currently **Pokémon** and **Digimon**—from a single `index.html` entry point.

🔗 **Live Demo:** [swifty-playz.github.io/DataMon](https://swifty-playz.github.io/DataMon)

## Features

* **Dynamic Single-Page Rendering:** Everything runs on a single `index.html` file. Selecting a franchise dynamically clears and rebuilds the UI via JavaScript without page reloads.
* **Multi-Franchise API Integration:** Connects to separate REST APIs and adapts the lookup logic to each API's JSON structure.
* **Flexible Creature Lookup:** Search creatures by **name** (e.g., `absol`) or **Pokédex/ID number** (e.g., `1`) to load their sprite and available data attributes.
* **Targeted Data Key Filtering:** Select specific data keys from a dropdown menu (such as `stats`, `abilities`, `game_indices`, or `full data`) to parse and display clean, readable values instead of raw JSON.

## How to Use

1. Open the webpage and select a franchise (**Pokemon** or **DigiMon**).
2. Enter a creature's **name** or **ID number** and click **Fetch Pokemon** (or the corresponding Digimon button).
3. Once the creature's sprite loads, choose a data category from the dropdown menu.
4. Click **Fetch Data** to view the formatted results below.

## Tech Stack

* **HTML5** (Single-page shell)
* **CSS3** (Dark-mode styling and layout)
* **Vanilla JavaScript (ES6 Modules)** (`fetch()`, `async/await`, dynamic DOM updates, JSON parsing)

## Planned Improvements

* **Mobile Responsiveness:** Add mobile viewport scaling and responsive CSS rules so text, inputs, and buttons fit cleanly on phone screens.
* **Expanded Franchise Support:** Add additional creature-collector databases (such as Yo-kai Watch) using custom JSON datasets alongside public APIs.
