# Royal Haven

A luxury real-estate experience built with React 19 and Vite.

## Development

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

## Notes

- Client-side routing is powered by React Router.
- Motion and page transitions use Framer Motion.
- Property and inquiry data currently use the local mock adapter in `src/api/base44Client.js`. Connect a production backend before relying on persistent inquiries or live listings.
- Deploy the generated `dist` directory to your static hosting provider. Configure the host to rewrite unknown paths to `/index.html` so direct visits to client-side routes work.
