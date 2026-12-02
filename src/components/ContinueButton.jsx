import { forwardRef } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable minimal golden-bordered action button for scene progression.
 */
const ContinueButton = forwardRef(function ContinueButton(
  {
    label = 'Continue',
    onClick,
    disabled = false,
    showArrow = true,
    className = '',
    ariaLabel,
  },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
      className={`cinematic-action-btn group ${className}`}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </button>
  );
});

export default ContinueButton;
