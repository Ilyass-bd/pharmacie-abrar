# Pharmacie Abrar

Demo showcase site for a pharmacy. It is not a real business: the name, products, prices, phone numbers and night-duty list are samples. **No medicine is sold or ordered online.**

| Opening screen | Night duty and hours | Arabic |
|---|---|---|
| ![Home](screenshots/home.png) | ![Duty](screenshots/duty.png) | ![Arabic](screenshots/arabic.png) |

![In stock in green, out of stock in red](screenshots/stock.png)

![Services](screenshots/services.png)

| How it works | Reviews | Common questions |
|---|---|---|
| ![How it works](screenshots/how.png) | ![Reviews](screenshots/reviews.png) | ![Questions](screenshots/faq.png) |

![Dark mode](screenshots/dark.png)

![Desktop](screenshots/desktop.png)

## What it does for the pharmacy

- **Answers the usual questions:** open now or when it opens next, call, directions and tonight's duty pharmacy.
- **More visits:** parapharmacy products with prices, and one button that shows in green or red whether a product is in stock, then offers WhatsApp to reserve it or ask when it is back.
- **A reason to choose this pharmacy:** its services, with their price or “free”.
- **Easy to understand and trust:** three steps to reserve, customer reviews and common questions.
- Light and dark mode: it follows the phone’s setting, and a button at the top switches.
- French, English and Arabic (right to left). No server to pay for or maintain.

## Adapt it for a client

Edit `site.config.json`.

- `name`, `logo` (replace `public/logo.svg`), `whatsappNumber`, `phone`, `address`, `mapsQuery`, `colors` and `darkColors`.
- `hours`: per weekday, `0` is Sunday, `null` means closed. Times are Morocco time.
- `duty`: the night-duty list, with `from` and `to` dates. A night that starts on a date stays until opening time the next morning. When the list runs out, the site says so instead of showing an old pharmacy.
- `available` on each product: `true` or `false`. The site has no server, so it shows what is written here; update it and publish again when stock changes.
- `services`: list only what the pharmacy really offers and is allowed to provide. A price of `0` shows as “free”.
- `reviews`: **the ones included are invented examples and the site says so.** For a real pharmacy, use real reviews with the customer’s permission, then remove the `sampleReviews` line. The steps and common questions are in `src/i18n.js`.
- `products` and `categories`. Set `showPrices` to `false` to hide prices.

`whatsappNumber` uses the international format, for example `+212 6...`. Empty (the demo) lets you pick who receives the message. Interface texts are in `src/i18n.js`, the page description in `index.html`. Product pictures are sample photos from Unsplash in `public/photos`; replace them with the client's own.

Before using it for a real pharmacy, ask the owner to check what local pharmacy rules allow them to publish.

## Run it

You need Node 22 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

To open it on a phone on the same Wi-Fi: `npm run dev -- --host`, then open the "Network" address.

Tests (opening hours, night duty, links, translations, colour contrast):

```powershell
npm test
```

## Put it online for free

Cloudflare Pages: connect the repository, build command `npm run build`, output directory `dist`.

## Credits

Fonts: Figtree and Almarai (SIL Open Font License). Logo made for this project. Photos from Unsplash (Unsplash License).
