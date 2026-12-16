#!/usr/bin/env python3
"""One-command build & deploy script for jtworld-site -> Tencent Cloud."""

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
REMOTE_HOST = "tencent"
REMOTE_DIR = "/var/www/jtworld-site"


def run(cmd: list[str], cwd: Path | None = None) -> None:
    print(f"+ {' '.join(cmd)}")
    res = subprocess.run(cmd, cwd=cwd)
    if res.returncode != 0:
        sys.exit(res.returncode)


def main() -> None:
    npm = "npm.cmd" if sys.platform == "win32" else "npm"
    run([npm, "run", "build"], cwd=ROOT)
    if not DIST.exists():
        print("Error: dist/ directory not found after build.", file=sys.stderr)
        sys.exit(1)

    archive = ROOT / ".deploy-dist.tar.gz"
    if archive.exists():
        archive.unlink()
    try:
        run(["tar", "-czf", str(archive), "-C", str(DIST), "."])
        run(["scp", str(archive), f"{REMOTE_HOST}:/tmp/jtworld-dist.tar.gz"])
        remote_cmd = (
            f"sudo mkdir -p {REMOTE_DIR} && "
            f"sudo find {REMOTE_DIR} -mindepth 1 -delete && "
            f"sudo tar -xzf /tmp/jtworld-dist.tar.gz -C {REMOTE_DIR} && "
            f"sudo chown -R www-data:www-data {REMOTE_DIR} && "
            f"rm -f /tmp/jtworld-dist.tar.gz && "
            f"sudo nginx -t && sudo systemctl reload nginx"
        )
        run(["ssh", REMOTE_HOST, remote_cmd])
    finally:
        if archive.exists():
            archive.unlink()

    print("\nDeploy complete: https://blog.jtworld.cn/")


if __name__ == "__main__":
    main()
