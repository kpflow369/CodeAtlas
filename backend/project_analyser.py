import os

REPO_DIR = "./repos/project"

SKIP_DIRS = {
    ".git",
    ".github",
    "node_modules",
    "venv",
    "__pycache__",
    ".idea",
    ".vscode",
    "dist",
    "build",
    ".next",
    "target"
}

IMPORTANT_FILES = {
    "README.md",
    "package.json",
    "requirements.txt",
    "Cargo.toml",
    "go.mod",
    "pom.xml",
    "build.gradle",
    "pubspec.yaml",
    "composer.json",
    "Gemfile",
    "hardhat.config.js",
    "hardhat.config.ts",
    "vite.config.js",
    "vite.config.ts",
    "next.config.js",
    "tsconfig.json",
    "Dockerfile",
    "docker-compose.yml"
}


def analyze_project():
    project_data = []
    extensions = {}
    folders = set()
    total_files = 0
    important_found = []

    for root, dirs, files in os.walk(REPO_DIR):

        dirs[:] = [
            d
            for d in dirs
            if d not in SKIP_DIRS
        ]

        folders.add(
            os.path.relpath(root, REPO_DIR)
        )

        for file in files:
            total_files += 1

            ext = os.path.splitext(file)[1]

            if ext:
                extensions[ext] = extensions.get(ext, 0) + 1

            if file in IMPORTANT_FILES:
                path = os.path.join(root, file)

                relative_path = os.path.relpath(path, REPO_DIR)

                important_found.append(relative_path)

                try:
                    with open(path, "r", encoding="utf-8", errors="ignore"
                    ) as f:

                        content = "".join(f.readlines()[:200])

                        project_data.append(

f"""
==================================================
FILE : {relative_path}
==================================================

{content}

"""
                        )

                except Exception:

                    pass

    summary = f"""

==================================================
REPOSITORY SUMMARY
==================================================

Total Files

{total_files}

Folder Structure

{chr(10).join(sorted(folders))}

Programming Languages / Extensions

"""

    for ext, count in sorted(extensions.items(), key=lambda x: x[1], reverse=True):
        summary += f"{ext} : {count}\n"

    summary += "\nImportant Files\n\n"

    for file in important_found:
        summary += f"- {file}\n"

    summary += "\nLikely Technologies\n\n"

    if "package.json" in str(important_found):
        summary += "- Node.js\n"

    if "requirements.txt" in str(important_found):
        summary += "- Python\n"

    if "Cargo.toml" in str(important_found):
        summary += "- Rust\n"

    if "go.mod" in str(important_found):
        summary += "- Go\n"

    if "hardhat.config.js" in str(important_found) or "hardhat.config.ts" in str(important_found):
        summary += "- Hardhat\n"

    if "vite.config.js" in str(important_found) or "vite.config.ts" in str(important_found):
        summary += "- Vite\n"

    if "next.config.js" in str(important_found):
        summary += "- Next.js\n"

    if "Dockerfile" in str(important_found):
        summary += "- Docker\n"

    project_data.insert(0, summary)

    return "\n".join(project_data)