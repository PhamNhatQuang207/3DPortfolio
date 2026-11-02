export default function LiveProjectButton({ href = '#', name }: { href?: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${name} live site (opens in a new tab)`}
      className="inline-block whitespace-nowrap rounded-full border-2 border-eggshell/80 px-7 py-3 sm:px-9 sm:py-3.5 text-sm sm:text-base font-medium text-eggshell transition-colors duration-200 hover:bg-eggshell/10 active:bg-eggshell/20 cursor-pointer"
    >
      Open live site
    </a>
  );
}
