import { describe, it, expect, beforeEach, vi } from 'vitest';
import { WeatherTime } from '../components/weather-time/WeatherTime.js';

customElements.define('weather-time', WeatherTime);

describe('WeatherTime Component', () => {
  let element;

  beforeEach(() => {
    document.body.innerHTML = '';
    element = document.createElement('weather-time');
    element.setAttribute('city', 'Liberia');
    element.setAttribute('temperature', '31 °C');
    element.setAttribute('condition', 'Sunny');
    document.body.appendChild(element);
  });

  it('debería renderizar la ciudad', () => {
    const city = element.shadowRoot.querySelector('[data-testid="weather-city"]');
    expect(city).toBeTruthy();
    expect(city.textContent).toBe('Liberia');
  });

  it('debería renderizar la temperatura', () => {
    const temp = element.shadowRoot.querySelector('[data-testid="weather-temperature"]');
    expect(temp).toBeTruthy();
    expect(temp.textContent).toBe('31 °C');
  });

  it('debería renderizar la condición climática', () => {
    const condition = element.shadowRoot.querySelector('[data-testid="weather-condition"]');
    expect(condition).toBeTruthy();
    expect(condition.textContent).toBe('Sunny');
  });

  it('debería actualizar ciudad cuando cambia el atributo', () => {
    element.setAttribute('city', 'San José');
    const city = element.shadowRoot.querySelector('[data-testid="weather-city"]');
    expect(city.textContent).toBe('San José');
  });

  it('debería actualizar temperatura cuando cambia el atributo', () => {
    element.setAttribute('temperature', '25 °C');
    const temp = element.shadowRoot.querySelector('[data-testid="weather-temperature"]');
    expect(temp.textContent).toBe('25 °C');
  });

  it('debería actualizar condición cuando cambia el atributo', () => {
    element.setAttribute('condition', 'Rainy');
    const condition = element.shadowRoot.querySelector('[data-testid="weather-condition"]');
    expect(condition.textContent).toBe('Rainy');
  });

  it('debería tener loader inicialmente visible', () => {
    const loader = element.shadowRoot.querySelector('[data-testid="weather-loader"]');
    expect(loader).toBeTruthy();
    expect(loader.classList.contains('hidden')).toBe(false);
  });

  it('debería ocultar loader después de cargar', async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const loader = element.shadowRoot.querySelector('[data-testid="weather-loader"]');
        expect(loader.classList.contains('hidden')).toBe(true);
        resolve();
      }, 1100);
    });
  });

  it('debería mostrar contenido después de cargar', async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const content = element.shadowRoot.querySelector('[data-testid="weather-content"]');
        expect(content.classList.contains('ready')).toBe(true);
        resolve();
      }, 1100);
    });
  });

  it('debería renderizar dinámicamente sin atributos', () => {
    const el2 = document.createElement('weather-time');
    document.body.appendChild(el2);

    const container = el2.shadowRoot.querySelector('.container');
    expect(container).toBeTruthy();

    el2.remove();
  });

  it('debería mantener shadowRoot en modo open', () => {
    expect(element.shadowRoot).toBeTruthy();
  });

  it('debería tener estilos CSS aplicados', () => {
    const container = element.shadowRoot.querySelector('.container');
    const styles = window.getComputedStyle(container);
    expect(styles.display).toBe('flex');
    expect(styles.backgroundColor).toBeTruthy();
  });
});
