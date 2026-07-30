'use client';

import { IconButton } from '@shared/ui';
import { Pencil } from 'lucide-react';
import React from 'react';
import CertificationLogo from '../../../assets/svg/CertificationLogo';

interface CertificationData {
  certificate?: string;
  providerOrganization?: string;
  issueDate?: { startYear?: string; startMonth?: string };
  expirationDate?: { startYear?: string; startMonth?: string };
  neverExpire?: boolean;
  certificateID?: string;
  url?: string;
}

interface CertificationItemProps {
  data: CertificationData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const CertificationItem: React.FC<CertificationItemProps> = ({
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

  // Format dates
  const issueMonth = getMonthName(data.issueDate?.startMonth || '');
  const issueYear = data.issueDate?.startYear || '';
  const issueDate = `${issueMonth} ${issueYear}`.trim();

  const expirationMonth = data.neverExpire
    ? ''
    : getMonthName(data.expirationDate?.startMonth || '');
  const expirationYear = data.neverExpire
    ? ''
    : data.expirationDate?.startYear || '';
  const expirationDate = data.neverExpire
    ? 'Never expires'
    : `${expirationMonth} ${expirationYear}`.trim();

  return (
    <div className="group flex items-start justify-between border-b border-neutral-200 p-6 last:border-b-0 dark:border-neutral-700">
      <div className="flex items-start space-x-4">
        {/* Certification Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <CertificationLogo />
        </div>

        {/* Certification Details */}
        <div className="flex-1 space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {data.certificate || 'Certificate'}
          </h3>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {data.providerOrganization}
          </p>

          {issueDate && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              Issued: {issueDate}
            </p>
          )}

          {(expirationDate || data.neverExpire) && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              Expires: {expirationDate}
            </p>
          )}

          {data.certificateID && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              ID: {data.certificateID}
            </p>
          )}

          {data.url && (
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              View Certificate
            </a>
          )}
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit certification"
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

export default CertificationItem;
