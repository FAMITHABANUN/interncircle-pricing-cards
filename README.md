# CloudDesk — Responsive Product Pricing Cards

Project 03 of the InternCircle Full Stack Web Development Internship. CloudDesk and its prices are fictional.

## Features
- Basic, Pro and Enterprise pricing cards
- Monthly / Yearly toggle that updates all prices and shows savings
- "Popular" and "Best Value" ribbon badges
- Hover elevation, transitions and a highlighted selected plan
- Plan confirmation dialog (no real payment)
- Desktop (3 columns), tablet (2 + 1) and mobile (1 column) layouts
- HTML5, CSS3 and vanilla JavaScript only

## Prices
| Plan | Monthly | Yearly | Yearly saving |
|---|---|---|---|
| Basic | ₹250 | ₹2,400 | ₹600 |
| Pro | ₹500 | ₹4,800 | ₹1,200 |
| Enterprise | ₹1,000 | ₹9,600 | ₹2,400 |

To change a price, edit `data-monthly`, `data-yearly` and the starting monthly text in `index.html`.

## Run locally
Keep all files in one folder and open `index.html` in a browser. Or run:

```bash
python -m http.server 8000
```

and visit http://localhost:8000.

## Upload to GitHub
1. Sign in to GitHub and create a public repository named `pricing-cards`. Do not add a README there.
2. Click **uploading an existing file**, drag in all four files and commit.

Or use Git from the project folder:

```bash
git init
git add index.html styles.css script.js README.md
git commit -m "Add pricing cards project"
git branch -M main
git remote add origin https://github.com/FAMITHABANUN/pricing-cards.git
git push -u origin main
```

## Deploy with GitHub Pages
1. Open the repository's **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then **Save**.
4. After a minute or two, visit `https://famithabanun.github.io/pricing-cards/`.

## Author
Famitha Banu N — [GitHub](https://github.com/FAMITHABANUN)
