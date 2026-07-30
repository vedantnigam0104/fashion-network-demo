import AxiosInstance from './axiosInstance';
import {
  getEthnicityCode,
  getGenderCode,
  getNationalityCode,
} from './constants/profile-mappings';
import { ApiConstants } from './endpoints';
import {
  GetProjectsResponse,
  JsonPatchOp,
  ProjectDetailsResponse,
  SearchUsersQuery,
  SearchUsersResponse,
  UpdateUserProfileRequest,
} from './model/types';

export interface GetProjectsParams {
  pageSize: number;
  userId?: string;
  lookUpIds?: string[];
  recommendations?: boolean;
}

export const userDataApi = async ({
  queryKey,
}: {
  queryKey: any;
}): Promise<any> => {
  const [_key, { userId }] = queryKey;

  const { data } = await AxiosInstance.get(
    `${ApiConstants.CheckUserId}${userId}`,
  );
  return data;
};
export const getUserAssociatesData = async ({
  queryKey,
}: {
  queryKey: any;
}): Promise<any> => {
  const [_key, { userId }] = queryKey;

  const { data } = await AxiosInstance.get(
    `${ApiConstants.getAssociatesData}${userId}`,
  );
  return data;
};

export const recommendationApi = async ({
  queryKey,
}: {
  queryKey: any;
}): Promise<any> => {
  const [_key, { pageNo, pageSize }] = queryKey;

  const { data } = await AxiosInstance.get(
    `${ApiConstants.getRecommendation}?pageNo=${pageNo}&pageSize=${pageSize}`,
  );
  return data;
};

export async function projectsApi(ctx: any): Promise<GetProjectsResponse> {
  const [{}, params] = ctx.queryKey;
  const { pageSize, lookUpIds = ['All'], recommendations, userId } = params;

  const clientPageNo = ctx.pageParam ?? 1;
  const serverPageNo = clientPageNo;

  const body: Record<string, unknown> = {
    lookUpIds,
  };
  if (typeof recommendations !== 'undefined')
    body.recommendations = recommendations;
  if (typeof userId !== 'undefined') body.userId = userId;

  const { data } = await AxiosInstance.post(
    `${ApiConstants.popularProjects}?pageNo=${serverPageNo}&pageSize=${pageSize}`,
    body,
    { signal: ctx.signal },
  );

  return data as GetProjectsResponse;
}

export const getProjectDetailsApi = async (
  albumId: number,
): Promise<ProjectDetailsResponse> => {
  const { data } = await AxiosInstance.get<ProjectDetailsResponse>(
    `${ApiConstants.userAlbumsPath}/${albumId}`,
  );
  return data;
};

