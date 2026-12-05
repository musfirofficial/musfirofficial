import argparse
import glob
import shutil
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

WIDTH = 1920
HEIGHT = 1080
DURATION = 20.0
FPS = 60
SUBFRAMES = 4


def find_ffmpeg() -> str:
    sys_ffmpeg = shutil.which("ffmpeg")
    if sys_ffmpeg:
        return sys_ffmpeg
    matches = sorted(glob.glob(str(Path.home() / ".cache/ms-playwright/ffmpeg-*/ffmpeg-linux*")))
    for m in matches:
        p = Path(m)
        if p.is_file() and p.name.startswith("ffmpeg-linux"):
            return str(p)
    raise FileNotFoundError("ffmpeg not found in PATH or ~/.cache/ms-playwright")


def launch_browser(p):
    try:
        return p.chromium.launch(channel="chromium")
    except Exception:
        matches = sorted(glob.glob(str(Path.home() / ".cache/ms-playwright/chromium-*/chrome-linux64/chrome")))
        if matches:
            return p.chromium.launch(executable_path=matches[-1])
        raise


def render_preview(html_path: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    beats = 40
    with sync_playwright() as p:
        browser = launch_browser(p)
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
        page.goto(html_path.resolve().as_uri(), wait_until="networkidle")
        for b in range(beats + 1):
            t = min(DURATION, b * 0.5)
            page.evaluate(f"window.seek({t:.4f})")
            out_file = out_dir / f"beat_{b:02d}_t{t:05.2f}s.png"
            page.screenshot(path=str(out_file))
        browser.close()
    print(f"Saved {beats + 1} beat preview frames to {out_dir}")


def render_video(html_path: Path, output_mp4: Path) -> None:
    ffmpeg_bin = find_ffmpeg()
    total_frames = int(DURATION * FPS)
    sub_fps = FPS * SUBFRAMES

    ffmpeg_cmd = [
        ffmpeg_bin,
        "-y",
        "-f", "image2pipe",
        "-vcodec", "png",
        "-r", str(sub_fps),
        "-i", "-",
        "-vf", f"tmix=frames={SUBFRAMES}:weights='1 1 1 1',fps={FPS}",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "16",
        "-preset", "slow",
        str(output_mp4),
    ]

    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)

    with sync_playwright() as p:
        browser = launch_browser(p)
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
        page.goto(html_path.resolve().as_uri(), wait_until="networkidle")

        for frame_idx in range(total_frames):
            for sub_idx in range(SUBFRAMES):
                t = ((frame_idx + (sub_idx + 0.5) / SUBFRAMES) / total_frames) * DURATION
                page.evaluate(f"window.seek({t:.6f})")
                png_bytes = page.screenshot(type="png")
                proc.stdin.write(png_bytes)

        browser.close()

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg exited with code {proc.returncode}")
    print(f"Rendered {output_mp4} ({WIDTH}x{HEIGHT}, {DURATION}s @ {FPS}fps)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--html", type=Path, default=Path("video.html"))
    parser.add_argument("--out", type=Path, default=Path("portfolio.mp4"))
    parser.add_argument("--preview", action="store_true", help="Render 1 frame per beat")
    args = parser.parse_args()

    if args.preview:
        render_preview(args.html, Path("beat_previews"))
    else:
        render_video(args.html, args.out)