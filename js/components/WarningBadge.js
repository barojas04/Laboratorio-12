export class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ['pulsing'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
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
      </style>
      <div class="badge" part="badge"><slot></slot></div>
    `;
    this.badge = this.shadowRoot.querySelector('.badge');
  }

  connectedCallback() {
    this.updatePulsing();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'pulsing') {
      this.updatePulsing();
    }
  }

  updatePulsing() {
    if (this.hasAttribute('pulsing')) {
      this.badge.classList.add('pulsing');
    } else {
      this.badge.classList.remove('pulsing');
    }
  }
}