export const updateUserProfileApi = async (
  updateData: UpdateUserProfileRequest,
): Promise<any> => {
  const { userId, profileData, userData } = updateData;

  const payload = {
    profileType: userData?.profileType || null,
    active: userData?.active !== undefined ? userData.active : true,
    deleted: userData?.deleted !== undefined ? userData.deleted : false,
    album: userData?.album || [],
    providerType: userData?.providerType || 'google',
    profileStage: userData?.profileStage || 0,
    isBusinessAccount: userData?.isBusinessAccount || null,
    isBusinessSignUp: userData?.isBusinessSignUp || null,
    isBusinessAccountPending: userData?.isBusinessAccountPending || null,
    userVerificationDetails: userData?.userVerificationDetails || null,
    userCurrentPlanDTO: userData?.userCurrentPlanDTO || null,

    id: userData?.id,
    userId: userId || userData?.userId,
    firstName: profileData.firstName || userData?.firstName || '',
    lastName: profileData.lastName || userData?.lastName || '',
    displayName: profileData.displayName || userData?.displayName || '',
    emailId: profileData.emailId || userData?.emailId || '',
    phoneNo: userData?.phoneNo || null,
    dob: profileData.dob || userData?.dob,

    location: {
      country:
        profileData.location?.country || userData?.location?.country || '',
      zipcode:
        profileData.location?.zipcode || userData?.location?.zipcode || '',
      location:
        profileData.location?.location || userData?.location?.location || '',
    },

    gender:
      typeof profileData.gender === 'string'
        ? getGenderCode(profileData.gender) ||
          (typeof userData?.gender === 'number' ? userData.gender : 2550)
        : profileData.gender || userData?.gender || 2550,

    joiningAs: profileData.joiningAs || userData?.joiningAs || [],
    pictureURL: userData?.pictureURL || null,
    isOnline: userData?.isOnline || null,

    profileViews: userData?.profileViews || [],
    userViews: userData?.userViews || [],
    totalLikes: userData?.totalLikes || 0,
    lastActiveOn: userData?.lastActiveOn || null,

    created: userData?.created,
    modified: new Date().toISOString(),

    profileData: {
      Bio: profileData.profileData?.Bio || userData?.profileData?.Bio || '',
      skills:
        profileData.profileData?.skills || userData?.profileData?.skills || [],
      expertLevel:
        profileData.profileData?.expertLevel ||
        userData?.profileData?.expertLevel ||
        '',

      basicDetails: {
        age_range_from:
          profileData.profileData?.basicDetails?.age_range_from ||
          userData?.profileData?.basicDetails?.age_range_from ||
          19,
        age_range_to:
          profileData.profileData?.basicDetails?.age_range_to ||
          userData?.profileData?.basicDetails?.age_range_to ||
          29,

        ethinicity:
          typeof profileData.profileData?.basicDetails?.ethinicity === 'string'
            ? getEthnicityCode(
                profileData.profileData.basicDetails.ethinicity,
              ) || 9
            : profileData.profileData?.basicDetails?.ethinicity ||
              userData?.profileData?.basicDetails?.ethinicity ||
              9,

        nationality:
          typeof profileData.profileData?.basicDetails?.nationality === 'string'
            ? getNationalityCode(
                profileData.profileData.basicDetails.nationality,
              ) || 24
            : profileData.profileData?.basicDetails?.nationality ||
              userData?.profileData?.basicDetails?.nationality ||
              24,

        language:
          profileData.profileData?.basicDetails?.language ||
          userData?.profileData?.basicDetails?.language ||
          [],
        membership:
          profileData.profileData?.basicDetails?.membership ||
          userData?.profileData?.basicDetails?.membership ||
          [],
        visibility:
          profileData.profileData?.basicDetails?.visibility ||
          userData?.profileData?.basicDetails?.visibility ||
          'Public',
      },

      workPreferences: {
        visibility:
          profileData.profileData?.workPreferences?.visibility ||
          userData?.profileData?.workPreferences?.visibility ||
          'Private',
        expertLevel:
          profileData.profileData?.workPreferences?.expertLevel ||
          userData?.profileData?.workPreferences?.expertLevel ||
          '',
        compensationType:
          profileData.profileData?.workPreferences?.compensationType ||
          userData?.profileData?.workPreferences?.compensationType ||
          [],
        services:
          profileData.profileData?.workPreferences?.services ||
          userData?.profileData?.workPreferences?.services ||
          [],
        preferedJobLocation:
          profileData.profileData?.workPreferences?.preferedJobLocation ||
          userData?.profileData?.workPreferences?.preferedJobLocation ||
          [],
        languages:
          profileData.profileData?.workPreferences?.languages ||
          userData?.profileData?.workPreferences?.languages ||
          [],
        unionMembership:
          profileData.profileData?.workPreferences?.unionMembership ||
          userData?.profileData?.workPreferences?.unionMembership ||
          [],
      },

      appearance: {
        skinTone:
          profileData.profileData?.appearance?.skinTone ||
          userData?.profileData?.appearance?.skinTone ||
          '',
        eyeColor:
          profileData.profileData?.appearance?.eyeColor ||
          userData?.profileData?.appearance?.eyeColor ||
          '',
        hairColor:
          profileData.profileData?.appearance?.hairColor ||
          userData?.profileData?.appearance?.hairColor ||
          '',
        hairLength:
          profileData.profileData?.appearance?.hairLength ||
          userData?.profileData?.appearance?.hairLength ||
          '',
        tattoos:
          profileData.profileData?.appearance?.tattoos ||
          userData?.profileData?.appearance?.tattoos ||
          '',
        piercings:
          profileData.profileData?.appearance?.piercings ||
          userData?.profileData?.appearance?.piercings ||
          '',
        bodyType:
          profileData.profileData?.appearance?.bodyType ||
          userData?.profileData?.appearance?.bodyType ||
          '',
        faceShape:
          profileData.profileData?.appearance?.faceShape ||
          userData?.profileData?.appearance?.faceShape ||
          '',
        facialHair:
          profileData.profileData?.appearance?.facialHair ||
          userData?.profileData?.appearance?.facialHair ||
          '',
        visibility:
          profileData.profileData?.appearance?.visibility ||
          userData?.profileData?.appearance?.visibility ||
          'private',
      },

      aprearence: {
        skin_tone:
          profileData.profileData?.aprearence?.skin_tone ||
          userData?.profileData?.aprearence?.skin_tone ||
          null,
        eye_color:
          profileData.profileData?.aprearence?.eye_color ||
          userData?.profileData?.aprearence?.eye_color ||
          null,
        hair_color:
          profileData.profileData?.aprearence?.hair_color ||
          userData?.profileData?.aprearence?.hair_color ||
          null,
        hair_length:
          profileData.profileData?.aprearence?.hair_length ||
          userData?.profileData?.aprearence?.hair_length ||
          null,
        tatoos:
          profileData.profileData?.aprearence?.tatoos ||
          userData?.profileData?.aprearence?.tatoos ||
          null,
        piercings:
          profileData.profileData?.aprearence?.piercings ||
          userData?.profileData?.aprearence?.piercings ||
          null,
        body_type:
          profileData.profileData?.aprearence?.body_type ||
          userData?.profileData?.aprearence?.body_type ||
          null,
        face_shape:
          profileData.profileData?.aprearence?.face_shape ||
          userData?.profileData?.aprearence?.face_shape ||
          null,
        facial_hair:
          profileData.profileData?.aprearence?.facial_hair ||
          userData?.profileData?.aprearence?.facial_hair ||
          null,
        visibility:
          profileData.profileData?.aprearence?.visibility ||
          userData?.profileData?.aprearence?.visibility ||
          'Private',
        pinToRamp:
          profileData.profileData?.aprearence?.pinToRamp ||
          userData?.profileData?.aprearence?.pinToRamp ||
          false,
      },

      vitalStats: {
        heightCm:
          profileData.profileData?.vitalStats?.heightCm ||
          userData?.profileData?.vitalStats?.heightCm ||
          undefined,
        weightKg:
          profileData.profileData?.vitalStats?.weightKg ||
          userData?.profileData?.vitalStats?.weightKg ||
          undefined,
        chestCm:
          profileData.profileData?.vitalStats?.chestCm ||
          userData?.profileData?.vitalStats?.chestCm ||
          undefined,
        waistCm:
          profileData.profileData?.vitalStats?.waistCm ||
          userData?.profileData?.vitalStats?.waistCm ||
          undefined,
        hipsCm:
          profileData.profileData?.vitalStats?.hipsCm ||
          userData?.profileData?.vitalStats?.hipsCm ||
          undefined,
        neckCm:
          profileData.profileData?.vitalStats?.neckCm ||
          userData?.profileData?.vitalStats?.neckCm ||
          undefined,
        inseamCm:
          profileData.profileData?.vitalStats?.inseamCm ||
          userData?.profileData?.vitalStats?.inseamCm ||
          undefined,
        sleeveCm:
          profileData.profileData?.vitalStats?.sleeveCm ||
          userData?.profileData?.vitalStats?.sleeveCm ||
          undefined,
        bicepsCm:
          profileData.profileData?.vitalStats?.bicepsCm ||
          userData?.profileData?.vitalStats?.bicepsCm ||
          undefined,
        heightFt:
          profileData.profileData?.vitalStats?.heightFt ||
          userData?.profileData?.vitalStats?.heightFt ||
          undefined,
        heightIn:
          profileData.profileData?.vitalStats?.heightIn ||
          userData?.profileData?.vitalStats?.heightIn ||
          undefined,
        weightLb:
          profileData.profileData?.vitalStats?.weightLb ||
          userData?.profileData?.vitalStats?.weightLb ||
          undefined,
        chestIn:
          profileData.profileData?.vitalStats?.chestIn ||
          userData?.profileData?.vitalStats?.chestIn ||
          undefined,
        waistIn:
          profileData.profileData?.vitalStats?.waistIn ||
          userData?.profileData?.vitalStats?.waistIn ||
          undefined,
        hipsIn:
          profileData.profileData?.vitalStats?.hipsIn ||
          userData?.profileData?.vitalStats?.hipsIn ||
          undefined,
        neckIn:
          profileData.profileData?.vitalStats?.neckIn ||
          userData?.profileData?.vitalStats?.neckIn ||
          undefined,
        inseamIn:
          profileData.profileData?.vitalStats?.inseamIn ||
          userData?.profileData?.vitalStats?.inseamIn ||
          undefined,
        sleeveIn:
          profileData.profileData?.vitalStats?.sleeveIn ||
          userData?.profileData?.vitalStats?.sleeveIn ||
          undefined,
        bicepsIn:
          profileData.profileData?.vitalStats?.bicepsIn ||
          userData?.profileData?.vitalStats?.bicepsIn ||
          undefined,
        shoes:
          profileData.profileData?.vitalStats?.shoes ||
          userData?.profileData?.vitalStats?.shoes ||
          undefined,
        cup:
          profileData.profileData?.vitalStats?.cup ||
          userData?.profileData?.vitalStats?.cup ||
          undefined,
        dress:
          profileData.profileData?.vitalStats?.dress ||
          userData?.profileData?.vitalStats?.dress ||
          undefined,
        jacket:
          profileData.profileData?.vitalStats?.jacket ||
          userData?.profileData?.vitalStats?.jacket ||
          undefined,
        measurementUnit:
          profileData.profileData?.vitalStats?.measurementUnit ||
          userData?.profileData?.vitalStats?.measurementUnit ||
          '1',
        visibility:
          profileData.profileData?.vitalStats?.visibility ||
          userData?.profileData?.vitalStats?.visibility ||
          'Public',
        pinToRamp:
          profileData.profileData?.vitalStats?.pinToRamp ||
          userData?.profileData?.vitalStats?.pinToRamp ||
          false,
      },

      businessIndustry:
        profileData.profileData?.businessIndustry ||
        userData?.profileData?.businessIndustry ||
        [],
      professionalTitle:
        profileData.professionalTitle ||
        userData?.profileData?.professionalTitle ||
        '',
      utc_offset_minutes:
        profileData.profileData?.utc_offset_minutes ||
        userData?.profileData?.utc_offset_minutes ||
        330,
      otherBusinessIndustry:
        profileData.profileData?.otherBusinessIndustry ||
        userData?.profileData?.otherBusinessIndustry ||
        [],
      otherProfessionalTitle:
        profileData.profileData?.otherProfessionalTitle ||
        userData?.profileData?.otherProfessionalTitle ||
        [],
    },

    links: userData?.links || [
      {
        rel: 'self',
        href: `http://api-stg-pdb-svc.trendsapio.com/pdb/userProfile/${userData?.id || ''}`,
      },
      {
        rel: 'album',
        href: `http://api-stg-pdb-svc.trendsapio.com/pdb/userAlbum/${userData?.id || ''}/album`,
      },
    ],
  };

  const { data } = await AxiosInstance.post(
    `${ApiConstants.completeProfileSetup}`,
    payload,
  );
  return data;
};

