import { describe, it, expect, beforeEach } from 'vitest';
import { UserDashboard } from '../components/user-dashboard/UserDashboard.js';
import { UserCard } from '../components/user-card/UserCard.js';
import { WarningBadge } from '../components/warning-badge/WarningBadge.js';

customElements.define('user-dashboard', UserDashboard);
customElements.define('user-card', UserCard);
customElements.define('warning-badge', WarningBadge);

describe('UserDashboard Component', () => {
  let element;
  let userCard;
  let warningBadge;

  beforeEach(() => {
    document.body.innerHTML = '';
    element = document.createElement('user-dashboard');
    
    userCard = document.createElement('user-card');
    userCard.setAttribute('username', 'Alonso');
    userCard.setAttribute('role', 'Profesor');
    
    warningBadge = document.createElement('warning-badge');
    warningBadge.setAttribute('pulsing', '');
    warningBadge.textContent = 'Sesión por expirar';
    
    element.appendChild(userCard);
    element.appendChild(warningBadge);
    
    document.body.appendChild(element);
  });

  it('debería capturar el evento user-greet del hijo', () => {
    return new Promise((resolve) => {
      const button = userCard.shadowRoot.querySelector('button');
      
      element.addEventListener('user-greet', (event) => {
        expect(event.type).toBe('user-greet');
        resolve();
      });

      button.click();
    });
  });

  it('debería escuchar correctamente eventos de componentes hijos', () => {
    return new Promise((resolve) => {
      const button = userCard.shadowRoot.querySelector('button');
      
      element.addEventListener('user-greet', () => {
        resolve();
      });

      button.click();
    });
  });

  it('debería actualizar el warning-badge cuando se dispara user-greet', () => {
    return new Promise((resolve) => {
      const button = userCard.shadowRoot.querySelector('button');
      
      setTimeout(() => {
        button.click();
        
        setTimeout(() => {
          expect(warningBadge.hasAttribute('pulsing')).toBe(false);
          resolve();
        }, 50);
      }, 0);
    });
  });

  it('debería remover el atributo pulsing del warning-badge', () => {
    return new Promise((resolve) => {
      expect(warningBadge.hasAttribute('pulsing')).toBe(true);
      
      const button = userCard.shadowRoot.querySelector('button');
      
      element.addEventListener('user-greet', () => {
        expect(warningBadge.hasAttribute('pulsing')).toBe(false);
        resolve();
      });

      button.click();
    });
  });

  it('debería cambiar el texto del warning-badge dinámicamente', () => {
    return new Promise((resolve) => {
      const button = userCard.shadowRoot.querySelector('button');
      const originalText = warningBadge.textContent;
      
      element.addEventListener('user-greet', () => {
        setTimeout(() => {
          expect(warningBadge.textContent).not.toBe(originalText);
          expect(warningBadge.textContent).toContain('Alonso');
          resolve();
        }, 0);
      });

      button.click();
    });
  });

  it('debería tener shadowRoot en modo open', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  it('debería renderizar el container con part attribute', () => {
    const container = element.shadowRoot.querySelector('.container');
    expect(container).toBeTruthy();
    expect(container.getAttribute('part')).toBe('container');
  });

  it('debería renderizar los children dentro del slot', () => {
    const slot = element.shadowRoot.querySelector('slot');
    expect(slot).toBeTruthy();
  });

  it('debería validar que el evento burbuja correctamente desde el hijo', () => {
    return new Promise((resolve) => {
      const button = userCard.shadowRoot.querySelector('button');

      const handler = (event) => {
        expect(event.bubbles).toBe(true);
        document.removeEventListener('user-greet', handler);
        resolve();
      };

      document.addEventListener('user-greet', handler);
      button.click();
    });
  });

  it('debería tener estilos CSS aplicados', () => {
    const container = element.shadowRoot.querySelector('.container');
    const styles = window.getComputedStyle(container);
    expect(styles.display).toBe('grid');
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('debería remover event listeners en disconnectedCallback', () => {
    const button = userCard.shadowRoot.querySelector('button');
    let eventFired = false;
    
    const handler = () => {
      eventFired = true;
    };
    
    element.addEventListener('user-greet', handler);
    element.remove();
    button.click();
    expect(eventFired).toBe(false);
  });

  it('debería estar encapsulado con shadowRoot', () => {
    expect(element.shadowRoot).toBeTruthy();
    expect(element.shadowRoot.mode).toBe('open');
  });
});
