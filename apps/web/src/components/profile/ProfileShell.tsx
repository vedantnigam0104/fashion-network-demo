'use client';

import { getIsSelfViewing } from '@/src/lib/auth-utils';
import { useUpdateUserProfile, useUploadBanner } from '@shared/query';
import { Chip } from '@shared/ui';
import CustomCard, {
  CardBody as CustomCardBody,
  CardHeader as CustomCardHeader,
} from '@shared/ui/CustomCard/CustomCard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui/DropdownMenu';
import IconButton from '@shared/ui/IconButton/IconButton';
import { Eye, Pencil, Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import CreditsTab from './CreditsTab';
import EmptyTile from './EmptyTile';
import LeftDetailsCard from './LeftDetailsCard';
import PortfolioTab from './PortfolioTab';
import ProfileTitleDialog from './ProfileTitleDialog';
import SkillsDialog from './SkillsDialog';
import TabButton from './TabButton';
import TopContactCard from './TopContactCard';
import UploadCoverDialog from './UploadCoverDialog';
import type { UserProfile } from './types';

interface Props {
  loading?: boolean;
  payload?: UserProfile;
}

export default function ProfileShell({ loading, payload }: Props) {
  const [tab, setTab] = useState<'ramp' | 'portfolio' | 'credits'>('ramp');
  const [isProfileTitleDialogOpen, setIsProfileTitleDialogOpen] =
    useState(false);
  const [isSkillsDialogOpen, setIsSkillsDialogOpen] = useState(false);
  const [isBannerDropdownOpen, setIsBannerDropdownOpen] = useState(false);
  const [isUploadCoverDialogOpen, setIsUploadCoverDialogOpen] = useState(false);
  const [isPublicView, setIsPublicView] = useState(false);

  // Determine if current user is viewing their own profile
  const isSelfViewing = getIsSelfViewing(payload?.userId);

  // State to manage updated professional title and bio
  const [updatedProfessionalTitle, setUpdatedProfessionalTitle] =
    useState<string>('');
  const [updatedBio, setUpdatedBio] = useState<string>('');
  const [updatedSkills, setUpdatedSkills] = useState<string[]>([]);

  // API hooks
  const updateProfileMutation = useUpdateUserProfile(payload?.userId || '');
  const uploadBannerMutation = useUploadBanner();

  // Initialize state values when payload changes
  useEffect(() => {
    if (payload?.profileData) {
      setUpdatedProfessionalTitle(payload.profileData.professionalTitle || '');
      // Handle both Bio (frontend type) and bio (API response) for backward compatibility
      setUpdatedBio(
        (payload.profileData as any).bio || payload.profileData.Bio || '',
      );
      setUpdatedSkills(payload.profileData.skills || []);
    }
  }, [
    payload?.profileData?.professionalTitle,
    (payload?.profileData as any)?.bio,
    payload?.profileData?.Bio,
    payload?.profileData?.skills,
  ]);

  const handleProfileTitleSave = async (data: {
    title: string;
    description: string;
  }) => {
    try {
      // Update local state to reflect changes immediately
      setUpdatedProfessionalTitle(data.title);
      setUpdatedBio(data.description);

      // Make API call to update the profile
      await updateProfileMutation.mutateAsync({
        profileData: {
          professionalTitle: data.title,
          profileData: {
            Bio: data.description,
          },
        },
        userData: payload || {},
      });

      console.log('Profile updated successfully:', data);
      setIsProfileTitleDialogOpen(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      // Revert local state on error
      setUpdatedProfessionalTitle(
        payload?.profileData?.professionalTitle || '',
      );
      setUpdatedBio(
        (payload?.profileData as any)?.Bio || payload?.profileData?.Bio || '',
      );
      throw error;
    }
  };

  const handleSkillsSave = async (skills: string[]) => {
    try {
      // Update local state to reflect changes immediately
      setUpdatedSkills(skills);

      // Make API call to update the profile
      await updateProfileMutation.mutateAsync({
        profileData: {
          profileData: {
            skills: skills,
          },
        },
        userData: payload || {},
      });

      console.log('Skills updated successfully:', skills);
      setIsSkillsDialogOpen(false);
    } catch (error) {
      console.error('Error updating skills:', error);
      // Revert local state on error
      setUpdatedSkills(payload?.profileData?.skills || []);
      throw error;
    }
  };

  const handleBannerUpload = () => {
    setIsBannerDropdownOpen(false);
    setIsUploadCoverDialogOpen(true);
  };

  const handleCoverApply = async (blob: Blob | null) => {
    if (blob) {
      try {
        // Convert blob to File object
        const file = new File([blob], 'banner.png', { type: 'image/png' });

        // Upload banner using the API
        await uploadBannerMutation.mutateAsync({
          file: file,
          path: 'profile',
          mediaType: 'COVER',
        });

        console.log('Banner uploaded successfully');
        // TODO: You might want to refresh the profile data or update the UI to show the new banner
      } catch (error) {
        console.error('Error uploading banner:', error);
        // TODO: Show error message to user
      }
    }
    setIsUploadCoverDialogOpen(false);
  };

  if (loading) {
    return (
      <div className="p-6 text-neutral-500 dark:text-neutral-400">
        Loading profile…
      </div>
    );
  }
  if (!payload) {
    return (
      <div className="p-6 text-neutral-500 dark:text-neutral-400">No data</div>
    );
  }

  const {
    displayName,
    location,
    profileData,
    joiningAs = [],
    totalLikes = 0,
  } = payload;

  const ageFrom = profileData?.basicDetails?.age_range_from;
  const ageTo = profileData?.basicDetails?.age_range_to;

  // Get current values or use updated values if they exist
  const currentProfessionalTitle =
    updatedProfessionalTitle || profileData?.professionalTitle || '';
  // Handle both Bio (frontend type) and bio (API response) for backward compatibility
  const currentBio =
    updatedBio || (profileData as any)?.Bio || profileData?.Bio || '';
  const currentSkills =
    updatedSkills.length > 0 ? updatedSkills : profileData?.skills || [];

  const profileViews = payload.userViews?.length;
  const basicDetails = {
    age_range_from: ageFrom,
    age_range_to: ageTo,
    ethnicity: payload.profileData?.basicDetails?.ethinicity,
    nationality: payload.profileData?.basicDetails?.nationality,
    gender:
      typeof payload.gender === 'string'
        ? parseInt(payload.gender) || undefined
        : payload.gender,
    userId: payload.userId,
    dob: payload.dob,
  };

  return (
    <div className="mx-auto max-w-7xl gap-6 p-4 md:grid md:grid-cols-12 md:gap-6">
      {/* Row 1: Left contact card & Right banner */}
      <div className="mb-6 md:col-span-4 md:mb-0">
        <TopContactCard
          displayName={displayName}
          userName={payload.userId}
          locationLabel={location?.location || ''}
          countryLabel={location?.country || ''}
          offsetMin={
            (profileData as any)?.utc_offset_minutes ??
            (location as any)?.utc_offset_minutes
          }
          title={joiningAs}
          profileViews={profileViews}
          projectViews={0}
          projectLikes={totalLikes || 0}
          subscribers={0}
          connections={0}
          isPublicView={isPublicView}
          isSelfViewing={isSelfViewing}
        />
      </div>

      <div className="mb-6 md:col-span-8 md:mb-0">
        <CustomCard>
          <CustomCardHeader>
            <div className="flex-1" />
            {isSelfViewing && !isPublicView && (
              <DropdownMenu
                open={isBannerDropdownOpen}
                onOpenChange={setIsBannerDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <IconButton ariaLabel="Edit banner">
                    <Pencil size={14} color="#050505" />
                  </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    onClick={handleBannerUpload}
                    className="cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800">
                    <Upload size={16} className="mr-2" />
                    Upload Banner
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </CustomCardHeader>
          <CustomCardBody>
            <div className="flex h-40 items-center justify-center">
              <div className="text-2xl font-semibold text-neutral-400 dark:text-neutral-600">
                THREADWIRE
              </div>
            </div>
          </CustomCardBody>
        </CustomCard>
      </div>

      {/* Row 2: Tabs full width */}
      <div className="mb-6 md:col-span-12 md:mb-6">
        {/* <Card> */}
        <div className="flex items-center justify-between gap-1 border-b-2 dark:border-neutral-800 md:gap-12">
          <div className="hidden md:flex"> {'\u00A0'} </div>
          <div className="flex flex-1 justify-center md:flex-initial md:justify-start">
            <TabButton active={tab === 'ramp'} onClick={() => setTab('ramp')}>
              Ramp
            </TabButton>
            <TabButton
              active={tab === 'portfolio'}
              onClick={() => setTab('portfolio')}>
              Portfolio
            </TabButton>
            <TabButton
              active={tab === 'credits'}
              onClick={() => setTab('credits')}>
              Credits
            </TabButton>
          </div>
          <div className="flex justify-end">
            <IconButton
              className="h-6 w-6 md:h-8 md:w-8"
              ariaLabel="Toggle visibility"
              onClick={() => setIsPublicView(!isPublicView)}>
              <Eye size={14} color="#050505" />
            </IconButton>
          </div>
        </div>
        {/* </Card> */}
      </div>

      {/* Public View Banner */}
      {isPublicView && (
        <div className="mb-6 md:col-span-12 md:mb-6">
          <div className="mb-4 flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-900/20">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                This is the public view of your profile
              </span>
            </div>
            <IconButton
              onClick={() => setIsPublicView(false)}
              ariaLabel="Exit public view"
              className="h-6 w-6">
              <X size={14} className="text-blue-600 dark:text-blue-400" />
            </IconButton>
          </div>
        </div>
      )}

      {/* Row 3: Under tabs content */}
      {tab === 'ramp' && (
        <>
          {/* Left column only for Ramp */}
          <div className="mb-6 md:col-span-4 md:mb-0">
            <LeftDetailsCard
              basicDetails={basicDetails}
              userName={payload.userId}
              isPublicView={isPublicView}
              isSelfViewing={isSelfViewing}
              workPreferences={
                payload.profileData?.workPreferences
                  ? {
                      ...payload.profileData.workPreferences,
                      languages:
                        payload.profileData.workPreferences.languages ||
                        undefined,
                    }
                  : undefined
              }
            />
          </div>
          {/* Right column for Ramp */}
          <div className="space-y-6 md:col-span-8">
            <CustomCard>
              <CustomCardHeader>
                <div className="text-[18px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {currentProfessionalTitle ||
                    (joiningAs.length ? joiningAs.join(' . ') : '—')}
                </div>
                {isSelfViewing && !isPublicView && (
                  <IconButton
                    onClick={() => {
                      setIsProfileTitleDialogOpen(true);
                    }}
                    ariaLabel="Edit ramp">
                    <Pencil size={14} color="#050505" />
                  </IconButton>
                )}
              </CustomCardHeader>
              <CustomCardBody>
                {/* description */}
                <p className="mb-2 text-[13px] text-neutral-600 dark:text-neutral-300">
                  {currentBio}
                </p>
                <div className="my-3 h-px w-full bg-neutral-200 dark:bg-neutral-800" />
                {/* skills section */}
                {currentSkills.length > 0 ? (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-sm text-neutral-400 dark:text-neutral-500">
                        Skills
                      </div>
                      {isSelfViewing && !isPublicView && (
                        <IconButton
                          onClick={() => setIsSkillsDialogOpen(true)}
                          ariaLabel="Edit skills">
                          <Pencil size={12} color="#050505" />
                        </IconButton>
                      )}
                    </div>
                    <div className="flex flex-row flex-wrap gap-2">
                      {currentSkills.map((skill: string, index: number) => (
                        <Chip
                          key={index}
                          size="sm"
                          variant="soft"
                          className="bg-black/10 px-4 py-[7px] leading-[22px] hover:cursor-default">
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  </div>
                ) : isSelfViewing ? (
                  <div
                    className="dark:hover:bg-neutral-750 cursor-pointer rounded-lg border border-dashed border-neutral-300 p-3 text-center text-sm text-neutral-500 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-400"
                    onClick={() => setIsSkillsDialogOpen(true)}>
                    Add Skills
                  </div>
                ) : (
                  <div className="rounded-lg p-3 text-center text-sm text-neutral-500 dark:text-neutral-400">
                    No skills added
                  </div>
                )}
                {/* portfolio section inside ramp */}
                <div className="mt-5 text-[15px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Portfolio
                </div>
                <div className="mt-2 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  <EmptyTile />
                </div>
              </CustomCardBody>
            </CustomCard>
          </div>

          <SkillsDialog
            isOpen={isSkillsDialogOpen}
            onClose={() => setIsSkillsDialogOpen(false)}
            onSave={handleSkillsSave}
            isLoading={updateProfileMutation.isPending}
            initialSkills={currentSkills}
          />

          <ProfileTitleDialog
            isOpen={isProfileTitleDialogOpen}
            onClose={() => setIsProfileTitleDialogOpen(false)}
            onSave={handleProfileTitleSave}
            isLoading={updateProfileMutation.isPending}
            initialValues={{
              title: currentProfessionalTitle,
              description: currentBio,
            }}
          />
        </>
      )}

      {tab === 'portfolio' && (
        <div className="mb-6 md:col-span-12 md:mb-0">
          <PortfolioTab />
        </div>
      )}

      {tab === 'credits' && (
        <div className="mb-6 md:col-span-12 md:mb-0">
          <CreditsTab
            credits={payload?.profileData?.credits || []}
            employment={payload?.profileData?.employment || []}
            education={payload?.profileData?.education || []}
            training={payload?.profileData?.trainingCourses || []}
            certification={payload?.profileData?.certification || []}
            license={payload?.profileData?.license || []}
            awardsNominations={
              (payload?.profileData as any)?.awardsNominations || []
            }
            exhibitions={(payload?.profileData as any)?.exhibitions || []}
            copyrightsPatent={
              (payload?.profileData as any)?.copyrightsPatent || []
            }
            isLoading={loading || false}
            userName={payload?.userId || ''}
            isPublicView={isPublicView}
            isSelfViewing={isSelfViewing}
          />
        </div>
      )}

      {/* Upload Cover Dialog */}
      {isUploadCoverDialogOpen && (
        <UploadCoverDialog
          onClose={() => setIsUploadCoverDialogOpen(false)}
          onApply={handleCoverApply}
          isLoading={uploadBannerMutation.isPending}
        />
      )}
    </div>
  );
}
