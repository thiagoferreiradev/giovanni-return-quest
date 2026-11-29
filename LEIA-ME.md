# Giovanni’s Return Quest

Guia da comunidade para as cinco primeiras partes da quest no PokeXGames. A página reúne os dez duelos iniciais, as dungeons do Mt. Silver, a Liga de Johto, a rota do Celebi e a batalha na nave Rocket.

## Abrir a página

Instale o Node.js 22.12 ou mais recente. Na pasta do projeto, rode:

```sh
npm ci
npm run dev
```

Abra o endereço que o Vite exibir no terminal. Para parar o servidor, pressione `Ctrl+C`.

## Gerar a versão de produção

```sh
npm run build
npm run preview
```

O build fica na pasta `dist/`. O segundo comando serve essa versão para conferência local.

## Editar o guia

- Edite `src/data/npcs.js` para atualizar coordenadas, instruções de acesso, Pokémon ou tipos de ataque.
- Edite `src/data/dungeons.js` para atualizar as entradas, os objetivos e os times dos duelos finais da Parte 2.
- Edite `src/data/league.js` para atualizar os confrontos da Parte 3 na ordem em que aparecem.
- Edite `src/data/celebi-quest.js` para atualizar a rota e os andares da Parte 4.
- Edite os créditos e agradecimentos na seção `Credits` em `src/App.jsx`.
- Edite os rótulos do mapa lateral em `src/components/SiteMap.jsx` para acompanhar novas seções.
- Edite os canais de contato no botão flutuante em `src/components/ContactButton.jsx`.
- As imagens e fontes ficam na pasta `assets/`.
- Os ícones de Pokémon ficam em `assets/pokemon/`. As fontes são a [Wiki PokeXGames](https://wiki.pokexgames.com/index.php/Pok%C3%A9mon) e o [Pokémon Showdown](https://play.pokemonshowdown.com/sprites/gen5-shiny/) para algumas formas Shiny da Parte 2.
- Os cards de NPCs e dungeons usam uma adaptação em CSS do [Card do shadcn, listado no 21st.dev](https://21st.dev/@shadcn/components/card).
- Os links dos prints e do trailer levam ao Lightshot e ao YouTube.
