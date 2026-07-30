export interface Project {
  albumId: number;
  mediaId: number;
  mediaSrc: {
    origSrc: string;
  };
  mediaDetails: {
    urls: {
      origSrc: string;
    };
    mediaType: string;
    originalMediaName: string;
  };
  userDisplayName: string;
  mediaType: string;
  userId: string;
  projectTitle: string;
  profilePicture: string | null;
  totalViews: number;
  totalLike: number;
  totalBookmarks: number;
  totalMediaCount: number;
  professions: string[];
  isFeatured: boolean;
  isHidden: boolean;
}

export interface GetProjectsResponse {
  albumsList: Project[];
  totalCount: number;
  page: number;
  totalPages: number;
  pageSize: number;
}

export interface ProjectDetailsResponse {
  success: boolean;
  message: string;
  result: ProjectDetails;
}

export interface ProjectDetails {
  id: number;
  user: User;
  albumTitle: string;
  isPublished: boolean;
  projectType: string;
  tagLocation: string;
  listingCompletionDateStr: string;
  listingStartDateStr: string;
  category: string[];
  subCategory: string[];
  skills: string[];
  toolsTechnologies: string[];
  albumCover: number;
  genre: string[];
  created: string;
  modified: string;
  albumDetails: AlbumDetails;
  privacyDetails: PrivacyDetails;
  media: Media[];
  comments: any[];
  likes: Like[];
  views: View[];
  coOwners: CoOwner[];
  credits: any[];
  isOwner: boolean;
  links: ApiLink[];
}

export interface User {
  id: number;
  userId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  emailId: string;
  dob?: string;
  gender: string;
  location?: {
    country: string;
    zipcode: string;
    location: string;
    utc_offset_minutes: number;
  };
  pictureURL?: string | null;
  joiningAs?: string[];
  profileData?: any;
}

export interface AlbumDetails {
  caption: string[];
  credits: string[];
  coOwners: CoOwner[];
  albumDesc: string;
  copyrightId: any[];
  containsAdult: any[];
}

export interface PrivacyDetails {
  visibility: string;
}

export interface Media {
  id: number;
  album: number;
  mediaType: string;
  mediaSrc: {
    origSrc?: string;
  };
  mediaDetails: {
    urls?: {
      origSrc: string;
    };
    mediaType: string;
    originalMediaName?: string;
    origSrc?: string;
  };
}

export interface Like {
  id: number;
  user: User;
}

export interface View {
  id: number;
  user: User;
}

export interface CoOwner {
  id: number;
  user: User;
  status?: string;
}

export interface ApiLink {
  rel: string;
  href: string;
}

export interface UpdateUserProfileRequest {
  userId: string;
  profileData: ProfileUpdateData;
  userData: any;
}

export interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  emailId?: string;
  professionalTitle?: string;
  location?: {
    location?: string;
    country?: string;
    zipcode?: string;
  };
  joiningAs?: string[];
  profileData?: {
    Bio?: string;
    skills?: string[];
    expertLevel?: string;
    basicDetails?: {
      language?: any[];
      ethinicity?: string | number;
      membership?: string | any[];
      visibility?: string;
      nationality?: string | number;
      age_range_to?: number;
      age_range_from?: number;
    };
    workPreferences?: {
      visibility?: string;
      expertLevel?: string;
      compensationType?: string[];
      services?: string[];
      preferedJobLocation?: string[];
      languages?: string[];
      unionMembership?: string[];
    };
    appearance?: {
      skinTone?: string;
      eyeColor?: string;
      hairColor?: string;
      hairLength?: string;
      tattoos?: string;
      piercings?: string;
      bodyType?: string;
      faceShape?: string;
      facialHair?: string;
      visibility?: 'private' | 'public';
    };
    aprearence?: {
      skin_tone?: number;
      eye_color?: number;
      hair_color?: number;
      hair_length?: number;
      tatoos?: number; // Note: misspelled in API
      piercings?: number;
      body_type?: number;
      face_shape?: number;
      facial_hair?: number;
      visibility?: string;
      pinToRamp?: boolean;
    };
    businessIndustry?: string[];
    professionalTitle?: string;
    utc_offset_minutes?: number;
    otherBusinessIndustry?: string[];
    otherProfessionalTitle?: string[];
    vitalStats?: {
      heightCm?: number;
      weightKg?: number;
      chestCm?: number;
      waistCm?: number;
      hipsCm?: number;
      neckCm?: number;
      inseamCm?: number;
      sleeveCm?: number;
      bicepsCm?: number;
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
      shoes?: number | string;
      cup?: number | string;
      dress?: number | string;
      jacket?: number | string;
      measurementUnit?: string;
      visibility?: string;
      pinToRamp?: boolean;
    };
  };
  dob?: string;
  gender?: string | number;
}

export interface ProfileFormData {
  stageName: string;
  country: string;
  cityState: string;
  businessIndustries: string[];
  professionalTitles: string[];
}

export type SearchUsersQuery = {
  searchString: string;
  type?: 'ALL' | string;
};

