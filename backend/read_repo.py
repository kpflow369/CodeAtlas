import os

REPO_DIR = "./repos/project"

SKIP_DIRS = {
    ".git",
    ".github",
    "node_modules",
    "venv",
    "__pycache__",
    "dist",
    "build",
    "target",
    ".idea",
    ".vscode",
    ".next",
    ".pytest_cache"
}

SKIP_EXTENSIONS = {
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".bmp",
    ".svg",
    ".ico",

    ".mp3",
    ".mp4",
    ".wav",
    ".mov",

    ".zip",
    ".rar",
    ".7z",
    ".gz",

    ".pdf",

    ".exe",
    ".dll",

    ".onnx",
    ".pt",
    ".pth",
    ".bin",

    ".class",
    ".o",
    ".so"
}

def read_repo():

    files_data = []

    print("\nReading repository...")

    for root, dirs, files in os.walk(REPO_DIR):

        dirs[:] = [
            d for d in dirs
            if d not in SKIP_DIRS
        ]

        for file in files:

            extension = os.path.splitext(file)[1]

            if extension.lower() in SKIP_EXTENSIONS:
                continue

            path = os.path.join(root, file)

            relative_path = os.path.relpath(
                path,
                REPO_DIR
            )

            try:

                with open(
                    path,
                    "r",
                    encoding="utf-8",
                    errors="ignore"
                ) as f:

                    content = f.read()

                files_data.append(
                    {
                        "path": relative_path,
                        "content": content
                    }
                )

            except Exception:

                continue

    print(f"Read {len(files_data)} files.")

    return files_data