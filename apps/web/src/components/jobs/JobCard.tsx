'use client';

import Link from 'next/link';
import { Card, CardContent, Badge, Button } from '@shared/ui';
import { MapPin, Briefcase } from 'lucide-react';
import type { JobListItem } from '@shared/api/src/job';

export default function JobCard({
  job,
  showManageActions,
  onDelete,
  onToggleActive,
}: {
  job: JobListItem;
  showManageActions?: boolean;
  onDelete?: (jobId: number) => void;
  onToggleActive?: (jobId: number, activate: boolean) => void;
}) {
  const isActive = job.jobStatusType !== 'DEACTIVATED';

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={`/jobs/detail/${job.jobId}`}
          className="min-w-0 flex-1 space-y-1">
          <div className="truncate text-base font-semibold">{job.title}</div>
          <div className="truncate text-sm text-muted-foreground">
            {job.companyName}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {job.employmentType && (
              <span className="flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" /> {job.employmentType}
              </span>
            )}
            {(job.locations?.length ?? 0) > 0 && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {job.locations?.join(', ')}
              </span>
            )}
            {job.remoteJob && <Badge variant="secondary">Remote</Badge>}
          </div>
        </Link>

        {showManageActions && (
          <div className="flex shrink-0 gap-2">
            <Link href={`/jobs/view-applicants/${job.jobId}`}>
              <Button type="button" variant="outline" size="sm">
                Applicants
              </Button>
            </Link>
            <Link href={`/jobs/post-a-job?edit=${job.jobId}`}>
              <Button type="button" variant="outline" size="sm">
                Edit
              </Button>
            </Link>
            {onToggleActive && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onToggleActive(job.jobId, !isActive)}>
                {isActive ? 'Deactivate' : 'Activate'}
              </Button>
            )}
            {onDelete && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onDelete(job.jobId)}>
                Delete
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
