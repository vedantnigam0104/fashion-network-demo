import {
  useAddProfileToList,
  useGetProfileLists,
  useRemoveProfileFromList,
} from '@shared/query';
import { Button, Checkbox } from '@shared/ui';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface ProfileListsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNew: () => void;
  userId: string | number;
}

const ProfileListsDropdown = ({
  isOpen,
  onClose,
  onCreateNew,
  userId,
}: ProfileListsDropdownProps) => {
  const [selectedLists, setSelectedLists] = useState<number[]>([]);

  const { data: profileLists, isLoading } = useGetProfileLists();
  const addToListMutation = useAddProfileToList();
  const removeFromListMutation = useRemoveProfileFromList();

  // Initialize selected lists based on which lists already contain the current user
  useEffect(() => {
    if (profileLists?.result && userId) {
      const currentUserIdNumber = Number(userId);
      const listsContainingUser: number[] = [];

      profileLists.result.forEach((list) => {
        // Check if the current user is in this list's profilesSet
        const userInList = list.profilesSet?.some(
          (profile) => profile.id === currentUserIdNumber,
        );
        if (userInList) {
          listsContainingUser.push(list.id);
        }
      });

      setSelectedLists(listsContainingUser);
    }
  }, [profileLists, userId]);

  const handleCheckboxChange = async (listId: number, checked: boolean) => {
    if (!userId) {
      toast('Unable to add to list. Please try again.', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
        },
      });
      return;
    }

    if (checked) {
      // Add to list immediately
      try {
        await addToListMutation.mutateAsync({ userId, listIds: [listId] });
        toast('Added to list successfully', {
          position: 'bottom-center',
          duration: 2000,
          style: {
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
          },
        });
        // Note: selectedLists will be updated via useEffect when the query refetches
      } catch (error) {
        console.error('Error adding to list:', error);
        toast('Failed to add to list. Please try again.', {
          position: 'bottom-center',
          duration: 3000,
          style: {
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
          },
        });
      }
    } else {
      // Remove from list
      try {
        await removeFromListMutation.mutateAsync({
          listId,
          userId: Number(userId),
        });
        toast('Removed from list successfully', {
          position: 'bottom-center',
          duration: 2000,
          style: {
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
          },
        });
        // Note: selectedLists will be updated via useEffect when the query refetches
      } catch (error) {
        console.error('Error removing from list:', error);
        toast('Failed to remove from list. Please try again.', {
          position: 'bottom-center',
          duration: 3000,
          style: {
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
          },
        });
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 px-[16px] py-[6px] dark:border-neutral-800">
        <h3 className="font-sans text-sm font-normal text-neutral-900 dark:text-neutral-100">
          Profile Lists
        </h3>
        <Button
          onClick={onCreateNew}
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0">
          <Plus size={24} />
        </Button>
      </div>

      {/* Lists */}
      <div className="max-h-48 overflow-y-auto pt-2">
        {isLoading ? (
          <div className="py-4 text-center text-sm text-neutral-500">
            Loading lists...
          </div>
        ) : profileLists?.result?.length === 0 ? (
          <div className="py-4 text-center text-sm text-neutral-500">
            No lists yet. Create your first list!
          </div>
        ) : (
          profileLists?.result?.map((list) => (
            <div
              key={list.id}
              className="flex items-center justify-between px-[16px] py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800">
              <div className="flex-1">
                <div className="font-sans text-sm font-light text-neutral-900 dark:text-neutral-100">
                  {list.title}
                </div>
              </div>
              <Checkbox
                checked={selectedLists.includes(list.id)}
                onCheckedChange={(checked) =>
                  handleCheckboxChange(list.id, checked as boolean)
                }
                disabled={
                  addToListMutation.isPending ||
                  removeFromListMutation.isPending
                }
              />
            </div>
          ))
        )}
      </div>

      {/* Click outside overlay */}
      <div className="fixed inset-0 z-[-1]" onClick={onClose} />
    </div>
  );
};

export default ProfileListsDropdown;
