import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

// Seções na ordem em que aparecem na página.
const entries = [
  { id: 'inicio', label: 'Início' },
  { id: 'parte-1', label: 'Parte 1' },
  { id: 'parte-2', label: 'Parte 2' },
  { id: 'parte-3', label: 'Parte 3' },
  { id: 'parte-4', label: 'Parte 4' },
  { id: 'parte-5', label: 'Parte 5' },
  { id: 'parte-6', label: 'Parte 6' },
  { id: 'recompensas-quest', label: 'Parte Final' },
  { id: 'creditos', label: 'Créditos' },
];

export function SiteMap() {
  const [active, setActive] = useState('inicio');
  const activeRef = useRef(active);
  const navRef = useRef(null);
  const transitionRef = useRef(null);

  useLayoutEffect(() => {
    const state = transitionRef.current;
    transitionRef.current = null;
    // Sem estado capturado não há de onde animar; com movimento reduzido, troca direto.
    if (!state) return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const transition = Flip.from(state, { duration: 0.65, ease: 'power2.inOut', absolute: false });
    return () => transition.kill();
  }, [active]);

  useEffect(() => {
    const targets = entries.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const ratios = new Map();
    const pick = () => {
      const visible = [...ratios.entries()].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1]);
      const partId = visible[0]?.[0];
      if (!partId || activeRef.current === partId) return;
      // Captura o layout atual a cada troca: se outra troca interromper esta
      // animação no meio do caminho, a próxima parte do ponto exato onde parou.
      if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        transitionRef.current = Flip.getState(navRef.current);
      }
      activeRef.current = partId;
      setActive(partId);
    };
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records)
          ratios.set(record.target.id, record.isIntersecting ? record.intersectionRatio : 0);
        pick();
      },
      // Só a faixa do meio da tela marca a seção como atual.
      { rootMargin: '-40% 0px -55% 0px' },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav ref={navRef} className="site-map" data-home={active === 'inicio' || undefined} aria-label="Mapa do site">
      {active === 'inicio' && <span className="site-map-title">Explore o guia</span>}
      <ul className="site-map-parts">
        {entries.map((entry, index) => {
          const isActive = active === entry.id;
          return (
            <li key={entry.id} data-active={isActive || undefined}>
              <a
                href={`#${entry.id}`}
                aria-current={isActive ? 'location' : undefined}
                data-umami-event="navegar-pelo-mapa"
                data-umami-event-secao={entry.id}
              >
                <span className="site-map-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="site-map-dot" aria-hidden="true" />
                <span className="site-map-label">{entry.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
