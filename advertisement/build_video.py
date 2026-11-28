#!/usr/bin/env python3
"""Build the narrated CampusVerse advertisement from current app screenshots.

Run with the prepared gTTS environment:
  /tmp/opencode/tts-venv/bin/python advertisement/build_video.py

The script creates narration clips with gTTS, measures them with ffprobe,
renders one formal parchment card per screenshot with ffmpeg, and concatenates
the result into a single MP4. All claims stay inside the project's evidence
boundaries: sample forms, no approval, no production security, no outcomes.
"""

from __future__ import annotations

import hashlib
import json
import subprocess
import time
from pathlib import Path

from gtts import gTTS

ROOT = Path(__file__).resolve().parent.parent
SHOTS_DIR = ROOT / "public" / "app-shots-current"
OUT_DIR = ROOT / "advertisement"
WORK_DIR = OUT_DIR / "build"
TEXT_DIR = WORK_DIR / "text"
AUDIO_DIR = WORK_DIR / "audio"
CLIPS_DIR = WORK_DIR / "clips"
OUTPUT = OUT_DIR / "eapihs-campusverse-advertisement.mp4"

FONT_SERIF_BOLD = "/usr/share/fonts/noto/NotoSerif-Bold.ttf"
FONT_SERIF_ITALIC = "/usr/share/fonts/noto/NotoSerif-Italic.ttf"
FONT_SERIF_REGULAR = "/usr/share/fonts/noto/NotoSerif-Regular.ttf"