export const patchBusinessContactDetailsApi = async ({
  userId,
  patch,
}: {
  userId: string;
  patch: JsonPatchOp[];
}) => {
  const url = `${ApiConstants.updateUserProfilePath}/${userId}`;
  const { data } = await AxiosInstance.patch(url, patch, {
    headers: { 'Content-Type': 'application/json-patch+json' },
  });
  return data;
};

export const patchUserProfileApi = async ({
  userId,
  patch,
}: {
  userId: string;
  patch: JsonPatchOp[];
}) => {
  const url = `${ApiConstants.updateUserProfilePath}/${userId}`;
  const { data } = await AxiosInstance.patch(url, patch, {
    headers: { 'Content-Type': 'application/json-patch+json' },
  });
  return data;
};

export const getSearchedUsersApi = async (
  query: SearchUsersQuery,
): Promise<SearchUsersResponse> => {
  const { searchString, type = 'ALL' } = query;

  const { data } = await AxiosInstance.post<SearchUsersResponse>(
    ApiConstants.getSearchedUsers,
    {},
    {
      params: { searchString, type },
    },
  );

  return data;
};

export interface UsernameResponse {
  success: boolean;
  message?: string;
  result?: {
    userId: string;
    userName: string;
    [key: string]: unknown;
  };
}

