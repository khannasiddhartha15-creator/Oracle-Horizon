# Oracle Horizon

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A React and Vite frontend for Oracle Horizon's astrology academy. The app lives in `client/` and runs locally without a backend or environment variables.

## Live Demo

[Visit Oracle Horizon](https://oracle-horizon.vercel.app)

## Local Development

Use Node.js 22.12 or newer and npm. The `.node-version` file selects Node 22 for compatible version managers such as `fnm`.

```sh
git clone https://github.com/Pratham-devv/Oracle-Horizon.git
cd Oracle-Horizon
npm run setup
npm run dev
```

Open `http://localhost:5173`, or use the address Vite prints if that port is busy. Run the following commands from the repository root:

| Command | Purpose |
| --- | --- |
| `npm run setup` | Install the exact dependencies from `client/package-lock.json`. |
| `npm run dev` | Start the local Vite server with hot reload. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Build the production site into `client/dist/`. |
| `npm run preview` | Serve an existing production build locally. |
| `npm run check` | Run lint and then build. |

## Project Structure

- `client/src/pages/` — page layouts
- `client/src/components/` — homepage sections and shared UI
- `client/src/assets/` — bundled images and graphics
- `client/src/index.css` — Tailwind CSS entry and global styles

Client dependencies and the lockfile stay in `client/`. To add a dependency, run `npm --prefix client install <package>` from the root. For Vercel deployment, keep `client` as the project root.

## Author

**Pratham-devv** - [GitHub](https://github.com/pratham-devv)

---
*Built with React and Vercel*

## Change log

- Hero section now has a proper mobile layout (cropped photo + real text and button on phones). Tablet and desktop look the same as before. File changed: `client/src/components/homepage/Hero.jsx`.
