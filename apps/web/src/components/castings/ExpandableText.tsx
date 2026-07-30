'use client';
import React, { useState } from 'react';

interface ExpandableTextProps {
  text: string;
  maxWords?: number;
}

const ExpandableText: React.FC<ExpandableTextProps> = ({
  text,
  maxWords = 100,
}) => {
  const [expanded, setExpanded] = useState(false);
  const words = text.split(' ');
  const shouldTruncate = words.length > maxWords;

  const displayedText = expanded
    ? text
    : words.slice(0, maxWords).join(' ') + (shouldTruncate ? '...' : '');

  return (
    <p className="text-sm text-gray-600 dark:text-white">
      {displayedText}{' '}
      {shouldTruncate && (
        <button
          className="ml-1 text-blue-500 hover:underline dark:text-white"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </p>
  );
};

export default ExpandableText;
