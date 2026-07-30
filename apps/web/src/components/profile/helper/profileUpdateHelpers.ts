// Profile update transformation helpers
// This file contains reusable transformation functions for different profile update patterns

import { BodyDetailsUtils } from '@shared/ui';
import { AppearanceUtils } from '@shared/ui/constants/global-const';
import { type AppearanceValues } from '../AddAppearanceDialog';
import { type BodyValues } from '../AddBodyDetailsDialog';
import { type BasicDetailData } from '../LeftDetailsCard';

// Helper function to convert form values to API values
const convertToNumber = (
  value: number | '' | undefined,
): number | undefined => {
  if (value === '' || value === undefined || value === 0) {
    return undefined;
  }
  return typeof value === 'number' ? value : Number(value) || undefined;
};

/**
 * Transform user data to BasicDetailData for initializing the Basic Details dialog
 */
export function transformUserDataToBasicDetailData(
  userData?: Record<string, unknown>,
): BasicDetailData {
  if (!userData) {
    return {
      age_range_from: 19,
      age_range_to: 29,
      ethnicity: undefined,
      nationality: undefined,
      gender: undefined,
      userId: undefined,
      dob: undefined,
    };
  }

  const userDataObj = userData as {
    userId?: string;
    gender?: number;
    dob?: string;
    profileData?: {
      basicDetails?: {
        age_range_from?: number;
        age_range_to?: number;
        ethinicity?: number;
        nationality?: number;
      };
    };
  };

  return {
    age_range_from: userDataObj.profileData?.basicDetails?.age_range_from || 19,
    age_range_to: userDataObj.profileData?.basicDetails?.age_range_to || 29,
    ethnicity: userDataObj.profileData?.basicDetails?.ethinicity,
    nationality: userDataObj.profileData?.basicDetails?.nationality,
    gender: userDataObj.gender,
    userId: userDataObj.userId,
    dob: userDataObj.dob,
  };
}

/**
 * Transform BasicDetailData form data to update payload for useUpdateUserProfile
 */
export function transformBasicDetailFormToUpdateData(
  formData: BasicDetailData,
) {
  return {
    dob: formData.dob,
    gender: formData.gender,
    profileData: {
      basicDetails: {
        age_range_from: formData.age_range_from,
        age_range_to: formData.age_range_to,
        ethinicity: formData.ethnicity,
        nationality: formData.nationality,
      },
    },
  };
}

/**
 * Generic profile update handler that can be used for any profile update dialog
 * This follows the global pattern established in TopContactCard
 */
