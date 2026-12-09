# Northstar pricing cards

## Features
- Responsive Basic, Pro, and Enterprise pricing cards with monthly/yearly billing.
- Accessible billing switch, price transitions, yearly badges, and persistent dark mode.
- Built with semantic HTML, CSS variables, and vanilla JavaScript.

## Run
Open `index.html` in a browser. No build step or dependencies are required.

## What I learned
Rendering plan cards from one data source keeps pricing and features easy to maintain. CSS Grid, fluid type, and breakpoints make the layout adapt to mobile, tablet, and desktop. Native buttons and ARIA state make the controls usable with a keyboard and assistive technology. CSS variables make it straightforward to theme the entire interface. `localStorage` preserves the visitor's billing and theme preferences.

## Deploy
For GitHub Pages, push these files to a repository and enable Pages for the branch. For Vercel, import the repository and deploy it as a static site with no build command and the project root as the output directory.
