export interface Movie {
    id: number;
    title: string;
    genre: string;
    description: string;
}

export type RecommendationMap = number[][]; // Matrix of similarity scores or indices?
// Actually for simplicity, we can just load the raw similarity matrix (float[][])
// Or pre-calculated top N similar movies for each movie to save client processing.
// But the PRD says "Similarity calculation using ML algorithms (e.g., cosine similarity)".
// We are doing that in Python and exporting the matrix. 
// However, sending a full NxN matrix for 1000 movies is heavy (1000x1000 floats). 
// For this demo (20 movies), it's fine.
// If we scale, we should export indices of top related movies.
// Let's stick to the matrix for now as it's small.

export type SimilarityMatrix = number[][];
