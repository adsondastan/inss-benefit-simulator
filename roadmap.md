# Task roadmap

- [x] Replace the current VSL with the supplied Drive video and preserve its full frame.
- [x] Add the three uploaded social-proof videos without cropping.
- [x] Optimize media loading while preserving complete playback.

## Implementation notes

- The VSL now uses the uploaded native MP4 asset, with metadata-only preload and its original aspect ratio preserved.
- The three social-proof MP4 assets are displayed with native controls and `preload="none"` so they are not downloaded until playback is requested.
- The primary call-to-action is revealed when the viewer reaches at least 50% of the VSL.
- Midpoint detection has focused unit tests in `src/lib/video-progress.test.ts`.
