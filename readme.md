# 🌸 Harmonie - Extension de Navigateur Bienveillante

**Harmonie** est une extension de navigateur conçue pour t'aider à reprendre le contrôle de ton temps en ligne de manière bienveillante et respectueuse.

## ✨ Fonctionnalités

### 🛡️ Protection intelligente
- Blocage automatique des sites problématiques
- Liste personnalisable de sites à bloquer
- Redirection vers des alternatives positives

### 📊 Suivi motivant
- Tableau de bord avec statistiques de progression
- Compteur de jours sans visite (streak)
- Estimation du temps et de l'argent économisés
- Graphiques de progression sur 7 jours

### 🎨 Interface personnalisable
- Choix de thèmes de couleurs
- Images de fond apaisantes
- Citations motivantes quotidiennes
- Design épuré et moderne

### 💪 Outils de bien-être
- Exercice de respiration guidée intégré
- Suggestions d'activités alternatives enrichissantes
- Messages d'encouragement personnalisés

### 👥 Système de soutien
- Personne de confiance notifiée en cas de demande de désinstallation
- Délai de réflexion de 48h pour la désinstallation
- Dialogue empathique avant toute action importante

## 📦 Installation

### Prérequis
- Navigateur Chrome, Edge, Brave ou tout navigateur basé sur Chromium
- (Firefox compatible avec quelques modifications du manifest)

### Étapes d'installation

1. **Télécharge les fichiers**
   - Crée un dossier nommé `harmonie-extension`
   - Copie tous les fichiers de l'extension dans ce dossier

2. **Structure des fichiers**
   ```
   harmonie-extension/
   ├── manifest.json
   ├── background.js
   ├── popup.html
   ├── popup.css
   ├── popup.js
   ├── blocked.html
   ├── blocked.css
   ├── blocked.js
   ├── settings.html
   ├── settings.css
   ├── settings.js
   ├── alternatives.html
   ├── alternatives.css
   ├── alternatives.js
   └── icons/
       ├── icon16.png
       ├── icon48.png
       └── icon128.png
   ```

3. **Crée les icônes**
   - Crée un dossier `icons` dans le dossier de l'extension
   - Tu peux utiliser n'importe quel générateur d'icônes en ligne
   - Ou temporairement, créer des fichiers PNG simples de 16x16, 48x48 et 128x128 pixels
   - Recommandation : Utilise un symbole de fleur 🌸 pour représenter Harmonie

4. **Charge l'extension dans Chrome/Edge**
   - Ouvre ton navigateur
   - Va dans `Menu` → `Extensions` → `Gérer les extensions`
   - Active le **Mode développeur** (en haut à droite)
   - Clique sur **Charger l'extension non empaquetée**
   - Sélectionne le dossier `harmonie-extension`
   - L'extension devrait maintenant apparaître dans ta barre d'outils !

5. **Pour Firefox**
   - Modifie `manifest.json` : change `"manifest_version": 3` en `"manifest_version": 2`
   - Va dans `about:debugging`
   - Clique sur **Ce Firefox** → **Charger un module complémentaire temporaire**
   - Sélectionne le fichier `manifest.json`

## 🎯 Utilisation

### Premier lancement
1. Clique sur l'icône Harmonie dans ta barre d'outils
2. Découvre ton tableau de bord personnalisé
3. Configure tes préférences dans les paramètres

### Personnalisation
- **Paramètres** : Clique sur l'icône ⚙️ pour accéder à la configuration
- **Thèmes** : Choisis parmi 4 thèmes de couleurs apaisants
- **Sites bloqués** : Ajoute ou retire des sites de la liste
- **Contact de confiance** : Configure une personne qui sera notifiée si tu souhaites désinstaller

### Quotidien
- Le blocage est automatique et transparent
- Si tu tentes d'accéder à un site bloqué, tu seras redirigé vers une page apaisante
- Consulte régulièrement ton tableau de bord pour suivre tes progrès
- Utilise les alternatives suggérées pour remplacer tes anciennes habitudes

### Outils disponibles
- **Respiration guidée** : Clique sur "Prendre une pause" pour un exercice de 3 cycles
- **Alternatives** : Découvre des centaines d'activités enrichissantes
- **Statistiques** : Suis ton évolution jour après jour

## 🔒 Sécurité et confidentialité

### Données collectées
- **Aucune donnée n'est envoyée à des serveurs externes**
- Toutes les statistiques sont stockées localement sur ton navigateur
- Aucun tracking, aucune publicité, aucune télémétrie

### Données stockées localement
- Liste des sites bloqués
- Statistiques de progression (dates, compteurs)
- Préférences personnelles (thème, images)
- Email de la personne de confiance (optionnel)

### Permissions requises
- `storage` : Pour sauvegarder tes préférences
- `tabs` : Pour détecter les sites visités
- `webNavigation` : Pour bloquer les redirections
- `alarms` : Pour le délai de désinstallation
- `notifications` : Pour les messages motivants

## ⚠️ Désinstallation éthique

Harmonie respecte ton autonomie tout en t'encourageant à réfléchir :

1. **Demande de désinstallation** : Accessible dans les paramètres
2. **Délai de 48h** : Période de réflexion obligatoire
3. **Notification** : Ta personne de confiance est informée (si configurée)
4. **Annulation possible** : Tu peux annuler à tout moment pendant le délai
5. **Dialogue bienveillant** : Des questions pour comprendre tes raisons

## 🛠️ Développement futur

### Fonctionnalités prévues
- [ ] Synchronisation entre appareils
- [ ] Application mobile compagnon
- [ ] Groupes de soutien communautaires
- [ ] Objectifs personnalisés et défis
- [ ] Intégration avec des thérapeutes
- [ ] Export des statistiques

### Pour les développeurs
- L'extension est open-source (à définir la licence)
- Les contributions sont bienvenues
- Respecte les principes éthiques du projet

## 📝 Licence

À définir (suggestion : MIT ou GPL-3.0)

## 💚 Support

Pour toute question ou suggestion :
- Crée une issue sur GitHub (à créer)
- Email : support@harmonie-app.com (à créer)

## 🙏 Remerciements

Merci d'utiliser Harmonie. Tu fais un choix courageux en prenant soin de toi.

**Rappelle-toi** : Chaque jour est une nouvelle opportunité. Tu es plus fort que tu ne le penses. 💪

---

*Fait avec 💚 pour ton bien-être*