// @/src/components/form/steps/event-info/LocationSection.tsx
'use client';

import React, { useRef } from 'react';
import { useFormContext } from '@/src/context/event-context';
import { CountrySelect, Input, Label, Separator } from '@shared/ui';
import { MapPin } from 'lucide-react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';

interface GooglePlace {
  name?: string;
  address_components?: {
    long_name: string;
    short_name: string;
    types: string[];
  }[];
  geometry?: {
    location: {
      lat: () => number;
      lng: () => number;
    };
  };
}

export default function LocationSection() {
  const { form, setField, setTouched, setError, errors } = useFormContext();

  const autocompleteRef = useRef<any>(null);
  const googleMapsApiKey = 'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s';

  const handleVenueLocationChange = (place: GooglePlace) => {
    if (!place.address_components) {
      return;
    }

    let cityName = '';
    let stateName = '';
    let countryName = '';
    let displayValue = place.name || '';

    place.address_components.forEach((component) => {
      const types = component.types;

      if (types.includes('locality')) {
        cityName = component.long_name;
      }

      if (types.includes('administrative_area_level_1')) {
        stateName = component.long_name;
        displayValue = displayValue + ', ' + component.long_name;
      }

      if (types.includes('country')) {
        countryName = component.long_name;
      }
    });

    setField('venue', cityName);
    setField('city', cityName);
    setField('state', stateName);
    setField('country', countryName);

    if (errors.venue) {
      setError('venue', undefined);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Location</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Assist local individuals in finding your event and provide attendees
            with the event&apos;s location.
          </p>
        </div>

        <div className="mt-1">
          <MapPin size={40} color="gray" />
        </div>
      </div>

      <Separator />

      <div>
        <Label>Venue Location *</Label>

        <ReactGoogleAutocomplete
          ref={autocompleteRef}
          apiKey={googleMapsApiKey}
          onPlaceSelected={(place) =>
            handleVenueLocationChange(place as GooglePlace)
          }
          options={{
            types: ['establishment', 'geocode'],
            fields: ['address_components', 'geometry', 'name'],
          }}
          className="mt-1 flex h-10 w-full rounded-md bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none dark:bg-[#3E4042] dark:text-gray-100 dark:placeholder:text-gray-400"
          placeholder="Enter Venue Location"
          value={form.venue}
          onChange={(e) => {
            setField('venue', e.currentTarget.value);

            if (errors.venue) {
              setError('venue', undefined);
            }
          }}
          onBlur={() => {
            setTouched('venue', true);

            if (!form.venue || form.venue.trim() === '') {
              setError('venue', 'Venue is required');
            } else {
              setError('venue', undefined);
            }
          }}
        />

        {errors.venue ? (
          <span className="mt-1 text-sm text-red-500">{errors.venue}</span>
        ) : null}
      </div>

      <div>
        <Label>Street Address</Label>

        <Input
          className="bg-white dark:bg-[#242526]"
          value={form.street ?? ''}
          onChange={(e) => setField('street', e.target.value)}
          onBlur={() => setTouched('street', true)}
          placeholder="Street address"
        />

        {errors.street ? (
          <span className="mt-1 text-sm text-red-500">{errors.street}</span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <Label>City *</Label>

          <Input
            className="bg-white dark:bg-[#242526]"
            value={form.city ?? ''}
            onChange={(e) => setField('city', e.target.value)}
            onBlur={() => {
              setTouched('city', true);

              if (!form.city || form.city.trim() === '') {
                setError('city', 'City is required');
              } else {
                setError('city', undefined);
              }
            }}
            placeholder="City"
          />

          {errors.city ? (
            <span className="mt-1 text-sm text-red-500">{errors.city}</span>
          ) : null}
        </div>

        <div>
          <Label>State</Label>

          <Input
            className="bg-white dark:bg-[#242526]"
            value={form.state ?? ''}
            onChange={(e) => setField('state', e.target.value)}
            onBlur={() => setTouched('state', true)}
            placeholder="State"
          />

          {errors.state ? (
            <span className="mt-1 text-sm text-red-500">{errors.state}</span>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
        <div>
          <CountrySelect
            value={form.country ?? ''}
            onChange={(val: string) => setField('country', val)}
            triggerClassName="bg-white dark:bg-[#242526]"
            placeholder="Select country"
          />

          {errors.country ? (
            <span className="mt-1 text-sm text-red-500">
              {errors.country}
            </span>
          ) : null}
        </div>

        <div>
          <Label>Zip Code *</Label>

          <Input
            className="bg-white dark:bg-[#242526]"
            value={form.zip ?? ''}
            onChange={(e) => setField('zip', e.target.value)}
            onBlur={() => {
              setTouched('zip', true);

              if (!form.zip || form.zip.trim() === '') {
                setError('zip', 'Zip Code is required');
              } else {
                setError('zip', undefined);
              }
            }}
            placeholder="Postal / ZIP code"
          />

          {errors.zip ? (
            <p className="mt-1 text-sm text-red-500">{errors.zip}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}