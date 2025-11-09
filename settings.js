let currentSettings = {};
let currentBlockedSites = [];

// Charger les paramètres au démarrage
async function loadSettings() {
  try {
    const response = await chrome.runtime.sendMessage({ action: 'getStats' });
    currentSettings = response.settings || {};
    
    const sitesData = await chrome.storage.local.get(['blockedSites']);
    currentBlockedSites = sitesData.blockedSites || [];
    
    // Appliquer les paramètres à l'interface
    applySettingsToUI();
    displayBlockedSites();
    checkUninstallStatus();
  } catch (error) {
    console.error('Erreur lors du chargement des paramètres:', error);
  }
}

// Appliquer les paramètres à l'interface
function applySettingsToUI() {
  // Thème
  document.getElementById('themeSelect').value = currentSettings.theme || 'blue';
  
  // Image de fond
  const selectedImage = currentSettings.backgroundImage || 'nature1';
  document.querySelectorAll('.image-option').forEach(option => {
    if (option.getAttribute('data-image') === selectedImage) {
      option.classList.add('selected');
    } else {
      option.classList.remove('selected');
    }
  });
  
  // Contact de confiance
  document.getElementById('trustedContactInput').value = currentSettings.trustedContact || '';
  
  // Dépense moyenne
  document.getElementById('avgSpendingInput').value = currentSettings.averageSpending || 50;
  
  // Notifications
  document.getElementById('notificationsCheck').checked = currentSettings.notifications !== false;
  document.getElementById('quotesCheck').checked = currentSettings.motivationalQuotes !== false;
}

// Afficher la liste des sites bloqués
function displayBlockedSites() {
  const container = document.getElementById('blockedSitesList');
  container.innerHTML = '';
  
  if (currentBlockedSites.length === 0) {
    container.innerHTML = '<p style="color: #888; text-align: center; padding: 20px;">Aucun site bloqué pour le moment</p>';
    return;
  }
  
  currentBlockedSites.forEach(site => {
    const siteItem = document.createElement('div');
    siteItem.className = 'site-item';
    
    const siteName = document.createElement('span');
    siteName.className = 'site-name';
    siteName.textContent = site;
    
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-site-btn';
    removeBtn.textContent = '✕ Retirer';
    removeBtn.onclick = () => removeSite(site);
    
    siteItem.appendChild(siteName);
    siteItem.appendChild(removeBtn);
    container.appendChild(siteItem);
  });
}

// Ajouter un site
document.getElementById('addSiteBtn').addEventListener('click', async () => {
  const input = document.getElementById('newSiteInput');
  const newSite = input.value.trim().toLowerCase();
  
  if (!newSite) {
    alert('Veuillez entrer un nom de domaine');
    return;
  }
  
  // Vérifier le format
  if (!newSite.includes('.')) {
    alert('Format invalide. Exemple: example.com');
    return;
  }
  
  try {
    const response = await chrome.runtime.sendMessage({ 
      action: 'addBlockedSite', 
      site: newSite 
    });
    
    if (response.success) {
      currentBlockedSites.push(newSite);
      displayBlockedSites();
      input.value = '';
      showMessage('Site ajouté avec succès !');
    } else {
      alert(response.message || 'Erreur lors de l\'ajout du site');
    }
  } catch (error) {
    console.error('Erreur:', error);
    alert('Erreur lors de l\'ajout du site');
  }
});

// Retirer un site
async function removeSite(site) {
  if (!confirm(`Êtes-vous sûr de vouloir débloquer ${site} ?`)) {
    return;
  }
  
  try {
    const response = await chrome.runtime.sendMessage({ 
      action: 'removeBlockedSite', 
      site: site 
    });
    
    if (response.success) {
      currentBlockedSites = currentBlockedSites.filter(s => s !== site);
      displayBlockedSites();
      showMessage('Site retiré avec succès !');
    }
  } catch (error) {
    console.error('Erreur:', error);
    alert('Erreur lors du retrait du site');
  }
}

// Gérer la sélection d'image
document.querySelectorAll('.image-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.image-option').forEach(opt => {
      opt.classList.remove('selected');
    });
    option.classList.add('selected');
    currentSettings.backgroundImage = option.getAttribute('data-image');
  });
});

// Gérer le changement de thème
document.getElementById('themeSelect').addEventListener('change', (e) => {
  currentSettings.theme = e.target.value;
});

