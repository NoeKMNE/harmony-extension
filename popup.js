// Citations motivantes
const quotes = [
  "Chaque jour est une nouvelle opportunité de devenir la meilleure version de toi-même. 🌟",
  "Le courage, c'est de faire un petit pas chaque jour vers tes objectifs. 💪",
  "Tu es plus fort que tes tentations. Crois en toi ! 🦁",
  "La vraie liberté commence quand tu reprends le contrôle. 🕊️",
  "Chaque 'non' à une tentation est un 'oui' à ton avenir. ✨",
  "Tu n'es pas seul dans ce voyage. Continue, tu y arrives ! 🌈",
  "Les petites victoires d'aujourd'hui sont les grandes réussites de demain. 🏆",
  "Ta force intérieure est plus puissante que n'importe quelle addiction. 💎"
];

// Messages motivants selon les statistiques
const motivationMessages = [
  "Tu es incroyable ! Continue sur cette lancée ! 🎉",
  "Bravo pour ta détermination ! Chaque jour compte ! 🌟",
  "Tu fais des progrès remarquables ! Fier de toi ! 💪",
  "Ton engagement inspire ! Continue comme ça ! 🚀",
  "Tu prouves chaque jour que tu peux y arriver ! ⭐"
];

// Charger et afficher les statistiques
async function loadStats() {
  const response = await chrome.runtime.sendMessage({ action: 'getStats' });
  const stats = response.stats || {};
  const settings = response.settings || {};

  // Mettre à jour les statistiques
  document.getElementById('streakDays').textContent = stats.streakDays || 0;
  document.getElementById('blockedAttempts').textContent = stats.blockedAttempts || 0;
  
  const hours = Math.floor((stats.timesSaved || 0) / 60);
  const minutes = (stats.timesSaved || 0) % 60;
  document.getElementById('timesSaved').textContent = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  
  document.getElementById('moneySaved').textContent = `${stats.moneySaved || 0}€`;

  // Citation aléatoire
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById('quoteText').textContent = randomQuote;

  // Message motivant
  const randomMotivation = motivationMessages[Math.floor(Math.random() * motivationMessages.length)];
  document.getElementById('motivationText').textContent = randomMotivation;

  // Créer le graphique
  createWeekChart(stats.dailyBlocks || []);
}

// Créer le graphique des 7 derniers jours
function createWeekChart(dailyBlocks) {
  const chartContainer = document.getElementById('weekChart');
  chartContainer.innerHTML = '';

  const today = new Date();
  const weekData = [];

  // Préparer les données des 7 derniers jours
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toDateString();
    
    const dayData = dailyBlocks.find(b => b.date === dateStr);
    const count = dayData ? dayData.count : 0;
    
    // Jour de la semaine en français
    const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    const dayName = dayNames[date.getDay()];
    
    weekData.push({
      day: dayName,
      count: count
    });
  }

  // Trouver le maximum pour normaliser les hauteurs
  const maxCount = Math.max(...weekData.map(d => d.count), 1);

  // Créer les barres
  weekData.forEach(data => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    const height = (data.count / maxCount) * 100;
    bar.style.height = `${Math.max(height, 10)}%`;
    
    const label = document.createElement('div');
    label.className = 'chart-bar-label';
    label.textContent = data.day;
    
    bar.appendChild(label);
    bar.title = `${data.day}: ${data.count} blocage${data.count > 1 ? 's' : ''}`;
    
    chartContainer.appendChild(bar);
  });
}

// Bouton paramètres
document.getElementById('settingsBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('settings.html') });
});

// Bouton respiration
document.getElementById('breatheBtn').addEventListener('click', () => {
  showBreathingExercise();
});

// Bouton alternatives
document.getElementById('alternativesBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('alternatives.html') });
});

// Exercice de respiration
function showBreathingExercise() {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(102, 126, 234, 0.95);
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    color: white;
  `;

  const circle = document.createElement('div');
  circle.style.cssText = `
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 48px;
    margin-bottom: 30px;
    animation: breathe 8s infinite;
  `;
  circle.textContent = '🌸';

  const instruction = document.createElement('p');
  instruction.style.cssText = `
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 10px;
  `;
  instruction.textContent = 'Inspire...';

  const timer = document.createElement('p');
  timer.style.cssText = `
    font-size: 18px;
    opacity: 0.8;
    margin-bottom: 30px;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Terminer';
  closeBtn.style.cssText = `
    padding: 12px 24px;
    background: white;
    color: #667eea;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
  `;
  closeBtn.onclick = () => overlay.remove();

  overlay.appendChild(circle);
  overlay.appendChild(instruction);
  overlay.appendChild(timer);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  // Ajouter l'animation CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      25% { transform: scale(1.3); }
      50% { transform: scale(1); }
      75% { transform: scale(1.3); }
    }
  `;
  document.head.appendChild(style);

  // Cycle de respiration
  let cycle = 0;
  const maxCycles = 3;
  
  const breathCycle = setInterval(() => {
    const phase = cycle % 4;
    
    switch(phase) {
      case 0:
        instruction.textContent = 'Inspire profondément...';
        timer.textContent = '4 secondes';
        break;
      case 1:
        instruction.textContent = 'Retiens ta respiration...';
        timer.textContent = '4 secondes';
        break;
      case 2:
        instruction.textContent = 'Expire lentement...';
        timer.textContent = '4 secondes';
        break;
      case 3:
        instruction.textContent = 'Pause...';
        timer.textContent = '4 secondes';
        break;
    }
    
    cycle++;
    
    if (cycle >= maxCycles * 4) {
      clearInterval(breathCycle);
      instruction.textContent = '✨ Bien joué ! Tu te sens mieux ?';
      timer.textContent = '';
    }
  }, 4000);
}

// Charger les stats au démarrage
loadStats();