'use client';

import { IconButton } from '@shared/ui';
import { Pencil } from 'lucide-react';
import React from 'react';
import CopyRightsLogo from '../../../assets/svg/CopyRightsLogo';

interface CopyrightPatentData {
  title?: string;
  typeOfRights?: string;
  regOffice?: string;
  appId?: string;
  coOwner?: string;
  filingDate?: {
    month?: string;
    year?: string;
  };
}

interface CopyrightPatentItemProps {
  data: CopyrightPatentData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const CopyrightPatentItem: React.FC<CopyrightPatentItemProps> = ({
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

  const formattedFilingDate = data.filingDate
    ? `${getMonthName(data.filingDate.month || '')} ${data.filingDate.year || ''}`.trim()
    : '';

  return (
    <div className="group flex items-start justify-between border-b border-neutral-200 p-6 last:border-b-0 dark:border-neutral-700">
      <div className="flex items-start space-x-4">
        {/* Copyright/Patent Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <CopyRightsLogo />
        </div>

        {/* Copyright/Patent Details */}
        <div className="flex-1 space-y-1">
          <div className="space-y-1">
            {data.typeOfRights && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Type:</span> {data.typeOfRights}
              </p>
            )}

            {data.regOffice && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Registration Office:</span>{' '}
                {data.regOffice}
              </p>
            )}

            {data.appId && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Application ID:</span>{' '}
                {data.appId}
              </p>
            )}

            {data.coOwner && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Co-Owner:</span> {data.coOwner}
              </p>
            )}

            {formattedFilingDate && (
              <p className="text-xs text-neutral-500 dark:text-neutral-500">
                <span className="font-medium">Filing Date:</span>{' '}
                {formattedFilingDate}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit copyright/patent"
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

export default CopyrightPatentItem;
