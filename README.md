# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Contact form Telegram integration (local Express API)

1. Create a `.env` file in the project root:

   - `TELEGRAM_BOT_TOKEN=...`
   - `TELEGRAM_CHAT_ID=...`
   - `PORT=5174` (optional)

2. Install dependencies:

   - `npm install`

3. Run `npm run dev` to start Vite and the API server together.

Notes:

- The frontend calls `POST /api/contact`.
- In development, Vite proxies `/api/*` to `http://localhost:5174`.
- Do not commit your `.env` (it contains your bot token).

## PangGPT

Set `OPENROUTER_API_KEY` for OpenRouter, `GEMINI_CHATBOT_API` for Gemini, or both. Set the same values in the Vercel project's environment for production. Existing `CHATBOT_MODEL_API` values still work. See `.env.example` for the default model IDs and override names.

OpenRouter runs first when configured. Gemini is the fallback when its key is set. An OpenRouter-only setup uses `CHATBOT_MODEL_B` as its fallback. Each model attempt has a 7.5-second deadline.

`PANGGPT_MAX_OUTPUT_TOKENS` defaults to 768 per model attempt and accepts integers from 64 to 2,048. The latest message can be up to 1,000 characters. The server keeps up to three recent exchanges and drops the oldest exchanges first to fit a 12,000-byte input text budget, including the system prompt. Providers count input tokens with their own tokenizers.

Each API instance allows 30 chat requests per IP per hour. For a rate limit across Vercel instances, configure a [Vercel Firewall rate limit](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) for `POST /api/panggpt`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
