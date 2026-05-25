class UserDashboard extends HTMLElement {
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
        }
      </style>
      <div class="container" part="container">
        <slot></slot>
      </div>
    `;
    this.handleGreeting = this.handleGreeting.bind(this);
  }

  connectedCallback() {
    this.addEventListener('user-greet', this.handleGreeting);
  }

  disconnectedCallback() {
    this.removeEventListener('user-greet', this.handleGreeting);
  }

  handleGreeting(event) {
    const userBadge = this.querySelector('warning-badge');
    if (!userBadge) return;
    userBadge.removeAttribute('pulsing');
    userBadge.textContent = `¡Hola ${event.detail.name}!`;
  }
}

class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: #ffffff;
          border-radius: 1rem;
          padding: 1rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.12);
          color: #212121;
        }
        .content {
          margin-bottom: 1rem;
        }
        button {
          background: #1976d2;
          border: none;
          color: white;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          cursor: pointer;
          font-size: 1rem;
        }
        button:hover {
          background: #1565c0;
        }
      </style>
      <div class="content"><slot></slot></div>
      <button type="button">Saludar</button>
    `;
  }

  connectedCallback() {
    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      const text = this.textContent.trim();
      const nameMatch = text.match(/\b([A-ZÁÉÍÓÚ][a-záéíóúñ]+)\b/);
      const name = nameMatch ? nameMatch[1] : 'usuario';
      const event = new CustomEvent('user-greet', {
        bubbles: true,
        composed: true,
        detail: { name }
      });
      this.dispatchEvent(event);
    });
  }
}

class WeatherTime extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: #388e3c;
          color: white;
          border-radius: 1rem;
          padding: 1rem;
          font-weight: 600;
        }
      </style>
      <slot></slot>
    `;
  }
}

class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ['pulsing'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #f9a825;
          color: #212121;
          padding: 1rem 1.25rem;
          border-radius: 999px;
          font-weight: 700;
          transition: transform 0.2s ease;
        }
        .badge.pulsing {
          animation: pulse 1s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      </style>
      <span class="badge"><slot></slot></span>
    `;
    this.badgeElement = this.shadowRoot.querySelector('.badge');
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'pulsing') {
      this.updatePulsing();
    }
  }

  connectedCallback() {
    this.updatePulsing();
  }

  updatePulsing() {
    if (this.hasAttribute('pulsing')) {
      this.badgeElement.classList.add('pulsing');
    } else {
      this.badgeElement.classList.remove('pulsing');
    }
  }
}

customElements.define('user-dashboard', UserDashboard);
customElements.define('user-card', UserCard);
customElements.define('weather-time', WeatherTime);
customElements.define('warning-badge', WarningBadge);
