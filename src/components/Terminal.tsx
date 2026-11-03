import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { ABOUT, CONTACT, PROJECTS, SERVICES } from '../content';

type Entry = { id: number; command?: string; output: ReactNode };

const FILES: Record<string, string> = {
  'about.txt': ABOUT,
  'services.txt': SERVICES.map((s) => `${s.name}\n  ${s.desc}`).join('\n\n'),
};
const SECTIONS = ['about', 'services', 'projects', 'contact'];
const HELP: [string, string][] = [
  ['whoami', 'who built this site'],
  ['ls [projects]', 'list files, or my projects'],
  ['cat <file>', 'read a file, e.g. cat about.txt'],
  ['open <project>', 'open a project’s live site'],
  ['cd <section>', 'jump to about, services, projects or contact'],
  ['contact', 'email and social links'],
  ['clear', 'clear the screen'],
  ['exit', 'close the terminal (or press Esc)'],
];
// What Tab can complete after each command
const COMPLETIONS: Record<string, string[]> = {
  '': HELP.map(([c]) => c.split(' ')[0]),
  ls: ['projects'],
  cat: Object.keys(FILES),
  open: PROJECTS.map((p) => p.slug),
  cd: SECTIONS,
};

const WELCOME: Entry = {
  id: 0,
  output: (
    <>
      <span lang="vi">Xin chào</span>. Type <Cmd>help</Cmd> to see what you can do here.
    </>
  ),
};

function Cmd({ children }: { children: ReactNode }) {
  return <span className="text-gold">{children}</span>;
}

function Link({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className="underline decoration-gold underline-offset-4 hover:text-gold"
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  );
}

function isEditable(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
}

/**
 * Hidden terminal: press ` anywhere (or use the footer button) to explore the portfolio by command.
 * Rendered as a modal <dialog>, which brings focus trapping, Esc-to-close and focus return for free.
 */
