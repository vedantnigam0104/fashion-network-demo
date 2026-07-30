import { useGetUserData, useUpdateUserProfile } from '@shared/query';
import { BodyDetailsUtils, Chip } from '@shared/ui';
import {
  AppearanceUtils,
  Ethnicity,
  Genders,
  Nationalities,
} from '@shared/ui/constants/global-const';
import CustomCard from '@shared/ui/CustomCard/CustomCard';
import IconButton from '@shared/ui/IconButton/IconButton';
import { Pencil } from 'lucide-react';
import { useMemo, useState } from 'react';
import AddAppearanceDialog, {
  type AppearanceValues,
} from './AddAppearanceDialog';
import AddBasicDetailDialog from './AddBasicDetailDialog';
import AddBodyDetailsDialog, { type BodyValues } from './AddBodyDetailsDialog';
import EditWorkPreferencesDialog, {
  type WorkPreferencesData,
} from './EditWorkPreferencesDialog';
import {
  transformAppearanceFormToUpdateData,
  transformBasicDetailFormToUpdateData,
  transformBodyDetailsFormToUpdateData,
  transformUserDataToAppearanceData,
  transformUserDataToBasicDetailData,
  transformUserDataToBodyDetailsData,
} from './helper/profileUpdateHelpers';

export interface BasicDetailData {
  age_range_from: number | undefined;
  age_range_to: number | undefined;
  ethnicity: number | undefined;
  nationality: number | undefined;
  gender: number | undefined;
  userId: string | undefined;
  dob: string | undefined;
}

interface WorkPreferences {
  services?: string[];
  compensationType?: string[];
  preferedJobLocation?: string[];
  expertLevel?: string;
  languages?: string[];
  unionMembership?: string[];
}

interface LeftDetailsCardProps {
  basicDetails: BasicDetailData;
  userName: string;
  workPreferences?: WorkPreferences;
  isPublicView?: boolean;
  isSelfViewing?: boolean;
}

// Display helper functions
const getEthnicityDisplayName = (
  ethnicity: number | string | undefined,
): string => {
  if (typeof ethnicity === 'number') {
    const ethnicityEntry = Ethnicity.find((e) => e.id === ethnicity)?.name;
    return ethnicityEntry ? ethnicityEntry : '';
  }
  return (ethnicity as string) || '';
};

const getNationalityDisplayName = (
  nationality: number | string | undefined,
): string => {
  if (typeof nationality === 'number') {
    const nationalityEntry = Nationalities.find(
      (e) => e.id === nationality,
    )?.name;
    return nationalityEntry ? nationalityEntry : '';
  }
  return (nationality as string) || '';
};
const getGenderDisplayName = (gender: number | string | undefined): string => {
  if (!gender) {
    return '';
  }

  // Convert string digits like "3242" into number
  const genderId =
    typeof gender === 'string' && !isNaN(Number(gender))
      ? Number(gender)
      : gender;

  if (typeof genderId === 'number') {
    const genderEntry = Genders.find((g) => g.id === genderId)?.name;
    return genderEntry || '';
  }

  return String(gender);
};

