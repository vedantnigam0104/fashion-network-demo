import { ProfileFormData, ProfileUpdateData } from './model/types';

/**
 * Transform EditProfileOverview form data to API update format
 */
export function transformProfileFormToUpdateData(
  formData: ProfileFormData,
  existingUserData?: any,
): ProfileUpdateData {
  return {
    displayName: formData.stageName,
    location: {
      country: formData.country,
      location: formData.cityState,
    },
    joiningAs: formData.professionalTitles,
    profileData: {
      businessIndustry: formData.businessIndustries,
      // Preserve existing data that isn't being updated
      Bio: existingUserData?.profileData?.Bio || '',
      skills: existingUserData?.profileData?.skills || [],
      expertLevel: existingUserData?.profileData?.expertLevel || '',
      basicDetails: existingUserData?.profileData?.basicDetails || {
        language: [],
        ethinicity: '0',
        membership: '',
        visibility: '0',
        nationality: '0',
        age_range_to: 29,
        age_range_from: 19,
      },
      workPreferences: existingUserData?.profileData?.workPreferences || {
        visibility: 'Private',
        expertLevel: '',
      },
      utc_offset_minutes:
        existingUserData?.profileData?.utc_offset_minutes || 330,
      otherBusinessIndustry:
        existingUserData?.profileData?.otherBusinessIndustry || [],
      otherProfessionalTitle:
        existingUserData?.profileData?.otherProfessionalTitle || [],
    },
  };
}

/**
 * Transform user profile data to form data for EditProfileOverview
 */
export function transformUserDataToFormData(userData?: any): ProfileFormData {
  if (!userData) {
    return {
      stageName: '',
      country: '',
      cityState: '',
      businessIndustries: [],
      professionalTitles: [],
    };
  }

  return {
    stageName: userData.displayName || '',
    country: userData.location?.country || '',
    cityState: userData.location?.location || '',
    businessIndustries: userData.profileData?.businessIndustry || [],
    professionalTitles: userData.joiningAs || [],
  };
}

/**
 * Update specific profile fields while preserving others
 */
export function updateProfileFields(
  existingUserData: any,
  updates: Partial<ProfileUpdateData>,
): ProfileUpdateData {
  return {
    displayName: updates.displayName || existingUserData?.displayName,
    location: {
      location:
        updates.location?.location || existingUserData?.location?.location,
      country: updates.location?.country || existingUserData?.location?.country,
      zipcode: updates.location?.zipcode || existingUserData?.location?.zipcode,
    },
    joiningAs: updates.joiningAs || existingUserData?.joiningAs || [],
    profileData: {
      Bio: updates.profileData?.Bio || existingUserData?.profileData?.Bio || '',
      skills:
        updates.profileData?.skills ||
        existingUserData?.profileData?.skills ||
        [],
      expertLevel:
        updates.profileData?.expertLevel ||
        existingUserData?.profileData?.expertLevel ||
        '',
      basicDetails: {
        ...existingUserData?.profileData?.basicDetails,
        ...updates.profileData?.basicDetails,
      },
      workPreferences: {
        ...existingUserData?.profileData?.workPreferences,
        ...updates.profileData?.workPreferences,
      },
      businessIndustry:
        updates.profileData?.businessIndustry ||
        existingUserData?.profileData?.businessIndustry ||
        [],
      professionalTitle:
        updates.joiningAs?.join(' . ') ||
        existingUserData?.profileData?.professionalTitle ||
        '',
      utc_offset_minutes:
        updates.profileData?.utc_offset_minutes ||
        existingUserData?.profileData?.utc_offset_minutes ||
        330,
      otherBusinessIndustry:
        updates.profileData?.otherBusinessIndustry ||
        existingUserData?.profileData?.otherBusinessIndustry ||
        [],
      otherProfessionalTitle:
        updates.profileData?.otherProfessionalTitle ||
        existingUserData?.profileData?.otherProfessionalTitle ||
        [],
    },
    dob: updates.dob || existingUserData?.dob,
    gender: updates.gender || existingUserData?.gender,
  };
}
