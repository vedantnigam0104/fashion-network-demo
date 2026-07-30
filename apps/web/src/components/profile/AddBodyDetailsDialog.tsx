'use client';

import {
  Button,
  Chip,
  CUP_OPTIONS,
  DRESS_OPTIONS,
  JACKET_OPTIONS,
  SHOES_OPTIONS,
} from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Label } from '@shared/ui/Label/Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/Select/Select';
import { ChevronDown, Eye } from 'lucide-react';
import React, { useEffect, useState } from 'react';

export interface BodyValues {
  // Metric
  height_cm?: number | '';
  weight_kg?: number | '';
  chest_cm?: number | ''; // Changed from bust_cm to match API
  waist_cm?: number | '';
  hips_cm?: number | '';
  neck_cm?: number | '';
  inseam_cm?: number | '';
  sleeve_cm?: number | '';
  biceps_cm?: number | '';

  // US (feet/inch + lb)
  height_ft?: number | '';
  height_in?: number | '';
  weight_lb?: number | '';
  chest_in?: number | ''; // Changed from bust_in to match API
  waist_in?: number | '';
  hips_in?: number | '';
  neck_in?: number | '';
  inseam_in?: number | '';
  sleeve_in?: number | '';
  biceps_in?: number | '';

  // selects
  shoes?: string;
  cup?: string;
  dress?: string;
  jacket?: string;

  // settings
  measurementUnit?: string; // "0" for metric, "1" for US
  visibility?: 'private' | 'public';
  pinToRamp?: boolean;
}

const DEFAULT_INITIAL: BodyValues = {
  height_cm: '',
  weight_kg: '',
  chest_cm: '', // Changed from bust_cm
  waist_cm: '',
  hips_cm: '',
  neck_cm: '',
  inseam_cm: '',
  sleeve_cm: '',
  biceps_cm: '',

  height_ft: '',
  height_in: '',
  weight_lb: '',
  chest_in: '', // Changed from bust_in
  waist_in: '',
  hips_in: '',
  neck_in: '',
  inseam_in: '',
  sleeve_in: '',
  biceps_in: '',

  shoes: '',
  cup: '',
  dress: '',
  jacket: '',
  measurementUnit: '1', // Default to US
  visibility: 'private',
  pinToRamp: false,
};

// Remove these placeholders since we're now using constants from look-ups
// const SHOES_OPTIONS = ['Select', '6', '7', '8', '9', '10', '11'];
// const CUP_OPTIONS = ['Select', 'A', 'B', 'C', 'D', 'DD'];
// const DRESS_OPTIONS = ['Select', 'XS', 'S', 'M', 'L', 'XL'];
// const JACKET_OPTIONS = ['Select', '32', '34', '36', '38', '40'];

interface AddBodyDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: BodyValues) => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<BodyValues>;
}

