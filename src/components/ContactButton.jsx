import { useEffect, useRef, useState } from 'react';
import { DiscordIcon, TwitchIcon } from './StreamIcons.jsx';

const TWITCH_URL = 'https://www.twitch.tv/yoshi_rx';
const DISCORD_HANDLE = 'yoshi3302';

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function ContactButton() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [copied, setCopied] = useState(false);
  const widgetRef = useRef(null);
  const resetRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(resetRef.current);
      window.clearTimeout(closeRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') requestClose();
    };
    const onPointer = (event) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) requestClose();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  function requestClose() {
    window.clearTimeout(closeRef.current);
    setClosing(true);
    closeRef.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 180);
  }

  async function copyDiscord() {
    window.clearTimeout(resetRef.current);
    try {
      await navigator.clipboard.writeText(DISCORD_HANDLE);
      setCopied(true);
      resetRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="contact-widget" ref={widgetRef}>
      {open && (
        <div
          className={closing ? 'contact-panel contact-panel-closing' : 'contact-panel'}
          role="dialog"
          aria-label="Reportar erro ou sugestão"
          id="contact-panel"
        >
          <p className="contact-title">Achou um erro ou sente falta de algo?</p>
          <p className="contact-text">Fale com o Yoshi (Vinicius), autor do guia, pelos canais abaixo.</p>
          <a className="contact-row" href={TWITCH_URL} target="_blank" rel="noreferrer">
            <TwitchIcon />
            <span>twitch.tv/yoshi_rx</span>
          </a>
          <div className="contact-row">
            <DiscordIcon />
            <code>@{DISCORD_HANDLE}</code>
            <button
              className="contact-copy"
              type="button"
              onClick={copyDiscord}
              aria-label={copied ? 'Discord copiado' : 'Copiar Discord'}
            >
              {copied ? 'Copiado' : 'Copiar'}
            </button>
          </div>
          <span className={copied ? 'contact-note' : 'sr-only'} role="status">
            {copied && 'Discord copiado.'}
          </span>
        </div>
      )}
      <button
        className="contact-fab"
        type="button"
        aria-expanded={open}
        aria-controls="contact-panel"
        aria-label={open && !closing ? 'Fechar contato' : 'Abrir contato'}
        onClick={() => (open && !closing ? requestClose() : setOpen(true))}
      >
        <span className="contact-fab-icon" key={open ? 'close' : 'open'}>
          {open ? <CloseIcon /> : <ReportIcon />}
        </span>
      </button>
    </div>
  );
}
