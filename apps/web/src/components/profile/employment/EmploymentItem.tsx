'use client';

import { IconButton } from '@shared/ui';
import { EmploymentUtils } from '@shared/ui/constants/global-const';
import { Pencil } from 'lucide-react';
import React, { useState } from 'react';
import EmploymentLogo from '../../../assets/svg/EmploymentLogo';

interface EmploymentData {
  professionalTitle?: string;
  companyBusinessBrand?: string;
  employmentCategory?: number | string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  roleDescription?: string;
}

interface EmploymentItemProps {
  data: EmploymentData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const EmploymentItem: React.FC<EmploymentItemProps> = ({
  data,
  onEdit,
  isPublicView = false,
}) => {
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

  // Format employment category
  const employmentCategoryName =
    typeof data.employmentCategory === 'number'
      ? EmploymentUtils.getEmploymentCategoryName(data.employmentCategory)
      : data.employmentCategory;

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

  // Role description truncation logic
  const maxCharacters = 150;
  const shouldTruncate =
    data.roleDescription && data.roleDescription.length > maxCharacters;
  const displayDescription =
    shouldTruncate && !isExpanded
      ? data.roleDescription?.substring(0, maxCharacters) + '...'
      : data.roleDescription;

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="group flex items-start justify-between p-6">
      <div className="flex items-start">
        {/* Employment Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <EmploymentLogo />
        </div>

        {/* Employment Details */}
        <div className="flex-1 space-y-1">
          <h3 className="font-sans text-base font-medium text-neutral-900 dark:text-neutral-100">
            {data.professionalTitle || 'Untitled Position'}
          </h3>

          <p className="font-sans text-sm font-light text-[#050505] dark:text-neutral-400">
            {data.companyBusinessBrand}
          </p>

          <p className="text-[13px] text-[#050505] dark:text-neutral-500">
            {dateRange}
          </p>
          <p className="text-[13px] text-[#050505] dark:text-neutral-500">
            {data.location && `${data.location}`}
          </p>

          {data.roleDescription && (
            <div className="text-xs text-[#050505] dark:text-neutral-500">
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
          ariaLabel="Edit employment"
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

export default EmploymentItem;
