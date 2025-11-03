
import React from 'react';

interface TagProps {
  text: string;
  color?: 'blue' | 'green' | 'gray';
}

const colorClasses = {
  blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  green: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
  gray: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
};

const Tag: React.FC<TagProps> = ({ text, color = 'gray' }) => {
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colorClasses[color]}`}>
      {text}
    </span>
  );
};

export default Tag;
