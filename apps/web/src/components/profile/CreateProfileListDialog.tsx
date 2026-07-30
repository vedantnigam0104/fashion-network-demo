import { useCreateProfileList } from '@shared/query';
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from '@shared/ui';
import { useState } from 'react';
import { toast } from 'sonner';

interface CreateProfileListDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateProfileListDialog = ({
  isOpen,
  onClose,
}: CreateProfileListDialogProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const createListMutation = useCreateProfileList();

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast('Please enter a list name', {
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

    if (title.length < 3 || title.length > 45) {
      toast('List name must be between 3 and 45 characters', {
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

    try {
      await createListMutation.mutateAsync({
        title: title.trim(),
        description: description.trim(),
        metaData: {},
        bucketType: 'PROFILES',
      });

      toast('Profile list created successfully', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#10b981',
          color: 'white',
          border: 'none',
        },
      });

      // Reset form and close
      setTitle('');
      setDescription('');
      onClose();
    } catch (error) {
      console.error('Error creating list:', error);
      toast('Failed to create list. Please try again.', {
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

  const handleClose = () => {
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white p-0 dark:bg-neutral-800 sm:max-w-md">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            Create favorite profile list
          </DialogTitle>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-4">
            {/* List Name */}
            <div className="space-y-2">
              <Label
                htmlFor="listName"
                className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                List Name
              </Label>
              <Input
                id="listName"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={45}
                className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-0 focus:ring-offset-0 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100"
              />

              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Minimum 3 & Maximum 45 characters
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label
                htmlFor="description"
                className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Description (optional)
              </Label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description..."
                rows={4}
                className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100 dark:placeholder:text-neutral-400 dark:focus:border-neutral-400"
              />
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex gap-3">
            <Button
              onClick={handleSubmit}
              disabled={createListMutation.isPending}
              variant="black"
              size="sm"
              className="h-10 min-w-[110px] leading-[36px] focus:outline-none focus:ring-0">
              {createListMutation.isPending ? 'Creating...' : 'Create'}
            </Button>
            <Button
              variant="secondary"
              onClick={handleClose}
              disabled={createListMutation.isPending}
              size="sm"
              className="h-10 min-w-[110px] leading-[36px] focus:outline-none focus:ring-0">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateProfileListDialog;
