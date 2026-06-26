import numpy as np

class VectorStore:

    def __init__(self):

        self.vectors = []
        self.metadata = []

    def add(self, embedding, metadata):

        self.vectors.append(
            embedding
        )

        self.metadata.append(
            metadata
        )

    def search(self, query_embedding, k=10):

        similarities = []

        for i, vector in enumerate(self.vectors):

            similarity = np.dot(
                query_embedding,
                vector
            )

            similarities.append(
                (
                    similarity,
                    self.metadata[i]
                )
            )

        similarities.sort(
            key=lambda x: x[0],
            reverse=True
        )

        return similarities[:k]