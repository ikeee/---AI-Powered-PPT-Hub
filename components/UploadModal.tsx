
import React, { useState, useCallback } from 'react';
import { generateKeywords } from '../services/geminiService';
import type { PPT } from '../types';
import Tag from './Tag';
import { XIcon, SparklesIcon } from './icons';
import Spinner from './Spinner';

interface UploadModalProps {
    onClose: () => void;
    onUpload: (newPPT: Omit<PPT, 'id'|'uploadDate'>) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ onClose, onUpload }) => {
    const [title, setTitle] = useState('');
    const [subject, setSubject] = useState('');
    const [grade, setGrade] = useState('');
    const [description, setDescription] = useState('');
    const [keywords, setKeywords] = useState<string[]>([]);
    const [fileName, setFileName] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };
    
    const handleGenerateKeywords = useCallback(async () => {
        if (!title || !description) {
            alert("Please provide a title and description first.");
            return;
        }
        setIsGenerating(true);
        const suggestedKeywords = await generateKeywords(title, description);
        setKeywords(suggestedKeywords);
        setIsGenerating(false);
    }, [title, description]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!title || !subject || !grade || !fileName) {
            alert('Please fill all required fields and select a file.');
            return;
        }
        onUpload({
            title,
            subject,
            grade,
            description,
            keywords,
            uploader: 'Current User' // Mock user
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}>
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Upload New Presentation</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium mb-1">Title *</label>
                        <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium mb-1">Subject *</label>
                            <input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} required className="w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                           <label htmlFor="grade" className="block text-sm font-medium mb-1">Grade Level *</label>
                           <input type="text" id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} required className="w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium mb-1">Description</label>
                        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">PPT File *</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                <div className="flex text-sm text-slate-600 dark:text-slate-400">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".ppt, .pptx" required />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                {fileName ? <p className="text-xs text-green-500">{fileName}</p> : <p className="text-xs text-slate-500">PPT, PPTX up to 50MB</p>}
                            </div>
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-2">Keywords</label>
                        <div className="flex flex-wrap items-center gap-2">
                            {keywords.map(kw => <Tag key={kw} text={kw} color="gray" />)}
                             <button type="button" onClick={handleGenerateKeywords} disabled={isGenerating} className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 text-blue-800 rounded-full font-semibold hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
                                {isGenerating ? <Spinner small /> : <SparklesIcon className="h-4 w-4" />}
                                {isGenerating ? 'Generating...' : 'Suggest with AI'}
                            </button>
                        </div>
                    </div>
                </form>
                <div className="p-6 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
                    <button onClick={onClose} type="button" className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Cancel</button>
                    <button onClick={handleSubmit} type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-colors">Upload</button>
                </div>
            </div>
        </div>
    );
};

export default UploadModal;
