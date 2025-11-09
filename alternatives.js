// Gérer le filtrage par catégorie
const categoryButtons = document.querySelectorAll('.category-btn');
const altCards = document.querySelectorAll('.alt-card');

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Retirer la classe active de tous les boutons
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    
    // Ajouter la classe active au bouton cliqué
    button.classList.add('active');
    
    // Obtenir la catégorie sélectionnée
    const selectedCategory = button.getAttribute('data-category');
    
    // Filtrer les cartes
    altCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      
      if (selectedCategory === 'all' || cardCategory === selectedCategory) {
        card.classList.remove('hidden');
        // Réinitialiser l'animation
        card.style.animation = 'none';
        setTimeout(() => {
          card.style.animation = '';
        }, 10);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Bouton retour
document.getElementById('backBtn').addEventListener('click', () => {
  window.close();
});

// Suivre les clics sur les alternatives (pour les statistiques)
document.querySelectorAll('.alt-btn').forEach(link => {
  link.addEventListener('click', () => {
    // On pourrait ajouter un suivi ici si nécessaire
    console.log('Alternative cliquée:', link.href);
  });
});