const sections = [
  {
    icon: '🗝️',
    title: 'Check-in / Check-out',
    content: `
      <p><strong>Check-in:</strong> dalle 15:00. Le chiavi sono nella cassetta di sicurezza accanto al portone.</p>
      <p><strong>Check-out:</strong> entro le 10:00. Spegni luci/AC, chiudi finestre e rimetti le chiavi nella cassetta.</p>
    `
  },
  {
    icon: '📶',
    title: 'Connessione WiFi',
    content: `
      <p><strong>Rete:</strong> Villa_Bella_Vista_Guest</p>
      <p><strong>Password:</strong> WelcomeToVilla</p>
    `
  },
  {
    icon: '🎬',
    title: 'Video Guide',
    content: `<p><a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">Apri la video guida</a></p>`
  },
  {
    icon: '📋',
    title: 'Regole della Casa',
    content: '<p>Rispetta il silenzio dalle 22:00 alle 08:00. Vietato fumare all\'interno. Animali su richiesta.</p>'
  },
  {
    icon: '🗑️',
    title: 'Rifiuti',
    content: '<p>Raccolta differenziata: organico, plastica, carta e vetro separati. Esporre i sacchi la sera prima del ritiro.</p>'
  },
  {
    icon: '🛒',
    title: 'Supermercati',
    content: `
      <ul>
        <li><a href="https://maps.google.com/?q=Conad+Roma" target="_blank" rel="noopener noreferrer">Conad (5 min)</a></li>
        <li><a href="https://maps.google.com/?q=Carrefour+Roma" target="_blank" rel="noopener noreferrer">Carrefour Market (7 min)</a></li>
      </ul>
    `
  },
  {
    icon: '📸',
    title: 'Attrazioni Locali',
    content: '<p>Centro storico, piazze principali e musei raggiungibili in metro in pochi minuti.</p>'
  },
  {
    icon: '🏖️',
    title: 'Spiagge e Relax',
    content: '<p>Lido di Ostia raggiungibile in circa 45 minuti con treno + metro.</p>'
  },
  {
    icon: '🍴',
    title: 'Dove Mangiare',
    content: `
      <ul>
        <li><a href="https://maps.google.com/?q=Da+Enzo+al+29+Roma" target="_blank" rel="noopener noreferrer">Da Enzo al 29</a> — cucina romana</li>
        <li><a href="https://maps.google.com/?q=Pizzarium+Bonci+Roma" target="_blank" rel="noopener noreferrer">Pizzarium Bonci</a> — pizza al taglio</li>
        <li><a href="https://maps.google.com/?q=Roscioli+Roma" target="_blank" rel="noopener noreferrer">Roscioli</a> — gourmet & salumeria</li>
        <li><a href="https://maps.google.com/?q=Trapizzino+Roma" target="_blank" rel="noopener noreferrer">Trapizzino</a> — street food</li>
      </ul>
    `
  },
  {
    icon: '🔗',
    title: 'Servizi Utili',
    content: '<p>Farmacia, bancomat e minimarket disponibili nel raggio di 300 metri.</p>'
  },
  {
    icon: '🧺',
    title: 'Lavanderia self-service',
    content: '<p>Lavanderia automatica a 6 minuti a piedi.</p>'
  },
  {
    icon: '🏥',
    title: 'Emergenze Sanitarie',
    content: '<p>Numero unico emergenze: <strong>112</strong>. Pronto soccorso più vicino a 12 minuti in auto.</p>'
  },
  {
    icon: '🅿️',
    title: 'Parcheggio',
    content: '<p>Parcheggio privato su prenotazione. In strada: strisce blu attive 08:00-20:00.</p>'
  },
  {
    icon: '🚌',
    title: 'Trasporti Pubblici',
    content: '<p>Fermata bus sotto casa, metro a 5 minuti a piedi.</p>'
  },
  {
    icon: '🎟️',
    title: 'Biglietti & Trasporti',
    content: '<p>I biglietti si acquistano in tabaccheria, app ATAC o alle macchinette in metro.</p>'
  },
  {
    icon: '🚕',
    title: 'Taxi',
    content: '<p>Taxi h24. Centrale radio taxi: +39 06 3570.</p>'
  },
  {
    icon: '🚨',
    title: 'Emergenza',
    content: '<p>Per urgenze chiama subito il 112 e poi avvisa l\'host.</p>'
  }
];

const box = document.getElementById('accordion');

sections.forEach((section, index) => {
  const item = document.createElement('article');
  item.className = 'item';

  item.innerHTML = `
    <button class="summary" type="button" aria-expanded="false" aria-controls="section-${index}">
      <span class="bubble">${section.icon}</span>
      <span class="title">${section.title}</span>
      <span class="chevron">⌄</span>
    </button>
    <div class="content" id="section-${index}" hidden>
      ${section.content}
    </div>
  `;

  const trigger = item.querySelector('.summary');
  const content = item.querySelector('.content');

  trigger.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    content.hidden = !isOpen;
  });

  box.appendChild(item);
});
