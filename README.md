# ravikiranreddy.online

The portfolio of **Bada Ravi Kiran Reddy**, AI/ML Engineering Intern at BLP Industry.AI. This repository also builds the animated cards for my [GitHub profile](https://github.com/Ravikiranreddybada).

[Open the site](https://ravikiranreddy.online)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake-dark.svg">
  <img alt="Animated snake eating Ravi Kiran Reddy's GitHub contributions over the past year" src="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake.svg" width="100%">
</picture>

## How it works

```text
src/data/profile.js      all text and numbers
src/scenes/scenes.js     animated SVG scenes
        |
        +--> src/components/*                  the website (React, Tailwind, Motion)
        +--> scripts/build-readme-cards.mjs    animated SVG cards, dark and light, wide and narrow
        +--> scripts/build-readme.mjs          the profile README
```

- One file holds the facts, so the site and the GitHub profile always show the same numbers.
- GitHub removes JavaScript and web fonts from a README. The cards use CSS and SMIL animation and carry a small font subset inside each SVG.
- Visitors who ask for reduced motion get still versions.
- Scenes stop when they are off screen.

## Commands

```bash
npm install
npm run dev       # local site
npm run lint
npm run check     # the two client projects are equal, no old numbers
npm run build
npm run cards     # writes SVG cards to ../github-profile/assets
npm run readme    # writes ../github-profile/README.md
```

The [contribution snake workflow](.github/workflows/contribution-snake.yml) redraws the snake and the 3D skyline each day on the `output` branch.
