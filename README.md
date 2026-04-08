# Movie Recommendation System

A content-based movie recommendation engine using Machine Learning (TF-IDF & Cosine Similarity) and React + Tailwind CSS.

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate ML Data (Optional)

The project comes with pre-generated data for ~20 movies. If you want to regenerate the data or modify the dataset:

1.  Ensure you have Python installed.
2.  Install Python dependencies:
    ```bash
    pip install pandas scikit-learn
    ```
3.  Run the generation script:
    ```bash
    python scripts/generate_recommendations.py
    ```

This will update `public/data/movies.json` and `public/data/similarity.json`.

### 3. Run the Application

```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

## 🛠 Tech Stack

-   **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion
-   **Machine Learning**: Python, Scikit-learn, Pandas (TF-IDF, Cosine Similarity)
-   **Architecture**: Offline-first. The ML model runs offline to generate a similarity matrix, which is then consumed by the frontend. No backend server is required at runtime.

## 📂 Project Structure

-   `scripts/`: Python scripts for data processing.
-   `public/data/`: Generated JSON files used by the app.
-   `src/components/`: React components.
-   `src/`: Main application logic.
