import './style.css'
import './style.css'

const card = document.querySelector('.card');

if (card) {
    card.addEventListener('click', () => {
        card.classList.toggle('card-check');
    });
}