# Will You Bee My Valentine? 🍯

A cute, interactive Valentine's Day webpage featuring a CSS-drawn honey bear character that asks your special someone to be your Valentine. Say "no" and the bear gets progressively sadder... but don't worry, you can't actually say no!

## How It Works

1. **The Ask** — Honey Bear asks "Will you bee my Valentine?"
2. **Say Yes** — Celebration with photos, quotes, and emoji rain!
3. **Say No** — Bear gets sadder through 3 stages, then both buttons become YES

## Run Locally

The simplest way — just open the file:

1. Double-click `index.html` in Finder — it opens in your browser!

Or with VS Code Live Server:

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → "Open with Live Server"

## Deploy to GitHub Pages (Free)

1. Push your code to the `main` branch:
   ```bash
   git add -A
   git commit -m "Add valentine webpage"
   git push origin main
   ```
2. Go to your GitHub repo → **Settings** → **Pages**
3. Under "Source", select **Deploy from a branch**
4. Choose **main** branch → **/ (root)** → click **Save**
5. Wait ~2 minutes — your site will be live at:
   ```
   https://<your-username>.github.io/my-valentine/
   ```

## Generate a QR Code

Want to put it in a card or text it easily?

1. Copy your live URL (e.g., `https://username.github.io/my-valentine/`)
2. Go to any free QR code generator (search "free QR code generator")
3. Paste the URL → Download the QR image
4. Print it, text it, or put it in a Valentine's card!

## Tech Stack

- **HTML/CSS/JS** — No frameworks, no build tools
- **Google Fonts** — Bubblegum Sans
- **GitHub Pages** — Free hosting

## File Structure

```
my-valentine/
├── index.html          # Single page with all 5 screens
├── css/style.css       # Styles, animations, responsive layout
├── js/script.js        # State machine and interactions
├── photos/             # 10 couple photos
├── CLAUDE.md           # Project conventions
└── README.md           # This file
```

## Photos

All photos live in the `photos/` folder and are used across different screens:

| Photo | Used On |
|-------|---------|
| `boat.jpeg` | Landing page |
| `cliffs-sunset.jpeg` | First "no" screen |
| `three-sisters.jpeg` | Second "no" screen |
| `cabin-cooking.jpeg` | Third "no" screen |
| `tree-cuddle.jpeg` | Celebration hero |
| `sunset-coast.jpeg` | Celebration gallery |
| `tent.jpeg` | Celebration gallery |
| `new-years.jpeg` | Celebration gallery |
| `rainy-picnic.jpeg` | Celebration gallery |
| `light-tunnel.jpeg` | Celebration gallery |
