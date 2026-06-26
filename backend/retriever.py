from embedder import create_embedding

SIMILARITY_THRESHOLD = 0.35

def retrieve(query, vector_store):

    query_embedding = create_embedding(query)

    results = vector_store.search(query_embedding, k=15)

    filtered_results = []

    seen_files = set()

    for score, chunk in results:
        if score < SIMILARITY_THRESHOLD:
            continue

        path = chunk["path"]

        if path not in seen_files:
            filtered_results.append((score, chunk))
            seen_files.add(path)

    return filtered_results