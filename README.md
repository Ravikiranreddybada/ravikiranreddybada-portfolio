# ravikiranreddy.online

The portfolio of **Bada Ravi Kiran Reddy**, AI/ML Engineering Intern at BLP Industry.AI. This repository also builds the animated cards for my [GitHub profile](https://github.com/Ravikiranreddybada).

[Open the site](https://ravikiranreddy.online)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake-dark.svg">
  <img alt="Animated snake eating Ravi Kiran Reddy's GitHub contributions over the past year" src="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake.svg" width="100%">
</picture>

## How it works

```text
src/data/profile.js      all text and numbers for the website
scripts/readme/content.js  project text and numbers for the GitHub profile
        |
        +--> src/components/*                  the website (React, Tailwind)
        |      src/models/*                    six small models: plain functions, no UI
        |      src/labs/*                      the controls and drawings for the models
        |
        +--> scripts/build-readme-art.mjs      drawings for the GitHub profile
        +--> scripts/build-readme.mjs          the profile README
```

- The site shows the real source of each model and also runs it. Vite loads the same file two times: as a module and as text. The line that runs lights up.
- The models use made-up data. They are not client code.
- Amber always means "you can change this". Blue is data and links. Red is an alert.
- The site and the GitHub profile have separate project text. Both take their facts from the same project notes.
- GitHub removes JavaScript and web fonts from a README. The drawings use CSS animation and carry a small font subset inside each SVG.
- Reduced motion shows the result at once. Models stop when they are off screen.

## Commands

```bash
npm install
npm run dev       # local site
npm run lint
npm test          # model tests
npm run check     # the two client projects are equal, no old numbers
npm run build     # also runs check and test
npm run art       # writes the drawings to ../github-profile/assets
npm run readme    # writes ../github-profile/README.md
```

The [contribution snake workflow](.github/workflows/contribution-snake.yml) redraws the snake and the 3D skyline each day on the `output` branch.
