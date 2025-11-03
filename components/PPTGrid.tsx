
import React from 'react';
import type { PPT } from '../types';
import PPTCard from './PPTCard';

interface PPTGridProps {
  presentations: PPT[];
  onSelectPPT: (ppt: PPT) => void;
}

const PPTGrid: React.FC<PPTGridProps> = ({ presentations, onSelectPPT }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {presentations.map((ppt) => (
        <PPTCard key={ppt.id} ppt={ppt} onSelect={() => onSelectPPT(ppt)} />
      ))}
    </div>
  );
};

export default PPTGrid;
