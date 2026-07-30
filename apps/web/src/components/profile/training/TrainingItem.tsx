'use client';

import { IconButton } from '@shared/ui';
import { Pencil } from 'lucide-react';
import React from 'react';
import TrainingCoursesLogo from '../../../assets/svg/TrainingCourses';

interface TrainingData {
  schoolUniversityInstitute?: string;
  course?: string;
  location?: string;
  startDate?: { startYear?: string; startMonth?: string };
  endDate?: { startYear?: string; startMonth?: string };
  present?: boolean;
  trainerInstructor?: string;
}

interface TrainingItemProps {
  data: TrainingData;
  onEdit: () => void;
  isPublicView?: boolean;
}

const TrainingItem: React.FC<TrainingItemProps> = ({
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

  return (
    <div className="group flex items-start justify-between border-b border-neutral-200 p-6 last:border-b-0 dark:border-neutral-700">
      <div className="flex items-start space-x-4">
        {/* Training Logo */}
        <div className="mr-[15px] flex h-[50px] w-[50px] min-w-[50px] items-center justify-center rounded-lg bg-black/5 dark:bg-[#ffffff1a]">
          <TrainingCoursesLogo />
        </div>

        {/* Training Details */}
        <div className="flex-1 space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {data.course || 'Training Course'}
          </h3>

          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {data.schoolUniversityInstitute}
          </p>

          <p className="text-xs text-neutral-500 dark:text-neutral-500">
            {dateRange} {data.location && `| ${data.location}`}
          </p>

          {data.trainerInstructor && (
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              Instructor: {data.trainerInstructor}
            </p>
          )}
        </div>
      </div>

      {/* Edit Button - Conditionally Visible */}
      {!isPublicView && (
        <IconButton
          ariaLabel="Edit training"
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

export default TrainingItem;
