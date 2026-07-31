'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useFormContext } from '@/src/context/event-context';
import { Button } from '@shared/ui';
import { usePublishEvent } from '@/src/services/mockEventHooks';
import { serializeFormToPromoPayload } from '@/src/lib/event-serializer';
import {
  Clock,
  MapPin,
  Facebook,
  Linkedin,
  Twitter,
  Link as LinkIcon,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { MEDIA_DOMAIN } from '../../../../../../packages/api/src/env';

// Helper to handle both remote URLs and local file previews
// const getMediaPreviewUrl = (mediaItem?: { file?: File; url?: string }) => {
//   if (!mediaItem) {
//     return 'https://via.placeholder.com/1200x400?text=Event+Banner';
//   }
//   if (mediaItem?.url) {
//     // IMPORTANT: If your API provides a relative path, you must prepend your base URL
//     // e.g., return `https://cdn.yourdomain.com/${mediaItem.url}`;
//     return mediaItem.url;
//   }
//   if (mediaItem?.file) {
//     return URL.createObjectURL(mediaItem.file);
//   }
//   return 'https://via.placeholder.com/1200x400?text=Event+Banner'; // Fallback
// };

export default function PublishStep() {
  const router = useRouter();
  const { form, back } = useFormContext();
  const publishEvent = usePublishEvent();

  const handlePublish = () => {
    const payload = serializeFormToPromoPayload(form);
    console.log('Final form payload:', form, payload);
    publishEvent.mutate(payload, {
      onSuccess: () => router.push('/my-events'),
      onError: (err) => console.log({ err }),
    });
  };

  // --- Data Extraction and Formatting ---
  const isUploadedURL = form?.media?.[0].url?.split('800x800/');
  const bannerUrl = isUploadedURL
    ? isUploadedURL[isUploadedURL.length - 1]
    : form?.media?.[0].url;

  const eventDate = form.startDate
    ? parseISO(form.startDate) // Use parseISO for standard date strings like '2025-10-14T...'
    : new Date();

  const eventPrice =
    (form.tickets?.[0] as any)?.ticketPrice ?? form.ticketPrice ?? 0;

  const fullLocation = [form.street, form.city, form.country]
    .filter(Boolean)
    .join(', ');

  // --- Safe collections to prevent runtime errors when data is missing ---
  const collaboratorsSafe = Array.isArray(form.collaborators)
    ? form.collaborators.filter(Boolean)
    : [];
  const tagsSafe = Array.isArray(form.tags)
    ? ((form.tags as (string | null | undefined)[]).filter(Boolean) as string[])
    : [];

  return (
    <div className="w-full p-4 dark:bg-[#18181B] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Banner Image */}
        <div className="relative h-[250px] w-full sm:h-[350px] lg:h-[400px]">
          <Image
            src={`${MEDIA_DOMAIN}1000x1000/${bannerUrl}`}
            alt={form.title ?? 'Event Banner'}
            fill
            className="rounded-t-lg object-cover"
          />
          {/* <div className="absolute inset-0 rounded-t-lg bg-gradient-to-t from-black/80 via-black/40 to-transparent" /> */}
        </div>

        {/* Event Info Card */}
        <div className="rounded-b-lg border-2 p-6 dark:bg-[#27272A]">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row">
            <div className="flex items-start gap-6">
              {/* Date Box */}
              <div className="w-[80px] flex-shrink-0 rounded-lg bg-black/30 p-3 text-center">
                <span className="text-sm font-bold uppercase text-red-500">
                  {format(eventDate, 'MMM')}
                </span>
                <span className="block text-4xl font-bold leading-tight">
                  {format(eventDate, 'dd')}
                </span>
                <span className="text-sm text-gray-400">
                  {format(eventDate, 'EEEE')}
                </span>
              </div>
              {/* Title & Details */}
              <div>
                <h1 className="text-3xl font-bold lg:text-4xl">
                  {form.title ?? 'Event Title'}
                </h1>
                <div className="mt-2 flex flex-col gap-2 text-gray-300 sm:flex-row sm:items-center sm:gap-4">
                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {`${form.startTime ?? 'N/A'} - ${form.endTime ?? 'N/A'}`}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {fullLocation || 'Location not specified'}
                  </span>
                </div>
              </div>
            </div>

            {/* Price, CTA & Social Links */}
            <div className="w-full flex-shrink-0 text-center md:w-auto md:text-right">
              <div className="mb-2 text-3xl font-bold">
                ${eventPrice.toFixed(2)}
              </div>
              <Button height="40px" className="w-full md:w-auto">
                Book Your Ticket
              </Button>
              <div className="mt-4 flex items-center justify-center gap-4 text-gray-400 md:justify-end">
                <Facebook
                  size={20}
                  className="cursor-pointer transition-colors hover:text-white"
                />
                <Linkedin
                  size={20}
                  className="cursor-pointer transition-colors hover:text-white"
                />
                <Twitter
                  size={20}
                  className="cursor-pointer transition-colors hover:text-white"
                />
                <LinkIcon
                  size={20}
                  className="cursor-pointer transition-colors hover:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content & Sidebar */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="mb-4 border-b border-gray-700 pb-2 text-2xl font-bold">
                About this Event
              </h2>
              <h3 className="mt-4 text-lg font-semibold dark:text-gray-200">
                Summary
              </h3>
              <p className="mt-1 dark:text-gray-400">
                {form.summary ?? 'No summary provided.'}
              </p>

              <h3 className="mt-6 text-lg font-semibold dark:text-gray-200">
                Description
              </h3>
              <div
                className="prose prose-invert mt-1 max-w-none prose-p:my-2 dark:text-gray-400"
                dangerouslySetInnerHTML={{
                  __html: form.description ?? '<p>No description provided.</p>',
                }}
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tagsSafe.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-gray-700 px-3 py-1 text-sm font-medium dark:text-gray-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-8">
            <div className="rounded-lg border-2 p-5 dark:bg-[#27272A]">
              <h3 className="mb-4 text-xl font-bold">Collaborators</h3>
              <div className="space-y-4">
                {collaboratorsSafe.map((collab) => (
                  <div
                    key={collab?.id ?? Math.random()}
                    className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-600 text-xl font-bold">
                      {(collab?.name ?? 'U').charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold">
                      {collab?.name ?? 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border-2 p-5 dark:bg-[#27272A]">
              <h3 className="mb-4 text-xl font-bold">Organized by</h3>
              <div className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-gray-600 text-4xl font-bold">
                  {(form.organiser ?? 'O').charAt(0).toUpperCase()}
                </div>
                <p className="text-lg font-bold">
                  {form.organiser ?? 'Organizer Name'}
                </p>
                <div className="mt-4 flex gap-3">
                  <Button variant="secondary" height="35px">
                    Contact
                  </Button>
                  <Button variant="gray" height="35px">
                    Follow
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-8 sm:flex-row">
          <Button
            height="40px"
            variant="gray"
            onClick={back}
            className="w-full sm:w-auto">
            Back
          </Button>
          <div className="flex w-full gap-2 sm:w-auto">
            <Button
              height="40px"
              variant="secondary"
              onClick={() => router.push('/events')}
              className="flex-1 sm:flex-none">
              Save as Draft
            </Button>
            <Button
              height="40px"
              onClick={handlePublish}
              className="flex-1 sm:flex-none">
              Publish Event
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
