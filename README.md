# TB UID Checker

Lightweight Free Fire UID lookup website starter. The ZIP is intentionally small.

## Run locally
1. Install Node.js 18 or newer.
2. Extract this ZIP.
3. Copy `.env.example` to `.env`.
4. Put your API URL and API key in `.env`.
5. Run `npm install`
6. Run `npm start`
7. Open http://localhost:3000

## Important API integration note
The sample server sends `POST` JSON `{ "uid": "..." }` and an `Authorization: Bearer ...` header.
Your provider may require a different URL, method, headers, or parameter names. Update the fetch
request in `server.js` to match the provider's API documentation. The browser never receives
your API key. Do not put a private API key in `public/app.js` or `public/index.html`.

This starter displays the API's JSON response. It does not invent player data and will not return
real player details until your working API is configured.
