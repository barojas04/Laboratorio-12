import { describe, it, expect, beforeEach } from 'vitest';
import { WarningBadge } from '../components/warning-badge/WarningBadge.js';

customElements.define('warning-badge', WarningBadge);

describe('WarningBadge Component', () => {
  let element;

  beforeEach(() => {
    document.body.innerHTML = '';
    element = document.createElement('warning-badge');
    element.setAttribute('pulsing', '');
    element.textContent = 'Sesión por expirar';
    document.body.appendChild(element);
  });

  it('debería renderizar el contenido del slot', () => {
    const slot = element.shadowRoot.querySelector('slot');
    expect(slot).toBeTruthy();
    expect(element.textContent).toBe('Sesión por expirar');
  });

  it('debería tener el atributo pulsing cuando se especifica', () => {
    expect(element.hasAttribute('pulsing')).toBe(true);
  });

  it('debería aplicar la clase pulsing cuando el atributo está presente', () => {
    const badge = element.shadowRoot.querySelector('.badge');
    expect(badge.classList.contains('pulsing')).toBe(true);
  });

  it('debería remover la clase pulsing cuando el atributo se elimina', () => {
    const badge = element.shadowRoot.querySelector('.badge');
    expect(badge.classList.contains('pulsing')).toBe(true);

    element.removeAttribute('pulsing');
    expect(badge.classList.contains('pulsing')).toBe(false);
  });

  it('debería reaccionar cuando el atributo pulsing cambia', () => {
    const badge = element.shadowRoot.querySelector('.badge');
    
    element.removeAttribute('pulsing');
    expect(badge.classList.contains('pulsing')).toBe(false);

    element.setAttribute('pulsing', '');
    expect(badge.classList.contains('pulsing')).toBe(true);
  });

  it('debería tener shadowRoot en modo open', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  it('debería renderizar el badge container', () => {
    const badge = element.shadowRoot.querySelector('.badge');
    expect(badge).toBeTruthy();
  });

  it('debería cambiar texto dinámicamente', () => {
    element.textContent = '¡Hola Juan!';
    expect(element.textContent).toBe('¡Hola Juan!');
  });

  it('debería tener estilos CSS aplicados', () => {
    const badge = element.shadowRoot.querySelector('.badge');
    const styles = window.getComputedStyle(badge);
    expect(styles.display).toBe('flex');
    expect(styles.backgroundColor).toBeTruthy();
  });
});
