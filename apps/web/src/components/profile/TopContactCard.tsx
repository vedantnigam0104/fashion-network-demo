// packages/app/.../TopContactCard.tsx
import formatLocalTime from '@/src/lib/formatLocalTime';
import safeNum from '@/src/lib/safeNum';
import {
  useBlockUser,
  useConnectUser,
  useGetConnectionStatus,
  useGetSubscriptionStatus,
  useGetUserData,
  useSubscribeToUser,
  useUnblockUser,
  useUnsubscribeFromUser,
  useUpdateBusinessContactDetails,
  useUpdateUserProfile,
} from '@shared/query';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui';
import CustomCard from '@shared/ui/CustomCard/CustomCard';
import IconButton from '@shared/ui/IconButton/IconButton';
import {
  AlertCircle,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Star,
  UserPlus,
} from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import CreateProfileListDialog from './CreateProfileListDialog';
import EditContactCardDialog, {
  type ContactCardData,
} from './EditContactCardDialog';
import EditProfileOverview from './EditProfileOverview';
import FooterStat from './FooterStat';
import MessageDialog from './MessageDialog';
import ProfileListsDropdown from './ProfileListsDropdown';
import ProfileShareDialog from './ProfileShareDialog';
import StatRow from './StatRow';
import {
  type ContactCardForm,
  toBusinessContactPatch,
  toContactInitialData,
} from './helper/contactMapping';

interface ProfileFormData {
  stageName: string;
  country: string;
  cityState: string;
  businessIndustries: string[];
  professionalTitles: string[];
}

function transformUserDataToFormData(
  userData?: Record<string, unknown>,
): ProfileFormData {
  if (!userData) {
    return {
      stageName: '',
      country: '',
      cityState: '',
      businessIndustries: [],
      professionalTitles: [],
    };
  }

  const userDataObj = userData as {
    displayName?: string;
    location?: { country?: string; location?: string };
    profileData?: { businessIndustry?: string[] };
    joiningAs?: string[];
  };

  return {
    stageName: userDataObj.displayName || '',
    country: userDataObj.location?.country || '',
    cityState: userDataObj.location?.location || '',
    businessIndustries: userDataObj.profileData?.businessIndustry || [],
    professionalTitles: userDataObj.joiningAs || [],
  };
}

function transformProfileFormToUpdateData(formData: ProfileFormData) {
  return {
    displayName: formData.stageName,
    location: {
      country: formData.country,
      location: formData.cityState,
    },
    joiningAs: formData.professionalTitles,
    profileData: {
      businessIndustry: formData.businessIndustries,
    },
  };
}

