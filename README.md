# Sameer Ahmadi, portfolio

My personal site: https://portfolio.sameerahmadi.com

Built with React, Vite, Tailwind CSS and React Router. It runs in Docker (Nginx) on my home server
and is online through a Cloudflare Tunnel.

## Run it locally

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run lint      # check the code
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Deploy

On the home server:

```bash
git pull
docker compose up -d --build   # builds the site and replaces the running container
```

The container is called `portfolio` and joins the Docker network `tunnel_network`, where the
`cloudflared` container sends visitors to `http://portfolio:80`. Port 3001 is only open to the
server itself (`curl -I http://127.0.0.1:3001` to test). Don't rename the container or drop the
network in `docker-compose.yml`, or the tunnel can't reach the site.

## Changing the content

Most changes are just editing a data file. No component code needed.

| What                                  | Where                        |
|---------------------------------------|------------------------------|
| Projects (text, links, steps)         | `src/data/projects.js`       |
| Architecture diagrams on project pages | `src/data/diagrams.js`      |
| Skills                                | `src/data/skills.js`         |
| Email, GitHub, LinkedIn, resume, photo | `src/data/site.js`          |
| About text and timeline               | `src/components/About.jsx`   |
| Hero text                             | `src/components/Hero.jsx`    |
| Resume PDF                            | `public/Sameer_Ahmadi_Resume.pdf` |
| Project screenshots                   | `public/screenshots/` (then add `images` or `cover` to the project) |

The comments at the top of `projects.js` and `diagrams.js` explain every field.

When you add or rename a project, also add its URL to `public/sitemap.xml` so search engines find it.

The link preview image (what LinkedIn, Discord and Slack show) is `public/og-image.jpg`, 1200x630.
When you replace it, bump the `?v=` number on the two `og-image.jpg` addresses in `index.html`,
so those sites fetch the new picture instead of the one they remembered.

## Colours

All colours live in `src/index.css`. Each `--color-*` value becomes a Tailwind class, so
`--color-heading` gives you `text-heading`, `--color-surface` gives you `bg-surface`, and so on.
Light is the default palette; `:root.dark` holds the dark mode values for the same names, so
every colour has one light and one dark value side by side. On a first visit the site follows the
system setting, and the sun/moon button in the nav switches it (the choice is remembered).

## Folder layout

```
src/
  pages/        Home and the project detail page
  components/   Sections (Hero, Projects, Skills, About, Contact) and small shared pieces
  data/         Everything you'd want to edit: projects, diagrams, skills, personal details
  lib/          Works out where diagram boxes and arrows go
public/         Files served as is (resume, logo, screenshots)
```
