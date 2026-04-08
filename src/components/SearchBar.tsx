import { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import type { Movie } from '../types';

interface SearchBarProps {
    movies: Movie[];
    onSelect: (movie: Movie) => void;
}

export const SearchBar = ({ movies, onSelect }: SearchBarProps) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Movie[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (value.length > 0) {
            const filtered = movies.filter(movie =>
                movie.title.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered);
            setIsOpen(true);
        } else {
            setSuggestions([]);
            setIsOpen(false);
        }
    };

    const handleSelect = (movie: Movie) => {
        setQuery(movie.title);
        onSelect(movie);
        setIsOpen(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto z-50">
            <div className="relative group transistion-all duration-300 transform focus-within:scale-105">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-muted group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-14 pr-6 py-5 bg-surface/80 border border-white/10 rounded-2xl leading-5 text-white placeholder-muted/80 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-lg backdrop-blur-xl shadow-2xl transition-all"
                    placeholder="Search for a movie (e.g., Inception, The Matrix)..."
                    value={query}
                    onChange={handleSearch}
                    onFocus={() => query.length > 0 && setIsOpen(true)}
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <kbd className="hidden sm:inline-block border border-white/10 rounded px-2 text-xs font-mono text-muted/50">Type to search</kbd>
                </div>
            </div>

            {isOpen && suggestions.length > 0 && (
                <div className="absolute mt-4 w-full bg-surface/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-fade-in z-50">
                    <ul className="max-h-80 overflow-y-auto py-2 custom-scrollbar">
                        {suggestions.map((movie) => (
                            <li
                                key={movie.id}
                                onClick={() => handleSelect(movie)}
                                className="px-6 py-4 hover:bg-white/10 cursor-pointer transition-colors flex flex-col group border-b border-white/5 last:border-0"
                            >
                                <span className="text-white font-semibold text-lg group-hover:text-primary transition-colors">{movie.title}</span>
                                <span className="text-sm text-muted">{movie.genre}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