// Sauvegarder les paramètres
document.getElementById('saveBtn').addEventListener('click', async () => {
  // Collecter tous les paramètres
  currentSettings.trustedContact = document.getElementById('trustedContactInput').value;
  currentSettings.averageSpending = parseInt(document.getElementById('avgSpendingInput').value) || 50;
  currentSettings.notifications = document.getElementById('notificationsCheck').checked;
  currentSettings.motivationalQuotes = document.getElementById('quotesCheck').checked;
  
  try {
    const response = await chrome.runtime.sendMessage({ 
      action: 'updateSettings', 
      settings: currentSettings 
    });
    
    if (response.success) {
      showMessage('Paramètres sauvegardés avec succès !');
    }
  } catch (error) {
    console.error('Erreur:', error);
    alert('Erreur lors de la sauvegarde des paramètres');
  }
});

// Annuler les modifications
document.getElementById('cancelBtn').addEventListener('click', () => {
  if (confirm('Annuler toutes les modifications non sauvegardées ?')) {
    loadSettings();
  }
});

// Demander la désinstallation
document.getElementById('requestUninstallBtn').addEventListener('click', async () => {
  const confirmMessage = `⚠️ ATTENTION ⚠️

Tu es sur le point de demander la désinstallation de Harmonie.

Un délai de réflexion de 48 heures sera appliqué.
Pendant ce temps, tu pourras annuler ta demande.

Es-tu vraiment sûr de vouloir continuer ?`;

  if (!confirm(confirmMessage)) {
    return;
  }
  
  // Dialogue de confirmation supplémentaire
  const reason = prompt('Peux-tu nous dire pourquoi tu veux désinstaller Harmonie ?\n(Cela nous aidera à améliorer l\'extension)\n\nTape "CONFIRMER" pour continuer :');
  
  if (reason !== 'CONFIRMER') {
    alert('Demande annulée. Tu peux continuer à utiliser Harmonie ! 💚');
    return;
  }
  
  try {
    const response = await chrome.runtime.sendMessage({ action: 'requestUninstall' });
    
    if (response.success) {
      const executeDate = new Date(response.executeDate);
      updateUninstallStatus(executeDate);
      
      // Envoyer un email à la personne de confiance si configurée
      if (currentSettings.trustedContact) {
        alert(`Une notification a été envoyée à ${currentSettings.trustedContact}`);
      }
    }
  } catch (error) {
    console.error('Erreur:', error);
    alert('Erreur lors de la demande de désinstallation');
  }
});

// Vérifier le statut de désinstallation
async function checkUninstallStatus() {
  try {
    const data = await chrome.storage.local.get(['uninstallRequest']);
    
    if (data.uninstallRequest && data.uninstallRequest.requested) {
      const executeDate = new Date(data.uninstallRequest.executeDate);
      updateUninstallStatus(executeDate);
    }
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// Mettre à jour l'affichage du statut de désinstallation
function updateUninstallStatus(executeDate) {
  const statusDiv = document.getElementById('uninstallStatus');
  statusDiv.classList.add('active');
  
  const now = new Date();
  const timeLeft = executeDate - now;
  const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
  
  statusDiv.innerHTML = `
    <strong>⏰ Demande de désinstallation en cours</strong><br>
    Temps restant: ${hoursLeft} heures<br>
    Disponible le: ${executeDate.toLocaleString('fr-FR')}<br><br>
    <button id="cancelUninstallBtn" class="btn btn-primary" style="margin-top: 8px;">
      Annuler la demande
    </button>
  `;
  
  // Masquer le bouton de demande
  document.getElementById('requestUninstallBtn').style.display = 'none';
  
  // Gérer l'annulation
  document.getElementById('cancelUninstallBtn').addEventListener('click', async () => {
    if (confirm('Es-tu sûr de vouloir annuler ta demande de désinstallation ?')) {
      try {
        const response = await chrome.runtime.sendMessage({ action: 'cancelUninstall' });
        
        if (response.success) {
          statusDiv.classList.remove('active');
          statusDiv.innerHTML = '';
          document.getElementById('requestUninstallBtn').style.display = 'block';
          showMessage('Demande annulée ! On est content que tu restes avec nous ! 💚');
        }
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de l\'annulation');
      }
    }
  });
}

// Afficher un message de confirmation
function showMessage(text) {
  const messageDiv = document.getElementById('saveMessage');
  messageDiv.textContent = text;
  messageDiv.style.display = 'block';
  
  setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 3000);
}

// Charger les paramètres au démarrage
loadSettings();