# (image, eyebrow, title, subtitle, narration)
# The 30 screenshots follow the presentation's app-tour order, then the arcade.
SCENES = [
    (None, "EAPIHS · NOVEMBER 2026", "EAPIHS\nCAMPUSVERSE", "An Integrated Campus Website and Learning Portal\nLearn Something New Every Day",
     "EAPIHS CampusVerse. An integrated campus website and learning portal. Learn Something New Every Day."),
    ("portal-1280.png", "01 · SCHOOL PORTAL", "EAP PORTAL", "The bundled school front door",
     "The EAP Portal is the bundled school front door, with prospectus-style structure, directories and contact material."),
    ("today-1280.png", "02 · DAILY START", "TODAY", "A calm daily dashboard",
     "Today gathers navigation, a Philippine-time clock, daily entry points and shortcuts into one calm dashboard."),
    ("library-1280.png", "03 · LEARNING LIBRARY", "LEARNING\nLIBRARY", "22 explainers · 5 study paths",
     "The Learning Library holds twenty-two original explainers, five guided study paths, source links and draft labels."),
    ("article-1280.png", "04 · READER", "ARTICLE READER", "Reading, sources and citation tools",
     "Each article page keeps the explanation, source list, related reading and citation help together in one reader."),
    ("solver-1280.png", "05 · SAFETY", "SCHOOL PROBLEM\nSOLVER", "Urgent guidance before study tips",
     "The School Problem Solver offers thirteen safety-first guides, with urgent guidance placed before study tips."),
    ("emergency-1280.png", "06 · SUPPORT ROUTES", "CRISIS\nCONTACTS", "Philippine-first support routes",
     "Crisis Contacts keeps Philippine-first support routes close to the solver, without claiming to be a crisis service."),
    ("arcade-1280.png", "07 · PRACTICE", "PRACTICE ARCADE", "Eleven games · no rankings",
     "The Practice Arcade gathers eleven distinct games with local progress and no ranks, ratings or leaderboards."),
    ("planner-1280.png", "08 · ORGANISATION", "PLANNER · BUDGET\n· NOTES", "Local organisation tools",
     "Planner, Budget and Notes support local organisation, a source-linked ledger and a sanitised notes studio."),
    ("groups-1280.png", "09 · STUDY ROOMS", "STUDY GROUPS", "Channel-style rooms",
     "Study Groups are channel-style text rooms with join codes, study channels and a play-together flow."),
    ("group-chat-1280.png", "10 · ROOM CHAT", "ROOM CHAT", "Study channels, not social feeds",
     "Room Chat uses those same channels, with keyboard-operable controls and shared study activities."),
    ("calculator-1280.png", "11 · TOOL", "CALCULATOR", "Parsed, not executed",
     "The Calculator uses a tokenizer and parser for user input, rather than dynamic code execution."),
    ("companions-1280.png", "12 · ILLUSTRATION", "ANIMATED\nCOMPANIONS", "Scripted study illustrations",
     "Four companions react to app moments with scripted hints. They are illustrations, not live advice."),
    ("strands-1280.png", "13 · STRANDS", "STRANDS", "Well-being · ICT help · Citizenship",
     "The Strands hub separates well-being, ICT help, citizenship and strand tools, with emergency-first guidance."),
    ("assistant-1280.png", "14 · STUDY HELP", "STUDY ASSISTANT", "Safety before model help",
     "The Study Assistant explains provider-backed help behind a server route, with urgent safety guidance first."),
    ("references-1280.png", "15 · SOURCES", "REFERENCES", "Source list and citation help",
     "References mirrors the registered source list and explains how to cite the app without collecting data."),
    ("profile-1280.png", "16 · PRIVACY", "PRIVATE PROFILE", "Owner-only view",
     "The profile is an owner-only view of local identity and progress, with no public player pages."),
    ("install-1280.png", "17 · RETURN VISITS", "INSTALL GUIDE", "Return visits without a paid platform",
     "The Install Guide explains how to add CampusVerse to a phone or computer and what works after first load."),
    ("admin-portal-1280.png", "18 · DEMO ENTRANCE", "DEMO ADMIN\nPORTAL", "Clearly labelled school-process entrance",
     "The Demo Admin Portal is the sole route to the Records Lab, with ready tools and clearly unready cards."),
    ("records-lab-1280.png", "19 · SAMPLE FORMS", "RECORDS LAB", "Sample SF1–SF10 forms repository",
     "The Records Lab demonstrates a forms catalogue, yearly checklist, simulated handoff, export view and sample summary."),
    ("chess-1280.png", "G1 · PRACTICE", "CAMPUS CHESS", "Rules-first practice · no rating",
     "Campus Chess uses a tested local engine with five practice levels and no rating."),
    ("canteen-crew-1280.png", "G2 · PRACTICE", "CANTEEN CREW", "Two-role cooperative play",
     "Canteen Crew pairs a twelve-level local core with a shared two-role room board for chef and runner moves."),
    ("word-1280.png", "G3 · PRACTICE", "WORD FORGE", "Language practice",
     "Word Forge brings language practice into a distinct room-score layout."),
    ("equation-1280.png", "G4 · PRACTICE", "EQUATION FORGE", "Number-pattern practice",
     "Equation Forge gives students number-pattern practice under the same local progress rules."),
    ("mystery-1280.png", "G5 · PRACTICE", "THE MISSING\nMARGIN", "Reading clues with evidence",
     "The Missing Margin turns close reading and clue checking into a practice mystery."),
    ("pattern-1280.png", "G6 · PRACTICE", "PATTERN PURSUIT", "Notice and extend",
     "Pattern Pursuit asks students to notice and extend patterns in a fast, keyboard-aware interface."),
    ("memory-1280.png", "G7 · PRACTICE", "STUDY SHELF", "Recall practice · no public comparison",
     "Study Shelf gives memory practice with a shelf-style board and no public comparison."),
    ("focus-1280.png", "G8 · PRACTICE", "SIGNAL GARDEN", "Attention practice without ranking",
     "Signal Garden uses a calm visual field for attention practice without ranking students."),
    ("code-1280.png", "G9 · PRACTICE", "CIPHER DESK", "Code and clue practice",
     "Cipher Desk turns symbol and clue work into short practice rounds."),
    ("css-atelier-1280.png", "G10 · PRACTICE", "CSS ATELIER", "Safe, fixed-task practice",
     "CSS Atelier uses a fixed task bank, and only bank declarations reach the live preview."),
    ("cortex-run-1280.png", "G11 · PRACTICE", "CORTEX RUN", "Timed recall practice",
     "Cortex Run closes the arcade with timed recall practice under the same no-ranking rule."),
    (None, "EAPIHS · NOVEMBER 2026", "EVIDENCE,\nNOT CLAIMS", "Portal · workspace · sample forms\nQuestions are welcome",
     "CampusVerse presents evidence, not overclaims. Portal, workspace and sample forms, together in one honest demonstration."),
]


def run(command: list[str]) -> None:
    subprocess.run(command, check=True)


def probe_duration(path: Path) -> float:
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "json", str(path)],
        check=True, capture_output=True, text=True
    )
    return float(json.loads(result.stdout)["format"]["duration"])


def audio_is_valid(path: Path) -> bool:
    if not path.exists() or path.stat().st_size == 0:
        return False
    try:
        return probe_duration(path) > 0
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError):
        return False


