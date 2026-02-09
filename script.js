document.addEventListener('DOMContentLoaded', () => {
  const card = document.getElementById('card');
  const flipBtn = document.getElementById('flip-btn');
  const flipBtnBack = document.getElementById('flip-btn-back');

  function flipCard() {
    card.classList.toggle('is-flipped');
  }

  flipBtn.addEventListener('click', flipCard);
  flipBtnBack.addEventListener('click', flipCard);
});
