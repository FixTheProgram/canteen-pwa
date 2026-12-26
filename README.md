# Campus Canteen Order (PWA)

Students pick items, place an order and get a token number. The app is installable and works offline.
This is a demo: orders are saved only on the device and are not sent to a canteen.

## 1. Adaptive vs Dedicated vs Progressive Web Applications

| Point | Adaptive | Dedicated | Progressive |
|---|---|---|---|
| Idea | Serves one of several fixed layouts to suit the device | Separate site or app built for one platform, such as m.example.com | One web app enhanced with app-like features |
| Codebase | One project, several layouts | Separate for each version | One |
| Install | No | Not for a mobile site | Yes, from the browser |
| Offline | Not by default | Not by default for a mobile site | Yes, using a service worker |
| Updates | On the server | Each version separately | On the server, then the cache refreshes |
| Cost | Medium | High | Low |
| Best for | Tuning an existing site for devices | A very different mobile experience | App-like use without an app store |

## 3. Why these technologies

- **HTML, CSS, JavaScript:** the app is small, so it needs no framework or build step.
- **Web app manifest:** gives the name, icons and standalone window needed for installing.
- **Service worker with Cache API:** stores the app files so it opens without a network.
- **localStorage:** enough for a short order history. A real system would need a server and database.
- **GitHub Pages:** free static hosting with HTTPS, which service workers require.

## Run locally

    python -m http.server 8000

Open http://localhost:8000
