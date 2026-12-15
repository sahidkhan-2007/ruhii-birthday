# For Ruhii — Birthday Surprise

A private, mobile-first birthday story built with React + Vite. Photos are bundled locally in `src/assets/images`; nothing is uploaded to a third-party image host. No analytics, backend, or API keys are used.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. No environment variables are required.

## Personalise everything

Edit `src/config/siteConfig.js`:

- `girlfriendName`, `birthdayDate`, `pin`, `senderName`, `specialDate`
- `heroMessage`, `letter`, `appreciation`, `memories`, `photos`
- `audio.trackTitle`, `audio.artistName`, `audio.audioFile`, `audio.coverPhoto`

The supplied five images are already copied into `src/assets/images/`. Replace those files or update their imports in the config. Keep each image's `alt` text meaningful. Photo framing is controlled per memory using `position` and per-image CSS object positioning.

### Audio and voice

Audio and voice message are optional. Add your own audio files under `public/audio/`, then set `audio.audioFile` in `siteConfig.js` to a path such as `/audio/song.mp3`. The custom music player appears only when a track is configured; it never auto-plays. The voice-message slot is intentionally absent until you supply a recording.

## Notes

- The six-digit PIN is a playful front-end gate, not real authentication. It is visible in the client bundle and should not be used to protect sensitive information.
- The countdown uses the browser's local date and the configured birthday date.
- The cake uses a small procedural Three.js scene, with a lightweight CSS fallback for devices where WebGL is unavailable.
- `robots` is set to `noindex,nofollow` in `index.html`.
- The experience honours `prefers-reduced-motion`.