export default function Terminal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const [entries, setEntries] = useState<Entry[]>([WELCOME]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyAt, setHistoryAt] = useState<number | null>(null);

  const open = () => {
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== '`' || e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target) || dialogRef.current?.open) return;
      e.preventDefault();
      open();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [entries]);

  const run = (line: string): ReactNode => {
    const [name = '', ...args] = line.trim().split(/\s+/);
    const arg = args[0]?.toLowerCase();

    switch (name.toLowerCase()) {
      case '':
        return null;
      case 'help':
        return (
          <dl className="grid grid-cols-[auto_1fr] gap-x-6">
            {HELP.map(([cmd, desc]) => (
              <div key={cmd} className="contents">
                <dt><Cmd>{cmd}</Cmd></dt>
                <dd className="text-eggshell/70">{desc}</dd>
              </div>
            ))}
          </dl>
        );
      case 'whoami':
        return 'Pham Nhat Quang, a software engineer who builds reliable, well-crafted web apps with Angular, React, ASP.NET and Node.js.';
      case 'ls':
        if (!arg) return <>about.txt  services.txt  <Cmd>projects/</Cmd></>;
        if (arg === 'projects' || arg === 'projects/') {
          return PROJECTS.map((p) => (
            <div key={p.slug}>
              <Cmd>{p.slug}</Cmd> <span className="text-eggshell/70">{p.name}</span>
            </div>
          ));
        }
        return `ls: no such directory: ${args[0]}`;
      case 'cat':
        if (!arg) return 'cat: name a file to read, e.g. cat about.txt';
        return FILES[arg] ?? `cat: no such file: ${args[0]}. Try ls to see the files.`;
      case 'open': {
        const project = PROJECTS.find((p) => p.slug === arg);
        if (!project) {
          return (
            <>
              {arg ? `open: no project called ${args[0]}. ` : 'open: name a project. '}
              Try <Cmd>open {PROJECTS[0].slug}</Cmd>, or <Cmd>ls projects</Cmd> for the list.
            </>
          );
        }
        window.open(project.href, '_blank', 'noopener,noreferrer');
        return <>Opening <Link href={project.href}>{project.name}</Link> in a new tab.</>;
      }
      case 'cd': {
        const top = !arg || ['~', '/', '..'].includes(arg);
        const target = top ? document.body : document.getElementById(arg);
        if (!target || (!top && !SECTIONS.includes(arg))) {
          return `cd: no such section: ${args[0]}. Sections: ${SECTIONS.join(', ')}`;
        }
        close();
        // Wait a frame so the dialog's focus return doesn't fight the scroll
        requestAnimationFrame(() => (top ? window.scrollTo({ top: 0 }) : target.scrollIntoView()));
        return null;
      }
      case 'contact':
        return (
          <dl className="grid grid-cols-[auto_1fr] gap-x-6">
            {[
              ['email', `mailto:${CONTACT.email}`, CONTACT.email],
              ['github', CONTACT.github, CONTACT.github.replace('https://', '')],
              ['linkedin', CONTACT.linkedin, CONTACT.linkedin.replace('https://www.', '')],
            ].map(([label, href, text]) => (
              <div key={label} className="contents">
                <dt className="text-eggshell/70">{label}</dt>
                <dd><Link href={href}>{text}</Link></dd>
              </div>
            ))}
          </dl>
        );
      case 'sudo':
        return 'Nice try. This portfolio is read-only.';
      case 'xinchao':
      case 'hello':
        return <><span lang="vi">Xin chào</span>! Nice to meet you. Type <Cmd>contact</Cmd> to say hello properly.</>;
      case 'clear':
        setEntries([]);
        return undefined;
      case 'exit':
        close();
        return null;
      default:
        return <>command not found: {name}. Type <Cmd>help</Cmd> to see the commands.</>;
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const command = value;
    setValue('');
    setHistoryAt(null);
    if (command.trim()) setHistory((h) => [...h, command]);
    const output = run(command);
    // undefined means the command already replaced the log (clear)
    if (output !== undefined) setEntries((list) => [...list, { id: nextId.current++, command, output }]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (!history.length) return;
      e.preventDefault();
      const from = historyAt ?? history.length;
      const at = e.key === 'ArrowUp' ? Math.max(0, from - 1) : from + 1;
      if (at >= history.length) {
        setHistoryAt(null);
        setValue('');
      } else {
        setHistoryAt(at);
        setValue(history[at]);
      }
    } else if (e.key === 'Tab') {
      const parts = value.trimStart().split(/\s+/);
      const options = COMPLETIONS[parts.length > 1 ? parts[0].toLowerCase() : ''] ?? [];
      const last = parts[parts.length - 1].toLowerCase();
      const matches = options.filter((o) => o.startsWith(last));
      if (!value.trim() || !matches.length) return; // let Tab move focus as usual
      e.preventDefault();
      const prefix = matches.reduce((a, b) => {
        let i = 0;
        while (i < a.length && a[i] === b[i]) i++;
        return a.slice(0, i);
      });
      parts[parts.length - 1] = matches.length === 1 ? `${prefix} ` : prefix;
      setValue(parts.join(' '));
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="min-h-[44px] px-2 text-eggshell/60 transition-colors duration-200 hover:text-eggshell"
      >
        Open terminal
        <kbd className="hidden [@media(pointer:fine)]:inline ml-2 rounded border border-eggshell/30 px-1.5 font-mono text-xs">`</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="terminal-title"
        className="m-auto text-left font-normal w-[min(720px,calc(100vw-32px))] h-[min(520px,calc(100dvh-32px))] p-0 rounded-2xl border border-eggshell/25 bg-ink text-eggshell shadow-2xl backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="flex h-full flex-col font-mono text-sm sm:text-[15px]">
          <div className="flex items-center justify-between border-b border-eggshell/15 pl-5 pr-2">
            <h2 id="terminal-title" className="text-eggshell/70">guest@quang: ~</h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close terminal"
              className="grid h-11 w-11 place-items-center text-eggshell/70 hover:text-eggshell"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 leading-relaxed whitespace-pre-wrap break-words"
            onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus()}
          >
            {entries.map((entry) => (
              <div key={entry.id} className="mb-2">
                {entry.command !== undefined && (
                  <div>
                    <span aria-hidden="true" className="text-gold">$ </span>
                    {entry.command}
                  </div>
                )}
                {entry.output}
              </div>
            ))}
          </div>

          {/* The caret plus this tint mark focus, so the field doesn't need the page's outline ring */}
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-eggshell/15 px-5 focus-within:bg-eggshell/5">
            <span aria-hidden="true" className="text-gold">$</span>
            <label htmlFor="terminal-input" className="sr-only">Command</label>
            <input
              ref={inputRef}
              id="terminal-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="min-h-[48px] flex-1 bg-transparent text-base text-eggshell caret-gold focus-visible:outline-none"
            />
          </form>
        </div>
      </dialog>
    </>
  );
}