export const getUsernameApi = async (): Promise<UsernameResponse> => {
  const { data } = await AxiosInstance.post<UsernameResponse>(
    ApiConstants.getUserProfilePath,
    {},
  );
  return data;
};

export interface UpdateUserRequest {
  userId: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  emailId?: string;
  location?: {
    country?: string;
    zipcode?: string;
    location?: string;
    utc_offset_minutes?: number;
  };
  [k: string]: unknown;
}

export interface UpdateUserResponse {
  success: boolean;
  message?: string;
  result?: unknown;
}

export const updateUserApi = async (
  payload: UpdateUserRequest,
): Promise<UpdateUserResponse> => {
  const { data } = await AxiosInstance.post<UpdateUserResponse>(
    ApiConstants.completeProfileSetup,
    payload,
  );
  return data;
};

export interface UserInfo {
  id: number;
  userId: string;
  userName: string;
  emailId?: string;
  displayName?: string;
}

export interface GetUserByIdentifierResponse {
  success: boolean;
  message?: string;
  result?: UserInfo;
}

export const getUserByIdentifierApi = async (
  identifier: string,
): Promise<GetUserByIdentifierResponse> => {
  const { data } = await AxiosInstance.get<GetUserByIdentifierResponse>(
    `${ApiConstants.CheckUserId}/${encodeURIComponent(identifier)}`,
  );
  return data;
};

