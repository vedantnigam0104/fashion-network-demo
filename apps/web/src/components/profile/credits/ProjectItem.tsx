'use client';

import IconButton from '@shared/ui/IconButton/IconButton';
import { Pencil } from 'lucide-react';
import React from 'react';

export type ProjectDetail = {
  id?: string | number;
  role: string;
  projectName: string;
  startMonth?: string;
  startYear?: string | number;
  endMonth?: string;
  endYear?: string | number;
  currentlyWorking?: boolean;
  projectUrl?: string;
  description?: string;
};

interface ProjectItemProps {
  data: ProjectDetail;
  onEdit?: (id?: string | number) => void;
  className?: string;
  showDivider?: boolean;
  isPublicView?: boolean;
}

/**
 * Responsive Project / Credit row (role box + single header row + full-width description)
 */
const ProjectItem: React.FC<ProjectItemProps> = ({
  data,
  onEdit,
  className = '',
  showDivider = true,
  isPublicView = false,
}) => {
  const {
    id,
    role,
    projectName,
    startMonth,
    startYear,
    endMonth,
    endYear,
    currentlyWorking,
    projectUrl,
    description,
  } = data;

  const formatRange = () => {
    const start =
      startMonth || startYear
        ? `${startMonth ? startMonth + ' ' : ''}${startYear ?? ''}`.trim()
        : '';
    const end = currentlyWorking
      ? 'Present'
      : endMonth || endYear
        ? `${endMonth ? endMonth + ' ' : ''}${endYear ?? ''}`.trim()
        : '';
    if (!start && !end) return '';
    if (start && end) return `${start} to ${end}`;
    return start || end;
  };

  const dateRange = formatRange();

  return (
    <div className={`w-full ${className}`}>
      <div className="px-6 py-5">
        {/* Header row: role box | title+date (flex-grow) | url+edit */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex-shrink-0">
            {/* Role box: single rounded container with small 'Role' label and role value */}
            <div className="flex min-w-[110px] flex-col items-center justify-center rounded-lg bg-neutral-100 px-[15px] py-[10px] text-center dark:bg-neutral-800">
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Role
              </div>
              <div className="rounded-md bg-white/0 text-left text-[18px] font-semibold text-neutral-900 dark:text-neutral-100">
                {role}
              </div>
            </div>
          </div>

          {/* Middle: title + date (left). On md+ this and right block sit on same line */}
          <div className="flex min-w-0 flex-1 items-start justify-between">
            {/* Left side (title + date) */}
            <div className="min-w-0 pr-4">
              <div className="truncate text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {projectName}
              </div>
              {dateRange ? (
                <div className="mt-1 text-sm text-neutral-400 dark:text-neutral-500">
                  {dateRange}
                </div>
              ) : null}
            </div>

            {/* Right side (project URL + edit) aligned to right on md */}
            <div className="ml-4 flex flex-shrink-0 items-start gap-3">
              {projectUrl ? (
                <div className="text-right">
                  <div className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
                    Project URL
                  </div>
                  <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block max-w-[260px] truncate text-sm text-neutral-700 hover:underline dark:text-neutral-200"
                    aria-label={`Open project URL ${projectUrl}`}>
                    {projectUrl}
                  </a>
                </div>
              ) : null}

              {onEdit && !isPublicView ? (
                <div className="flex items-center">
                  {/* make the icon visually circular like screenshot */}
                  <div className="rounded-full bg-white/90 shadow-sm dark:bg-neutral-800">
                    <IconButton
                      ariaLabel="Edit project"
                      onClick={() => onEdit(id)}
                      className="!p-0">
                      <Pencil size={14} color="#050505" />
                    </IconButton>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Description: full width below the header */}
        <div className="mt-4">
          <div className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            Project Description
          </div>
          <div className="mt-1 max-w-full whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-300">
            {description || ''}
          </div>
        </div>
      </div>

      {showDivider && (
        <div className="border-t border-[#E6E6E6] dark:border-neutral-700" />
      )}
    </div>
  );
};

export default ProjectItem;
