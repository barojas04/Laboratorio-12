import { describe, it, expect, beforeEach } from 'vitest';
import { UserCard } from '../components/user-card/UserCard.js';

customElements.define('user-card', UserCard);

describe('UserCard Component', () => {
  let element;

  beforeEach(() => {
    document.body.innerHTML = '';
    element = document.createElement('user-card');
    element.setAttribute('username', 'Juan');
    element.setAttribute('role', 'Profesor');
    element.setAttribute('avatar', '👨‍🏫');
    document.body.appendChild(element);
  });

  it('debería renderizar el username', () => {
    const username = element.shadowRoot.querySelector('.username');
    expect(username).toBeTruthy();
    expect(username.textContent).toBe('Juan');
  });

  it('debería renderizar el role', () => {
    const role = element.shadowRoot.querySelector('.role');
    expect(role).toBeTruthy();
    expect(role.textContent).toBe('Profesor');
  });

  it('debería renderizar el avatar', () => {
    const avatar = element.shadowRoot.querySelector('.avatar');
    expect(avatar).toBeTruthy();
    expect(avatar.textContent).toBe('👨‍🏫');
  });

  it('debería tener un botón para saludar', () => {
    const button = element.shadowRoot.querySelector('button');
    expect(button).toBeTruthy();
    expect(button.textContent).toBe('Saludar');
  });

  it('debería disparar evento user-greet al hacer click', () => {
    return new Promise((resolve) => {
      const button = element.shadowRoot.querySelector('button');
      
      element.addEventListener('user-greet', (event) => {
        expect(event.type).toBe('user-greet');
        resolve();
      });

      button.click();
    });
  });

  it('debería emitir el username correcto en el evento', () => {
    return new Promise((resolve) => {
      const button = element.shadowRoot.querySelector('button');
      
      element.addEventListener('user-greet', (event) => {
        expect(event.detail.username).toBe('Juan');
        resolve();
      });

      button.click();
    });
  });

  it('el evento debería tener bubbles true', () => {
    return new Promise((resolve) => {
      const button = element.shadowRoot.querySelector('button');
      
      const handler = (event) => {
        expect(event.bubbles).toBe(true);
        document.removeEventListener('user-greet', handler);
        resolve();
      };
      
      document.addEventListener('user-greet', handler);
      button.click();
    });
  });

  it('el evento debería tener composed true', () => {
    return new Promise((resolve) => {
      const button = element.shadowRoot.querySelector('button');
      
      const handler = (event) => {
        expect(event.composed).toBe(true);
        document.removeEventListener('user-greet', handler);
        resolve();
      };
      
      document.addEventListener('user-greet', handler);
      button.click();
    });
  });

  it('debería actualizar username cuando cambia el atributo', () => {
    element.setAttribute('username', 'Carlos');
    
    const username = element.shadowRoot.querySelector('.username');
    expect(username.textContent).toBe('Carlos');
  });

  it('debería actualizar role cuando cambia el atributo', () => {
    element.setAttribute('role', 'Estudiante');
    
    const role = element.shadowRoot.querySelector('.role');
    expect(role.textContent).toBe('Estudiante');
  });

  it('debería actualizar avatar cuando cambia el atributo', () => {
    element.setAttribute('avatar', '👨‍💼');
    
    const avatar = element.shadowRoot.querySelector('.avatar');
    expect(avatar.textContent).toBe('👨‍💼');
  });

  it('debería tener estilos CSS aplicados correctamente', () => {
    const card = element.shadowRoot.querySelector('.card');
    const styles = window.getComputedStyle(card);
    expect(styles.display).toBe('flex');
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('debería tener shadowRoot encapsulado en modo open', () => {
    expect(element.shadowRoot).toBeTruthy();
    expect(element.shadowRoot.mode).toBe('open');
  });
});
