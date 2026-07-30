'use client';

import { IconButton } from '@shared/ui';
import { AwardUtils } from '@shared/ui/constants/global-const';
import { Pencil } from 'lucide-react';
import React from 'react';
import AchievementsLogo from '../../../assets/svg/AchievementsLogo';

interface AwardData {
  titleCategory?: string;
  awardIssuer?: string;
  result?: string | number;
  issueMonth?: string;
  issueYear?: string;
  associatedWorkCredit?: string | number;
}

interface AwardItemProps {
  data: AwardData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const AwardItem: React.FC<AwardItemProps> = ({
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

  const resultName =
    typeof data.result === 'number'
      ? AwardUtils.getResultName(data.result)
      : data.result;

  const formattedDate =
    `${getMonthName(data.issueMonth || '')} ${data.issueYear || ''}`.trim();

  return (
    <div className="group flex items-start justify-between border-b border-neutral-200 p-6 last:border-b-0 dark:border-neutral-700">
      <div className="flex items-start space-x-4">
        {/* Achievements Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <AchievementsLogo />
        </div>

        {/* Award Details */}
        <div className="flex-1 space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {data.titleCategory || 'Untitled Award'}
          </h3>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {data.awardIssuer}
          </p>

          {resultName && (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {resultName}
            </p>
          )}

          {formattedDate && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              {formattedDate}
            </p>
          )}

          {data.associatedWorkCredit && data.associatedWorkCredit !== '0' && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              Associated with: {data.associatedWorkCredit}
            </p>
          )}
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit award"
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

export default AwardItem;
