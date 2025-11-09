// Messages d'encouragement variés
const encouragementMessages = [
  "💚 Bravo d'avoir fait le choix de te protéger. Tu es sur le bon chemin !",
  "🌟 Chaque fois que tu résistes, tu deviens plus fort. Continue !",
  "💪 Tu prends soin de toi, et c'est ce qui compte le plus !",
  "✨ Ta détermination est inspirante. Ne lâche rien !",
  "🎯 Tu fais des progrès incroyables. Fier de toi !",
  "🦁 Tu as la force de changer. Crois en toi !",
  "🌈 Chaque jour est une nouvelle victoire. Célèbre-la !",
  "💎 Tu mérites le meilleur. Continue à prendre soin de toi !"
];

// Charger les statistiques
async function loadStats() {
  try {
    const response = await chrome.runtime.sendMessage({ action: 'getStats' });
    const stats = response.stats || {};
    
    // Mettre à jour les statistiques affichées
    document.getElementById('blockedCount').textContent = stats.blockedAttempts || 0;
    document.getElementById('streakCount').textContent = stats.streakDays || 0;
    
    // Afficher un message d'encouragement aléatoire
    const randomMessage = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
    document.getElementById('encouragementText').textContent = randomMessage;
  } catch (error) {
    console.error('Erreur lors du chargement des stats:', error);
  }
}

// Gérer les clics sur les alternatives
document.querySelectorAll('.alt-card').forEach(card => {
  card.addEventListener('click', () => {
    const url = card.getAttribute('data-url');
    if (url) {
      window.location.href = url;
    }
  });
});

// Bouton respiration
document.getElementById('breatheBtn').addEventListener('click', () => {
  showBreathingExercise();
});

// Bouton fermer l'onglet
document.getElementById('closeTabBtn').addEventListener('click', () => {
  window.close();
});

// Lien vers le tableau de bord
document.getElementById('dashboardLink').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

// Exercice de respiration
function showBreathingExercise() {
  // Créer l'overlay
  const overlay = document.createElement('div');
  overlay.className = 'breathing-overlay';
  
  const circle = document.createElement('div');
  circle.className = 'breathing-circle';
  circle.textContent = '🌸';
  
  const text = document.createElement('div');
  text.className = 'breathing-text';
  text.textContent = 'Inspire...';
  
  const timer = document.createElement('div');
  timer.className = 'breathing-timer';
  timer.textContent = '4 secondes';
  
  const closeBtn = document.createElement('button');
  closeBtn.className = 'breathing-close';
  closeBtn.textContent = 'Terminer';
  closeBtn.onclick = () => overlay.remove();
  
  overlay.appendChild(circle);
  overlay.appendChild(text);
  overlay.appendChild(timer);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);
  
  // Ajouter l'animation CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      25% { transform: scale(1.4); }
      50% { transform: scale(1); }
      75% { transform: scale(1.4); }
    }
    .breathing-circle {
      animation: breathe 16s infinite;
    }
  `;
  document.head.appendChild(style);
  
  // Cycle de respiration (3 cycles complets)
  let cycle = 0;
  const maxCycles = 3;
  const phases = [
    { text: 'Inspire profondément...', duration: '4 secondes' },
    { text: 'Retiens ta respiration...', duration: '4 secondes' },
    { text: 'Expire lentement...', duration: '4 secondes' },
    { text: 'Pause...', duration: '4 secondes' }
  ];
  
  let phaseIndex = 0;
  
  const breathCycle = setInterval(() => {
    const phase = phases[phaseIndex];
    text.textContent = phase.text;
    timer.textContent = phase.duration;
    
    phaseIndex++;
    
    if (phaseIndex >= phases.length) {
      phaseIndex = 0;
      cycle++;
    }
    
    if (cycle >= maxCycles) {
      clearInterval(breathCycle);
      text.textContent = '✨ Excellent ! Tu te sens mieux ?';
      timer.textContent = '';
      circle.style.animation = 'none';
    }
  }, 4000);
}

// Charger les stats au démarrage
loadStats();

// Effet de particules en arrière-plan (optionnel, pour l'ambiance)
function createFloatingElements() {
  const container = document.querySelector('.container');
  const elements = ['🌸', '✨', '💫', '🌟'];
  
  setInterval(() => {
    if (document.querySelectorAll('.floating-element').length < 10) {
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.textContent = elements[Math.floor(Math.random() * elements.length)];
      element.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: 100%;
        font-size: ${20 + Math.random() * 20}px;
        opacity: 0.6;
        pointer-events: none;
        animation: float ${5 + Math.random() * 5}s linear forwards;
        z-index: 0;
      `;
      
      container.appendChild(element);
      
      setTimeout(() => element.remove(), 10000);
    }
  }, 2000);
  
  // Ajouter l'animation de flottement
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      to {
        transform: translateY(-120vh) translateX(${Math.random() * 200 - 100}px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Lancer les effets visuels
createFloatingElements();