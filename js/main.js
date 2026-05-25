import { UserDashboard } from './components/UserDashboard.js';
import { UserCard } from './components/UserCard.js';
import { WeatherTime } from './components/WeatherTime.js';
import { WarningBadge } from './components/WarningBadge.js';

customElements.define('user-dashboard', UserDashboard);
customElements.define('user-card', UserCard);
customElements.define('weather-time', WeatherTime);
customElements.define('warning-badge', WarningBadge);
