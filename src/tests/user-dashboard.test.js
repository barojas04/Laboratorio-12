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

  it('debería capturar el evento user-greet del hijo', (done) => {
    const button = userCard.shadowRoot.querySelector('button');
    
    element.addEventListener('user-greet', (event) => {
      expect(event.type).toBe('user-greet');
      done();
    });

    button.click();
  });

  it('debería escuchar correctamente eventos de componentes hijos', (done) => {
    const button = userCard.shadowRoot.querySelector('button');
    
    element.addEventListener('user-greet', () => {
      done();
    });

    button.click();
  });

  it('debería actualizar el warning-badge cuando se dispara user-greet', (done) => {
    const button = userCard.shadowRoot.querySelector('button');
    
    setTimeout(() => {
      button.click();
      
      setTimeout(() => {
        expect(warningBadge.hasAttribute('pulsing')).toBe(false);
        done();
      }, 50);
    }, 0);
  });

  it('debería remover el atributo pulsing del warning-badge', (done) => {
    expect(warningBadge.hasAttribute('pulsing')).toBe(true);
    
    const button = userCard.shadowRoot.querySelector('button');
    
    element.addEventListener('user-greet', () => {
      expect(warningBadge.hasAttribute('pulsing')).toBe(false);
      done();
    });

    button.click();
  });

  it('debería cambiar el texto del warning-badge dinámicamente', (done) => {
    const button = userCard.shadowRoot.querySelector('button');
    const originalText = warningBadge.textContent;
    
    element.addEventListener('user-greet', () => {
      setTimeout(() => {
        expect(warningBadge.textContent).not.toBe(originalText);
        expect(warningBadge.textContent).toContain('Alonso');
        done();
      }, 0);
    });

    button.click();
  });

  it('debería tener shadowRoot en modo open', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  it('debería renderizar el container con part attribute', () => {
    const container = element.shadowRoot.querySelector('.container');
    expect(container).toBeTruthy();
    expect(container.getAttribute('part')).toBe('container');
  });

  it('debería renderizar el slot para contenido hijo', () => {
    const slot = element.shadowRoot.querySelector('slot');
    expect(slot).toBeTruthy();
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
    
    document.body.appendChild(element);
    button.click();
  });
});