export const getUserNotificationsApi = async (id: number): Promise<any[]> => {
  const { data } = await AxiosInstance.get(
    `${ApiConstants.getUserNotifications}/${id}`,
  );
  return data;
};

// Subscription API functions
export interface SubscriptionStatusResponse {
  success: boolean;
  message?: string;
  result?: any;
}

export const getSubscriptionStatusApi = async (
  userId: string | number,
): Promise<SubscriptionStatusResponse> => {
  const { data } = await AxiosInstance.get<SubscriptionStatusResponse>(
    `${ApiConstants.subscriptionStatus}${userId}`,
  );
  return data;
};

export const subscribeToUserApi = async (
  userId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.userSubscription}/${userId}`,
  );
  return data;
};

export const unsubscribeFromUserApi = async (
  userId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.userSubscription}/${userId}`,
  );
  return data;
};

// Connection Status Types
export interface ConnectionStatusResponse {
  success: boolean;
  message: string;
  result: {
    userId: string;
    firstName: string;
    lastName: string;
    pictureURL: string | null;
    joiningAs: string | null;
    location: {
      country: string;
      zipcode: string;
      location: string;
    };
    action:
      | 'blocked'
      | 'unblock'
      | 'connected'
      | 'pending'
      | 'requested'
      | null;
    created: string;
    type: 'sent' | 'received';
  };
}

export interface BlockUserPayload {
  action: 'blocked' | 'unblock' | 'requested';
  userId: number;
}

// Get user connection status (to check if blocked)
export const getConnectionStatusApi = async (
  userId: string | number,
): Promise<ConnectionStatusResponse> => {
  const { data } = await AxiosInstance.get<ConnectionStatusResponse>(
    `${ApiConstants.connectionStatus}${userId}`,
  );
  return data;
};

// Block user
export const blockUserApi = async (userId: string | number): Promise<any> => {
  const payload: BlockUserPayload = {
    action: 'blocked',
    userId: Number(userId),
  };

  const { data } = await AxiosInstance.post(ApiConstants.connect, payload);
  return data;
};

