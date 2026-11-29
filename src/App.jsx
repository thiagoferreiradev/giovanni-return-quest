import { useLayoutEffect, useRef } from 'react';
import giovanniFooter from '../assets/giovanni-footer.png';
import { Battles } from './components/Battles.jsx';
import { CelebiQuest } from './components/CelebiQuest.jsx';
import { Dungeons } from './components/Dungeons.jsx';
import { Hero } from './components/Hero.jsx';
import { JohtoLeague } from './components/JohtoLeague.jsx';
import { RocketTeam } from './components/RocketTeam.jsx';
import { RocketAirship } from './components/RocketAirship.jsx';
import { RocketHeadquarters } from './components/RocketHeadquarters.jsx';
import { QuestRewards } from './components/QuestRewards.jsx';
import { ContactButton } from './components/ContactButton.jsx';
import { SiteMap } from './components/SiteMap.jsx';
import { ExternalIcon, GithubIcon, KickIcon, TwitchIcon } from './components/StreamIcons.jsx';
import { trailerUrl } from './links.js';
import { animatePage } from './motion.js';

const rewards = [
  { name: 'Easy', coins: 1 },
  { name: 'Hardtec', coins: 2 },
  { name: 'Extremo', coins: 3 },
];

// Dez NPCs, uma vitória contada por NPC: o total de coins é o valor por vitória vezes as vitórias.
const COUNTED_WINS = 10;

function Preparation() {
  return (
    <section className="chapter" id="preparacao" aria-labelledby="preparacao-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">Parte 1 da quest</p>
        <h2 id="preparacao-titulo">Primeiros passos</h2>
        <p>
          Após concluir The Time Traveler Quest, fale com Looker na delegacia de Goldenrod. Derrote os dez NPCs para
          recuperar as 30 Strange Balls necessárias para avançar.
        </p>
      </div>
      <ul className="mission-stats" aria-label="Objetivos das batalhas">
        <li>
          <strong>10</strong> batalhas 3×3
        </li>
        <li>
          <strong>3</strong> Strange Balls por vitória
        </li>
        <li>
          <strong>30</strong> Strange Balls para avançar
        </li>
      </ul>
    </section>
  );
}