export const createProfileUpdateHandler = <T>(
  updateMutation: {
    mutateAsync: (params: {
      profileData: unknown;
      userData: Record<string, unknown>;
    }) => Promise<unknown>;
  },
  transformFunction: (formData: T) => unknown,
  userData: Record<string, unknown>,
) => {
  return async (formData: T) => {
    try {
      const updatePayload = transformFunction(formData);
      await updateMutation.mutateAsync({
        profileData: updatePayload,
        userData,
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };
};

/**
 * Transform user data to AppearanceValues for initializing the Appearance dialog
 * Uses the 'aprearence' object with IDs and converts them to names for the dialog
 */
export function transformUserDataToAppearanceData(
  userData?: Record<string, unknown>,
): Partial<AppearanceValues> {
  if (!userData) {
    return {
      skinTone: '',
      eyeColor: '',
      hairColor: '',
      hairLength: '',
      tattoos: '',
      piercings: '',
      bodyType: '',
      faceShape: '',
      facialHair: '',
      visibility: 'private',
    };
  }

  const userDataObj = userData as {
    profileData?: {
      aprearence?: {
        skin_tone?: number;
        eye_color?: number;
        hair_color?: number;
        hair_length?: number;
        tatoos?: number; // Note: misspelled in API response
        piercings?: number;
        body_type?: number;
        face_shape?: number;
        facial_hair?: number;
        visibility?: string;
      };
    };
  };

  const appearance = userDataObj.profileData?.aprearence;

  return {
    skinTone: appearance?.skin_tone
      ? AppearanceUtils.getSkinToneName(appearance.skin_tone)
      : '',
    eyeColor: appearance?.eye_color
      ? AppearanceUtils.getEyeColorName(appearance.eye_color)
      : '',
    hairColor: appearance?.hair_color
      ? AppearanceUtils.getHairColorName(appearance.hair_color)
      : '',
    hairLength: appearance?.hair_length
      ? AppearanceUtils.getHairLengthName(appearance.hair_length)
      : '',
    tattoos: appearance?.tatoos
      ? AppearanceUtils.getTattoosName(appearance.tatoos)
      : '', // Note: misspelled in API
    piercings: appearance?.piercings
      ? AppearanceUtils.getPiercingsName(appearance.piercings)
      : '',
    bodyType: appearance?.body_type
      ? AppearanceUtils.getBodyTypeName(appearance.body_type)
      : '',
    faceShape: appearance?.face_shape
      ? AppearanceUtils.getFaceShapeName(appearance.face_shape)
      : '',
    facialHair: appearance?.facial_hair
      ? AppearanceUtils.getFacialHairName(appearance.facial_hair)
      : '',
    visibility:
      appearance?.visibility?.toLowerCase() === 'private'
        ? 'private'
        : 'public',
  };
}

/**
 * Transform AppearanceValues form data to update payload for useUpdateUserProfile
 * Converts names back to IDs for the 'aprearence' object structure
 */
export function transformAppearanceFormToUpdateData(
  formData: AppearanceValues,
) {
  return {
    profileData: {
      aprearence: {
        skin_tone: formData.skinTone
          ? AppearanceUtils.getSkinToneId(formData.skinTone)
          : undefined,
        eye_color: formData.eyeColor
          ? AppearanceUtils.getEyeColorId(formData.eyeColor)
          : undefined,
        hair_color: formData.hairColor
          ? AppearanceUtils.getHairColorId(formData.hairColor)
          : undefined,
        hair_length: formData.hairLength
          ? AppearanceUtils.getHairLengthId(formData.hairLength)
          : undefined,
        tatoos: formData.tattoos
          ? AppearanceUtils.getTattoosId(formData.tattoos)
          : undefined, // Note: misspelled in API
        piercings: formData.piercings
          ? AppearanceUtils.getPiercingsId(formData.piercings)
          : undefined,
        body_type: formData.bodyType
          ? AppearanceUtils.getBodyTypeId(formData.bodyType)
          : undefined,
        face_shape: formData.faceShape
          ? AppearanceUtils.getFaceShapeId(formData.faceShape)
          : undefined,
        facial_hair: formData.facialHair
          ? AppearanceUtils.getFacialHairId(formData.facialHair)
          : undefined,
        visibility: formData.visibility === 'private' ? 'Private' : 'Public', // Match the API case
        pinToRamp: false, // Default value as seen in the API response
      },
    },
  };
}

/**
 * Transform user data to BodyValues for initializing the Body Details dialog
 * Uses the 'vitalStats' object with measurements and converts them for the dialog
 */
export function transformUserDataToBodyDetailsData(
  userData?: Record<string, unknown>,
): Partial<BodyValues> {
  if (!userData) {
    return {
      height_cm: '',
      weight_kg: '',
      chest_cm: '',
      waist_cm: '',
      hips_cm: '',
      neck_cm: '',
      inseam_cm: '',
      sleeve_cm: '',
      biceps_cm: '',
      height_ft: '',
      height_in: '',
      weight_lb: '',
      chest_in: '',
      waist_in: '',
      hips_in: '',
      neck_in: '',
      inseam_in: '',
      sleeve_in: '',
      biceps_in: '',
      shoes: '',
      cup: '',
      dress: '',
      jacket: '',
      measurementUnit: '1', // Default to US
      visibility: 'private',
      pinToRamp: false,
    };
  }

  const userDataObj = userData as {
    profileData?: {
      vitalStats?: {
        // Measurements - metric
        heightCm?: number;
        weightKg?: number;
        chestCm?: number;
        waistCm?: number;
        hipsCm?: number;
        neckCm?: number;
        inseamCm?: number;
        sleeveCm?: number;
        bicepsCm?: number;
        // Measurements - US
        heightFt?: number;
        heightIn?: number;
        weightLb?: number;
        chestIn?: number;
        waistIn?: number;
        hipsIn?: number;
        neckIn?: number;
        inseamIn?: number;
        sleeveIn?: number;
        bicepsIn?: number;
        // Clothing sizes (these are stored as numbers in API but we need to convert to names)
        shoes?: number | string;
        cup?: number | string;
        dress?: number | string;
        jacket?: number | string;
        // Settings
        measurementUnit?: string;
        visibility?: string;
        pinToRamp?: boolean;
      };
    };
  };

  const vitalStats = userDataObj.profileData?.vitalStats;

  return {
    // Metric measurements
    height_cm: vitalStats?.heightCm || '',
    weight_kg: vitalStats?.weightKg || '',
    chest_cm: vitalStats?.chestCm || '',
    waist_cm: vitalStats?.waistCm || '',
    hips_cm: vitalStats?.hipsCm || '',
    neck_cm: vitalStats?.neckCm || '',
    inseam_cm: vitalStats?.inseamCm || '',
    sleeve_cm: vitalStats?.sleeveCm || '',
    biceps_cm: vitalStats?.bicepsCm || '',

    // US measurements
    height_ft: vitalStats?.heightFt || '',
    height_in: vitalStats?.heightIn || '',
    weight_lb: vitalStats?.weightLb || '',
    chest_in: vitalStats?.chestIn || '',
    waist_in: vitalStats?.waistIn || '',
    hips_in: vitalStats?.hipsIn || '',
    neck_in: vitalStats?.neckIn || '',
    inseam_in: vitalStats?.inseamIn || '',
    sleeve_in: vitalStats?.sleeveIn || '',
    biceps_in: vitalStats?.bicepsIn || '',

    // Clothing sizes - convert IDs to names if they're numbers
    shoes:
      typeof vitalStats?.shoes === 'number'
        ? BodyDetailsUtils.getShoesName(vitalStats.shoes)
        : vitalStats?.shoes
          ? String(vitalStats.shoes)
          : '',
    cup:
      typeof vitalStats?.cup === 'number'
        ? BodyDetailsUtils.getCupName(vitalStats.cup)
        : vitalStats?.cup
          ? String(vitalStats.cup)
          : '',
    dress:
      typeof vitalStats?.dress === 'number'
        ? BodyDetailsUtils.getDressName(vitalStats.dress)
        : vitalStats?.dress
          ? String(vitalStats.dress)
          : '',
    jacket:
      typeof vitalStats?.jacket === 'number'
        ? BodyDetailsUtils.getJacketName(vitalStats.jacket)
        : vitalStats?.jacket
          ? String(vitalStats.jacket)
          : '',

    // Settings
    measurementUnit: vitalStats?.measurementUnit || '1',
    visibility:
      vitalStats?.visibility?.toLowerCase() === 'private'
        ? 'private'
        : 'public',
    pinToRamp: vitalStats?.pinToRamp || false,
  };
}

/**
 * Transform BodyValues form data to update payload for useUpdateUserProfile
 * Converts names back to IDs for clothing sizes and formats the vitalStats object
 * Preserves existing profileData to avoid overwriting other profile fields
 */
export function transformBodyDetailsFormToUpdateData(
  formData: BodyValues,
  existingUserData?: Record<string, unknown>,
) {
  console.log('Transform function received formData:', formData);
  console.log(
    'Transform function received existingUserData:',
    existingUserData,
  );

  // Get existing profileData to preserve it
  const userDataObj = existingUserData as {
    profileData?: Record<string, unknown>;
  };
  const existingProfileData = userDataObj.profileData || {};

  console.log('Existing profileData:', existingProfileData);

  const result = {
    profileData: {
      // Preserve all existing profile data
      ...existingProfileData,
      // Update only vitalStats
      vitalStats: {
        // Metric measurements - use helper function to convert properly
        heightCm: convertToNumber(formData.height_cm),
        weightKg: convertToNumber(formData.weight_kg),
        chestCm: convertToNumber(formData.chest_cm),
        waistCm: convertToNumber(formData.waist_cm),
        hipsCm: convertToNumber(formData.hips_cm),
        neckCm: convertToNumber(formData.neck_cm),
        inseamCm: convertToNumber(formData.inseam_cm),
        sleeveCm: convertToNumber(formData.sleeve_cm),
        bicepsCm: convertToNumber(formData.biceps_cm),

        // US measurements - use helper function to convert properly
        heightFt: convertToNumber(formData.height_ft),
        heightIn: convertToNumber(formData.height_in),
        weightLb: convertToNumber(formData.weight_lb),
        chestIn: convertToNumber(formData.chest_in),
        waistIn: convertToNumber(formData.waist_in),
        hipsIn: convertToNumber(formData.hips_in),
        neckIn: convertToNumber(formData.neck_in),
        inseamIn: convertToNumber(formData.inseam_in),
        sleeveIn: convertToNumber(formData.sleeve_in),
        bicepsIn: convertToNumber(formData.biceps_in),

        // Clothing sizes - convert names to IDs, or keep as string if not found
        shoes:
          formData.shoes && formData.shoes !== '0' && formData.shoes !== ''
            ? BodyDetailsUtils.getShoesId(formData.shoes) || formData.shoes
            : undefined,
        cup:
          formData.cup && formData.cup !== '0' && formData.cup !== ''
            ? BodyDetailsUtils.getCupId(formData.cup) || formData.cup
            : undefined,
        dress:
          formData.dress && formData.dress !== '0' && formData.dress !== ''
            ? BodyDetailsUtils.getDressId(formData.dress) || formData.dress
            : undefined,
        jacket:
          formData.jacket && formData.jacket !== '0' && formData.jacket !== ''
            ? BodyDetailsUtils.getJacketId(formData.jacket) || formData.jacket
            : undefined,

        // Settings
        measurementUnit: formData.measurementUnit || '1',
        visibility: formData.visibility === 'private' ? 'Private' : 'Public',
        pinToRamp: formData.pinToRamp || false,
      },
    },
  };

  console.log('Transformation result:', JSON.stringify(result, null, 2));
  console.log(
    'VitalStats in result:',
    JSON.stringify(result.profileData.vitalStats, null, 2),
  );

  return result;
}
