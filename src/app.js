import { UserDashboard } from './components/user-dashboard/UserDashboard.js';
import { UserCard } from './components/user-card/UserCard.js';
import { WeatherTime } from './components/weather-time/WeatherTime.js';
import { WarningBadge } from './components/warning-badge/WarningBadge.js';
import './styles/global.css';

// Registrar componentes Web Components
customElements.define('user-dashboard', UserDashboard);
customElements.define('user-card', UserCard);
customElements.define('weather-time', WeatherTime);
customElements.define('warning-badge', WarningBadge);

// Inicializar aplicación
console.log('✅ Aplicación iniciada con Web Components');