function Rewards() {
  return (
    <section className="reward-stage" id="recompensas" aria-labelledby="recompensas-titulo">
      <div className="chapter">
        <div className="chapter-intro" data-reveal>
          <p className="chapter-label">Parte 1 · Recompensas</p>
          <h2 id="recompensas-titulo">Recompensas</h2>
        </div>
        <div className="reward-grid" data-reveal>
          {rewards.map(({ name, coins }) => (
            <article className="reward-card" key={name}>
              <h3>{name}</h3>
              <p className="reward-total">
                <strong>{coins * COUNTED_WINS}</strong> coins
              </p>
              <p>10KK de XP no total</p>
              <p>
                {coins} {coins === 1 ? 'coin' : 'coins'} + 1KK de XP por vitória
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextSteps() {
  return (
    <section className="chapter next-steps" id="silver" aria-labelledby="silver-titulo">
      <img
        id="chefao"
        src={giovanniFooter}
        width="427"
        height="468"
        loading="lazy"
        alt="Giovanni com Meowth e Persian sobre o R da Equipe Rocket"
      />
      <div data-reveal>
        <h2 id="silver-titulo">Encontre Silver</h2>
        <ol>
          <li>Com as 30 Strange Balls, volte à delegacia de Goldenrod.</li>
          <li>Depois das cenas, vá ao Mt. Silver.</li>
          <li>Fale com Silver do lado de fora do Mt. Silver para seguir para a segunda parte.</li>
        </ol>
        <a className="pill pill-dark" href="#parte-2">
          Ver a Parte 2
        </a>
      </div>
    </section>
  );
}

function Credits() {
  return (
    <section className="chapter credits" id="creditos" aria-labelledby="creditos-titulo">
      <div className="chapter-intro" data-reveal>
        <p className="chapter-label">Fim do guia</p>
        <h2 id="creditos-titulo">Créditos e Agradecimentos</h2>
        <p>Fontes das rotas, imagens e informações usadas neste guia.</p>
      </div>
      <section className="credit-group" aria-labelledby="creditos-pessoas" data-reveal>
        <h3 id="creditos-pessoas" className="credit-group-title">
          Pessoas
        </h3>
        <div className="credit-grid">
          <article className="credit-card">
            <h3>Vinícius Linck</h3>
            <p>Criação, desenvolvimento e manutenção do guia.</p>
            <div className="stream-links">
              <a
                href="https://github.com/ViniciusLinck"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub de Vinícius Linck"
              >
                <GithubIcon />
              </a>
            </div>
          </article>
          <article className="credit-card">
            <h3>Thiago Ferreira</h3>
            <p>Experiência do usuário, design e refinamento visual.</p>
            <div className="stream-links">
              <a
                href="https://github.com/thiagoferreiradev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub de Thiago Ferreira"
              >
                <GithubIcon />
              </a>
            </div>
          </article>
          <article className="credit-card">
            <h3>@MassRoon</h3>
            <p>Rotas compartilhadas.</p>
            <div className="stream-links">
              <a
                className="stream-twitch"
                href="https://www.twitch.tv/massroon"
                target="_blank"
                rel="noreferrer"
                aria-label="MassRoon na Twitch"
              >
                <TwitchIcon />
              </a>
              <a
                className="stream-kick"
                href="https://kick.com/massroon"
                target="_blank"
                rel="noreferrer"
                aria-label="MassRoon no Kick"
              >
                <KickIcon />
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="credit-group" aria-labelledby="creditos-fontes" data-reveal>
        <h3 id="creditos-fontes" className="credit-group-title">
          Fontes e recursos
        </h3>
        <div className="credit-grid">
          <article className="credit-card">
            <h3>Ícones e sprites</h3>
            <ul>
              <li>
                <a href="https://wiki.pokexgames.com/P%C3%A1gina_principal" target="_blank" rel="noreferrer">
                  Wiki PokeXGames <ExternalIcon />
                </a>{' '}
                — ícones de Pokémon e clãs
              </li>
              <li>
                <a href="https://play.pokemonshowdown.com/sprites/" target="_blank" rel="noreferrer">
                  Pokémon Showdown <ExternalIcon />
                </a>{' '}
                — sprites shiny
              </li>
              <li>
                <a href="https://github.com/PokeAPI/sprites" target="_blank" rel="noreferrer">
                  PokéAPI <ExternalIcon />
                </a>{' '}
                — sprites
              </li>
            </ul>
          </article>
          <article className="credit-card">
            <h3>Guias e mídia</h3>
            <ul>
              <li>Prints das rotas via Lightshot</li>
              <li>
                <a href={trailerUrl} target="_blank" rel="noreferrer">
                  Trailer oficial no YouTube <ExternalIcon />
                </a>
              </li>
              <li>
                Cards com adaptação do{' '}
                <a href="https://21st.dev/@shadcn/components/card" target="_blank" rel="noreferrer">
                  Card do shadcn <ExternalIcon />
                </a>
              </li>
            </ul>
          </article>
        </div>
      </section>
      <p className="credit-note">Site feito por fãs, sem vínculo com o PokeXGames.</p>
      <p className="credit-back" data-reveal>
        <a className="pill pill-dark" href="#inicio">
          Voltar ao início ↑
        </a>
      </p>
    </section>
  );
}

export function App() {
  const page = useRef(null);
  useLayoutEffect(() => {
    const cleanUpMotion = animatePage(page.current);
    const sectionId = window.location.hash.slice(1);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
    return cleanUpMotion;
  }, []);

  return (
    <div ref={page}>
      <a className="skip-link" href="#conteudo">
        Ir para o guia
      </a>
      <SiteMap />
      <Hero />
      <main id="conteudo" tabIndex={-1}>
        <section id="parte-1" aria-label="Parte 1 da quest">
          <Preparation />
          <div className="rocket-battles-layout">
            <RocketTeam />
            <Battles />
          </div>
          <Rewards />
          <NextSteps />
        </section>
        <Dungeons />
        <JohtoLeague />
        <CelebiQuest />
        <RocketAirship />
        <RocketHeadquarters />
        <QuestRewards />
        <Credits />
      </main>
      <ContactButton />
    </div>
  );
}
