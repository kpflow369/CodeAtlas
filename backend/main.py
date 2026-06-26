from clone_repo import clone_repo
from read_repo import read_repo

from chunker import chunk_text

from embedder import create_embedding

from vector_store import VectorStore

from retriever import retrieve

from answer_generator import generate_answer

from project_analyser import analyze_project

from prompt_answer import project_answer

from chat_memory import clear_conversation


PROJECT_QUERIES = [
    "project",
    "overview",
    "summary",
    "architecture",
    "tech stack",
    "technology",
    "technologies",
    "framework",
    "resume",
    "recruiter",
    "features",
    "folder structure",
    "what does this project do",
    "explain this project"
]


def is_project_query(query):

    query = query.lower()

    return any(
        keyword in query
        for keyword in PROJECT_QUERIES
    )


def main():

    print("=" * 60)
    print("CodeAtlas")
    print("=" * 60)

    url = input("\nGitHub Repository URL : ")

    clone_repo(url)

    clear_conversation()

    files = read_repo()

    all_chunks = []

    print("\nCreating Chunks...")

    for file in files:
        chunks = chunk_text(file["content"])

        for chunk in chunks:
            all_chunks.append({"path": file["path"], "chunk": chunk})

    print(f"\nTotal Chunks : {len(all_chunks)}")

    vector_store = VectorStore()

    print("\nCreating Embeddings...")

    for chunk in all_chunks:
        embedding = create_embedding(chunk["chunk"])
        vector_store.add(embedding, chunk)

    print("\nRepository Indexed Successfully!")
    print("\nType 'exit' to quit.")

    while True:

        query = input("\nAsk : ")

        if query.lower() == "exit":
            break

        if is_project_query(query):

            repo_summary = analyze_project()

            answer = project_answer(repo_summary, query)

            print("\n")
            print(answer)

            continue

        results = retrieve(query, vector_store)

        retrieved_chunks = [
            chunk
            for score, chunk in results
        ]

        answer = generate_answer(query, retrieved_chunks)

        print("\n")
        print(answer)
        print("\nRelevant Files")

        shown = set()

        for score, chunk in results:

            if chunk["path"] not in shown:

                print("-", chunk["path"])

                shown.add(chunk["path"])


if __name__ == "__main__":
    main()