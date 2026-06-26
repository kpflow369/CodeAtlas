from git import Repo
import shutil
import os

def clone_repo(url):
    repo_path = "./repos/project"

    if os.path.exists(repo_path):
        shutil.rmtree(repo_path)

    Repo.clone_from(url, repo_path)

    print("Repo cloned successfully")