import { useEffect, useState } from 'react';
import type { Movie, SimilarityMatrix } from './types';
import { SearchBar } from './components/SearchBar';
import { MovieCard } from './components/MovieCard';
import { Film, BrainCircuit, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [similarityMatrix, setSimilarityMatrix] = useState<SimilarityMatrix>([]);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [moviesRes, simRes] = await Promise.all([
          fetch('/data/movies.json'),
          fetch('/data/similarity.json')
        ]);

        if (!moviesRes.ok || !simRes.ok) {
          throw new Error("Data files not found - run the python script first!");
        }

        const moviesData = await moviesRes.json();
        const simData = await simRes.json();

        setMovies(moviesData);
        setSimilarityMatrix(simData);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRecommend = (movie: Movie) => {
    setSelectedMovie(movie);

    // Find index
    const movieIndex = movies.findIndex(m => m.id === movie.id);
    if (movieIndex === -1) return;

    // Get similarity scores
    const scores = similarityMatrix[movieIndex];
    if (!scores) return;

    // Create array of [index, score]
    const indexedScores = scores.map((score, idx) => ({ index: idx, score }));

    // Sort by score desc, filter out self
    const sorted = indexedScores
      .filter(item => item.index !== movieIndex)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4); // Top 4

    const recs = sorted.map(item => movies[item.index]);
    setRecommendations(recs);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted animate-pulse">Loading AI Models...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-sans text-text">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-1/4 w-1/2 h-1/2 bg-secondary/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6 backdrop-blur-md"
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Powered by Content-Based Filtering & TF-IDF</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white"
          >
            <span className="text-gradient">CineMatch</span> AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted max-w-2xl mx-auto"
          >
            Discover your next favorite film with our offline machine learning engine.
          </motion.p>
        </header>

        <section className="mb-20">
          <SearchBar movies={movies} onSelect={handleRecommend} />
        </section>

        <AnimatePresence mode="wait">
          {selectedMovie && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-white mb-2">
                  Because you liked <span className="text-primary">{selectedMovie.title}</span>
                </h2>
                <div className="flex items-center justify-center gap-2 text-muted">
                  <Sparkles className="w-4 h-4 text-secondary" />
                  <span>Here are our top picks for you</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendations.map((movie, index) => (
                  <MovieCard key={movie.id} movie={movie} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedMovie && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-muted/40 mt-20"
          >
            <Film className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Search for a movie to get started</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
