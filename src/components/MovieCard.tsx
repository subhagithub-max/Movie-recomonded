import { motion } from 'framer-motion';
import type { Movie } from '../types';

interface MovieCardProps {
    movie: Movie;
    index: number;
}

export const MovieCard = ({ movie, index }: MovieCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
            className="glass-card p-6 rounded-2xl hover:scale-105 transition-transform duration-300 cursor-pointer group h-full flex flex-col"
        >
            <div className="flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {movie.title}
                </h3>
                <span className="text-xs font-bold text-secondary mb-4 inline-block px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full tracking-wider uppercase">
                    {movie.genre}
                </span>
                <p className="text-muted text-sm leading-relaxed mb-4">
                    {movie.description}
                </p>
            </div>

            <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center text-xs text-muted/60">
                <span>Match Score</span>
                <span className="text-primary font-bold">98%</span>
            </div>
        </motion.div>
    );
};
