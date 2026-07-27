import React, {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useState,
  useCallback,
} from 'react';
import { createPortal } from 'react-dom';
import Flatpickr from 'react-flatpickr';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { TailwindButton } from '../../atoms/TailwindButton/TailwindButton';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { useClickOutside } from '../../../hooks/useClickOutside';

// Extended interfaces for better type safety
interface ExtendedFlatpickrInstance {
  _allowClose?: boolean;
  _positionElement?: HTMLElement;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export const formatDateShort = (date: Date): string => {
  const userLocale = navigator.language || 'en-US';
  return date.toLocaleDateString(userLocale, { day: 'numeric', month: 'short', year: '2-digit' });
};

export interface DateRangePickerRef {
  open: () => void;
  close: () => void;
  flatpickrRef: React.RefObject<flatpickr.Instance | null>;
}

export interface DateRangePickerProps {
  value?: DateRange | null;
  onSelect?: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  buttonClassName?: string;
  showConfirmButton?: boolean;
  confirmText?: string;
  onConfirm?: (range: DateRange | undefined) => void;
  defaultValue?: DateRange;
  hideButton?: boolean;
  positionElement?: HTMLElement | null;
}

const formatDateRange = (dates: Date[] | undefined): string => {
  if (!dates || dates.length === 0) return '';
  if (dates.length === 1) return formatDateShort(dates[0]);
  return `${formatDateShort(dates[0])} - ${formatDateShort(dates[1])}`;
};

const DateRangePicker = forwardRef<DateRangePickerRef, DateRangePickerProps>(
  (
    {
      className,
      value,
      onSelect,
      placeholder = 'Pick a date range',
      disabled = false,
      buttonClassName,
      showConfirmButton = false,
      confirmText = 'Confirm',
      onConfirm,
      defaultValue,
      hideButton = false,
      positionElement,
      ...props
    },
    ref
  ) => {
    const fpInstanceRef = useRef<flatpickr.Instance | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const calendarRef = useRef<HTMLDivElement | null>(null);
    const originalCloseRef = useRef<(() => void) | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    // initial range fallback
    const initialRange = React.useMemo(() => {
      if (defaultValue) return [defaultValue.from, defaultValue.to];
      const now = new Date();
      now.setHours(0, 0, 0, 0); // Set to start of today
      return [now, new Date(now)]; // Both from and to are today
    }, [defaultValue]);

    const [selectedDates, setSelectedDates] = useState<Date[]>(
      defaultValue ? [defaultValue.from, defaultValue.to] : (initialRange as Date[])
    );
    const [displayValue, setDisplayValue] = useState<string>(() =>
      defaultValue
        ? formatDateRange([defaultValue.from, defaultValue.to])
        : formatDateRange(initialRange)
    );

    const [mountFP, setMountFP] = useState<boolean>(!!positionElement);
    useEffect(() => {
      if (positionElement) {
        setMountFP(true);
        return;
      }
      if (buttonRef.current) setMountFP(true);
    }, [positionElement]);

    // Use useClickOutside hook to handle outside clicks
    // Pass refs even if `.current` is null now — the hook should check .current on events.
    useClickOutside([buttonRef, calendarRef] as React.RefObject<HTMLElement>[], {
      open: isOpen,
      onClose: () => {
        const inst = fpInstanceRef.current;
        if (!inst) {
          setIsOpen(false); // still sync state if instance isn't ready
          return;
        }

        if (showConfirmButton) {
          const extendedInstance = inst as flatpickr.Instance & ExtendedFlatpickrInstance;
          extendedInstance._allowClose = true;
        }

        setIsOpen(false);
        inst.close();
      },
    });

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      open: () => {
        // ensure allowClose is false when opening (so selection doesn't close)
        if (fpInstanceRef.current && showConfirmButton) {
          const extendedInstance = fpInstanceRef.current as flatpickr.Instance &
            ExtendedFlatpickrInstance;
          extendedInstance._allowClose = false;
        }
        setIsOpen(true);
        fpInstanceRef.current?.open();
      },
      close: () => {
        const instance = fpInstanceRef.current;
        if (!instance) return;
        if (showConfirmButton) {
          // allow closing externally
          const extendedInstance = instance as flatpickr.Instance & ExtendedFlatpickrInstance;
          extendedInstance._allowClose = true;
        }
        setIsOpen(false);
        instance.close();
      },
      flatpickrRef: fpInstanceRef,
    }));

    // Keep controlled `value` in sync (but DO NOT pass value prop to Flatpickr — use setDate on instance)
    useEffect(() => {
      if (!value || !fpInstanceRef.current) return;
      const inst = fpInstanceRef.current;
      inst.setDate([value.from, value.to], false);
      setSelectedDates([value.from, value.to]);
      setDisplayValue(formatDateRange([value.from, value.to]));
    }, [value]);

    // flatpickr options (no defaultDate via React-controlled state)
    const options: flatpickr.Options.Options = React.useMemo(
      () => ({
        mode: 'range',
        dateFormat: 'M d, Y',
        showMonths: 2,
        closeOnSelect: false, // we handle close manually
        clickOpens: false, // we open via the button
        allowInput: false,
        // appendTo will be set in onReady to positionElement or body
      }),
      []
    );

    // onChange handler (we don't pass `value` prop to Flatpickr)
    const handleChange = useCallback(
      (dates: Date[]) => {
        setSelectedDates([...dates]);
        setDisplayValue(formatDateRange(dates));

        if (dates.length === 2) {
          const range = { from: dates[0], to: dates[1] };

          if (showConfirmButton) {
            // wait for user to click Confirm -> do not call onSelect or close
            return;
          } else {
            onSelect?.(range);
            // small delay so selection is visible briefly
            setTimeout(() => {
              setIsOpen(false);
              fpInstanceRef.current?.close();
            }, 100);
          }
        } else if (dates.length === 1) {
          // keep open while picking second date
          return;
        } else if (dates.length === 0) {
          onSelect?.(undefined);
        }
      },
      [onSelect, showConfirmButton]
    );

    // onReady: store instance, anchor, setup confirm button override if needed
    const onReady = useCallback(
      (_selectedDates: Date[], _str: string, instance: flatpickr.Instance) => {
        fpInstanceRef.current = instance;

        // anchor / appendTo logic
        const anchor = positionElement ?? buttonRef.current ?? undefined;
        try {
          if (anchor) {
            instance.config.positionElement = anchor;
            const extendedInstance = instance as flatpickr.Instance & ExtendedFlatpickrInstance;
            extendedInstance._positionElement = anchor;
            instance.config.appendTo = anchor;
          } else {
            // fallback: append to body for stable sizing/positioning
            instance.config.appendTo = document.body;
          }
        } catch {
          // ignore if assignment fails in some environments
        }

        // Store calendar ref for useClickOutside
        if (instance.calendarContainer) {
          calendarRef.current = instance.calendarContainer as HTMLDivElement;
        }

        // ensure instance shows initial/default range (only once)
        if (defaultValue) {
          instance.setDate([defaultValue.from, defaultValue.to], false);
          setSelectedDates([defaultValue.from, defaultValue.to]);
          setDisplayValue(formatDateRange([defaultValue.from, defaultValue.to]));
        } else if (!_selectedDates || _selectedDates.length === 0) {
          instance.setDate(initialRange as Date[], false);
        }

        // Override close() when confirm button is requested
        if (showConfirmButton) {
          // store original close so we can restore later
          originalCloseRef.current = instance.close.bind(instance);
          const extendedInstance = instance as flatpickr.Instance & ExtendedFlatpickrInstance;
          extendedInstance._allowClose = false;
          instance.close = () => {
            if (extendedInstance._allowClose) {
              setIsOpen(false);
              return (originalCloseRef.current as () => void)();
            }
            // block close
            return false;
          };
        }
      },
      [defaultValue, initialRange, showConfirmButton, positionElement]
    );

    // Cleanup on unmount: restore close
    useEffect(() => {
      return () => {
        const inst = fpInstanceRef.current;
        if (inst && originalCloseRef.current) {
          try {
            inst.close = originalCloseRef.current;
          } catch {
            // Ignore restoration errors
          }
        }
        fpInstanceRef.current = null;
        originalCloseRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Confirm button click handler
    const handleConfirm = useCallback(() => {
      const sel = fpInstanceRef.current?.selectedDates ?? selectedDates;
      if (sel && sel.length === 2) {
        const range = { from: sel[0], to: sel[1] };
        onConfirm?.(range);
        onSelect?.(range);
      } else if (!sel || sel.length === 0) {
        onConfirm?.(undefined);
        onSelect?.(undefined);
      }
      // allow closing and close
      const inst = fpInstanceRef.current;
      if (inst) {
        const extendedInstance = inst as flatpickr.Instance & ExtendedFlatpickrInstance;
        extendedInstance._allowClose = true;
        setIsOpen(false);
        inst.close();
      }
    }, [selectedDates, onConfirm, onSelect]);

    return (
      <div className={cn('relative grid gap-sm', className)} {...props}>
        {mountFP && (
          <div style={{ display: 'none' }}>
            <Flatpickr
              // IMPORTANT: do NOT pass `value={selectedDates}` to avoid react re-sync closing the calendar
              options={options}
              onChange={handleChange}
              onReady={onReady}
            />
          </div>
        )}

        {!hideButton && (
          <TailwindButton
            ref={buttonRef}
            type="button"
            variant="outline"
            className={cn(
              'min-w-[280px] max-w-[320px] justify-start text-left font-normal bg-[var(--color-surface-surface)]',
              !displayValue && 'text-[var(--color-text-secondary)]',
              displayValue && 'text-[var(--color-text-primary)]',
              buttonClassName
            )}
            disabled={disabled}
            onClick={() => {
              if (!mountFP && buttonRef.current) setMountFP(true);
              if (!disabled) {
                // ensure FP won't auto-close when opening
                if (fpInstanceRef.current && showConfirmButton) {
                  const extendedInstance = fpInstanceRef.current as flatpickr.Instance &
                    ExtendedFlatpickrInstance;
                  extendedInstance._allowClose = false;
                }
                setIsOpen(true);
                fpInstanceRef.current?.open();
              }
            }}
          >
            <CalendarIcon className="mr-sm h-md w-md" />
            {displayValue || <span>{placeholder}</span>}
          </TailwindButton>
        )}

        {/* Confirm button portal */}
        {showConfirmButton && isOpen && calendarRef.current && (
          <>
            {createPortal(
              <div className="flatpickr-confirm-container">
                <button
                  type="button"
                  className="flatpickr-confirm-btn"
                  onClick={handleConfirm}
                  disabled={selectedDates.length !== 2}
                >
                  {confirmText}
                </button>
              </div>,
              calendarRef.current
            )}
          </>
        )}
      </div>
    );
  }
);

DateRangePicker.displayName = 'DateRangePicker';
export { DateRangePicker };