const TopContactCard = ({
  displayName,
  userName,
  locationLabel,
  countryLabel,
  offsetMin,
  title,
  profileViews,
  projectViews,
  projectLikes,
  subscribers,
  connections,
  isPublicView = false,
  isBusinessProfile = false,
  portalId,
  isSelfViewing = false,
}: {
  displayName: string;
  userName: string;
  locationLabel?: string;
  countryLabel?: string;
  offsetMin?: number;
  title?: any;
  profileViews?: number;
  projectViews?: number;
  projectLikes?: number;
  subscribers?: number;
  connections?: number;
  isPublicView?: boolean;
  isBusinessProfile?: boolean;
  portalId?: string;
  isSelfViewing?: boolean;
}) => {
  const time = formatLocalTime(offsetMin);
  const router = useRouter();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isContactCardProfileOpen, setContactCardProfileOpen] = useState(false);
  const [isProfileShareOpen, setIsProfileShareOpen] = useState(false);
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isProfileListsOpen, setIsProfileListsOpen] = useState(false);
  const [isCreateListDialogOpen, setIsCreateListDialogOpen] = useState(false);

  const { data } = useGetUserData(userName);
  const updateProfileMutation = useUpdateUserProfile(userName);
  const updateContactMutation = useUpdateBusinessContactDetails(userName);

  // Get user ID from the profile data
  const userId = data?.result?.id;
  console.log({ userId });

  // Subscription hooks
  const { data: subscriptionStatus } = useGetSubscriptionStatus(userId);
  const subscribeToUserMutation = useSubscribeToUser();
  const unsubscribeFromUserMutation = useUnsubscribeFromUser();

  // Connection/Block hooks
  const { data: connectionStatus } = useGetConnectionStatus(userId);
  const blockUserMutation = useBlockUser();
  const unblockUserMutation = useUnblockUser();
  const connectUserMutation = useConnectUser();

  // Update subscription state based on API response
  useEffect(() => {
    if (subscriptionStatus) {
      setIsSubscribed(subscriptionStatus.success);
    }
  }, [subscriptionStatus]);

  // Check connection status
  const connectionAction = connectionStatus?.result?.action;
  const isUserBlocked = connectionAction === 'blocked';
  const hasConnectionRequest =
    connectionAction === 'requested' ||
    connectionAction === 'pending' ||
    connectionAction === 'connected';
  const canInteract = !isUserBlocked;
  const canConnect = !isUserBlocked && !hasConnectionRequest;

  // Handle subscription toggle
  const handleSubscriptionToggle = async () => {
    if (!userId) return;

    try {
      if (isSubscribed) {
        await unsubscribeFromUserMutation.mutateAsync(userId);
        setIsSubscribed(false);
      } else {
        await subscribeToUserMutation.mutateAsync(userId);
        setIsSubscribed(true);
      }
    } catch (error) {
      console.error('Subscription error:', error);
      // Optionally show error toast/notification
    }
  };

  // Handle block/unblock user
  const handleBlockUser = async () => {
    if (!userId) return;

    try {
      await blockUserMutation.mutateAsync(userId);
      toast('User has been blocked', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
        },
      });
    } catch (error) {
      console.error('Block user error:', error);
      toast('Failed to block user. Please try again.', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
        },
      });
    }
  };

  const handleUnblockUser = async () => {
    if (!userId) return;

    try {
      await unblockUserMutation.mutateAsync(userId);
      toast('User has been unblocked', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#10b981',
          color: 'white',
          border: 'none',
        },
      });
    } catch (error) {
      console.error('Unblock user error:', error);
      toast('Failed to unblock user. Please try again.', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
        },
      });
    }
  };

  const handleConnectUser = async () => {
    if (!userId) return;

    try {
      await connectUserMutation.mutateAsync(userId);
      toast('Successfully requested', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#10b981',
          color: 'white',
          border: 'none',
        },
      });
    } catch (error) {
      console.error('Connect user error:', error);
      toast('Failed to send connection request. Please try again.', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
        },
      });
    }
  };

  // Handle pencil icon click - either navigate to business edit page or open modal
  const handleEditClick = () => {
    if (isBusinessProfile && portalId) {
      router.push(`/business/edit?portalId=${portalId}`);
    } else {
      setIsEditProfileOpen(true);
    }
  };

  // Profile Overview initial data
  const initialProfileData = useMemo(() => {
    return transformUserDataToFormData(data?.result);
  }, [data?.result]);

  // Contact Card initial data (bind GET payload into dialog)
  const initialContactData = useMemo(() => {
    const buildProfileUrl = (handle?: string) =>
      handle ? `${window.location.origin}/${initialContactData.userId}` : '';
    return toContactInitialData(data?.result, buildProfileUrl);
  }, [data?.result]);

  // Save: Profile Overview
  const handleUpdateProfile = async (profileData: ProfileFormData) => {
    try {
      const updatePayload = transformProfileFormToUpdateData(profileData);
      await updateProfileMutation.mutateAsync({
        profileData: updatePayload,
        userData: data?.result,
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  // Save: Contact Card (JSON Patch)
  const handleUpdateContact = async (contactData: ContactCardForm) => {
    try {
      // Use form directly for patch
      const patch = toBusinessContactPatch(contactData);

      await updateContactMutation.mutateAsync({ patch });

      // Optionally, convert to ContactCardData if needed elsewhere
      const updatedData: ContactCardData = {
        ...contactData,
        userId: contactData.userId.toString() || '', // ensure string
        country: contactData.country || '',
        phoneCountry: contactData.phoneCountry || '',
      };

      // If EditContactCardDialog needs it
      return updatedData;
    } catch (error) {
      console.error('Error updating business contact details:', error);
      throw error;
    }
  };

  console.log('Initial Contact Data:', initialContactData);

  return (
    <CustomCard>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-200 shadow-inner dark:bg-neutral-700">
              {userName ? (
                <Image
                  src={'/images/common-avatar.png'}
                  alt={`${displayName} avatar`}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <Image
                  src="/images/common-avatar.png"
                  alt="Default avatar"
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-full object-cover"
                />
              )}
            </div>
            <div>
              <div className="text-[18px] font-semibold leading-tight text-neutral-900 dark:text-neutral-100">
                {displayName}
              </div>
              <div className="flex items-center justify-between">
                <div className="mt-1 text-[12px] text-sm text-neutral-500 dark:text-neutral-400">
                  @{userName}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2" onClick={handleEditClick}>
            {isSelfViewing && !isPublicView && (
              <IconButton ariaLabel="Edit contact card">
                <Pencil size={14} color="#050505" />
              </IconButton>
            )}
          </div>

          {/* Only render EditProfileOverview for non-business profiles */}
          {!isBusinessProfile && (
            <EditProfileOverview
              isOpen={isEditProfileOpen}
              userData={data?.result}
              onClose={() => setIsEditProfileOpen(false)}
              onUpdate={handleUpdateProfile}
              isLoading={updateProfileMutation.isPending}
              googleMapsApiKey={'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s'}
              initialData={initialProfileData}
            />
          )}
        </div>

        <div className="mt-3 flex items-center gap-2 text-[12px] text-neutral-600 dark:text-neutral-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-neutral-500">
            <path
              fill="currentColor"
              d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
            />
          </svg>
          <span>
            {[locationLabel, countryLabel].filter(Boolean).join(' , ') || '—'}
          </span>
          {time && <span className="text-neutral-400">- {time}</span>}
        </div>

        {title && title.length > 0 ? (
          <div className="my-2 flex max-w-2xl flex-wrap items-center text-[13px] leading-6 text-neutral-700 dark:text-neutral-300">
            {title.map((t: any, i: any) => (
              <span key={i} className="flex items-center">
                {t}
                {i < title.length - 1 && <span className="mx-1">.</span>}
              </span>
            ))}
          </div>
        ) : null}

        <div
          onClick={() => {
            if (isSelfViewing) {
              setContactCardProfileOpen(true);
            } else {
              setIsProfileShareOpen(true);
            }
          }}
          className="text-[13px] leading-6 text-neutral-700 hover:cursor-pointer hover:underline dark:text-neutral-300">
          Contact Card
        </div>

        {/* Action buttons for other users only */}
        {!isSelfViewing && (
          <div className="mt-3 flex flex-col gap-3 xl:flex-row xl:items-center">
            {/* Left side: Subscribe and Message buttons */}
            <div className="flex flex-1 items-center gap-2 xl:flex-none">
              {/* Subscribe/Unsubscribe Button */}
              <Button
                onClick={handleSubscriptionToggle}
                variant={isSubscribed ? 'outline' : 'primary'}
                size="sm"
                height="38px"
                disabled={
                  !canInteract ||
                  subscribeToUserMutation.isPending ||
                  unsubscribeFromUserMutation.isPending
                }
                className={`min-w-0 flex-1 xl:flex-none ${
                  isSubscribed
                    ? 'border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black'
                    : ''
                } ${!canInteract ? 'cursor-not-allowed opacity-50' : ''}`}>
                <span className="truncate">
                  {subscribeToUserMutation.isPending ||
                  unsubscribeFromUserMutation.isPending
                    ? isSubscribed
                      ? 'Unsubscribing...'
                      : 'Subscribing...'
                    : isSubscribed
                      ? 'Unsubscribe'
                      : 'Subscribe'}
                </span>
              </Button>

              {/* Message Button */}
              <Button
                onClick={() => setIsMessageDialogOpen(true)}
                variant="outline"
                height="38px"
                size="sm"
                disabled={!canInteract}
                className={`min-w-0 flex-1 xl:flex-none ${
                  !canInteract ? 'cursor-not-allowed opacity-50' : ''
                }`}>
                <MessageCircle size={16} className="mr-1 flex-shrink-0" />
                <span className="truncate">Message</span>
              </Button>
            </div>

            {/* Right side: Icon buttons */}
            <div className="flex flex-shrink-0 items-center justify-end gap-2">
              {/* Profile Lists Star Button - Hidden when user is blocked */}
              {canInteract && (
                <div className="relative">
                  <IconButton
                    className="h-9 w-9 rounded-full bg-[#e4e6eb] hover:bg-[#d0d2d7] dark:bg-[#3a3b3c] dark:hover:bg-[#4e4f50]"
                    ariaLabel="Add to profile lists"
                    onClick={() => setIsProfileListsOpen(!isProfileListsOpen)}
                    variant="ghost">
                    <Star
                      size={16}
                      className="text-neutral-500 dark:text-neutral-400"
                    />
                  </IconButton>

                  {/* Profile Lists Dropdown */}
                  <ProfileListsDropdown
                    isOpen={isProfileListsOpen}
                    onClose={() => setIsProfileListsOpen(false)}
                    onCreateNew={() => {
                      setIsProfileListsOpen(false);
                      setIsCreateListDialogOpen(true);
                    }}
                    userId={userId}
                  />
                </div>
              )}

              {/* More Options Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton
                    className="h-9 w-9 rounded-full bg-[#e4e6eb] hover:bg-[#d0d2d7] dark:bg-[#3a3b3c] dark:hover:bg-[#4e4f50]"
                    ariaLabel="More options"
                    variant="ghost">
                    <MoreHorizontal size={16} />
                  </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {/* Connect option - only show if user is not blocked and not already connected/requested */}
                  {canConnect && (
                    <DropdownMenuItem
                      onClick={handleConnectUser}
                      disabled={connectUserMutation.isPending}
                      className="flex items-center gap-2">
                      <UserPlus size={16} />
                      {connectUserMutation.isPending
                        ? 'Connecting...'
                        : 'Connect'}
                    </DropdownMenuItem>
                  )}

                  {/* Block/Unblock options */}
                  {isUserBlocked ? (
                    <DropdownMenuItem
                      onClick={handleUnblockUser}
                      disabled={unblockUserMutation.isPending}
                      className="flex items-center gap-2">
                      <AlertCircle size={16} />
                      {unblockUserMutation.isPending
                        ? 'Unblocking...'
                        : 'Unblock Profile'}
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onClick={handleBlockUser}
                      disabled={blockUserMutation.isPending}
                      className="flex items-center gap-2">
                      <AlertCircle size={16} />
                      {blockUserMutation.isPending
                        ? 'Blocking...'
                        : 'Report/Block Profile'}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        )}

        <EditContactCardDialog
          isOpen={isContactCardProfileOpen}
          onClose={() => setContactCardProfileOpen(false)}
          initialData={initialContactData}
          onUpdate={handleUpdateContact}
          isLoading={updateContactMutation.isPending}
        />

        <ProfileShareDialog
          isOpen={isProfileShareOpen}
          onClose={() => setIsProfileShareOpen(false)}
          firstName={data?.result?.firstName}
          lastName={data?.result?.lastName}
          userName={userName}
        />

        <MessageDialog
          isOpen={isMessageDialogOpen && canInteract}
          onClose={() => setIsMessageDialogOpen(false)}
          userName={userName}
          displayName={displayName}
          profileImage={data?.result?.profileImage}
          designation={
            title && title.length > 0 ? title.join(' • ') : undefined
          }
        />

        <div className="my-2 h-px w-full bg-neutral-200 dark:bg-neutral-800" />

        <div className="">
          <StatRow label="Profile Views" value={safeNum(profileViews)} />
          <StatRow label="Project Views" value={safeNum(projectViews)} />
          <StatRow label="Project Likes" value={safeNum(projectLikes)} />
          <div className="my-2 h-px w-full bg-neutral-200 dark:bg-neutral-800" />
          <StatRow label="Subscribers" value={safeNum(subscribers)} />
          <StatRow label="Connections" value={safeNum(connections)} />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
          <FooterStat label="Experience" />
          <FooterStat label="Projects" />
          <FooterStat label="Collaborator" />
        </div>

        {/* Create Profile List Dialog */}
        <CreateProfileListDialog
          isOpen={isCreateListDialogOpen}
          onClose={() => setIsCreateListDialogOpen(false)}
        />
      </div>
    </CustomCard>
  );
};

export default TopContactCard;
