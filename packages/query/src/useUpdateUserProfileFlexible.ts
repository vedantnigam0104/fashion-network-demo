import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProfileUpdateData } from '../../api/src/model/types';
import { updateUserProfileApi } from '../../api/src/user';

interface UpdateProfileParams {
  profileData: ProfileUpdateData;
  userData: Record<string, unknown>;
}

/**
 * Hook for updating specific user profile fields
 * Utility wrapper for common update patterns
 */
export const useUpdateUserProfileFields = (userId: string) => {
  const queryClient = useQueryClient();

  const updateProfile = useMutation({
    mutationFn: (params: UpdateProfileParams) =>
      updateUserProfileApi({
        userId,
        profileData: params.profileData,
        userData: params.userData,
      }),
    onSuccess: () => {
      // Invalidate and refetch user data after successful update
      queryClient.invalidateQueries({ queryKey: ['userData', { userId }] });
    },
    onError: (error) => {
      console.error('Profile update failed:', error);
    },
  });

  const updateBasicInfo = (
    userData: Record<string, unknown>,
    updates: {
      displayName?: string;
      dob?: string;
      gender?: string;
    },
  ) => {
    return updateProfile.mutateAsync({
      profileData: {
        displayName: updates.displayName,
        dob: updates.dob,
        gender: updates.gender,
      },
      userData,
    });
  };

  const updateLocation = (
    userData: Record<string, unknown>,
    updates: {
      country?: string;
      location?: string;
      zipcode?: string;
    },
  ) => {
    return updateProfile.mutateAsync({
      profileData: {
        location: updates,
      },
      userData,
    });
  };

  const updateProfessionalInfo = (
    userData: Record<string, unknown>,
    updates: {
      joiningAs?: string[];
      businessIndustry?: string[];
      Bio?: string;
    },
  ) => {
    return updateProfile.mutateAsync({
      profileData: {
        joiningAs: updates.joiningAs,
        profileData: {
          businessIndustry: updates.businessIndustry,
          Bio: updates.Bio,
        },
      },
      userData,
    });
  };

  const updateAgeRange = (
    userData: Record<string, unknown>,
    updates: {
      age_range_from?: number;
      age_range_to?: number;
    },
  ) => {
    return updateProfile.mutateAsync({
      profileData: {
        profileData: {
          basicDetails: {
            age_range_from: updates.age_range_from,
            age_range_to: updates.age_range_to,
          },
        },
      },
      userData,
    });
  };

  const updateBasicDetails = (
    userData: Record<string, unknown>,
    updates: {
      age_range_from: number | undefined;
      age_range_to: number | undefined;
      ethnicity: number | undefined;
      nationality: number | undefined;
      gender: number | undefined;
      userId: string | undefined;
      dob: string | undefined;
    },
  ) => {
    return updateProfile.mutateAsync({
      profileData: {
        profileData: {
          basicDetails: {
            age_range_from: updates.age_range_from,
            age_range_to: updates.age_range_to,
            ethinicity: updates.ethnicity,
            nationality: updates.nationality,
          },
        },
        dob: updates.dob,
        gender: updates.gender,
      },
      userData,
    });
  };

  return {
    updateBasicInfo,
    updateLocation,
    updateProfessionalInfo,
    updateAgeRange,
    updateBasicDetails,
    // Pass through the original hook properties
    ...updateProfile,
  };
};
