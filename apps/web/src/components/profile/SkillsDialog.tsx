'use client';

import { Button, Chip } from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Label } from '@shared/ui/Label/Label';
import { ChevronDown } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface SkillsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (skills: string[]) => Promise<void> | void;
  isLoading?: boolean;
  initialSkills?: string[];
  suggestions?: string[];
  maxSkills?: number;
}

const DEFAULT_SUGGESTIONS = [
  'Makeup',
  'Fashion Design',
  'Hair Styling',
  'Photography',
  'Styling',
  'Graphic Design',
  'Illustration',
  'Sewing',
  'Pattern Making',
];

const SkillsDialog: React.FC<SkillsDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
  initialSkills = [],
  suggestions = DEFAULT_SUGGESTIONS,
  maxSkills = 30,
}) => {
  const [skills, setSkills] = useState<string[]>(initialSkills || []);
  const [query, setQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevIsOpen = useRef<boolean>(false);

  // Initialize only when dialog opens (guarded to prevent repeated inits)
  useEffect(() => {
    if (!prevIsOpen.current && isOpen) {
      setSkills(initialSkills || []);
      setQuery('');
      setOpenDropdown(false);
      // do not programmatically focus here (avoid loops)
    }
    prevIsOpen.current = isOpen;
  }, [isOpen, initialSkills]);

  // Outside click closes dropdown
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const addSkill = (value: string) => {
    const v = value.trim();
    if (!v) return;
    if (skills.includes(v)) return;
    if (skills.length >= maxSkills) return;
    setSkills((s) => [...s, v]);
    setQuery('');
    // close dropdown after adding — avoid re-focusing immediately to prevent loops
    setOpenDropdown(false);
  };

  const removeSkill = (idx: number) => {
    setSkills((s) => s.filter((_, i) => i !== idx));
    // keep dropdown closed; user can click to open again
  };

  const filtered = suggestions
    .filter((s) => !skills.includes(s))
    .filter((s) => s.toLowerCase().includes(query.toLowerCase()));

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (query.trim()) addSkill(query);
    } else if (e.key === 'Backspace' && query === '') {
      if (skills.length > 0) {
        removeSkill(skills.length - 1);
      }
    } else if (e.key === 'Escape') {
      setOpenDropdown(false);
      (e.target as HTMLInputElement).blur();
    }
  };

  const handleSubmit = async () => {
    if (isLoading) return;
    await onSave(skills);
    onClose();
  };

  const remaining = Math.max(0, maxSkills - skills.length);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] bg-white p-0 dark:bg-neutral-800 sm:max-w-[640px] md:max-w-[700px]">
        <DialogHeader className="border-b border-[#CED0D4] px-6 py-4 dark:border-neutral-700">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-medium text-gray-900 dark:text-neutral-100">
              Skills
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-6">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Skills
              </Label>

              <div
                ref={containerRef}
                className={`relative mt-2 min-h-[44px] w-full rounded-md border border-transparent bg-gray-100 px-3 py-2 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${
                  openDropdown ? 'ring-1 ring-black/10 dark:ring-white/10' : ''
                }`}
                onClick={() => {
                  // open on click and focus the input
                  setOpenDropdown(true);
                  inputRef.current?.focus();
                }}>
                <div className="flex flex-wrap items-center gap-2">
                  {skills.map((s, i) => (
                    <Chip
                      key={s + i}
                      size="sm"
                      variant="soft"
                      className="flex items-center gap-2 px-3 py-1">
                      <span className="max-w-[220px] truncate">{s}</span>
                      <button
                        aria-label={`Remove ${s}`}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          removeSkill(i);
                        }}
                        className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs">
                        ×
                      </button>
                    </Chip>
                  ))}

                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setOpenDropdown(true);
                    }}
                    onFocus={() => setOpenDropdown(true)}
                    onKeyDown={onKeyDown}
                    className="min-w-[120px] flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400 dark:placeholder:text-neutral-400"
                    placeholder={
                      skills.length === 0 ? 'Add skills' : 'Add skills'
                    }
                    aria-label="Add skills"
                  />

                  <div className="ml-2 pr-1">
                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                  </div>
                </div>

                {/* dropdown */}
                {openDropdown && (filtered.length > 0 || query.trim()) && (
                  <div className="absolute left-2 right-2 top-full z-40 mt-2 max-h-52 overflow-auto rounded-md border bg-white py-1 shadow-lg dark:border-neutral-700 dark:bg-neutral-800">
                    {filtered.map((sug) => (
                      <div
                        key={sug}
                        role="button"
                        onMouseDown={(ev) => {
                          // use onMouseDown to avoid focus-related race conditions
                          ev.preventDefault();
                          addSkill(sug);
                        }}
                        className="cursor-pointer px-3 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-700">
                        {sug}
                      </div>
                    ))}

                    {query.trim() && !skills.includes(query.trim()) && (
                      <div
                        role="button"
                        onMouseDown={(ev) => {
                          ev.preventDefault();
                          addSkill(query.trim());
                        }}
                        className="cursor-pointer border-t px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-700">
                        Add “{query.trim()}”
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                (You can add {remaining} more skills)
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#CED0D4] px-6 py-4 dark:border-neutral-700">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-full gap-3 sm:w-auto">
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                variant="black"
                size="sm"
                className="min-w-[110px] leading-[36px]">
                {isLoading ? 'Saving...' : 'Save'}
              </Button>

              <Button
                variant="secondary"
                onClick={onClose}
                disabled={isLoading}
                size="sm"
                className="min-w-[110px] leading-[36px]">
                Cancel
              </Button>
            </div>

            <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 sm:mt-0" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SkillsDialog;
