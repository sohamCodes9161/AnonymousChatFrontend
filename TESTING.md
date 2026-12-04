# Testing

```bash
npm test          # all tests, once
npm run test:watch
```

- **Unit tests** (`tests/unit`) – pure helpers and stores: @mention parsing, message previews, JWT decoding, chat-theme resolution, toast/theme stores.
- **Component tests** (`tests/components`) – React Testing Library against the real components (e.g. the promise-based `confirm()` dialog).

CI (`.github/workflows/ci.yml`) runs lint, the tests and a production build on every push and pull request.
