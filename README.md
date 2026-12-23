# Playa Palabra

A Spanish (Spain) word game for two children. React + Vite, works offline, no accounts or tracking.

    npm install
    npm run build && npm run preview    # then open the "Network" address on the iPad
    npm test                            # word tracking, rounds, and audio-file checks

## Online

Every push to `main` is tested, built and published by `.github/workflows/publish.yml` to
https://irynahowarth.github.io/playa-palabra/. Progress is stored on each device, never uploaded.

## Levels

Explorer: pictures and sound. Reader: the words are shown too, with a few more choices.
Pro: colours, spelling, changes to café orders and giving change.

## El chiringuito

Dishes, extras, gifts and everything the customers say are in `src/data/cafe.js`; the rules (order
size, highest bill, checking the tray) are in `src/lib/cafe.js`, and the pictures in `src/art/Cafe.jsx`.
Run `npm run audio` after changing anything that is said.

## Changing words

Edit `src/data/words.js`, then run `npm run audio`. Only new or changed phrases are made.
One-time setup for that (also needs `ffmpeg`):

    python3 -m venv tools/piper && tools/piper/bin/pip install piper-tts
    mkdir -p tools/voices
    for e in onnx onnx.json; do curl -L -o tools/voices/es_ES-sharvard-medium.$e \
      https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_ES/sharvard/medium/es_ES-sharvard-medium.$e; done

Avoid `npm run audio -- --all`: the bundled files were each checked with speech recognition and
the clearest of several takes was kept, and `--all` would overwrite them.

A new word also needs a picture: clothes in `src/art/Clothes.jsx`, food in `src/art/Food.jsx`, parts
of a scene in `Child.jsx`, `Face.jsx`, `Hands.jsx` or `Tree.jsx` (plus a spot in `src/data/positions.js`).

Licences: see `public/CREDITS.txt`.
