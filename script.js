// Fonctionnalité Boîte Lumière PRO avec Navigation Flèches
// Tout en français pour facile compréhension
document.addEventListener('DOMContentLoaded', function() {
    const cartes = Array.from(document.querySelectorAll('.carte-manga'));
    const modal = document.getElementById('modal-boite-lumiere');
    const imageModal = document.getElementById('image-modal');
    const texteLegende = document.getElementById('legende-texte');
    const btnFermer = document.querySelector('.fermer');
    const btnPrev = document.getElementById('prev-btn');
    const btnNext = document.getElementById('next-btn');

    let indexActuel = 0;

    // Ouvre modal sur carte (trouve index)
    cartes.forEach((carte, index) => {
        carte.addEventListener('click', function() {
            indexActuel = index;
            afficherImage(indexActuel);
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Navigation suivante/précédente
    function afficherImage(index) {
        const carte = cartes[index];
        const img = carte.querySelector('img');
        const legende = carte.querySelector('figcaption').innerHTML;
        
        imageModal.src = img.src;
        texteLegende.innerHTML = legende;
    }

    btnNext.addEventListener('click', function() {
        indexActuel = (indexActuel + 1) % cartes.length;
        afficherImage(indexActuel);
    });

    btnPrev.addEventListener('click', function() {
        indexActuel = (indexActuel - 1 + cartes.length) % cartes.length;
        afficherImage(indexActuel);
    });

    // Clavier flèches + Échap
    document.addEventListener('keydown', function(e) {
        if (!modal.style.display || modal.style.display === 'none') return;
        
        if (e.key === 'ArrowRight') btnNext.click();
        if (e.key === 'ArrowLeft') btnPrev.click();
        if (e.key === 'Escape') fermerModal();
    });

    // Ferme modal (clic fond + ×)
    btnFermer.addEventListener('click', fermerModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) fermerModal();
    });

    function fermerModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Animations scroll cartes (inchangé)
    window.addEventListener('scroll', function() {
        cartes.forEach(carte => {
            const hautCarte = carte.getBoundingClientRect().top;
            const visible = 150;
            if (hautCarte < window.innerHeight - visible) {
                carte.style.opacity = '1';
                carte.style.transform = 'translateY(0)';
            }
        });
    });
});
