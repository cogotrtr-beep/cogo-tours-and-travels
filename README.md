# Cogo Tours & Travels — Website

Rebuilt single-page site. Plain HTML/CSS/JS — no build step, no framework.
Open `index.html` in a browser, or upload the whole folder to any host
(GitHub Pages, Netlify, cPanel, Hostinger…).

## Files

```
index.html        page structure
css/style.css     all styling + responsive rules + dark mode
js/data.js        ALL CONTENT — rates, packages, countries, phone numbers
js/app.js         behaviour — booking forms, modal, lightbox, sliders
img/              optimised WebP images
```

## How to change content

Everything a non-coder would want to change lives in **`js/data.js`**:

| What | Where in data.js |
|---|---|
| Phone, email, address, hours, social links | `window.COGO` at the top |
| Cab tariffs (one place, used everywhere) | `TARIFF_LOCAL`, `TARIFF_DAYPACK` |
| Package details shown in the pop-up | `window.CATEGORY_DATA` |
| Visa country list | `window.VISA_COUNTRIES` |
| Cab pickup / drop suggestions | `window.CAB_PICKUPS`, `window.CAB_DROPS` |
| Ongoing tour slides (name, dates, tag) | `window.ONGOING` |
| The 12 package cards | `window.PACKAGES` |

Change a price in `TARIFF_LOCAL` once and it updates in every pop-up.

## Adding a new tour pamphlet

1. Save the image into `img/` (WebP or JPG, about 1000px wide).
2. Add its path to the `images: [...]` list of the right tab in `CATEGORY_DATA`.

## Notes

- All enquiry buttons open WhatsApp on **+91 98840 66830** with the form
  details pre-filled. The number is set once in `window.COGO.phone`.
- Dark mode follows the visitor's device setting and the header toggle.
- Images were re-compressed from 42 MB to under 4 MB.
