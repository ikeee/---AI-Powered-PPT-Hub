
import React, { useState } from 'react';
import { UploadIcon, SearchIcon, BookOpenIcon } from './icons';

interface HeaderProps {
  onSearch: (query: string) => void;
  onUploadClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onUploadClick }) => {
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <header className="bg-white dark:bg-slate-800/50 backdrop-blur-sm shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <BookOpenIcon className="h-8 w-8 text-blue-500" />
          <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white hidden sm:block">
            智备讲堂
          </h1>
        </div>
        <div className="flex-1 max-w-xl mx-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for presentations (e.g., 'World War II')"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-slate-400" />
            </div>
          </form>
        </div>
        <button
          onClick={onUploadClick}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900"
        >
          <UploadIcon className="h-5 w-5" />
          <span className="hidden md:inline">Upload</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
