import type { ButtonProps, ButtonSize, ButtonVariant } from '@/types';

export type { ButtonProps, ButtonSize, ButtonVariant };

const BASE_BUTTON_CLASSES =
  'group inline-flex shrink-0 items-center justify-center rounded-full text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline:
    'border-2 border-border bg-background text-foreground hover:bg-accent/20 hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: 'h-9 gap-2 px-4',
  icon: 'h-9 w-9',
};

export const ARROW_MOTION = {
  upRight:
    'shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
  right: 'shrink-0 transition-transform duration-200 group-hover:translate-x-0.5',
  left: 'shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5',
  up: 'shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5',
} as const;

export function buttonClassName({
  variant = 'primary',
  size = 'default',
  className = '',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return `${BASE_BUTTON_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();
}

export function Button({
  variant = 'primary',
  size = 'default',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClassName({ variant, size, className })} {...props} />
  );
}
