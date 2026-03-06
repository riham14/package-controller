import { STACKS } from './types.ts';
import { SortInputSchema } from './validation.ts';
import type { SortInput } from './validation.ts';

const MIN_BULKY_VOLUME = 1000000;

// An item is considered heavy if its mass is 20 kg or more.
export const isHeavy = (mass: number): boolean => mass >= 20;

export const exceedsDimensionLimit = (width: number, height: number, length: number): boolean => {
    return width > 150 || height > 150 || length > 150;
};

// An item is considered bulky if its volume exceeds 1,000,000 cubic centimeters or if any of its dimensions exceed 150 cm.
export const isBulky = (width: number, height: number, length: number): boolean => {
    const volume = width * height * length;
    return volume >= MIN_BULKY_VOLUME || exceedsDimensionLimit(width, height, length);
};

export function sort({ width, height, length, mass }: SortInput): typeof STACKS[keyof typeof STACKS] {
  try {
    SortInputSchema.parse({ width, height, length, mass });
  } catch (error) {
    throw {
      message: 'Invalid input: One or more inputs are missing or invalid.',
      details: error
    };
  }

  const isHeavyItem = isHeavy(mass);
  const isBulkyItem = isBulky(width, height, length);

  // Debugging logs to trace logic
  console.log('isHeavyItem:', isHeavyItem, 'isBulkyItem:', isBulkyItem);

  // Determine the stack based on the heaviness and bulkiness of the item

  // If the item is both heavy and bulky, it is rejected. 
  if (isHeavyItem && isBulkyItem) {
    return STACKS.REJECTED;
  }

  // If the item is either heavy or bulky, it is special.
  if (isHeavyItem || isBulkyItem) {
    return STACKS.SPECIAL;
  }

  // Otherwise, it is standard.
  return STACKS.STANDARD;
}