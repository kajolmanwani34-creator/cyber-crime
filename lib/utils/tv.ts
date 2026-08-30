import { createTV, type VariantProps } from 'tailwind-variants';
import { twMergeConfig } from './cn';

/**
 * `tailwind-variants` wired to our extended merge config, so variant classes
 * and call-site `className` overrides resolve against the same rules.
 */
export const tv = createTV({ twMergeConfig });

export type { VariantProps };
