import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContactButton } from './ContactButton.jsx';

describe('botão de contato', () => {
  it('renderiza fechado com o botão de abrir', () => {
    const html = renderToStaticMarkup(<ContactButton />);
    expect(html).toContain('Abrir contato');
    expect(html).not.toContain('twitch.tv/yoshi_rx');
  });
});