// Unblock user
export const unblockUserApi = async (userId: string | number): Promise<any> => {
  const payload: BlockUserPayload = {
    action: 'unblock',
    userId: Number(userId),
  };

  const { data } = await AxiosInstance.post(ApiConstants.connect, payload);
  return data;
};

// Connect to user (send connection request)
export const connectUserApi = async (userId: string | number): Promise<any> => {
  const payload: BlockUserPayload = {
    action: 'requested',
    userId: Number(userId),
  };

  const { data } = await AxiosInstance.post(ApiConstants.connect, payload);
  return data;
};

// Profile Lists Types
export interface ProfileList {
  id: number;
  title: string;
  type: 'PROFILES';
  mediaSet: any[];
  albumSet: any[];
  profilesSet: any[];
  created: string;
  modified: string;
}

export interface ProfileListsResponse {
  success: boolean;
  message: string;
  result: ProfileList[];
}

export interface CreateProfileListPayload {
  title: string;
  description?: string;
  metaData: Record<string, any>;
  bucketType: 'PROFILES';
}

// Get profile lists
export const getProfileListsApi = async (): Promise<ProfileListsResponse> => {
  const { data } = await AxiosInstance.get<ProfileListsResponse>(
    `${ApiConstants.savedItems}/PROFILES`,
  );
  return data;
};

// Create new profile list
export const createProfileListApi = async (
  payload: CreateProfileListPayload,
): Promise<any> => {
  const { data } = await AxiosInstance.post(ApiConstants.bucket, payload);
  return data;
};

// Add profile to list(s)
export const addProfileToListApi = async (
  userId: string | number,
  listIds: number[],
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.bucket}/profile/${userId}`,
    listIds,
  );
  return data;
};

// Remove profile from list
export const removeProfileFromListApi = async (
  listId: number,
  userId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.bucket}/${listId}/profile/${userId}`,
  );
  return data;
};

/* ------------------------------------------------------------------ */
/*  Network — connections / subscribers / subscriptions listing        */
/*  Ports Angular's ProfileService.getUserConnections / getUserSubscribers /
 *  getSubscriptions, called from network/network.component.ts. The
 *  per-profile subscribe/connect/block actions above already existed;
 *  these are the LIST views that were missing entirely — you could act
 *  on a specific profile but never browse who you're connected to.    */
/* ------------------------------------------------------------------ */

export interface NetworkUser {
  id: number;
  userId: string;
  firstName: string;
  lastName: string;
  pictureURL: string | null;
  joiningAs: string | null;
  profession?: string;
  professionLoc?: string;
  location?: string;
  action: 'blocked' | 'unblock' | 'connected' | 'pending' | 'requested' | null;
  type?: 'sent' | 'received';
  created?: string;
}

export interface NetworkListResponse {
  success: boolean;
  message?: string;
  result: NetworkUser[];
}

export const getUserConnectionsApi = async (): Promise<NetworkListResponse> => {
  const { data } = await AxiosInstance.get<NetworkListResponse>(
    ApiConstants.userConnections,
  );
  return data;
};

export const getUserSubscribersApi = async (): Promise<NetworkListResponse> => {
  const { data } = await AxiosInstance.get<NetworkListResponse>(
    ApiConstants.userSubscribers,
  );
  return data;
};

export const getUserSubscriptionsApi = async (
  userId: string | number,
): Promise<NetworkListResponse> => {
  const { data } = await AxiosInstance.get<NetworkListResponse>(
    `${ApiConstants.userSubscriptions}/${userId}`,
  );
  return data;
};

/**
 * Respond to a connection request — accept / decline / cancel.
 * Angular's `user-breif-row.component.ts` posts these through
 * `NotificationService.acceptDenyUserRequest({ action, userId })`. That
 * action set (accepted/declined/cancelled) is the same shape as the
 * existing `connect`/`block`/`unblock` actions already wired in this
 * file (requested/blocked/unblock) — same endpoint, more action values —
 * so this reuses `ApiConstants.connect` rather than adding a new one.
 */
export interface RespondToConnectionRequestPayload {
  action: 'accepted' | 'declined' | 'cancelled';
  userId: number;
}

