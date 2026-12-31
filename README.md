# SecurePass

A lightweight, responsive password generator that creates passwords locally in your browser using the Web Crypto API.

## Features

- Generate passwords from 8 to 64 characters.
- Choose uppercase, lowercase, numbers, and symbols.
- Ensure at least one character from each selected character set.
- Live strength estimate and entropy calculation.
- One-click copy with clipboard support.
- Responsive interface with no dependencies, accounts, analytics, or backend.

## Run locally

No build tools are required. Clone the repository and open `index.html` in a modern browser:

```bash
git clone https://github.com/naitiksinghnegi/SecurePass.git
cd SecurePass
```

You can open `index.html` directly, or serve the folder locally:

```bash
python3 -m http.server 5500
```

Then visit http://localhost:5500.

## Security notes

- Password generation uses `crypto.getRandomValues()`, not `Math.random()`.
- Passwords are generated in the browser and are not sent to a server or saved by this app.
- Clipboard access is used only when you press Copy.
- Use a unique password for every account. For important accounts, consider a reputable password manager and enable multi-factor authentication.
- The strength label is an estimate, not a guarantee that a password is safe against every attack.

## Project structure

```text
SecurePass/
├── index.html
├── src/
│   ├── main.js
│   └── style.css
├── .gitignore
├── LICENSE
└── README.md
```

## License

MIT. See [LICENSE](LICENSE).
