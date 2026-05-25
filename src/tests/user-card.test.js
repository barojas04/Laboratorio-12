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

  it('debería disparar evento user-greet al hacer click', (done) => {
    const button = element.shadowRoot.querySelector('button');
    
    element.addEventListener('user-greet', (event) => {
      expect(event.type).toBe('user-greet');
      done();
    });

    button.click();
  });

  it('debería emitir el username correcto en el evento', (done) => {
    const button = element.shadowRoot.querySelector('button');
    
    element.addEventListener('user-greet', (event) => {
      expect(event.detail.username).toBe('Juan');
      done();
    });

    button.click();
  });

  it('el evento debería tener bubbles true', (done) => {
    const button = element.shadowRoot.querySelector('button');
    
    document.addEventListener('user-greet', (event) => {
      expect(event.bubbles).toBe(true);
      document.removeEventListener('user-greet', arguments.callee);
      done();
    });

    button.click();
  });

  it('el evento debería tener composed true', (done) => {
    const button = element.shadowRoot.querySelector('button');
    
    document.addEventListener('user-greet', (event) => {
      expect(event.composed).toBe(true);
      document.removeEventListener('user-greet', arguments.callee);
      done();
    });

    button.click();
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
    element.setAttribute('avatar', '👨‍🎓');
    
    const avatar = element.shadowRoot.querySelector('.avatar');
    expect(avatar.textContent).toBe('👨‍🎓');
  });

  it('debería extraer el nombre del slot si no hay atributos', () => {
    const el2 = document.createElement('user-card');
    el2.textContent = 'Avatar Alonso Profesor';
    document.body.appendChild(el2);

    const username = el2.shadowRoot.querySelector('.username');
    expect(username.textContent).toBe('Alonso');

    el2.remove();
  });
});
