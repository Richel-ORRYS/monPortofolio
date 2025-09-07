// le open-Modal
const modal = document.querySelector('.modal');
const toggleTriggers = document.querySelectorAll('.toggle-modal');

toggleTriggers.forEach(trigger => trigger.addEventListener("click",toggleModal));

function toggleModal(){
    modal.classList.toggle("active");
}


// arreter la propation du toggle au niveau de la modal-content

const modalContent = document.querySelector('.modal-content');
modalContent.addEventListener('click',handleModal);

function handleModal(event){
  event.stopPropagation();
}

/**Fin du open-modal */

/*****Le jeux interactif*****/
const game = document.getElementById('game');
  const scoreDisplay = document.getElementById('score');
  let score = 0;

  function generateSquares() {
    game.innerHTML = ''; // Réinitialise le plateau
    const total = 9;
    const greenIndex = Math.floor(Math.random() * total);

    for (let i = 0; i < total; i++) {
      const square = document.createElement('div');
      square.classList.add('square');
      if (i === greenIndex) {
        square.classList.add('green');
        square.addEventListener('click', () => {
          score++;
          scoreDisplay.textContent = `Score : ${score}`;
          generateSquares(); // Recommence
        });
      } else {
        square.addEventListener('click', () => {
          score = Math.max(0, score - 1);
          scoreDisplay.textContent = `Score : ${score}`;
          generateSquares(); // Recommence
        });
      }
      game.appendChild(square);
    }
  }

  generateSquares(); // Démarre le jeu

  /**Fin du jeux */

  /**confirmation du formulaire */
  const form = document.getElementById('contactForm');
    const confirmation = document.getElementById('confirmation');

    form.addEventListener('submit', function(e) {
      e.preventDefault(); // Empêche l'envoi réel
      confirmation.style.display = 'block'; // Affiche le message
      form.reset(); // Réinitialise le formulaire
    });