def write_text(path: Path, value: str) -> str:
    path.write_text(value, encoding="utf-8")
    # Keep filtergraph paths relative: the project path contains spaces and
    # parentheses, which the ffmpeg filter parser would otherwise misread.
    return path.relative_to(ROOT).as_posix()


def narration_file(index: int, narration: str) -> Path:
    digest = hashlib.sha256(narration.encode("utf-8")).hexdigest()[:12]
    path = AUDIO_DIR / f"voice_{index:02d}_{digest}.mp3"
    if audio_is_valid(path):
        return path
    path.unlink(missing_ok=True)
    for attempt in range(5):
        try:
            gTTS(narration, lang="en", slow=False).save(str(path))
            if audio_is_valid(path):
                return path
        except Exception:
            pass
        path.unlink(missing_ok=True)
        time.sleep(2 ** attempt)
    raise RuntimeError(f"could not create valid narration audio: {path}")


def text_filter(font: str, textfile: str, size: int, color: str, x: str, y: str,
                width: int | None = None, spacing: int = 6) -> str:
    parts = [
        f"fontfile={font}",
        f"textfile={textfile}",
        "expansion=none",
        f"fontsize={size}",
        f"fontcolor={color}",
        f"x={x}",
        f"y={y}",
        f"line_spacing={spacing}",
        "fix_bounds=true",
    ]
    return "drawtext=" + ":".join(parts)


def card_filters(duration: float, eyebrow: str, title: str, subtitle: str) -> str:
    """Formal parchment card with a Renaissance palette and readable serif type."""
    return ",".join([
        "drawbox=x=100:y=96:w=1080:h=528:color=0x1d0f0d:t=fill",
        "drawbox=x=104:y=100:w=1072:h=520:color=0xf5f6ec:t=fill",
        "drawbox=x=104:y=100:w=1072:h=520:color=0xb6936a:t=4",
        "drawbox=x=116:y=112:w=1048:h=496:color=0xb6936a:t=1",
        text_filter(FONT_SERIF_BOLD, eyebrow, 18, "0x37564f", "(w-text_w)/2", "150"),
        text_filter(FONT_SERIF_BOLD, title, 54, "0x1d0f0d", "(w-text_w)/2", "214", spacing=8),
        "drawbox=x=440:y=386:w=400:h=2:color=0xb6936a:t=fill",
        text_filter(FONT_SERIF_ITALIC, subtitle, 27, "0x7b2318", "(w-text_w)/2", "420", spacing=7),
        text_filter(FONT_SERIF_REGULAR, write_text(TEXT_DIR / "card_footer.txt", "EAPIHS CAMPUSVERSE · NOVEMBER 2026"), 15, "0x4b4338", "(w-text_w)/2", "552"),
        f"fade=t=in:st=0:d=0.35,fade=t=out:st={duration - 0.35:.3f}:d=0.35",
    ])


def shot_filters(duration: float, eyebrow: str, title: str, subtitle: str) -> str:
    """Screenshot on the left, opaque parchment caption panel on the right."""
    return ",".join([
        "drawbox=x=36:y=112:w=788:h=496:color=0xb6936a:t=3",
        "drawbox=x=842:y=100:w=398:h=520:color=0xf5f6ec:t=fill",
        "drawbox=x=842:y=100:w=398:h=520:color=0xb6936a:t=3",
        "drawbox=x=854:y=112:w=374:h=496:color=0xb6936a:t=1",
        text_filter(FONT_SERIF_BOLD, eyebrow, 15, "0x37564f", "872", "132", width=338),
        text_filter(FONT_SERIF_BOLD, title, 29, "0x1d0f0d", "872", "176", width=338, spacing=5),
        "drawbox=x=872:y=292:w=338:h=1:color=0xb6936a:t=fill",
        text_filter(FONT_SERIF_ITALIC, subtitle, 20, "0x7b2318", "872", "320", width=338, spacing=5),
        text_filter(FONT_SERIF_REGULAR, write_text(TEXT_DIR / "shot_footer.txt", "EAPIHS CAMPUSVERSE · 2026"), 14, "0x4b4338", "872", "578"),
        f"fade=t=in:st=0:d=0.28,fade=t=out:st={duration - 0.28:.3f}:d=0.28",
    ])


