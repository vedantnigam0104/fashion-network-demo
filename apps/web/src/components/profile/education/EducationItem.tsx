'use client';

import { IconButton } from '@shared/ui';
import { Pencil } from 'lucide-react';
import React, { useState } from 'react';
import EducationLogo from '../../../assets/svg/EducationLogo';

interface EducationData {
  schoolUniversity?: string;
  degree?: string;
  areaOfStudy?: string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  description?: string;
}

interface EducationItemProps {
  data: EducationData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const EducationItem: React.FC<EducationItemProps> = ({ data, onEdit, isPublicView = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Helper function to convert month number to name
  const getMonthName = (monthNumber: string | number) => {
    const months = [
      '',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const monthNum =
      typeof monthNumber === 'string' ? parseInt(monthNumber) : monthNumber;
    return months[monthNum] || '';
  };

  // Format date range
  const startMonth = getMonthName(data.startDate?.startMonth || '');
  const startYear = data.startDate?.startYear || '';
  const endMonth = data.present
    ? ''
    : getMonthName(data.endDate?.startMonth || '');
  const endYear = data.present ? '' : data.endDate?.startYear || '';

  const startDate = `${startMonth} ${startYear}`.trim();
  const endDate = data.present ? 'Present' : `${endMonth} ${endYear}`.trim();
  const dateRange = `${startDate} - ${endDate}`;

  // Description truncation logic
  const maxCharacters = 150;
  const shouldTruncate =
    data.description && data.description.length > maxCharacters;
  const displayDescription =
    shouldTruncate && !isExpanded
      ? data.description?.substring(0, maxCharacters) + '...'
      : data.description;

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="group flex items-start justify-between p-6">
      <div className="flex items-start space-x-4">
        {/* Education Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <EducationLogo />
        </div>

        {/* Education Details */}
        <div className="flex-1 space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {data.degree || 'Degree'}
          </h3>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {data.schoolUniversity}
          </p>

          {data.areaOfStudy && (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {data.areaOfStudy}
            </p>
          )}

          <p className="text-xs text-neutral-500 dark:text-neutral-500">
            {dateRange} {data.location && `| ${data.location}`}
          </p>

          {data.description && (
            <div className="text-xs text-neutral-500 dark:text-neutral-500">
              <span>{displayDescription}</span>
              {shouldTruncate && (
                <button
                  onClick={toggleReadMore}
                  className="ml-1 font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                  {isExpanded ? 'See Less' : 'See More'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit education"
          onClick={onEdit}
          className="ml-4 flex-shrink-0">
          <Pencil size={16} className="text-neutral-600 dark:text-neutral-400" />
        </IconButton>
      )}
    </div>
  );
};

export default EducationItem;
