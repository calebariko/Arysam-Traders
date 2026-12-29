# Arysam Traders

The website of a synthetic indices trading team: free Deriv bots and strategies, two browser-based trading tools and an online course.

**Live site: [arysamtraders.netlify.app](https://arysamtraders.netlify.app/)**

![Home page on desktop, with the headline "Learn it. Demo it. Then trade it." beside a candlestick chart](docs/home-desktop.png)

## About the project

I am Arysam Traders' web developer. I built the original site in HTML, SCSS and JavaScript ([see that version](https://github.com/calebariko/Arysam-Traders/tree/v1-static)), then redesigned and rebuilt it with React and Vite.

## Highlights

- **Routing:** React Router with a shared layout, a 404 page, per-page titles and descriptions, and links that jump to a section or a single resource.
- **Accessible navigation:** a skip link, a mobile menu that traps and returns focus, and a dropdown that closes on Escape or an outside click.
- **Resources page:** tabs that work with the arrow keys, filters by contract type and a copy button for the strategy password.
- **Custom hooks:** scroll reveal with `IntersectionObserver`, a count-up animation, a pointer tilt effect and page metadata.
- **Motion and input:** animations respect the reduced-motion setting.
- **Content kept apart from markup:** prices, links, course details and file IDs live in `src/data`.

## Trading tools

Two standalone HTML pages in `public/tools`:

- **Digits analysis:** reads live market data from Deriv over a WebSocket and follows the device's light or dark setting.
- **Trading software:** places trades on a user's Deriv account after they log in. The Deriv login setup is still being completed.

<table>
  <tr>
    <td width="72%"><img src="docs/resources-desktop.png" alt="Resources page showing tabs, contract filters and bot download cards"></td>
    <td width="28%"><img src="docs/home-phone.png" alt="Home page on a phone"></td>
  </tr>
</table>

## Tech stack

| Area | Used |
| --- | --- |
| UI | React 19, React Router 8 |
| Build | Vite 8 |
| Styling | SCSS (Sass 1.x), organised as modules |
| Hosting | Netlify |

## Project structure

```
public/
  images/       Logo, course cover, link preview card
  tools/        The two trading tools
src/
  components/   Reusable UI
  data/         Site content
  hooks/        Custom React hooks
  layouts/      Header, page and footer shell
  pages/        Home, Courses, Resources, 404
  scss/         util, globals, components, layouts, utilities
netlify.toml    Build settings and redirects
```

## Contact

Caleb Ariko · [calebouma202@gmail.com](mailto:calebouma202@gmail.com) · [GitHub](https://github.com/calebariko)

All rights reserved. Unauthorised use or reproduction of this code is prohibited.