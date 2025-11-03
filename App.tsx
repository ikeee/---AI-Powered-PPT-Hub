
import React, { useState, useCallback, useEffect } from 'react';
import { searchPPTs } from './services/geminiService';
import type { PPT } from './types';
import Header from './components/Header';
import PPTGrid from './components/PPTGrid';
import PPTDetailModal from './components/PPTDetailModal';
import UploadModal from './components/UploadModal';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [presentations, setPresentations] = useState<PPT[]>([]);
  const [selectedPPT, setSelectedPPT] = useState<PPT | null>(null);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const results = await searchPPTs(query);
      setPresentations(results);
    } catch (err) {
      setError('Failed to fetch presentations. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial search on component mount
    handleSearch('High School Physics');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectPPT = (ppt: PPT) => {
    setSelectedPPT(ppt);
  };

  const handleCloseDetailModal = () => {
    setSelectedPPT(null);
  };

  const handleOpenUploadModal = () => {
    setUploadModalOpen(true);
  };

  const handleCloseUploadModal = () => {
    setUploadModalOpen(false);
  };
  
  const handleNewUpload = (newPPT: Omit<PPT, 'id' | 'uploadDate'>) => {
    const newFullPPT: PPT = {
        id: `ppt-${Date.now()}`,
        uploadDate: new Date().toISOString().split('T')[0],
        ...newPPT
    };
    setPresentations(prev => [newFullPPT, ...prev]);
    setUploadModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header onSearch={handleSearch} onUploadClick={handleOpenUploadModal} />
      <main className="container mx-auto p-4 md:p-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <Spinner />
          </div>
        ) : error ? (
          <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">
            <p className="font-semibold">An Error Occurred</p>
            <p>{error}</p>
          </div>
        ) : presentations.length > 0 ? (
          <PPTGrid presentations={presentations} onSelectPPT={handleSelectPPT} />
        ) : (
           <div className="text-center text-slate-500 dark:text-slate-400 h-96 flex flex-col justify-center items-center">
             <h2 className="text-2xl font-bold mb-2">No Results Found</h2>
             <p>Try adjusting your search query to find more presentations.</p>
           </div>
        )}
      </main>
      
      {selectedPPT && <PPTDetailModal ppt={selectedPPT} onClose={handleCloseDetailModal} />}
      {isUploadModalOpen && <UploadModal onClose={handleCloseUploadModal} onUpload={handleNewUpload}/>}
    </div>
  );
};

export default App;
