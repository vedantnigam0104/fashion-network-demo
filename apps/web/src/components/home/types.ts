export interface SuggestionsListResponse {
  result: {
    userProfileDTOList: UserProfile[];
    totalCount: number;
    page: number;
    totalPages: number;
    pageSize: number;
  };
}

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  displayName: string;
  location: {
    country: string;
    zipcode: string;
    location: string;
    utc_offset_minutes: number;
  };
  pictureURL: null | string;
  profileData: {
    skills: string[];
    employment: {
      endDate: {
        startYear: string;
        startMonth: string;
      };
      present: boolean;
      location: string;
      startDate: {
        startYear: string;
        startMonth: string;
      };
      roleDescription: string;
      professionalTitle: string;
      employmentCategory: number;
      companyBusinessBrand: string;
    }[];
    expertLevel: string;
    basicDetails: {
      language: [];
      ethinicity: string;
      membership: string;
      visibility: string;
      nationality: string;
      age_range_to: number;
      age_range_from: number;
    };
    workPreferences: {
      visibility: string;
      expertLevel: string;
    };
    businessIndustry: string[];
    professionalTitle: string;
    utc_offset_minutes: number;
  };
  userId: string;
  joiningAs: string[];
}
