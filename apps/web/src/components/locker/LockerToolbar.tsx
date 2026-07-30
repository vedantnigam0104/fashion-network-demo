'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { Loader2, Upload, FolderPlus } from 'lucide-react';
import { Button, Input, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@shared/ui';
import type { LockerItem, LockerItemType } from '@/src/lib/lockerStore';

function detectType(file: File): LockerItemType {
  if (file.type.startsWith('image')) return 'image';
  if (file.type.startsWith('video')) return 'video';
  if (file.type.startsWith('audio')) return 'audio';
  if (file.type === 'application/zip' || file.name.endsWith('.zip')) return 'zip';
  return 'document';
}

export default function LockerToolbar({
  folderId,
  onFileAdded,
  onFolderAdded,
}: {
  folderId: string | null;
  onFileAdded: (file: {
    name: string;
    type: LockerItemType;
    src: string;
    size?: number;
    folderId?: string | null;
  }) => void;
  onFolderAdded: (name: string, folderId?: string | null) => void;
}) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [newFolderOpen, setNewFolderOpen] = React.useState(false);
  const [folderName, setFolderName] = React.useState('');

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    try {
      // No backend -- files are shown via local object URLs for this
      // session, matching the same pattern used in Add Project.
      await new Promise((r) => setTimeout(r, 400));
      for (const file of Array.from(fileList)) {
        onFileAdded({
          name: file.name,
          type: detectType(file),
          src: URL.createObjectURL(file),
          size: file.size,
          folderId,
        });
      }
      toast('Upload complete');
    } catch {
      toast('Upload failed for one or more files.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleCreateFolder = () => {
    const name = folderName.trim();
    if (!name) return;
    onFolderAdded(name, folderId);
    setFolderName('');
    setNewFolderOpen(false);
    toast('Folder created');
  };

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <Button
        type="button"
        variant="primary"
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}>
        {uploading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Upload className="h-4 w-4" />
        )}
        Upload
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => setNewFolderOpen(true)}>
        <FolderPlus className="h-4 w-4" /> New Folder
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <Dialog open={newFolderOpen} onOpenChange={setNewFolderOpen}>
        <DialogContent className="max-w-[380px]">
          <DialogHeader>
            <DialogTitle>New Folder</DialogTitle>
          </DialogHeader>
          <Input
            appearance="soft"
            placeholder="Folder name"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreateFolder();
            }}
          />
          <DialogFooter className="gap-2 sm:gap-3">
            <DialogClose asChild>
              <Button variant="outline" className="rounded-full px-5">
                Cancel
              </Button>
            </DialogClose>
            <Button
              className="rounded-full px-5"
              onClick={handleCreateFolder}
              disabled={!folderName.trim()}>
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
