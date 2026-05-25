export class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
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
      </style>
      <div class="container" part="container">
        <slot></slot>
      </div>
    `;
  }

  connectedCallback() {
    this.handleGreeting = this.handleGreeting.bind(this);
    this.addEventListener('user-greet', this.handleGreeting);
  }

  disconnectedCallback() {
    this.removeEventListener('user-greet', this.handleGreeting);
  }

  handleGreeting(event) {
    const warningBadge = this.querySelector('warning-badge');
    if (!warningBadge) return;
    
    warningBadge.removeAttribute('pulsing');
    warningBadge.textContent = `¡Hola ${event.detail.name}!`;
  }
}
