// packages/ui/EditProfileOverview/EditProfileOverview.tsx
'use client';

import { Button, CountrySelect, Input, MultiSelect } from '@shared/ui';
import { countries } from '@shared/ui/constants/countries';
import {
  businessIndustriesList,
  ProfessionsTitlesList,
} from '@shared/ui/constants/global-const';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Label } from '@shared/ui/Label/Label';
import React, { useEffect, useRef, useState } from 'react';
import { type UserProfile } from '../home/types';
import { CityStateField } from '../common/CityStateField';

// Type for Google Places API autocomplete place object
interface GooglePlace {
  address_components?: {
    long_name: string;
    short_name: string;
    types: string[];
  }[];
  name?: string;
  geometry?: unknown;
}

interface EditProfileOverviewProps {
  isOpen: boolean;
  userData?: UserProfile;
  onClose: () => void;
  onUpdate: (data: ProfileData) => Promise<void>;
  initialData?: ProfileData;
  businessIndustries?: string[];
  professionalTitles?: string[];
  googleMapsApiKey?: string;
  isLoading?: boolean;
}

interface ProfileData {
  stageName: string;
  country: string;
  cityState: string;
  businessIndustries: string[];
  professionalTitles: string[];
}

interface ValidationErrors {
  stageName?: string;
  country?: string;
  cityState?: string;
  businessIndustries?: string;
  professionalTitles?: string;
}

export const getCountryCode = (countryName: string) => {
  const country = countries.find((c) => c.name === countryName);
  return country?.code.toLowerCase() || '';
};

const EditProfileOverview: React.FC<EditProfileOverviewProps> = ({
  isOpen,
  onClose,
  onUpdate,
  initialData = {
    stageName: '',
    country: '',
    cityState: '',
    businessIndustries: [],
    professionalTitles: [],
  },
  businessIndustries = businessIndustriesList,
  professionalTitles = ProfessionsTitlesList,
  googleMapsApiKey = 'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s',
  isLoading = false,
}) => {
  console.log('Initial Data:', initialData);
  const [formData, setFormData] = useState<ProfileData>(initialData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const autocompleteRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData);
      setErrors({});
    }
  }, [isOpen, initialData]);

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    if (!formData.stageName.trim()) {
      newErrors.stageName = 'Stage Name is required';
    }
    if (!formData.country) {
      newErrors.country = 'Country is required';
    }
    if (!formData.cityState.trim()) {
      newErrors.cityState = 'City & State is required';
    }
    if (formData.businessIndustries.length === 0) {
      newErrors.businessIndustries =
        'At least one Business Industry is required';
    }
    if (formData.professionalTitles.length === 0) {
      newErrors.professionalTitles =
        'At least one Professional Title is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      await onUpdate(formData);
      onClose();
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCountryChange = (countryName: string) => {
    handleInputChange('country', countryName);
    setFormData((prev) => ({ ...prev, cityState: '' }));

    if (autocompleteRef.current && countryName) {
      const countryObj = countries.find((c) => c.name === countryName);
      if (countryObj && autocompleteRef.current.autocomplete) {
        const countryCode = countryObj.code.toLowerCase();
        autocompleteRef.current.autocomplete.setComponentRestrictions({
          country: countryCode,
        });
      }
    }
  };

  const handleLocationChange = (place: GooglePlace) => {
    if (!place.address_components) {
      return;
    }

    let displayValue = place.name || '';
    place.address_components.forEach((component) => {
      if (component.types[0] === 'administrative_area_level_1') {
        displayValue = displayValue + ' , ' + component.long_name;
      }
    });
    handleInputChange('cityState', displayValue);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[500px] md:max-w-[700px] lg:max-w-[900px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[18px]">
          <DialogTitle className="text-left text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            Edit Profile Overview
          </DialogTitle>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:gap-4 sm:p-6">
          <div className="space-y-2 px-1 sm:px-2">
            <Label
              htmlFor="stageName"
              className="text-sm font-medium text-[#050505] dark:text-neutral-200">
              Stage Name
            </Label>
            <Input
              id="stageName"
              value={formData.stageName}
              onChange={(e) => handleInputChange('stageName', e.target.value)}
              appearance="soft"
              placeholder="Please enter your stage name"
              disabled={isLoading}
            />
            {errors.stageName && (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.stageName}
              </p>
            )}
          </div>

          {/* Country and City & State */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div>
              <CountrySelect
                value={formData.country}
                onChange={(countryName: any) => {
                  handleCountryChange(countryName);
                }}
                disabled={isLoading}
                appearance="soft"
                size="md"
                radius="md"
                hideIcon={false}
                className="space-y-2 px-1 sm:px-2"
                error={errors.country}
              />
            </div>

            <div>
              <CityStateField
                value={formData.cityState}
                onChange={(v) => handleInputChange('cityState', v)}
                googleMapsApiKey={googleMapsApiKey}
                restrictToCountryCode={getCountryCode(formData.country) || 'bd'}
                disabled={isLoading}
                appearance="soft"
                size="md"
                radius="md"
                className="space-y-2 px-1 sm:px-2"
                error={errors.cityState}
              />
            </div>
          </div>

          {/* Business Industry */}
          <div className="space-y-2 px-1 sm:px-2">
            <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
              Business Industry (You can add up to 5 industries) *
            </Label>
            <MultiSelect
              options={businessIndustries.map((x) => ({ label: x, value: x }))}
              value={formData.businessIndustries}
              onChange={(next) => {
                setFormData((prev) => ({ ...prev, businessIndustries: next }));
                if (errors.businessIndustries) {
                  setErrors((p) => ({ ...p, businessIndustries: undefined }));
                }
              }}
              placeholder="Select business industry"
              maxItems={5}
              className={isLoading ? 'opacity-50' : ''}
              contentClassName="" // optional extra dropdown styles
              maxDropdownHeight={280}
              disabled={isLoading}
            />
            {errors.businessIndustries && (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.businessIndustries}
              </p>
            )}
          </div>

          {/* Professional Title */}
          <div className="space-y-2 px-1 sm:px-2">
            <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
              Professional Title (You can add up to 3 titles) *
            </Label>
            <MultiSelect
              options={professionalTitles.map((x) => ({ label: x, value: x }))}
              value={formData.professionalTitles}
              onChange={(next) => {
                setFormData((prev) => ({ ...prev, professionalTitles: next }));
                if (errors.professionalTitles) {
                  setErrors((p) => ({ ...p, professionalTitles: undefined }));
                }
              }}
              placeholder="Select professional title"
              maxItems={3}
              className={isLoading ? 'opacity-50' : ''}
              contentClassName=""
              maxDropdownHeight={280}
              disabled={isLoading}
            />
            {errors.professionalTitles && (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.professionalTitles}
              </p>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[12px]">
          <div className="flex w-full gap-3 sm:w-[60%] md:w-[50%]">
            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              variant="black"
              size="sm"
              className="h-10 flex-1 leading-[36px] sm:h-auto">
              {isLoading ? 'Updating...' : 'Update'}
            </Button>

            <Button
              variant="secondary"
              onClick={onClose}
              disabled={isLoading}
              size="sm"
              className="h-10 flex-1 leading-[36px] sm:h-auto">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileOverview;
