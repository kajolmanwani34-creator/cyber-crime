import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Our typography tokens live under the `text-*` namespace, which collides with
 * Tailwind's text-colour namespace. Registering them as a font-size group lets
 * `cn('text-label-sm', 'text-paragraph-xs')` resolve to the last size while
 * leaving `text-text-sub-600` (a colour) untouched.
 */
const TYPOGRAPHY = [
  'title-h1', 'title-h2', 'title-h3', 'title-h4', 'title-h5', 'title-h6',
  'label-xl', 'label-lg', 'label-md', 'label-sm', 'label-xs', 'label-2xs',
  'paragraph-xl', 'paragraph-lg', 'paragraph-md', 'paragraph-sm', 'paragraph-xs',
  'subheading-md', 'subheading-sm', 'subheading-xs', 'subheading-2xs',
  'doc-label', 'doc-paragraph',
];

/** Shared by `cn` and by `tailwind-variants`, so both resolve conflicts alike. */
export const twMergeConfig = {
  extend: {
    classGroups: {
      'font-size': [{ text: TYPOGRAPHY }],
    },
  },
};

export const twMerge = extendTailwindMerge(twMergeConfig);

/** Merge class names, with later Tailwind utilities winning conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
