'use client';

import { IconButton } from '@shared/ui';
import { Pencil } from 'lucide-react';
import React from 'react';
import ExhibitionLogo from '../../../assets/svg/ExhibitionLogo';

interface ExhibitionData {
  title?: string;
  location?: string;
  endDate?: {
    day?: string;
    month?: string;
    year?: string;
  };
}

interface ExhibitionItemProps {
  data: ExhibitionData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const ExhibitionItem: React.FC<ExhibitionItemProps> = ({
  data,
  onEdit,
  isPublicView = false,
}) => {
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

  const formattedDate = data.endDate
    ? `${getMonthName(data.endDate.month || '')} ${data.endDate.day || ''}, ${data.endDate.year || ''}`.trim()
    : '';

  return (
    <div className="group flex items-start justify-between border-b border-neutral-200 p-6 last:border-b-0 dark:border-neutral-700">
      <div className="flex items-start space-x-4">
        {/* Exhibition Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <ExhibitionLogo />
        </div>

        {/* Exhibition Details */}
        <div className="flex-1 space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {data.title || 'Untitled Exhibition'}
          </h3>

          {data.location && (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {data.location}
            </p>
          )}

          {formattedDate && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              {formattedDate}
            </p>
          )}
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit exhibition"
          onClick={onEdit}
          className="ml-4 flex-shrink-0">
          <Pencil
            size={16}
            className="text-neutral-600 dark:text-neutral-400"
          />
        </IconButton>
      )}
    </div>
  );
};

export default ExhibitionItem;