const AddBodyDetailsDialog: React.FC<AddBodyDetailsDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
  initialValues,
}) => {
  const [values, setValues] = useState<BodyValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });

  // unitMode: 'metric' => kg/cm, 'us' => lb/ft-in
  const [unitMode, setUnitMode] = useState<'metric' | 'us'>(() => {
    // Initialize based on measurementUnit from initial values
    const measurementUnit = initialValues?.measurementUnit || '1';
    return measurementUnit === '0' ? 'metric' : 'us';
  });

  useEffect(() => {
    if (isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
    }
  }, [isOpen, initialValues]);

  const handleChange = (
    field: keyof BodyValues,
    value: string | number | boolean,
  ) => {
    setValues((p) => ({ ...p, [field]: value }));
  };

  const handleNumberChange =
    (field: keyof BodyValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      // allow empty or numeric
      const parsed = raw === '' ? '' : Number(raw);
      handleChange(field, parsed);
    };

  // Unit conversion functions
  const convertToMetric = (values: BodyValues): Partial<BodyValues> => {
    const conversions: Partial<BodyValues> = {};

    // Weight: lbs to kg
    if (values.weight_lb && typeof values.weight_lb === 'number') {
      conversions.weight_kg =
        Math.round(values.weight_lb * 0.453592 * 100) / 100;
    }

    // Height: ft+in to cm
    if (values.height_ft && typeof values.height_ft === 'number') {
      const totalInches =
        values.height_ft * 12 +
        (typeof values.height_in === 'number' ? values.height_in : 0);
      conversions.height_cm = Math.round(totalInches * 2.54 * 100) / 100;
    }

    // Measurements: inches to cm
    const inchesToCm = (inches: number | '') =>
      typeof inches === 'number' ? Math.round(inches * 2.54 * 100) / 100 : '';

    if (values.chest_in) {
      conversions.chest_cm = inchesToCm(values.chest_in);
    }
    if (values.waist_in) {
      conversions.waist_cm = inchesToCm(values.waist_in);
    }
    if (values.hips_in) {
      conversions.hips_cm = inchesToCm(values.hips_in);
    }
    if (values.neck_in) {
      conversions.neck_cm = inchesToCm(values.neck_in);
    }
    if (values.inseam_in) {
      conversions.inseam_cm = inchesToCm(values.inseam_in);
    }
    if (values.sleeve_in) {
      conversions.sleeve_cm = inchesToCm(values.sleeve_in);
    }
    if (values.biceps_in) {
      conversions.biceps_cm = inchesToCm(values.biceps_in);
    }

    return conversions;
  };

  const convertToUS = (values: BodyValues): Partial<BodyValues> => {
    const conversions: Partial<BodyValues> = {};

    // Weight: kg to lbs
    if (values.weight_kg && typeof values.weight_kg === 'number') {
      conversions.weight_lb =
        Math.round(values.weight_kg * 2.20462 * 100) / 100;
    }

    // Height: cm to ft+in
    if (values.height_cm && typeof values.height_cm === 'number') {
      const totalInches = values.height_cm / 2.54;
      conversions.height_ft = Math.floor(totalInches / 12);
      conversions.height_in = Math.round((totalInches % 12) * 100) / 100;
    }

    // Measurements: cm to inches
    const cmToInches = (cm: number | '') =>
      typeof cm === 'number' ? Math.round((cm / 2.54) * 100) / 100 : '';

    if (values.chest_cm) {
      conversions.chest_in = cmToInches(values.chest_cm);
    }
    if (values.waist_cm) {
      conversions.waist_in = cmToInches(values.waist_cm);
    }
    if (values.hips_cm) {
      conversions.hips_in = cmToInches(values.hips_cm);
    }
    if (values.neck_cm) {
      conversions.neck_in = cmToInches(values.neck_cm);
    }
    if (values.inseam_cm) {
      conversions.inseam_in = cmToInches(values.inseam_cm);
    }
    if (values.sleeve_cm) {
      conversions.sleeve_in = cmToInches(values.sleeve_cm);
    }
    if (values.biceps_cm) {
      conversions.biceps_in = cmToInches(values.biceps_cm);
    }

    return conversions;
  };

  const handleUnitModeChange = (newMode: 'metric' | 'us') => {
    if (newMode === unitMode) {
      return;
    } // No change needed

    setUnitMode(newMode);

    // Convert existing values to the new unit system
    let conversions: Partial<BodyValues> = {};

    if (newMode === 'metric') {
      conversions = convertToMetric(values);
    } else {
      conversions = convertToUS(values);
    }

    // Apply conversions to current values
    setValues((prev) => ({
      ...prev,
      ...conversions,
    }));
  };

  const handleSubmit = async () => {
    if (isLoading) {
      return;
    }
    // Update measurementUnit based on current unitMode
    const updatedValues = {
      ...values,
      measurementUnit: unitMode === 'metric' ? '0' : '1',
    };
    await onSave(updatedValues);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white p-0 dark:bg-neutral-800 sm:max-w-[640px] md:max-w-[900px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          {/* Mobile Layout: Stacked */}
          <div className="flex flex-col gap-3 sm:hidden">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100">
              Add Body Details
            </DialogTitle>
            <div className="flex items-center justify-center gap-2">
              <Chip
                size="sm"
                onClick={() => handleUnitModeChange('metric')}
                className={`rounded-[40px] px-3 py-1.5 text-xs font-medium transition-all hover:cursor-pointer ${
                  unitMode === 'metric'
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-neutral-800 dark:text-neutral-100'
                    : 'text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}>
                Metric (kg/cm)
              </Chip>

              <Chip
                size="sm"
                onClick={() => handleUnitModeChange('us')}
                className={`rounded-[40px] px-3 py-1.5 text-xs font-medium transition-all hover:cursor-pointer ${
                  unitMode === 'us'
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-neutral-800 dark:text-neutral-100'
                    : 'text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}>
                US (lb/in)
              </Chip>
            </div>
          </div>

          {/* Desktop Layout: Centered */}
          <div className="hidden items-center justify-between sm:flex">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              Add Body Details
            </DialogTitle>

            <div className="absolute left-1/2 -translate-x-1/2 transform">
              <div className="flex items-center justify-center gap-2">
                <Chip
                  size="sm"
                  onClick={() => handleUnitModeChange('metric')}
                  className={`rounded-[40px] px-5 py-1.5 text-sm font-medium transition-all hover:cursor-pointer ${
                    unitMode === 'metric'
                      ? 'bg-white text-gray-900 shadow-sm dark:bg-neutral-800 dark:text-neutral-100'
                      : 'text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}>
                  Metric (kg/cm)
                </Chip>

                <Chip
                  size="sm"
                  onClick={() => handleUnitModeChange('us')}
                  className={`rounded-[40px] px-5 py-1.5 text-sm font-medium transition-all hover:cursor-pointer ${
                    unitMode === 'us'
                      ? 'bg-white text-gray-900 shadow-sm dark:bg-neutral-800 dark:text-neutral-100'
                      : 'text-gray-600 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}>
                  US (lb/in)
                </Chip>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
          {/* Grid responsive: mobile 1 col, sm 2 cols, lg 4 cols-ish */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {/* Height */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Height (cms)' : 'Height (feet-inch)'}
              </Label>

              {unitMode === 'metric' ? (
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={values.height_cm ?? ''}
                  onChange={handleNumberChange('height_cm')}
                  className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                  placeholder="0"
                />
              ) : (
                <div className="flex gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={values.height_ft ?? ''}
                    onChange={handleNumberChange('height_ft')}
                    className="h-10 w-1/2 rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                    placeholder="0"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={values.height_in ?? ''}
                    onChange={handleNumberChange('height_in')}
                    className="h-10 w-1/2 rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                    placeholder="0"
                  />
                </div>
              )}
            </div>

            {/* Weight */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Weight (kg)' : 'Weight (lb)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.weight_kg ?? '')
                    : (values.weight_lb ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('weight_kg')
                    : handleNumberChange('weight_lb')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Chest / Bust */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric'
                  ? 'Chest/Bust (cms)'
                  : 'Chest/Bust (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.chest_cm ?? '')
                    : (values.chest_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('chest_cm')
                    : handleNumberChange('chest_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Waist */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Waist (cms)' : 'Waist (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.waist_cm ?? '')
                    : (values.waist_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('waist_cm')
                    : handleNumberChange('waist_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Hips */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Hips (cms)' : 'Hips (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.hips_cm ?? '')
                    : (values.hips_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('hips_cm')
                    : handleNumberChange('hips_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Neck/Collar */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric'
                  ? 'Neck/Collar (cms)'
                  : 'Neck/Collar (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.neck_cm ?? '')
                    : (values.neck_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('neck_cm')
                    : handleNumberChange('neck_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Inseam */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Inseam (cms)' : 'Inseam (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.inseam_cm ?? '')
                    : (values.inseam_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('inseam_cm')
                    : handleNumberChange('inseam_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Sleeve */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Sleeve (cms)' : 'Sleeve (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.sleeve_cm ?? '')
                    : (values.sleeve_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('sleeve_cm')
                    : handleNumberChange('sleeve_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Biceps */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                {unitMode === 'metric' ? 'Biceps (cms)' : 'Biceps (inch)'}
              </Label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={
                  unitMode === 'metric'
                    ? (values.biceps_cm ?? '')
                    : (values.biceps_in ?? '')
                }
                onChange={
                  unitMode === 'metric'
                    ? handleNumberChange('biceps_cm')
                    : handleNumberChange('biceps_in')
                }
                className="h-10 w-full rounded-md bg-gray-100 px-3 text-sm placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100"
                placeholder="0"
              />
            </div>

            {/* Shoes (Select) */}
            <div className="space-y-2 sm:col-span-1 lg:col-span-1">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Shoes
              </Label>
              <Select
                value={values.shoes || 'placeholder'}
                onValueChange={(v) =>
                  handleChange('shoes', v === 'placeholder' ? '' : v)
                }
                disabled={isLoading}>
                <SelectTrigger
                  className="flex h-10 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                  aria-label="Shoes">
                  <SelectValue placeholder="Select" />
                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectItem value="placeholder">Select</SelectItem>
                  {SHOES_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Cup (Select) */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Cup
              </Label>
              <Select
                value={values.cup || 'placeholder'}
                onValueChange={(v) =>
                  handleChange('cup', v === 'placeholder' ? '' : v)
                }
                disabled={isLoading}>
                <SelectTrigger
                  className="flex h-10 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                  aria-label="Cup">
                  <SelectValue placeholder="Select" />
                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectItem value="placeholder">Select</SelectItem>
                  {CUP_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Dress (Select) */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Dress
              </Label>
              <Select
                value={values.dress || 'placeholder'}
                onValueChange={(v) =>
                  handleChange('dress', v === 'placeholder' ? '' : v)
                }
                disabled={isLoading}>
                <SelectTrigger
                  className="flex h-10 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                  aria-label="Dress">
                  <SelectValue placeholder="Select" />
                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectItem value="placeholder">Select</SelectItem>
                  {DRESS_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Jacket (Select) */}
            <div className="space-y-2 sm:col-span-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Jacket
              </Label>
              <Select
                value={values.jacket || 'placeholder'}
                onValueChange={(v) =>
                  handleChange('jacket', v === 'placeholder' ? '' : v)
                }
                disabled={isLoading}>
                <SelectTrigger
                  className="flex h-10 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                  aria-label="Jacket">
                  <SelectValue placeholder="Select" />
                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectItem value="placeholder">Select</SelectItem>
                  {JACKET_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-full gap-3 sm:w-auto">
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                variant="black"
                size="sm"
                className="h-10 min-w-[110px] leading-[36px] sm:h-auto">
                {isLoading ? 'Saving...' : 'Save'}
              </Button>

              <Button
                variant="secondary"
                onClick={onClose}
                disabled={isLoading}
                size="sm"
                className="h-10 min-w-[110px] leading-[36px] sm:h-auto">
                Cancel
              </Button>
            </div>

            <div className="mt-2 flex items-center gap-3 sm:mt-0">
              <div className="flex items-center gap-2">
                <Select
                  value={values.visibility}
                  onValueChange={(v) =>
                    handleChange('visibility', v as 'private' | 'public')
                  }
                  disabled={isLoading}>
                  <SelectTrigger className="h-9 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-neutral-500" />
                      <SelectValue placeholder="Private" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddBodyDetailsDialog;
