export class WeatherTime extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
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
        }
        .weather-content.ready {
          opacity: 1;
        }
      </style>
      <div class="container" part="container">
        <div class="loader">Cargando clima...</div>
        <div class="weather-content"><slot></slot></div>
      </div>
    `;
  }

  connectedCallback() {
    this.loadWeatherData();
  }

  async loadWeatherData() {
    const loader = this.shadowRoot.querySelector('.loader');
    const content = this.shadowRoot.querySelector('.weather-content');
    
    try {
      await this.delay(1000);
      loader.classList.add('hidden');
      content.classList.add('ready');
    } catch (error) {
      console.error('Error cargando clima:', error);
    }
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
