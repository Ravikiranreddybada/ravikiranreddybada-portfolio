# ravikiranreddy.online

The portfolio of **Ravi Kiran Reddy Bada**, AI/ML Engineering Intern at BLP Industry.AI. This repository also builds the animated cards for my [GitHub profile](https://github.com/Ravikiranreddybada).

[Open the site](https://ravikiranreddy.online)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake-dark.svg">
  <img alt="Animated snake eating Ravi Kiran Reddy's GitHub contributions over the past year" src="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake.svg" width="100%">
</picture>

## How it works

```text
src/data/profile.js      name, links, skills and other text
src/data/projects.js     project text and numbers for the website and the GitHub profile
        |
        +--> src/components/*                  the website (React, Tailwind)
        |      src/models/*                    five small models: plain functions, no UI
        |      src/labs/*                      the controls and drawings for the models
        |      src/motion/*                    the pixel field, the pointer and the smooth scroll
        |
        +--> scripts/build-readme-art.mjs      drawings for the GitHub profile
        +--> scripts/build-readme.mjs          the profile README
```

- The site shows the real source of each model and also runs it. Vite loads the same file two times: as a module and as text. The line that runs lights up.
- The models use made-up data. They are not client code.
- One WebGL draw call shows 14,000 pixels (7,500 on phones). `forms.js` gives each pixel a home in every picture, and the scroll moves the pixels from one picture to the next. The name is a real heading, and the pixels land on its letters.
- Without WebGL the page shows the plain heading and hides the pixel pictures. The pause button and reduced motion show still pictures.
- Amber always means "you can change this". Blue is work and links. Green is my own projects. Red is an alert.
- GitHub removes JavaScript and web fonts from a README. The drawings use CSS animation and carry a small font subset inside each SVG.
- Reduced motion shows the result at once. Models stop when they are off screen.

## Commands

```bash
npm install
npm run dev       # local site
npm run lint
npm test          # model and motion tests
npm run check     # every project is complete, no old numbers
npm run build     # also runs check and test
npm run art       # writes the drawings to ../github-profile/assets
npm run readme    # writes ../github-profile/README.md
```

The [contribution snake workflow](.github/workflows/contribution-snake.yml) redraws the snake and the 3D skyline each day on the `output` branch.
