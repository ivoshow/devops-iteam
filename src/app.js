import { services, availability } from './status.js';
document.querySelector('#availability').textContent = `${availability(services)}% operacionais`;
for (const service of services) {
  const li = document.createElement('li');
  li.textContent = `${service.name} — ${service.operational ? 'Operacional' : 'Indisponível'}`;
  document.querySelector('#services').append(li);
}
