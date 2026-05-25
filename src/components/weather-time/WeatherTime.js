export class WeatherTime extends HTMLElement {
  static get observedAttributes() {
    return ['city', 'temperature', 'condition'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._setupStyles();
  }

  connectedCallback() {
    this._render();
    this._loadWeatherData();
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
      .container {
        background: #388e3c;
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        position: relative;
        overflow: hidden;
        min-height: 3rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .loader {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: rgba(0, 0, 0, 0.2);
        transition: opacity 0.25s ease-in-out;
      }
      .loader.hidden {
        opacity: 0;
        pointer-events: none;
      }
      .weather-content {
        opacity: 0;
        transition: opacity 0.25s ease-in-out;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
      }
      .weather-content.ready {
        opacity: 1;
      }
      .city {
        font-weight: 600;
        font-size: 1rem;
      }
      .temp {
        font-size: 1.5rem;
        font-weight: 700;
      }
      .condition {
        font-size: 0.875rem;
        opacity: 0.9;
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  _render() {
    const container = this.shadowRoot.querySelector('.container');
    if (container) {
      container.remove();
    }

    const city = this.getAttribute('city') || '';
    const temperature = this.getAttribute('temperature') || '';
    const condition = this.getAttribute('condition') || '';

    const containerEl = document.createElement('div');
    containerEl.className = 'container';

    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.setAttribute('data-testid', 'weather-loader');
    loader.textContent = 'Cargando clima...';

    const content = document.createElement('div');
    content.className = 'weather-content';
    content.setAttribute('data-testid', 'weather-content');

    if (city) {
      const cityEl = document.createElement('div');
      cityEl.className = 'city';
      cityEl.setAttribute('data-testid', 'weather-city');
      cityEl.textContent = city;
      content.appendChild(cityEl);
    }

    if (temperature) {
      const tempEl = document.createElement('div');
      tempEl.className = 'temp';
      tempEl.setAttribute('data-testid', 'weather-temperature');
      tempEl.textContent = temperature;
      content.appendChild(tempEl);
    }

    if (condition) {
      const conditionEl = document.createElement('div');
      conditionEl.className = 'condition';
      conditionEl.setAttribute('data-testid', 'weather-condition');
      conditionEl.textContent = condition;
      content.appendChild(conditionEl);
    }

    const slot = document.createElement('slot');
    content.appendChild(slot);

    containerEl.appendChild(loader);
    containerEl.appendChild(content);

    this.shadowRoot.appendChild(containerEl);
  }

  async _loadWeatherData() {
    const loader = this.shadowRoot.querySelector('.loader');
    const content = this.shadowRoot.querySelector('.weather-content');

    if (loader && content) {
      try {
        await this._delay(1000);
        loader.classList.add('hidden');
        content.classList.add('ready');
      } catch (error) {
        console.error('Error cargando clima:', error);
      }
    }
  }

  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
