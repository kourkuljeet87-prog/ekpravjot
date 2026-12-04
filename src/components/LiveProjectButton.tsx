import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  onClick: () => void;
  label?: string;
}

export function LiveProjectButton({
  onClick,
  label = 'View Project',
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}
