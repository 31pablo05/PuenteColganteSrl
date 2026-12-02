import { ICONS, type IconName } from '../../data/icons';

interface Props {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export default function Icon({ name, className = 'size-5', strokeWidth = 1.6 }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
