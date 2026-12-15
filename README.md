# Nikki & Kevin

A wedding invitation site for Nikki and Kevin. Guests open one page to read the date, the place, the dress code, the order of the day, and to leave a reply.

The date, venue name, and hours on the page are placeholders. The reply form saves a name and a yes or no in the browser only. Nothing is emailed or stored on a server.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. Open that in a browser.

## Build

```bash
npm run build
```

The static site is written to `dist/`. Preview that build with:

```bash
npm run preview
```

## Update the invitation

Wedding copy lives in the `plan` object at the top of `src/App.jsx`:

- `when`, `where`, and `whereNote` — date and place
- `dress` and `dressNote` — attire
- `day` — ceremony, drinks, and dinner

The countdown uses `SAMPLE_DATE` in the same file. It is a sample (`12 June 2027, 3:00 p.m., UTC+8`) and is labeled as one on the page. Replace it when the real date is set.

Photographs are in `images/`:

| File | Used for |
| --- | --- |
| `images/people/2.png` | Couple, standing together |
| `images/people/3.png` | Couple, close portrait |
| `images/people/4.png` | Couple, by the water |
| `images/garden.jpg` | The garden |

`public/favicon.png` is the browser icon.

## Replies

A guest’s reply is stored in `localStorage` under the key `nikki-kevin-rsvp` on that device. Clearing site data, or opening the page in another browser, starts a new reply. Connecting this form to email or a guest list is a separate step.

## Project layout

```
index.html          Page shell and fonts
src/main.jsx        React entry
src/App.jsx         Invitation content and reply form
src/index.css       Layout and motion
images/             Photographs used on the page
public/favicon.png  Site icon
vite.config.js      Vite and React setup
```
