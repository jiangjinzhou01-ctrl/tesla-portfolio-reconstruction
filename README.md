# Tesla US Site Reconstruction

An independent portfolio reconstruction researched against the Tesla US website on December 2, 2026. This project is not affiliated with Tesla, Inc.

## Run locally

    npm ci
    npm run dev

## Build and tests

    npm run build
    npm test

## Routes

- / Home
- /model3, /modely, /models, /modelx, /cybertruck, /roadster
- /design/model3, /design/modely vehicle design studios
- /fsd, /charging, /energy, /powerwall, /megapack, /compare

Vite uses relative asset paths and React Router's basename, so repository subpaths work on GitHub Pages. A Pages 404 fallback redirects to the SPA entry while preserving the route.

## GitHub Pages

The included workflow builds and publishes dist on pushes to main. In repository settings choose Settings, Pages, GitHub Actions.

## Images and research

Current reference observations, page measurements, and original screenshots are under docs/research.md and docs/reference/. Locally generated portfolio illustrations are described in docs/config-art.md. Photo credits and source license information are available through Photo Credits in the footer.

## Design studio

Exterior paint, wheels, cabin and camera angle select separate generated images. Version choices enable compatible options. Displayed totals are simulated, saved configurations use browser local storage, and the project does not accept orders, payment, passwords or accounts.

## Differences

Vehicle renders in the configurator are generated product illustrations rather than Tesla CAD renders. Tesla's actual cinematography, proprietary Universal Sans, real-time inventory, account services, order flow and design compositor are not redistributed or connected. Pages, layout and interactions reflect the verified US site captured on the research date.

## Deployment status

Source is pushed to the public repository. GitHub Actions successfully builds the static site. To finish publishing, enable GitHub Pages once under **Settings → Pages → Build and deployment → GitHub Actions**. The current GitHub integration does not have permission to enable that repository setting, so the deployment job cannot create a Pages deployment yet.
