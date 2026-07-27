import React from 'react';

interface UseClickOutsideOptions {
  open: boolean;
  onClose: () => void;
  /** Optional refs to ignore when detecting outside clicks */
  ignoreRefs?: React.RefObject<HTMLElement>[];
}

export const useClickOutside = (
  ref: React.RefObject<HTMLElement> | React.RefObject<HTMLElement>[],
  { open, onClose }: UseClickOutsideOptions
) => {
  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Handle single ref
      if (!Array.isArray(ref)) {
        if (ref.current && !ref.current.contains(target)) {
          onClose();
        }
        return;
      }

      // Handle multiple refs - only close if click is outside ALL refs
      const clickedInsideAnyRef = ref.some((r) => r.current && r.current.contains(target));

      if (!clickedInsideAnyRef) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, onClose, ref]);
};
