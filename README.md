# Random Joke

A small React app that fetches a random joke from a public API and shows it, with clear loading and error states. Built with React and Vite as part of the Crio XFetchJoke buildout.

- **Live demo:** https://xfetchjoke-cyan.vercel.app
- **Repository:** <apna-repo-link>

## Features

- "Fetch joke" button that calls https://official-joke-api.appspot.com/random_joke
- Initial state shows "No joke yet."
- While loading, the button text changes to "Fetching..." and is disabled, so duplicate requests cannot be sent
- On success, the setup and the punchline are shown
- On failure (network error or non-2xx response), "Could not fetch a joke. Try again." is shown with a "Try again" button
- Accessible: real buttons, keyboard focus styles, and live regions so screen readers announce the joke or the error
- Responsive card layout

## Tech stack

- React (hooks) and Vite
- Plain CSS (flexbox)
- Browser `fetch` API, no extra libraries

## Getting started

```bash
git clone <apna-repo-link>
cd xfetchjoke
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Use `npm run build` for a production build.

## How it works

- **State:** three `useState` values: `joke`, `loading` and `error`. The UI is drawn from these three only.
- **Fetching:** `fetchJoke` clears the old joke and error, sets `loading` to true, then calls the API with `async/await`.
- **Error handling:** `fetch` does not throw on HTTP errors such as 500, so the code checks `response.ok` and throws manually. A `try / catch / finally` block shows the error message and always turns loading off.
- **Retry:** the "Try again" button calls the same `fetchJoke` function.

## Note

The public joke API is free and can sometimes be unavailable (for example a 503 response). In that case the app shows the error message and lets the user retry.

## Testing

Covered by the Crio Cypress assessment, which stubs the API to test the joke, loading, disabled-button and error flows.