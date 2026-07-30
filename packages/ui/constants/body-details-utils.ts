// Body Details utilities for extracting constants from look-ups
import { lookUps } from './look-ups';

interface LookUpItem {
  id: number;
  name: string;
  imgPath: string | null;
  descr: string | null;
  lookUps?: LookUpItem[] | null;
}

// Find a specific lookup group by name
function findLookUpGroup(name: string): LookUpItem | undefined {
  return lookUps.find((item) => item.name === name);
}

// Extract options from a lookup group
function extractOptions(groupName: string): string[] {
  const group = findLookUpGroup(groupName);
  if (!group?.lookUps) return [];

  return group.lookUps
    .map((item) => item.name)
    .sort((a, b) => {
      // For numeric values, sort numerically
      const aNum = parseFloat(a);
      const bNum = parseFloat(b);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return aNum - bNum;
      }
      // For non-numeric values, sort alphabetically
      return a.localeCompare(b);
    });
}

// Get ID for a specific option in a group
function getOptionId(
  groupName: string,
  optionName: string,
): number | undefined {
  const group = findLookUpGroup(groupName);
  if (!group?.lookUps) return undefined;

  const option = group.lookUps.find((item) => item.name === optionName);
  return option?.id;
}

// Get name for a specific ID in a group
function getOptionName(groupName: string, optionId: number): string {
  const group = findLookUpGroup(groupName);
  if (!group?.lookUps) return '';

  const option = group.lookUps.find((item) => item.id === optionId);
  return option?.name || '';
}

// Export specific constants for body details
export const BodyDetailsUtils = {
  // Shoes
  getShoesOptions: () => extractOptions('SHOES'),
  getShoesId: (name: string) => getOptionId('SHOES', name),
  getShoesName: (id: number) => getOptionName('SHOES', id),

  // Cup
  getCupOptions: () => extractOptions('CUP'),
  getCupId: (name: string) => getOptionId('CUP', name),
  getCupName: (id: number) => getOptionName('CUP', id),

  // Dress
  getDressOptions: () => extractOptions('DRESS'),
  getDressId: (name: string) => getOptionId('DRESS', name),
  getDressName: (id: number) => getOptionName('DRESS', id),

  // Jacket
  getJacketOptions: () => extractOptions('JACKET'),
  getJacketId: (name: string) => getOptionId('JACKET', name),
  getJacketName: (id: number) => getOptionName('JACKET', id),
};

// Export the constants directly for easier usage
export const SHOES_OPTIONS = BodyDetailsUtils.getShoesOptions();
export const CUP_OPTIONS = BodyDetailsUtils.getCupOptions();
export const DRESS_OPTIONS = BodyDetailsUtils.getDressOptions();
export const JACKET_OPTIONS = BodyDetailsUtils.getJacketOptions();
