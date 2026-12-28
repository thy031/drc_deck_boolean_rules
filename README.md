# Deck Boolean Rules — Interactive Course Portal (`drc_l8`)

A self-contained, bilingual (**EN / 中文**) interactive learning portal built around a narrated video lesson (`lesson/final.mp4`). Students watch the guided video with synchronized captions and **strict sequential lab checkpoints**, then reinforce concepts through interactive SVG labs, a Python DRC simulator, and a shuffled quiz.

## Project Structure

```text
drc_l8/
├── index.html                        # Main interactive course portal (single-file HTML/CSS/JS)
├── tts.py                            # Per-line / per-slide TTS & WebVTT generator
├── README.md                         # Project documentation (this file)
├── lesson/
│   ├── final.mp4                     # Final rendered lesson video
│   ├── narration.wav                 # Master narration audio track
│   ├── serve.py                      # Local HTTP Range (206) server for testing
│   ├── deck_boolean_andnot_script.txt
│   ├── deck_boolean_andnot.en.vtt    # English WebVTT captions
│   └── deck_boolean_andnot.zh.vtt    # Chinese WebVTT captions
├── out/
│   ├── slides_audio/                 # Individual synthesized audio clips
│   ├── audio_list.txt                # ffmpeg concat manifest
│   ├── captions.en.vtt               # Generated English captions
│   └── timings.json                  # Exact per-line timestamps and frame counts
└── source/                           # Source assets / slide scripts
```

## Quick Start (Local Testing)

**Important:** Do **not** use `python -m http.server`. Python's built-in server lacks **HTTP Range (`206 Partial Content`)** support, which breaks video seeking and causes checkpoint resumes to jump back to `0:00`.

Run the included Range-capable server from the **root folder** (`drc_l8/`):

```bash
python3 lesson/serve.py
```

Then open `http://localhost:<port>/index.html` in your browser.

> **Path check:** Because `index.html` sits in the root folder and `final.mp4` sits inside `lesson/`, verify the `<video>` tag points to `lesson/final.mp4`:
> ```html
> <video id="vid" controls playsinline preload="metadata" src="lesson/final.mp4"></video>
> ```

## Regenerating Narration & Captions (`tts.py`)

`tts.py` auto-discovers `*_script.txt`, `script.txt`, or `transcript.txt` inside `.` and `lesson/`:

```bash
# Auto-detect (when a single matching script exists)
python3 tts.py

# Explicit script and output directory
python3 tts.py --transcript lesson/deck_boolean_andnot_script.txt --out out

# Fit the final line to an exact video duration
python3 tts.py --transcript lesson/deck_boolean_andnot_script.txt --total-duration 101.5 --gap 0.25 --out out
```

## Deploying to GitHub Pages

GitHub Pages only hosts static files and **ignores `serve.py`**. That works out of the box because GitHub's CDN natively supports HTTP Range (`206`) requests for video seeking.

1. Ensure `index.html` is at the repository root with `src="lesson/final.mp4"`.
2. Commit and push the static assets:
   ```bash
   git add index.html README.md lesson/final.mp4 lesson/*.vtt out/
   git commit -m "Deploy interactive course portal"
   git push origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source**.
4. Select **Deploy from a branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.

> **File size limit:** GitHub blocks regular pushes over **100 MB**. If `final.mp4` exceeds 100 MB, compress it with `ffmpeg` or host it externally and update the `<video src="...">` URL.