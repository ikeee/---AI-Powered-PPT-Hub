
import React from 'react';
import type { PPT } from '../types';
import Tag from './Tag';
import { UserIcon, CalendarIcon, SubjectIcon, GradeIcon, DownloadIcon, StarIcon, ChatBubbleIcon, XIcon } from './icons';

interface PPTDetailModalProps {
  ppt: PPT;
  onClose: () => void;
}

const PPTDetailModal: React.FC<PPTDetailModalProps> = ({ ppt, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mock Preview Area */}
        <div className="w-full md:w-1/2 bg-slate-200 dark:bg-slate-900 flex flex-col items-center justify-center p-8 relative">
          <div className="w-full h-full border-4 border-dashed border-slate-400/50 dark:border-slate-600/50 rounded-lg flex flex-col items-center justify-center text-center text-slate-500">
            <div className="text-6xl text-blue-400 dark:text-blue-500 mb-4">📄</div>
            <h3 className="text-xl font-bold">PPT Preview</h3>
            <p className="text-sm mt-1">Online preview would be displayed here.</p>
          </div>
          <button 
            onClick={() => alert('Download started!')}
            className="absolute bottom-6 right-6 flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900"
          >
            <DownloadIcon className="h-5 w-5" />
            Download
          </button>
        </div>
        
        {/* Details Area */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">{ppt.title}</h2>
            <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 mb-6">{ppt.description}</p>
          
          <div className="space-y-4 mb-6 text-sm">
            <div className="flex items-center gap-3"><SubjectIcon className="h-5 w-5 text-blue-500"/><strong>Subject:</strong> {ppt.subject}</div>
            <div className="flex items-center gap-3"><GradeIcon className="h-5 w-5 text-green-500"/><strong>Grade:</strong> {ppt.grade}</div>
            <div className="flex items-center gap-3"><UserIcon className="h-5 w-5 text-slate-500"/><strong>Uploader:</strong> {ppt.uploader}</div>
            <div className="flex items-center gap-3"><CalendarIcon className="h-5 w-5 text-slate-500"/><strong>Uploaded:</strong> {ppt.uploadDate}</div>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold mb-2">Keywords</h4>
            <div className="flex flex-wrap gap-2">
              {ppt.keywords.map(kw => <Tag key={kw} text={kw} color="gray" />)}
            </div>
          </div>
          
          <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors"><StarIcon className="h-5 w-5" /> Rate</button>
            <button className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors"><ChatBubbleIcon className="h-5 w-5" /> Comment</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PPTDetailModal;
