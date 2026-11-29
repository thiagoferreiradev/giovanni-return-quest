const sprites = import.meta.glob('../../assets/pokemon/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

function spriteName(name) {
  return name.toLowerCase().replace(/[’']/g, '').replaceAll(' ', '-');
}

export function PokemonEntry({ name, sprite = spriteName(name) }) {
  const icon = sprites[`../../assets/pokemon/${sprite}.png`];
  return (
    <span className="pokemon-entry">
      {icon && <img src={icon} alt="" width="32" height="32" loading="lazy" />}
      <span>{name}</span>
    </span>
  );
}
