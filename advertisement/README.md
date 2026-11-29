# CampusVerse advertisement

`eapihs-campusverse-advertisement.mp4` is a narrated, text-and-visual overview of the
current CampusVerse app. It uses the actual screenshots in
`public/app-shots-current/` so the visuals match the built application.

## Files

- `eapihs-campusverse-advertisement.mp4` — final 1280×720, 12 fps, 4:23 advertisement
  with a 44.1 kHz stereo narration track
- `TRANSCRIPT.md` — exact on-screen text and voice-over wording for all 32 scenes
- `build_video.py` — reproducible build script with audio validation and screenshot checks

## Rebuild

The narration is generated with gTTS and assembled with ffmpeg:

```bash
/tmp/opencode/tts-venv/bin/python advertisement/build_video.py
```

Intermediate narration clips, text files, and per-scene videos are written under
`advertisement/build/`. Delete that folder to force a full regeneration.

## Evidence boundaries

The script says only what the project can support: current app screens, Firebase-backed
prototype functions, local progress, no rankings, the signed school evaluation form,
and no implementation spending. It does not claim school or DepEd deployment approval,
a formal security audit, measured learning gains, or verified superiority over other systems.
