export interface UserProfile {
  // Top-level identifiers
  userId: string;
  id: number;
  providerType?: string | null;

  // User identity
  firstName: string;
  lastName: string;
  displayName: string;
  emailId: string;
  phoneNo?: string | null;
  dob: string;
  gender?: number | string;

  // Status flags
  active: boolean;
  deleted: boolean;
  profileStage: number;
  isBusinessAccount?: boolean | null;
  isBusinessSignUp?: boolean;
  isBusinessAccountPending?: boolean | null;

  // Audit
  created?: string;
  modified?: string;
  lastActiveOn?: string | null;

  // Account / verification
  profileType?: string | null;
  userVerificationDetails?: Record<string, unknown> | null;
  userCurrentPlanDTO?: Record<string, unknown> | null;

  // Engagement
  isOnline?: boolean | null;
  profileViews?: number[];
  userViews?: number[];
  totalLikes: number;

  // Roles
  joiningAs?: string[];

  // Pictures
  pictureURL?: string | null;
  album?: any[];

  // Location info
  location?: {
    country?: string;
    zipcode?: string;
    location?: string;
  };

  // Buttons
  showPostCastingButton?: boolean;
  showPostEventsButton?: boolean;

  // Core profile data
  profileData?: {
    Bio?: string;
    skills?: string[];
    expertLevel?: string;
    professionalTitle?: string;
    businessIndustry?: string[];
    otherBusinessIndustry?: string[];
    otherProfessionalTitle?: string[];
    utc_offset_minutes?: number;

    credits?: {
      role?: string;
      startDate?: { startYear?: string; startMonth?: string };
      endDate?: { startYear?: string; startMonth?: string };
      present?: boolean;
      projectUrl?: string;
      description?: string;
      projectName?: string;
      associatedWith?: string | number;
      productionType?: number | string;
      productionCompany?: string;
    }[];

    employment?: {
      startDate?: { startYear?: string; startMonth?: string };
      endDate?: { startYear?: string; startMonth?: string };
      present?: boolean;
      location?: string;
      roleDescription?: string;
      professionalTitle?: string;
      employmentCategory?: number | string;
      companyBusinessBrand?: string;
    }[];

    education?: {
      startDate?: { startYear?: string; startMonth?: string };
      endDate?: { startYear?: string; startMonth?: string };
      present?: boolean;
      location?: string;
      description?: string;
      schoolUniversity?: string;
      degree?: string;
      areaOfStudy?: string;
    }[];

    training?: {
      startDate?: { startYear?: string; startMonth?: string };
      endDate?: { startYear?: string; startMonth?: string };
      present?: boolean;
      location?: string;
      schoolUniversityInstitute?: string;
      course?: string;
      trainerInstructor?: string;
    }[];

    trainingCourses?: {
      startDate?: { startYear?: string; startMonth?: string };
      endDate?: { startYear?: string; startMonth?: string };
      present?: boolean;
      location?: string;
      schoolUniversityInstitute?: string;
      course?: string;
      trainerInstructor?: string;
    }[];

    certification?: {
      issueDate?: { startYear?: string; startMonth?: string };
      expirationDate?: { startYear?: string; startMonth?: string };
      neverExpire?: boolean;
      certificate?: string;
      providerOrganization?: string;
      certificateID?: string;
      url?: string;
    }[];

    license?: {
      issueDate?: { startYear?: string; startMonth?: string };
      expirationDate?: { startYear?: string; startMonth?: string };
      neverExpire?: boolean;
      license?: string;
      issuingOrganization?: string;
      licenseID?: string;
      url?: string;
    }[];

    exhibitions?: {
      title?: string;
      endDate?: { day?: string; month?: string; year?: string };
      location?: string;
    }[];

    copyrightsPatent?: {
      appId?: string;
      coOwner?: {
        addCredit?: string[];
      };
      pending?: boolean;
      issueDate?: { day?: string; month?: string; year?: string };
      regOffice?: string;
      filingDate?: { day?: string; month?: string; year?: string };
    }[];

    // Basic details
    basicDetails?: {
      age_range_from?: number;
      age_range_to?: number;
      ethinicity?: number;
      nationality?: number;
      language?: string[];
      membership?: string[];
      visibility?: string;
    };

    // Work preferences
    workPreferences?: {
      services?: string[];
      languages?: string[] | null;
      visibility?: string;
      expertLevel?: string;
      unionMembership?: string[];
      compensationType?: string[];
      preferedJobLocation?: string[];
    };

    // Vital stats
    vitalStats?: {
      heightCm?: number;
      heightFt?: number;
      heightIn?: number;
      weightKg?: string | number;
      weightLb?: number;
      chestCm?: string | number;
      chestIn?: number;
      waistCm?: string | number;
      waistIn?: number;
      hipsCm?: string | number;
      hipsIn?: number;
      cup?: string | number;
      dress?: string | number;
      jacket?: string | number;
      neckCm?: string | number;
      neckIn?: number;
      inseamCm?: string | number;
      inseamIn?: number;
      sleeveCm?: string | number;
      sleeveIn?: number;
      bicepsCm?: string | number;
      bicepsIn?: number;
      measurementUnit?: string;
      visibility?: string;
      pinToRamp?: boolean;
      shoes?: string | number;
    };

    // Business contacts
    BusinessContactDetails?: {
      city?: string;
      iso2?: string;
      state?: string;
      country?: string;
      zipCode?: string;
      dialCode?: string;
      phoneNumber?: string;
      emailAddress?: string;
      businessAddress?: string;
    }[];

    appearance?: {
      tattoos?: string | number;
      bodyType?: string | number;
      eyeColor?: string | number;
      skinTone?: string | number;
      faceShape?: string | number;
      hairColor?: string | number;
      piercings?: string | number;
      facialHair?: string | number;
      hairLength?: string | number;
      visibility?: string;
    };

    aprearence?: {
      skin_tone?: number | string;
      eye_color?: string | number;
      hair_color?: string | number;
      hair_length?: string | number;
      tatoos?: string | number;
      piercings?: string | number;
      body_type?: string | number;
      face_shape?: number | string;
      facial_hair?: string | number;
      visibility?: string;
      pinToRamp?: boolean;
    };
  };

  // Hypermedia links
  links?: {
    rel: string;
    href: string;
  }[];
}

export type RegistrationForm = {
  username: string;
  firstName: string;
  lastName: string;
  dobMonth?: string;
  dobDate?: string;
  dobYear?: string;
  gender?: string;
  country?: string;
  cityState?: string;
  professionalTitles: string[];
  businessIndustries: string[];
};

export type Errors = Partial<Record<keyof RegistrationForm | 'dob', string>>;
