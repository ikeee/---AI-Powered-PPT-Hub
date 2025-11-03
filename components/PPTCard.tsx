
import React from 'react';
import type { PPT } from '../types';
import Tag from './Tag';
import { UserIcon, CalendarIcon, BookOpenIcon } from './icons';

interface PPTCardProps {
  ppt: PPT;
  onSelect: () => void;
}

const PPTCard: React.FC<PPTCardProps> = ({ ppt, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer overflow-hidden flex flex-col group"
    >
      <div className="h-40 bg-gradient-to-br from-blue-400 to-indigo-500 dark:from-blue-500 dark:to-indigo-600 flex items-center justify-center p-4">
        <BookOpenIcon className="h-16 w-16 text-white/80 group-hover:scale-110 transition-transform duration-300" />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 truncate group-hover:text-blue-500 transition-colors">
          {ppt.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 flex-grow">
          {ppt.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
            <Tag text={ppt.subject} color="blue" />
            <Tag text={ppt.grade} color="green" />
        </div>
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1">
                <UserIcon className="h-4 w-4" />
                <span>{ppt.uploader}</span>
            </div>
             <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{ppt.uploadDate}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PPTCard;
