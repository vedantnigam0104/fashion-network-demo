import { useUpdateUserProfileFields } from '@shared/query';
import Button from '@shared/ui/Button/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Input } from '@shared/ui/Input/input';
import { Label } from '@shared/ui/Label/Label';
import React, { useState } from 'react';

interface EditAgeAndDOBProps {
  isOpen: boolean;
  userData?: Record<string, unknown>;
  userName: string;
  onClose: () => void;
}

interface ProfileData {
  basicDetails?: {
    age_range_from?: number;
    age_range_to?: number;
  };
}

/**
 * Example dialog component for updating age and DOB
 * Demonstrates how to use the flexible update system
 */
const EditAgeAndDOB: React.FC<EditAgeAndDOBProps> = ({
  isOpen,
  userData,
  userName,
  onClose,
}) => {
  const profileData = userData?.profileData as ProfileData | undefined;

  const [dob, setDob] = useState((userData?.dob as string) || '');
  const [ageFrom, setAgeFrom] = useState(
    profileData?.basicDetails?.age_range_from || 19,
  );
  const [ageTo, setAgeTo] = useState(
    profileData?.basicDetails?.age_range_to || 29,
  );

  const { updateBasicInfo, updateAgeRange, isPending } =
    useUpdateUserProfileFields(userName);

  const handleSubmit = async () => {
    try {
      // Update DOB first
      if (dob !== userData?.dob) {
        await updateBasicInfo(userData || {}, { dob });
      }

      // Update age range
      const currentAgeFrom = profileData?.basicDetails?.age_range_from || 19;
      const currentAgeTo = profileData?.basicDetails?.age_range_to || 29;

      if (ageFrom !== currentAgeFrom || ageTo !== currentAgeTo) {
        await updateAgeRange(userData || {}, {
          age_range_from: ageFrom,
          age_range_to: ageTo,
        });
      }

      onClose();
    } catch (error) {
      console.error('Failed to update age and DOB:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Age and Date of Birth</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 p-4">
          <div className="space-y-2">
            <Label htmlFor="dob">Date of Birth</Label>
            <Input
              id="dob"
              type="date"
              value={dob}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDob(e.target.value)
              }
              disabled={isPending}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ageFrom">Age From</Label>
              <Input
                id="ageFrom"
                type="number"
                value={ageFrom}
                onChange={(e) => setAgeFrom(Number(e.target.value))}
                disabled={isPending}
                min="13"
                max="100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ageTo">Age To</Label>
              <Input
                id="ageTo"
                type="number"
                value={ageTo}
                onChange={(e) => setAgeTo(Number(e.target.value))}
                disabled={isPending}
                min="13"
                max="100"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-gray-200 p-4">
          <Button variant="secondary" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditAgeAndDOB;
