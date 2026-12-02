import { Magnet } from './Magnet';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
}

export function LiveProjectButton({ onClick, className = '' }: LiveProjectButtonProps) {
  return (
    <Magnet padding={50} strength={3.5}>
      <button
        type="button"
        onClick={onClick}
        className={`cursor-pointer rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 hover:bg-[#D7E2EA]/10 transition-colors duration-200 ${className}`}
      >
        Live Project
      </button>
    </Magnet>
  );
}
