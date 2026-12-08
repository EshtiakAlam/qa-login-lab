# qa-login-lab

A tiny static site behind a fake login wall, for testing the Optimizely QA Agent (CJS-13496).

- Test credentials: `qa-tester` / `letmein-qa`. They are fake and protect nothing.
- Login sets the cookie `qa_session=1` (path `/`). Gated content is stamped from a `<template>` only after login, so a logged-out visitor's DOM holds only the sign-in form.
- Optimizely snippet: project `5495755429904384`. It is the first tag in `<head>` of `index.html`, `pricing.html` and `404.html`. Plain HTML can't share it across pages, so change all three together: `grep -n 5495755429904384 *.html`.
- Deployed with GitHub Pages from the `main` branch root.
