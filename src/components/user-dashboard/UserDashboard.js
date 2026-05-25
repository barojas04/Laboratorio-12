export class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._setupStyles();
  }

  connectedCallback() {
    this._render();
    this._setupEventListeners();
  }

  disconnectedCallback() {
    this.removeEventListener('user-greet', this._handleGreeting);
  }

  _setupStyles() {
    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
      }
      .container {
        background: #d32f2f;
        color: white;
        padding: 2rem;
        border-radius: 1rem;
        display: grid;
        gap: 1rem;
        max-width: 480px;
        margin: 2rem auto;
        box-shadow: 0 16px 28px rgba(0, 0, 0, 0.18);
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  _render() {
    const container = document.createElement('div');
    container.className = 'container';
    container.setAttribute('part', 'container');

    const slot = document.createElement('slot');
    container.appendChild(slot);

    this.shadowRoot.appendChild(container);
  }

  _setupEventListeners() {
    this._handleGreeting = this._handleGreeting.bind(this);
    this.addEventListener('user-greet', this._handleGreeting);
  }

  _handleGreeting(event) {
    const warningBadge = this.querySelector('warning-badge');
    if (!warningBadge) return;

    warningBadge.removeAttribute('pulsing');
    warningBadge.setAttribute('data-greeting-active', 'true');
    warningBadge.textContent = `¡Hola ${event.detail.username}!`;
  }
}