def render_card(index: int, audio: Path, duration: float,
                eyebrow_file: str, title_file: str, subtitle_file: str) -> Path:
    clip = CLIPS_DIR / f"clip_{index:02d}.mp4"
    filters = (
        f"color=c=0x1d0f0d:s=1280x720:r=12,format=yuv420p[bg];"
        f"[bg]{card_filters(duration, eyebrow_file, title_file, subtitle_file)}[v];"
        f"[0:a]volume=1.55,aformat=sample_rates=44100:channel_layouts=stereo,"
        f"apad,atrim=0:{duration:.3f}[a]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", str(audio),
        "-filter_complex", filters,
        "-map", "[v]", "-map", "[a]",
        "-t", f"{duration:.3f}",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
        "-pix_fmt", "yuv420p", "-r", "12",
        "-c:a", "aac", "-b:a", "128k", "-ar", "44100",
        str(clip),
    ])
    return clip


def render_shot(index: int, image: Path, audio: Path, duration: float,
                eyebrow_file: str, title_file: str, subtitle_file: str) -> Path:
    clip = CLIPS_DIR / f"clip_{index:02d}.mp4"
    filters = (
        f"[0:v]scale=780:488:force_original_aspect_ratio=increase,crop=780:488,"
        f"fps=12,format=yuv420p[shot];"
        f"color=c=0x1d0f0d:s=1280x720:r=12,format=yuv420p[bg];"
        f"[bg][shot]overlay=x=40:y=116[base];"
        f"[base]{shot_filters(duration, eyebrow_file, title_file, subtitle_file)}[v];"
        f"[1:a]volume=1.55,aformat=sample_rates=44100:channel_layouts=stereo,"
        f"apad,atrim=0:{duration:.3f}[a]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-loop", "1", "-framerate", "12", "-i", str(image),
        "-i", str(audio),
        "-filter_complex", filters,
        "-map", "[v]", "-map", "[a]",
        "-t", f"{duration:.3f}",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
        "-pix_fmt", "yuv420p", "-r", "12",
        "-c:a", "aac", "-b:a", "128k", "-ar", "44100",
        str(clip),
    ])
    return clip


def main() -> None:
    for directory in (OUT_DIR, WORK_DIR, TEXT_DIR, AUDIO_DIR, CLIPS_DIR):
        directory.mkdir(parents=True, exist_ok=True)

    missing_shots = [
        image_name for image_name, *_ in SCENES
        if image_name and not (SHOTS_DIR / image_name).exists()
    ]
    if missing_shots:
        raise FileNotFoundError(f"missing screenshots: {', '.join(missing_shots)}")

    transcript = [
        "# EAPIHS CampusVerse advertisement transcript",
        "",
        "Formal narration and on-screen text for `eapihs-campusverse-advertisement.mp4`.",
        "All app visuals are current screenshots from `public/app-shots-current/`.",
        "",
    ]
    clips: list[Path] = []

    for index, (image_name, eyebrow, title, subtitle, narration) in enumerate(SCENES):
        audio = narration_file(index, narration)
        duration = max(4.0, probe_duration(audio) + 0.65)
        eyebrow_file = write_text(TEXT_DIR / f"eyebrow_{index:02d}.txt", eyebrow)
        title_file = write_text(TEXT_DIR / f"title_{index:02d}.txt", title)
        subtitle_file = write_text(TEXT_DIR / f"subtitle_{index:02d}.txt", subtitle)

        if image_name is None:
            clip = render_card(index, audio, duration, eyebrow_file, title_file, subtitle_file)
        else:
            image = SHOTS_DIR / image_name
            if not image.exists():
                raise FileNotFoundError(image)
            clip = render_shot(index, image, audio, duration, eyebrow_file, title_file, subtitle_file)
        clips.append(clip)

        transcript.extend([
            f"## {index:02d}",
            "",
            f"**On screen:** {eyebrow} — {title.replace(chr(10), ' / ')} — {subtitle.replace(chr(10), ' / ')}",
            "",
            f"**Voice:** {narration}",
            "",
        ])
        print(f"[{index + 1:02d}/{len(SCENES):02d}] {clip.name} ({duration:.2f}s)", flush=True)

    (OUT_DIR / "TRANSCRIPT.md").write_text("\n".join(transcript), encoding="utf-8")

    concat_list = WORK_DIR / "concat.txt"
    concat_list.write_text(
        "\n".join(f"file '{clip}'" for clip in clips) + "\n",
        encoding="utf-8"
    )
    run([
        "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
        "-i", str(concat_list), "-c", "copy", "-movflags", "+faststart", str(OUTPUT)
    ])
    print(f"Wrote {OUTPUT} ({probe_duration(OUTPUT):.1f}s)", flush=True)


if __name__ == "__main__":
    main()
