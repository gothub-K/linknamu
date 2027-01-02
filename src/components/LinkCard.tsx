type LinkCardProps = {
  label: string;
  url: string;
  clickCount: number;
  onClick?: () => void;
};

export default function LinkCard({
  label,
  url,
  clickCount,
  onClick,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-4 font-medium text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <span>{label}</span>
      <span className="absolute right-5 text-xs font-normal text-zinc-400 dark:text-zinc-500">
        {clickCount}회
      </span>
    </a>
  );
}
