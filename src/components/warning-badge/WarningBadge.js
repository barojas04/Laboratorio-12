export class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ['pulsing'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._setupStyles();
  }

  connectedCallback() {
    this._render();
    this._updatePulsing();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'pulsing') {
      this._updatePulsing();
    }
  }

  _setupStyles() {
    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
      }
      .badge {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fbc02d;
        color: #212121;
        padding: 1rem;
        border-radius: 0.5rem;
        font-weight: 700;
        text-align: center;
        min-height: 3rem;
      }
      .badge.pulsing {
        animation: pulse 1.1s ease-in-out infinite;
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.08); }
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  _render() {
    const container = this.shadowRoot.querySelector('.badge');
    if (container) {
      return;
    }

    const badge = document.createElement('div');
    badge.className = 'badge';
    badge.setAttribute('data-testid', 'warning-badge');

    const slot = document.createElement('slot');
    badge.appendChild(slot);

    this.shadowRoot.appendChild(badge);
  }

  _updatePulsing() {
    const badge = this.shadowRoot.querySelector('.badge');
    if (!badge) return;

    if (this.hasAttribute('pulsing')) {
      badge.classList.add('pulsing');
    } else {
      badge.classList.remove('pulsing');
    }
  }
}
