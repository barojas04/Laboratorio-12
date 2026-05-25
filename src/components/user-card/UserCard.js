export class UserCard extends HTMLElement {
  static get observedAttributes() {
    return ['username', 'role', 'avatar'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._setupStyles();
  }

  connectedCallback() {
    this._render();
    this._setupButton();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this._render();
    }
  }

  _setupStyles() {
    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
      }
      .card {
        background: #e3f2fd;
        color: #0d47a1;
        padding: 1rem;
        border-radius: 0.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
      }
      .info {
        flex: 1;
        font-weight: 500;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .username {
        font-size: 1rem;
        font-weight: 600;
      }
      .role {
        font-size: 0.875rem;
        opacity: 0.8;
      }
      .avatar {
        font-size: 2rem;
      }
      button {
        background: #1976d2;
        border: none;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 0.25rem;
        cursor: pointer;
        font-size: 0.875rem;
        white-space: nowrap;
      }
      button:hover {
        background: #1565c0;
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  _render() {
    const container = this.shadowRoot.querySelector('.card');
    if (container) {
      container.remove();
    }

    const username = this.getAttribute('username') || this._extractUsername();
    const role = this.getAttribute('role') || '';
    const avatar = this.getAttribute('avatar') || '👤';

    const card = document.createElement('div');
    card.className = 'card';

    const info = document.createElement('div');
    info.className = 'info';

    const usernameEl = document.createElement('div');
    usernameEl.className = 'username';
    usernameEl.textContent = username;

    const roleEl = document.createElement('div');
    roleEl.className = 'role';
    roleEl.textContent = role;

    const avatarEl = document.createElement('div');
    avatarEl.className = 'avatar';
    avatarEl.textContent = avatar;

    info.appendChild(usernameEl);
    if (role) {
      info.appendChild(roleEl);
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Saludar';
    button.setAttribute('data-testid', 'greet-button');

    card.appendChild(avatarEl);
    card.appendChild(info);
    card.appendChild(button);

    this.shadowRoot.appendChild(card);
  }

  _setupButton() {
    const button = this.shadowRoot.querySelector('button');
    if (button) {
      button.addEventListener('click', () => this._dispatchGreeting());
    }
  }

  _extractUsername() {
    const rawText = this.textContent.trim();
    const words = rawText.match(/\b[A-ZÁÉÍÓÚ][a-záéíóúñ]+\b/g) || [];
    return words.length > 1 ? words[1] : (words.length > 0 ? words[0] : 'usuario');
  }

  _dispatchGreeting() {
    const username = this.getAttribute('username') || this._extractUsername();
    const event = new CustomEvent('user-greet', {
      bubbles: true,
      composed: true,
      detail: { username }
    });
    this.dispatchEvent(event);
  }
}