export interface SearchUsersResponse {
  success: boolean;
  message?: string;
  result: User[];
}

export interface LookupItem {
  id: number;
  name: string;
  imgPath: string | null;
  descr: string | null;
  lookUps: LookupItem[] | null;
}

export interface LookupResponse {
  success: boolean;
  message: string;
  result: LookupItem[];
}

export type EventStatus = 'UPCOMING' | 'PAST';

export interface EventLocation {
  location: string;
}

export interface EventItem {
  id: number;
  category: string | null;
  addressLine: string | null;
  description: string | null;
  startTime: string | null;
  endTime: string | null;
  startDate: string;
  endDate: string;
  timeZone: string | null;
  organiser: string | null;
  eventFeeMin: number | null;
  eventFeeMax: number | null;
  eventSource: string | null;
  bannerUrl: string | null;
  eventStatus: EventStatus;
  title: string;
  eventBriteId: string | null;
  totalBookings: number | null;
  eventId: number | null;
  locations?: EventLocation | null;
  location?: string | null;
  displayStartTime?: boolean;
  displayEndTime?: boolean;
  available?: boolean;
}

export interface EventsResult {
  eventsList: EventItem[];
  eventsListPast: EventItem[];
  page: number;
  pagePast: number;
  pageSizePast: number;
  totalCount: number;
  totalCountPast: number;
  totalPages: number;
  totalPagesPast: number;
}

export interface GetAllEventsResponse {
  message: string;
  error: boolean;
  result: EventsResult;
}
export type JsonPatchOp = {
  op: 'replace' | 'add' | 'remove';
  path: string;
  value?: unknown;
};

export type MessageDisplay = {
  message: string;
  messageType: string;
  displayTime: string;
  messageStatus: 'DELIVERED' | 'SEEN' | 'SENT' | string;
  senderId: number;
};

export type ContactDto = {
  userContactId: number;
  fromUserId: number;
  toUserId: number;
  fromUserIdStr: string;
  toUserIdStr: string;
  contactName: string;
  pictureUrl?: string | null;
  fromUserPictureUrl?: string | null;
  toUserPictureUrl?: string | null;
  contactType?: string;
  messageDisplay?: MessageDisplay;
};

export type MessageDTO = {
  messageType: string;
  status: string;
  messageId: number;
  chatId: string;
  senderId: number;
  recipientId: number;
  subject: string;
  message: string;
  updatedStr: null;
  senderName: null;
  created: string;
  updated: string;
  deleted: null;
  replyId: null;
  displayDayBar: true;
  displayValue: string;
  displayValueDate: string;
  user: null;
  metaData: null;
};
export interface CopyrightPatent {
  title?: string;
  typeOfRights?: string;
  regOffice?: string;
  appId?: string;
  coOwner?: string;
  filingDate?: {
    month?: string;
    year?: string;
  };
}

// Business Portal Types
export interface BusinessFieldStructure {
  business: string[];
}

export interface SpecializedSkillsStructure {
  skills: string[];
}

export interface SaveBusinessInfoRequest {
  portalType: string;
  companyName: string;
  businessField: BusinessFieldStructure;
  companyTagline: string;
  companyUrl: string;
  companyLogoUrl?: string;
  industries: string[];
  companySize: string | null;
  yearFounded: string | null;
  specialisedSkills: SpecializedSkillsStructure;
  email: string | null;
  phoneNumber: string;
  iso2: string;
  dialCode: string | null;
  businessAddress: string;
  associatedAs: string[];
  state: string;
  city: string;
  zipCode: string;
  country: string;
  status: 'PUBLISH' | 'DRAFT';
  profileStage: number;
  fromUserId?: number;
  businessInfoId?: number;
  businessDetailsId?: number;
  businessContactDetailsId?: number;
  companyDesc?: string | null;
}

export interface BusinessInfoResponse {
  businessInfoId: number;
  businessDetailsId: number;
  businessContactDetailsId: number;
  fromUserId: number;
  userId: number;
  companyName: string;
  portalType: string;
  city: string;
  state: string;
  businessField: BusinessFieldStructure;
  locations?: any;
  languages?: any;
  specialisedSkills: SpecializedSkillsStructure;
  companyTagline?: string | null;
  companyUrl?: string | null;
  companyLogoUrl?: string | null;
  status: string;
  username?: string | null;
  companyDesc?: string | null;
  locationTimezone?: string | null;
  email?: string | null;
  website?: string | null;
  businessAddress: string;
  phoneNumber: string;
  industries: string[];
  companyType?: string | null;
  country: string;
  zipCode: string;
  companySize: string;
  yearFounded: string;
  iso2: string;
  dialCode?: string | null;
  businessOwner: boolean;
  subscribed: boolean;
  subscribedCount: string;
  profileStage: number;
  associatedAs: string[];
}

export interface SaveBusinessInfoResponse {
  success: boolean;
  message: string;
  result?: BusinessInfoResponse;
}

export interface GetBusinessInfoResponse {
  success: boolean;
  message: string;
  result?: BusinessInfoResponse;
}