const LeftDetailsCard = ({
  basicDetails,
  userName,
  workPreferences: _workPreferences,
  isPublicView = false,
  isSelfViewing = false,
}: LeftDetailsCardProps) => {
  const [isAddBasicDetailOpen, setIsAddBasicDetailOpen] = useState(false);
  const [isEditWorkPreferencesOpen, setIsEditWorkPreferencesOpen] =
    useState(false);
  const [isAddAppearanceOpen, setIsAddAppearanceOpen] = useState(false);
  const [isBodyDetailsOpen, setIsBodyDetailsOpen] = useState(false);

  // Get user data and update mutation
  const { data } = useGetUserData(userName);
  const updateProfileMutation = useUpdateUserProfile(userName);

  // Use API data for display instead of props
  const displayWorkPreferences =
    data?.result?.profileData?.workPreferences || {};

  // Transform userData to initial form data for the dialog
  const initialBasicDetailData = useMemo(() => {
    return transformUserDataToBasicDetailData(data?.result);
  }, [data?.result]);

  // Transform workPreferences to initial form data for EditWorkPreferencesDialog
  const initialWorkPreferencesData =
    useMemo((): Partial<WorkPreferencesData> => {
      // Get work preferences from the API data, not from props
      const apiWorkPreferences = data?.result?.profileData?.workPreferences;

      if (!apiWorkPreferences) {
        return {};
      }

      return {
        compensationTypes: apiWorkPreferences.compensationType || [],
        professionalServices: apiWorkPreferences.services || [],
        preferredLocations: apiWorkPreferences.preferedJobLocation || [],
        expertiseLevel: apiWorkPreferences.expertLevel || '',
        languages: apiWorkPreferences.languages || [],
        unionMemberships: apiWorkPreferences.unionMembership || [],
      };
    }, [data?.result?.profileData?.workPreferences]);

  // Transform appearance data to initial form data for AddAppearanceDialog
  const initialAppearanceData = useMemo(() => {
    return transformUserDataToAppearanceData(data?.result);
  }, [data?.result]);

  // Handle update using the global pattern
  const handleUpdateBasicDetails = async (formData: BasicDetailData) => {
    try {
      const updatePayload = transformBasicDetailFormToUpdateData(formData);
      await updateProfileMutation.mutateAsync({
        profileData: updatePayload,
        userData: data?.result || {},
      });
    } catch (error) {
      console.error('Error updating basic details:', error);
      throw error;
    }
  };

  // Handle work preferences update
  const handleUpdateWorkPreferences = async (formData: WorkPreferencesData) => {
    try {
      // Get existing data to preserve what we're not updating
      const existingProfileData = data?.result?.profileData || {};
      const existingWorkPreferences = existingProfileData.workPreferences || {};

      console.log('Form Data Received:', formData);
      console.log('Existing Work Preferences:', existingWorkPreferences);
      console.log('Existing Profile Data:', existingProfileData);

      // Build the complete work preferences object with all fields
      const updatedWorkPreferences = {
        // Keep existing fields that we don't want to overwrite
        visibility: existingWorkPreferences.visibility || 'Public',
        // Update with form data
        compensationType: formData.compensationTypes,
        services: formData.professionalServices,
        preferedJobLocation: formData.preferredLocations,
        expertLevel: formData.expertiseLevel || '',
        languages: formData.languages,
        unionMembership: formData.unionMemberships,
      };

      const updatePayload = {
        profileData: {
          // Preserve all existing profile data except workPreferences
          ...existingProfileData,
          workPreferences: updatedWorkPreferences,
        },
      };

      console.log('Work Preferences Update Payload:', updatePayload);
      console.log(
        'Final workPreferences in payload:',
        updatePayload.profileData.workPreferences,
      );

      await updateProfileMutation.mutateAsync({
        profileData: updatePayload,
        userData: data?.result || {},
      });
    } catch (error) {
      console.error('Error updating work preferences:', error);
      throw error;
    }
  };

  // Handle appearance update
  const handleUpdateAppearance = async (formData: AppearanceValues) => {
    try {
      const updatePayload = transformAppearanceFormToUpdateData(formData);
      await updateProfileMutation.mutateAsync({
        profileData: updatePayload,
        userData: data?.result || {},
      });
    } catch (error) {
      console.error('Error updating appearance:', error);
      throw error;
    }
  };

  // Body Details update handler
  const handleUpdateBodyDetails = async (formData: BodyValues) => {
    try {
      console.log('Original form data:', formData);
      const updatePayload = transformBodyDetailsFormToUpdateData(
        formData,
        data?.result,
      );
      console.log('Generated payload:', updatePayload);
      console.log(
        'VitalStats in payload:',
        updatePayload.profileData.vitalStats,
      );

      console.log('About to call mutation with:', {
        profileData: updatePayload,
        userData: data?.result || {},
      });

      const result = await updateProfileMutation.mutateAsync({
        profileData: updatePayload,
        userData: data?.result || {},
      });

      console.log('Mutation result:', result);
    } catch (error) {
      console.error('Error updating body details:', error);
      throw error;
    }
  };

  // Get initial data for Body Details dialog
  const initialBodyDetailsData = useMemo(() => {
    return transformUserDataToBodyDetailsData(data?.result);
  }, [data?.result]);
  return (
    <CustomCard>
      {/* Basic Details */}
      <div className="flex items-start justify-between p-6">
        <div>
          <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
            Basic Details
          </div>
          <div className="mt-[15px] space-y-6">
            {/* Age Range and DOB Row - for desktop, column for mobile */}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Age Range
                </div>
                <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                  {basicDetails.age_range_from} - {basicDetails.age_range_to}{' '}
                  years
                </div>
              </div>
              <div>
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Gender
                </div>
                <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                  {getGenderDisplayName(basicDetails.gender)}
                </div>
              </div>
            </div>

            {/* Gender, Ethnicity, and Nationality Row - for desktop, column for mobile */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Ethnicity
                </div>
                <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                  {getEthnicityDisplayName(basicDetails.ethnicity)}
                </div>
              </div>
              <div>
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Nationality
                </div>
                <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                  {getNationalityDisplayName(basicDetails.nationality)}
                </div>
              </div>
            </div>
          </div>
        </div>
        {isSelfViewing && !isPublicView && (
          <IconButton
            ariaLabel="Edit basic details"
            onClick={() => setIsAddBasicDetailOpen(true)}>
            <Pencil size={14} color="#050505" />
          </IconButton>
        )}
      </div>

      {/* Work Preferences */}
      <div className="flex items-start justify-between p-6 pt-2">
        <div>
          <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
            Work Preferences
          </div>
          <div className="mt-[15px] gap-8">
            <div>
              <div className="text-sm text-neutral-400 dark:text-neutral-500">
                Professional Services
              </div>
              <div className="mt-1 flex flex-row flex-wrap gap-2">
                {displayWorkPreferences?.services &&
                displayWorkPreferences.services.length > 0 ? (
                  displayWorkPreferences.services.map(
                    (service: string, index: number) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                        {service}
                      </Chip>
                    ),
                  )
                ) : (
                  <Chip
                    key="no-service"
                    size="sm"
                    variant="soft"
                    className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                    —
                  </Chip>
                )}
              </div>
            </div>
          </div>
          {/* Preferred Locations */}
          {displayWorkPreferences?.preferedJobLocation &&
            displayWorkPreferences.preferedJobLocation.length > 0 && (
              <div className="mt-[15px]">
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Preferred Locations
                </div>
                <div className="mt-1 flex flex-row flex-wrap gap-2">
                  {displayWorkPreferences.preferedJobLocation.map(
                    (location: string, index: number) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                        {location}
                      </Chip>
                    ),
                  )}
                </div>
              </div>
            )}

          {/* Preferred Languages */}
          {displayWorkPreferences?.languages &&
            displayWorkPreferences.languages.length > 0 && (
              <div className="mt-[15px]">
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Preferred Languages
                </div>
                <div className="mt-1 flex flex-row flex-wrap gap-2">
                  {displayWorkPreferences.languages.map(
                    (language: string, index: number) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                        {language}
                      </Chip>
                    ),
                  )}
                </div>
              </div>
            )}

          {/* Expertise Level */}
          {displayWorkPreferences?.expertLevel && (
            <div className="mt-[15px]">
              <div className="text-sm text-neutral-400 dark:text-neutral-500">
                Expertise Level
              </div>
              <div className="mt-1 flex flex-row flex-wrap gap-2">
                <Chip
                  size="sm"
                  variant="soft"
                  className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                  {displayWorkPreferences.expertLevel}
                </Chip>
              </div>
            </div>
          )}

          {/* Compensation */}
          {displayWorkPreferences?.compensationType &&
            displayWorkPreferences.compensationType.length > 0 && (
              <div className="mt-[15px]">
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Compensation
                </div>
                <div className="mt-1 flex flex-row flex-wrap gap-2">
                  {displayWorkPreferences.compensationType.map(
                    (compensation: string, index: number) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                        {compensation}
                      </Chip>
                    ),
                  )}
                </div>
              </div>
            )}

          {/* Union Membership */}
          {displayWorkPreferences?.unionMembership &&
            displayWorkPreferences.unionMembership.length > 0 && (
              <div className="mt-[15px]">
                <div className="text-sm text-neutral-400 dark:text-neutral-500">
                  Union Membership
                </div>
                <div className="mt-1 flex flex-row flex-wrap gap-2">
                  {displayWorkPreferences.unionMembership.map(
                    (membership: string, index: number) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                        {membership}
                      </Chip>
                    ),
                  )}
                </div>
              </div>
            )}
        </div>
        {isSelfViewing && !isPublicView && (
          <IconButton
            ariaLabel="Edit work preferences"
            onClick={() => setIsEditWorkPreferencesOpen(true)}>
            <Pencil size={14} color="#050505" />
          </IconButton>
        )}
      </div>

      {/* Appearance */}
      {(isSelfViewing ||
        !isPublicView ||
        data?.result?.profileData?.aprearence?.visibility?.toLowerCase() !==
          'private') && (
        <div className="flex items-start justify-between p-6 pt-2">
          <div>
            <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Appearance
            </div>
            <div className="mt-[15px] gap-8">
              {data?.result?.profileData?.aprearence ? (
                <div className="space-y-4">
                  {/* Physical Attributes */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {data.result.profileData.aprearence.skin_tone && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Skin Tone
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getSkinToneName(
                            data.result.profileData.aprearence.skin_tone,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.eye_color && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Eye Color
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getEyeColorName(
                            data.result.profileData.aprearence.eye_color,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.hair_color && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Hair Color
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getHairColorName(
                            data.result.profileData.aprearence.hair_color,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.hair_length && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Hair Length
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getHairLengthName(
                            data.result.profileData.aprearence.hair_length,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.body_type && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Body Type
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getBodyTypeName(
                            data.result.profileData.aprearence.body_type,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.face_shape && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Face Shape
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getFaceShapeName(
                            data.result.profileData.aprearence.face_shape,
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional Features */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {data.result.profileData.aprearence.tatoos && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Tattoos
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getTattoosName(
                            data.result.profileData.aprearence.tatoos,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.piercings && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Piercings
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getPiercingsName(
                            data.result.profileData.aprearence.piercings,
                          )}
                        </div>
                      </div>
                    )}
                    {data.result.profileData.aprearence.facial_hair && (
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Facial Hair
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {AppearanceUtils.getFacialHairName(
                            data.result.profileData.aprearence.facial_hair,
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg p-3 text-sm text-neutral-500 dark:text-neutral-400">
                  {isSelfViewing
                    ? 'Add your appearance details'
                    : 'No appearance details added'}
                </div>
              )}
            </div>
          </div>
          {isSelfViewing && !isPublicView && (
            <IconButton
              ariaLabel="Add appearance"
              onClick={() => setIsAddAppearanceOpen(true)}>
              <Pencil size={14} color="#050505" />
            </IconButton>
          )}
        </div>
      )}

      {/* Body Details */}
      {(isSelfViewing ||
        !isPublicView ||
        data?.result?.profileData?.vitalStats?.visibility?.toLowerCase() !==
          'private') && (
        <div className="flex items-start justify-between p-6 pt-2">
          <div>
            <div className="text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
              Body Details
            </div>
            <div className="mt-[15px]">
              {data?.result?.profileData?.vitalStats &&
              (data.result.profileData.vitalStats.heightCm ||
                data.result.profileData.vitalStats.heightFt ||
                data.result.profileData.vitalStats.weightKg ||
                data.result.profileData.vitalStats.weightLb ||
                data.result.profileData.vitalStats.chestCm ||
                data.result.profileData.vitalStats.chestIn ||
                data.result.profileData.vitalStats.waistCm ||
                data.result.profileData.vitalStats.waistIn ||
                data.result.profileData.vitalStats.hipsCm ||
                data.result.profileData.vitalStats.hipsIn ||
                data.result.profileData.vitalStats.neckCm ||
                data.result.profileData.vitalStats.neckIn ||
                data.result.profileData.vitalStats.inseamCm ||
                data.result.profileData.vitalStats.inseamIn ||
                data.result.profileData.vitalStats.sleeveCm ||
                data.result.profileData.vitalStats.sleeveIn ||
                data.result.profileData.vitalStats.bicepsCm ||
                data.result.profileData.vitalStats.bicepsIn ||
                data.result.profileData.vitalStats.shoes ||
                data.result.profileData.vitalStats.cup ||
                data.result.profileData.vitalStats.dress ||
                data.result.profileData.vitalStats.jacket) ? (
                <div className="space-y-4">
                  {/* Row 1: Height and Weight */}
                  {(data.result.profileData.vitalStats.heightCm ||
                    data.result.profileData.vitalStats.heightFt ||
                    data.result.profileData.vitalStats.weightKg ||
                    data.result.profileData.vitalStats.weightLb) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Height */}
                      {(data.result.profileData.vitalStats.heightCm ||
                        data.result.profileData.vitalStats.heightFt) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Height
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.heightCm || 0} cm`
                              : `${data.result.profileData.vitalStats.heightFt || 0}'${data.result.profileData.vitalStats.heightIn || 0}"`}
                          </div>
                        </div>
                      )}

                      {/* Weight */}
                      {(data.result.profileData.vitalStats.weightKg ||
                        data.result.profileData.vitalStats.weightLb) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Weight
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.weightKg || 0} kg`
                              : `${data.result.profileData.vitalStats.weightLb || 0} lbs`}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 2: Bust/Chest and Waist */}
                  {(data.result.profileData.vitalStats.chestCm ||
                    data.result.profileData.vitalStats.chestIn ||
                    data.result.profileData.vitalStats.waistCm ||
                    data.result.profileData.vitalStats.waistIn) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Chest/Bust */}
                      {(data.result.profileData.vitalStats.chestCm ||
                        data.result.profileData.vitalStats.chestIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Chest/Bust
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.chestCm || 0} cm`
                              : `${data.result.profileData.vitalStats.chestIn || 0}"`}
                          </div>
                        </div>
                      )}

                      {/* Waist */}
                      {(data.result.profileData.vitalStats.waistCm ||
                        data.result.profileData.vitalStats.waistIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Waist
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.waistCm || 0} cm`
                              : `${data.result.profileData.vitalStats.waistIn || 0}"`}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 3: Hips and Cup */}
                  {(data.result.profileData.vitalStats.hipsCm ||
                    data.result.profileData.vitalStats.hipsIn ||
                    data.result.profileData.vitalStats.cup) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Hips */}
                      {(data.result.profileData.vitalStats.hipsCm ||
                        data.result.profileData.vitalStats.hipsIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Hips
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.hipsCm || 0} cm`
                              : `${data.result.profileData.vitalStats.hipsIn || 0}"`}
                          </div>
                        </div>
                      )}

                      {/* Cup Size */}
                      {data.result.profileData.vitalStats.cup && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Cup Size
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {typeof data.result.profileData.vitalStats.cup ===
                            'number'
                              ? BodyDetailsUtils.getCupName(
                                  data.result.profileData.vitalStats.cup,
                                )
                              : data.result.profileData.vitalStats.cup}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 4: Dress and Jacket */}
                  {(data.result.profileData.vitalStats.dress ||
                    data.result.profileData.vitalStats.jacket) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Dress Size */}
                      {data.result.profileData.vitalStats.dress && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Dress Size
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {typeof data.result.profileData.vitalStats.dress ===
                            'number'
                              ? BodyDetailsUtils.getDressName(
                                  data.result.profileData.vitalStats.dress,
                                )
                              : data.result.profileData.vitalStats.dress}
                          </div>
                        </div>
                      )}

                      {/* Jacket Size */}
                      {data.result.profileData.vitalStats.jacket && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Jacket Size
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {typeof data.result.profileData.vitalStats
                              .jacket === 'number'
                              ? BodyDetailsUtils.getJacketName(
                                  data.result.profileData.vitalStats.jacket,
                                )
                              : data.result.profileData.vitalStats.jacket}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 5: Neck/Collar and Shoes */}
                  {(data.result.profileData.vitalStats.neckCm ||
                    data.result.profileData.vitalStats.neckIn ||
                    data.result.profileData.vitalStats.shoes) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Neck/Collar */}
                      {(data.result.profileData.vitalStats.neckCm ||
                        data.result.profileData.vitalStats.neckIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Neck/Collar
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.neckCm || 0} cm`
                              : `${data.result.profileData.vitalStats.neckIn || 0}"`}
                          </div>
                        </div>
                      )}

                      {/* Shoes */}
                      {data.result.profileData.vitalStats.shoes && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Shoes
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {typeof data.result.profileData.vitalStats.shoes ===
                            'number'
                              ? BodyDetailsUtils.getShoesName(
                                  data.result.profileData.vitalStats.shoes,
                                )
                              : data.result.profileData.vitalStats.shoes}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 6: Inseam and Sleeves */}
                  {(data.result.profileData.vitalStats.inseamCm ||
                    data.result.profileData.vitalStats.inseamIn ||
                    data.result.profileData.vitalStats.sleeveCm ||
                    data.result.profileData.vitalStats.sleeveIn) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Inseam */}
                      {(data.result.profileData.vitalStats.inseamCm ||
                        data.result.profileData.vitalStats.inseamIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Inseam
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.inseamCm || 0} cm`
                              : `${data.result.profileData.vitalStats.inseamIn || 0}"`}
                          </div>
                        </div>
                      )}

                      {/* Sleeves */}
                      {(data.result.profileData.vitalStats.sleeveCm ||
                        data.result.profileData.vitalStats.sleeveIn) && (
                        <div>
                          <div className="text-sm text-neutral-400 dark:text-neutral-500">
                            Sleeves
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                            {data.result.profileData.vitalStats
                              .measurementUnit === '0'
                              ? `${data.result.profileData.vitalStats.sleeveCm || 0} cm`
                              : `${data.result.profileData.vitalStats.sleeveIn || 0}"`}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Row 7: Biceps */}
                  {(data.result.profileData.vitalStats.bicepsCm ||
                    data.result.profileData.vitalStats.bicepsIn) && (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Biceps */}
                      <div>
                        <div className="text-sm text-neutral-400 dark:text-neutral-500">
                          Biceps
                        </div>
                        <div className="mt-1 text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                          {data.result.profileData.vitalStats
                            .measurementUnit === '0'
                            ? `${data.result.profileData.vitalStats.bicepsCm || 0} cm`
                            : `${data.result.profileData.vitalStats.bicepsIn || 0}"`}
                        </div>
                      </div>
                      {/* Empty second column for symmetry */}
                      <div></div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-lg p-3 text-sm text-neutral-500 dark:text-neutral-400">
                  {isSelfViewing
                    ? 'Add your body details'
                    : 'No body details added'}
                </div>
              )}
            </div>
          </div>
          {isSelfViewing && !isPublicView && (
            <IconButton
              onClick={() => setIsBodyDetailsOpen(true)}
              ariaLabel="Add body details">
              <Pencil size={14} color="#050505" />
            </IconButton>
          )}
        </div>
      )}

      {/* Add Basic Detail Dialog */}
      <AddBasicDetailDialog
        isOpen={isAddBasicDetailOpen}
        onClose={() => setIsAddBasicDetailOpen(false)}
        onUpdate={handleUpdateBasicDetails}
        initialData={initialBasicDetailData}
        isLoading={updateProfileMutation.isPending}
      />

      {/* Edit Work Preferences Dialog */}
      <EditWorkPreferencesDialog
        isOpen={isEditWorkPreferencesOpen}
        onClose={() => setIsEditWorkPreferencesOpen(false)}
        onSave={handleUpdateWorkPreferences}
        initialData={initialWorkPreferencesData}
        isLoading={updateProfileMutation.isPending}
        googleMapsApiKey="AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s"
      />

      {/* Add Appearance Dialog */}
      <AddAppearanceDialog
        isOpen={isAddAppearanceOpen}
        onClose={() => setIsAddAppearanceOpen(false)}
        onSave={handleUpdateAppearance}
        initialValues={initialAppearanceData}
        isLoading={updateProfileMutation.isPending}
      />
      {/* Body Details Dialog */}
      <AddBodyDetailsDialog
        isOpen={isBodyDetailsOpen}
        onClose={() => setIsBodyDetailsOpen(false)}
        onSave={handleUpdateBodyDetails}
        initialValues={initialBodyDetailsData}
        isLoading={updateProfileMutation.isPending}
      />
    </CustomCard>
  );
};

export default LeftDetailsCard;
