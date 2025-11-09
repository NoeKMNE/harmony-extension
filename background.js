// Liste par défaut des sites à bloquer
const DEFAULT_BLOCKED_SITES = [
  'onlyfans.com',
  'pornhub.com',
  'xvideos.com',
  'xnxx.com',
  'redtube.com',
  'youporn.com',
  'tube8.com',
  'spankbang.com',
  'xhamster.com',
  'chaturbate.com'
];

// Initialisation au démarrage
chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.local.get(['blockedSites', 'stats', 'settings', 'uninstallRequest']);
  
  if (!data.blockedSites) {
    await chrome.storage.local.set({ blockedSites: DEFAULT_BLOCKED_SITES });
  }
  
  if (!data.stats) {
    await chrome.storage.local.set({
      stats: {
        installDate: Date.now(),
        blockedAttempts: 0,
        timesSaved: 0,
        moneySaved: 0,
        lastBlockDate: null,
        dailyBlocks: [],
        streakDays: 0
      }
    });
  }
  
  if (!data.settings) {
    await chrome.storage.local.set({
      settings: {
        theme: 'blue',
        backgroundImage: 'nature1',
        trustedContact: '',
        averageSpending: 50,
        motivationalQuotes: true,
        notifications: true
      }
    });
  }
});

// Vérifier si une URL doit être bloquée
function shouldBlockUrl(url) {
  if (!url) return false;
  
  return chrome.storage.local.get(['blockedSites']).then(data => {
    const blockedSites = data.blockedSites || DEFAULT_BLOCKED_SITES;
    const urlLower = url.toLowerCase();
    
    return blockedSites.some(site => {
      const siteLower = site.toLowerCase();
      return urlLower.includes(siteLower);
    });
  });
}

// Mettre à jour les statistiques
async function updateStats() {
  const data = await chrome.storage.local.get(['stats', 'settings']);
  const stats = data.stats || {};
  const settings = data.settings || {};
  
  stats.blockedAttempts = (stats.blockedAttempts || 0) + 1;
  stats.lastBlockDate = Date.now();
  
  // Calculer le temps économisé (en moyenne 30 min par session évitée)
  stats.timesSaved = (stats.blockedAttempts || 0) * 30;
  
  // Calculer l'argent économisé
  const avgSpending = settings.averageSpending || 50;
  stats.moneySaved = Math.round((stats.blockedAttempts || 0) * (avgSpending / 10));
  
  // Mettre à jour les blocks quotidiens
  const today = new Date().toDateString();
  if (!stats.dailyBlocks) stats.dailyBlocks = [];
  
  const todayBlock = stats.dailyBlocks.find(b => b.date === today);
  if (todayBlock) {
    todayBlock.count++;
  } else {
    stats.dailyBlocks.push({ date: today, count: 1 });
  }
  
  // Garder seulement les 30 derniers jours
  if (stats.dailyBlocks.length > 30) {
    stats.dailyBlocks = stats.dailyBlocks.slice(-30);
  }
  
  // Calculer le streak
  stats.streakDays = calculateStreak(stats.dailyBlocks);
  
  await chrome.storage.local.set({ stats });
  
  // Notification
  if (settings.notifications && stats.blockedAttempts % 5 === 0) {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: '🎉 Belle progression !',
      message: `Tu as évité ${stats.blockedAttempts} tentations. Continue comme ça !`
    });
  }
}

// Calculer le streak de jours consécutifs
function calculateStreak(dailyBlocks) {
  if (!dailyBlocks || dailyBlocks.length === 0) return 0;
  
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toDateString();
    
    if (dailyBlocks.some(b => b.date === dateStr)) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

// Bloquer les requêtes web
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return; // Ignorer les iframes
  
  const shouldBlock = await shouldBlockUrl(details.url);
  
  if (shouldBlock) {
    await updateStats();
    
    // Rediriger vers la page de blocage
    chrome.tabs.update(details.tabId, {
      url: chrome.runtime.getURL('blocked.html')
    });
  }
});

// Gérer les messages de l'interface
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStats') {
    chrome.storage.local.get(['stats', 'settings']).then(sendResponse);
    return true;
  }
  
  if (request.action === 'updateSettings') {
    chrome.storage.local.set({ settings: request.settings }).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'addBlockedSite') {
    chrome.storage.local.get(['blockedSites']).then(data => {
      const sites = data.blockedSites || [];
      if (!sites.includes(request.site)) {
        sites.push(request.site);
        chrome.storage.local.set({ blockedSites: sites }).then(() => {
          sendResponse({ success: true });
        });
      } else {
        sendResponse({ success: false, message: 'Site déjà bloqué' });
      }
    });
    return true;
  }
  
  if (request.action === 'removeBlockedSite') {
    chrome.storage.local.get(['blockedSites']).then(data => {
      const sites = data.blockedSites || [];
      const filtered = sites.filter(s => s !== request.site);
      chrome.storage.local.set({ blockedSites: filtered }).then(() => {
        sendResponse({ success: true });
      });
    });
    return true;
  }
  
  if (request.action === 'requestUninstall') {
    // Demande de désinstallation avec délai de 48h
    const uninstallDate = Date.now() + (48 * 60 * 60 * 1000);
    chrome.storage.local.set({ 
      uninstallRequest: {
        requested: true,
        date: Date.now(),
        executeDate: uninstallDate
      }
    }).then(() => {
      // Programmer une alarme pour dans 48h
      chrome.alarms.create('uninstallCheck', { when: uninstallDate });
      sendResponse({ success: true, executeDate: uninstallDate });
    });
    return true;
  }
  
  if (request.action === 'cancelUninstall') {
    chrome.storage.local.remove('uninstallRequest').then(() => {
      chrome.alarms.clear('uninstallCheck');
      sendResponse({ success: true });
    });
    return true;
  }
});

// Vérifier la demande de désinstallation
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'uninstallCheck') {
    const data = await chrome.storage.local.get(['uninstallRequest']);
    if (data.uninstallRequest && data.uninstallRequest.requested) {
      // Notification finale
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Harmonie - Désinstallation',
        message: 'Le délai de 48h est écoulé. Tu peux maintenant désinstaller l\'extension si tu le souhaites.'
      });
    }
  }
});