export const respondToConnectionRequestApi = async (
  payload: RespondToConnectionRequestPayload,
): Promise<any> => {
  const { data } = await AxiosInstance.post(ApiConstants.connect, payload);
  return data;
};

/* ------------------------------------------------------------------ */
/*  Settings — change password, deactivate account, blocked-users list, */
/*  referrals. All endpoint constants already existed in endpoints.ts   */
/*  (changePassword, userDeactivate, blockUsers, getReferralsUrls) but  */
/*  nothing called them — Settings had five confirmed-broken/static     */
/*  sections. Wired for real here.                                     */
/* ------------------------------------------------------------------ */

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  rePassword: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message?: string;
}

export const changePasswordApi = async (
  payload: ChangePasswordPayload,
): Promise<ChangePasswordResponse> => {
  const { data } = await AxiosInstance.post<ChangePasswordResponse>(
    ApiConstants.changePassword,
    payload,
  );
  return data;
};

// Angular's real, working endpoint for account deactivation
// (`users/user/deactivate`) — the constant already existed in this repo's
// endpoints.ts too, but Angular's own `delete-account.component.ts` never
// actually called it (its `onSubmit` sets a loading flag and stops) and
// neither did React. Both sides had a broken deactivate flow; this wires
// the real endpoint.
export const deactivateAccountApi = async (): Promise<{
  success: boolean;
  message?: string;
}> => {
  const { data } = await AxiosInstance.post(ApiConstants.userDeactivate, {});
  return data;
};

export interface BlockedUser {
  id: number;
  userId: string;
  displayName?: string;
  userName?: string;
  emailId?: string;
  pictureURL?: string | null;
}

export interface GetAllBlockedUsersResponse {
  success: boolean;
  message?: string;
  result: BlockedUser[];
}

export const getAllBlockedUsersApi =
  async (): Promise<GetAllBlockedUsersResponse> => {
    const { data } = await AxiosInstance.get<GetAllBlockedUsersResponse>(
      ApiConstants.blockUsers,
    );
    return data;
  };

export interface ReferredUser {
  id: number;
  displayName?: string;
  profilePicUrl?: string | null;
  isSubscribed?: boolean;
  [key: string]: unknown;
}

export interface GetReferralsResponse {
  success: boolean;
  message?: string;
  result?: {
    referredUserDetailsList: ReferredUser[];
    totalCount?: number;
  };
}

export const getReferralsApi = async (
  pageNo = 1,
): Promise<GetReferralsResponse> => {
  const { data } = await AxiosInstance.get<GetReferralsResponse>(
    `${ApiConstants.getReferralsUrls}?pageNo=${pageNo}&pageSize=7`,
  );
  return data;
};

/* ------------------------------------------------------------------ */
/*  Notifications — mark read/viewed, accept/decline (both flows)      */
/*  Ports Angular's NotificationService.readAllNotifications /         */
/*  acceptDenyUserRequest / acceptDenyCreditCoOwner. The regular        */
/*  accept/decline flow posts to the exact same endpoint as connect/    */
/*  block ("home/connect" — Angular even has two identically-valued     */
/*  constants, `connect` and `connectUser`, for it), so this reuses the */
/*  `respondToConnectionRequestApi` already built for Network rather    */
/*  than duplicating it. The Credit Co-Owner flow is a second, distinct */
/*  path: it POSTs to a dynamic URL that arrives on the notification    */
/*  object itself (`acceptURL`/`rejectURL`), not the connect endpoint.  */
/* ------------------------------------------------------------------ */

export interface MarkNotificationStatusItem {
  notificationId: number;
  status: 'READ' | 'VIEWED';
}

export const markNotificationsStatusApi = async (
  items: MarkNotificationStatusItem[],
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    ApiConstants.changeNotificationStatus,
    items,
  );
  return data;
};

// Angular calls this with a full URL taken from the notification object's
// own `acceptURL`/`rejectURL` field, POSTed with an empty body.
export const acceptDenyCreditCoOwnerApi = async (
  fullUrl: string,
): Promise<any> => {
  const { data } = await AxiosInstance.post(fullUrl, {});
  return data;
};

