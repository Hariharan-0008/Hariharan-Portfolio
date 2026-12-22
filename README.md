# Hariharan Tamilselvan: Portfolio

A dark, minimal developer portfolio built with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no API keys.

```
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/favicon.svg
│   ├── images/      (optional project screenshots)
│   └── models/      (reserved for future use)
└── README.md
```

## Run it with VS Code Live Server
1. Open the `portfolio` folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel.
3. Right-click `index.html` → **Open with Live Server**. The site opens at `http://127.0.0.1:5500`.

Fonts (Inter and Sora) load from Google Fonts, so you need an internet connection to see them. Without it the site falls back to system fonts and still works.

## Deploy to GitHub Pages
1. Create a new repository on GitHub, for example `portfolio`.
2. In the project folder, run:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Hariharan-0008/portfolio.git
   git push -u origin main
   ```
3. On GitHub open **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://hariharan-0008.github.io/portfolio/`.
   (Name the repo `Hariharan-0008.github.io` to get `https://hariharan-0008.github.io/` instead.)

## Customising
- **Text and links:** edit `index.html`. Search for the section comments such as `<!-- 04 PROJECTS -->`.
- **FAQ answers:** edit the `FAQ` object near the top of the FAQ section in `script.js`.
- **Colours:** change the variables in `:root` at the top of `style.css` (`--accent` is the bronze colour).
- **Project previews:** the Projects section uses a sticky preview panel on desktop. As visitors scroll through the project descriptions, the preview on the right changes to the matching project. The BankEase preview is an illustrative UI of the separate web demo, not a live capture. StudyFlow and Spendly previews are also illustrative UI mockups.

## How the contact form works
There is no backend. The form validates name, email and message, then opens your visitor's email app with a pre-filled message to `hariharantamilselvan08@gmail.com`. The message is only sent when they press send in their email app. If nothing opens, a "Copy message" button appears. For a hosted form later, you can swap in a free service such as Formspree.

## Interaction layer
The cursor effects live in the last block of `script.js` (search for "Cursor interactions") and the matching CSS at the end of `style.css`. They only run for a real mouse or pen, never on touch screens, and are switched off when the visitor has "reduce motion" enabled. To tune them: tilt strength is the `3.2` and `2.6` multipliers, magnetic strength is the `0.2` and `0.25` factors, and spotlight brightness is the `.cursor-glow` background alpha.

## Notes
- Respects `prefers-reduced-motion`.
- No Three.js: a restrained CSS depth effect was used for the hero so the site stays fast on phones.


## Empty asset folders
The `.gitkeep` files inside `assets/images/` and `assets/models/` are intentional placeholders. Git does not track empty folders, so `.gitkeep` keeps those folders in the repository. You can leave them as they are or remove them when the folders contain real files.
