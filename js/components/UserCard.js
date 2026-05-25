export class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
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
      </style>
      <div class="card">
        <div class="info"><slot></slot></div>
        <button type="button">Saludar</button>
      </div>
    `;
  }

  connectedCallback() {
    this.setupButton();
  }

  setupButton() {
    const button = this.shadowRoot.querySelector('button');
    button.addEventListener('click', () => {
      const name = this.extractName();
      this.dispatchCustomEvent(name);
    });
  }

  extractName() {
    const rawText = this.textContent.trim();
    const words = rawText.match(/\b[A-ZÁÉÍÓÚ][a-záéíóúñ]+\b/g) || [];
    return words.length > 1 ? words[1] : (words.length > 0 ? words[0] : 'usuario');
  }

  dispatchCustomEvent(name) {
    const event = new CustomEvent('user-greet', {
      bubbles: true,
      composed: true,
      detail: { name }
    });
    this.dispatchEvent(event);
  }
}