/* ------------------------------------------------------------------ */
/*  Saved Lists — generalizes the existing PROFILES-only bucket list    */
/*  functions (getProfileListsApi/createProfileListApi) to also cover  */
/*  Angular's other two real bucket types: TRENDBOARD (custom media/    */
/*  album collections) and BOOKMARK (saved portfolio media). Confirmed  */
/*  in the audit that only PROFILES was ever wired on the React side;   */
/*  this doesn't touch the existing PROFILES functions (still used by   */
/*  the working Favourite Profiles feature) — it adds the missing two   */
/*  using the exact same `bucket`/`savedItems` endpoints Angular's real */
/*  ProfileService.getUserBucketList/getUserBookmarkList/               */
/*  getBucketListByType/addMediaToBucketList/removeMediaFromBucketList  */
/*  already use.                                                       */
/* ------------------------------------------------------------------ */

export type BucketType = 'TRENDBOARD' | 'BOOKMARK' | 'PROFILES';

export interface BucketListSummary {
  id: number;
  title: string;
  description?: string;
  bucketType: BucketType;
  mediaCount?: number;
  albumCount?: number;
  coverImage?: string;
  [key: string]: unknown;
}

export interface GetBucketListResponse {
  success: boolean;
  message?: string;
  result: BucketListSummary[];
}

export const getBucketListByTypeApi = async (
  bucketType: BucketType,
): Promise<GetBucketListResponse> => {
  const { data } = await AxiosInstance.get<GetBucketListResponse>(
    `${ApiConstants.savedItems}/${bucketType}`,
  );
  return data;
};

export interface BucketDetail extends BucketListSummary {
  mediaSet: Array<{
    id: number;
    mediaSrc?: { origSrc?: string };
    [key: string]: unknown;
  }>;
  albumSet: Array<{
    albumId: number;
    title?: string;
    cover?: unknown;
    [key: string]: unknown;
  }>;
}

export interface GetBucketDetailResponse {
  success: boolean;
  message?: string;
  result?: BucketDetail;
}

export const getBucketDetailApi = async (
  bucketType: BucketType,
  bucketId: string | number,
): Promise<GetBucketDetailResponse> => {
  const { data } = await AxiosInstance.get<GetBucketDetailResponse>(
    `${ApiConstants.savedItems}/${bucketType}/${bucketId}`,
  );
  return data;
};

export interface CreateBucketPayload {
  title: string;
  description?: string;
  metaData?: Record<string, unknown>;
  bucketType: BucketType;
}

export const createBucketApi = async (
  payload: CreateBucketPayload,
): Promise<any> => {
  const { data } = await AxiosInstance.post(ApiConstants.bucket, payload);
  return data;
};

export const addMediaToBucketApi = async (
  bucketIds: number[],
  mediaId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.bucket}/add/media/${mediaId}`,
    { bucketIds },
  );
  return data;
};

export const removeMediaFromBucketApi = async (
  bucketId: number,
  mediaId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.bucket}/${bucketId}/remove/media/${mediaId}`,
    {},
  );
  return data;
};

export const addAlbumToBucketApi = async (
  bucketIds: number[],
  albumId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.bucket}/album/${albumId}`,
    { bucketIds },
  );
  return data;
};

export const removeAlbumFromBucketApi = async (
  bucketId: number,
  albumId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.bucket}/${bucketId}/album/${albumId}`,
  );
  return data;
};

/* ------------------------------------------------------------------ */
/*  Media Bookmark — simple per-media toggle, separate from the        */
/*  general bucket system above. Matches Angular's dedicated           */
/*  `addMediaToBookmark`/`removeBookmark` methods exactly (including    */
/*  reusing the same endpoint constant name/typo already present in    */
/*  this repo's endpoints.ts: `mediaBookamrk`).                        */
/* ------------------------------------------------------------------ */

export const addMediaBookmarkApi = async (
  mediaId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    `${ApiConstants.mediaBookamrk}${mediaId}`,
    {},
  );
  return data;
};

export const removeMediaBookmarkApi = async (
  mediaId: number,
): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.mediaBookamrk}${mediaId}`,
  );
  return data;
};
