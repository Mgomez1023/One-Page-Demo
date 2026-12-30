# Rosebud Co.

One-page demo site. Vite + React, no other UI dependencies.

    npm install
    npm run dev      # local
    npm run build    # production build in dist/

| Change this | In this file |
| --- | --- |
| Your phone number, demo businesses, questions, answers | `src/content.js` |
| Where answers come from (scripted now, real agent later) | `src/agent.js` |
| Demo looks (spa, flooring, salon) | `src/themes.css` and `src/components/Scenes.jsx` |
| Colors and fonts | top of `src/styles.css` |
| The rose. `open` runs from 0 (bud) to 1 (bloom) | `src/components/Rose.jsx` |

Deploy: push to GitHub and import the repo in Vercel. It detects Vite by itself.
