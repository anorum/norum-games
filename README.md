# 🎮 Electronic Games — Official Website

Welcome to the website for **Electronic Games**, makers of **The Virtual Boy Color**!

## How to open the website

Double-click the file called **index.html** and it will open in your web browser. That's it!

After you change any code, save the file and press **Refresh** (or F5 / Cmd+R) in the browser to see your change.

## What each file does

| File | What it does |
|------|--------------|
| `index.html` | The **words and structure** of the page (headings, news, game cards) |
| `style.css` | The **look** of the page (colors, sizes, animations) |
| `script.js` | The **fun effects** (the confetti when you click the console) |

## 🎨 Recipe: Change the site's colors

1. Open `style.css`
2. At the very top, find the section that says `THE SITE'S COLORS`
3. Change any color code (they look like `#e60012`)
4. Save, refresh the browser, and watch the whole site change!

Tip: find new color codes at https://htmlcolorcodes.com

## 🕹️ Recipe: Add a new game

1. Open `index.html`
2. Find the section with the big comment banner that says `GAMES`
3. Copy everything from one `<div class="game-card">` down to its closing `</div>`
4. Paste it right below the game you copied
5. Change the cover, the game name, and the description to your new game!

**Got box art for your game?** Save the picture in the `static` folder, then
make your card's cover an image, just like Super Mario Adventure's:

```html
<img class="game-cover-img" src="static/your-game-cover.png" alt="Your Game box art">
```

**No picture yet?** Use a colored cover with the game's title instead:

```html
<div class="game-cover cover-zelda"><span>YOUR GAME<br>TITLE</span></div>
```

Then in `style.css`, find the line with `.cover-mario` and add one like it
with your own name and colors, for example:

```css
.cover-zelda { background: linear-gradient(135deg, #34c759, #2196f3); }
```

Then use `class="game-cover cover-zelda"` in your new game card.

## 📰 Recipe: Add a news post

1. Open `index.html`
2. Find the section with the comment banner that says `NEWS`
3. Copy one whole `<article class="news-card">` block (from `<article` to `</article>`)
4. Paste it **above** the other news (newest news goes on top!)
5. Change the date, headline, and story

## 🎊 Recipe: Change the confetti

Open `script.js` and try:
- Change the colors in the `confettiColors` list
- Change the number `30` to `100` for a HUGE confetti explosion

## Experiment!

You can't really break anything — if something goes wrong, just undo
(Cmd+Z) or ask for help. The best way to learn is to change something,
save, refresh, and see what happens. Have fun! 🚀
