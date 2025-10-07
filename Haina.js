const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const cardText = card.querySelector('.card-text');
        cardText.classList.toggle('hidden'); 
    });
});
