'use strict';
// lo primero que haremos es identificar
// cuales son los archivos que vamos a llamar
// selecting elements //
const score0El = document.querySelector(`#score--0`);
const score1El = document.querySelector(`#score--1`);
const currentScore0El = document.querySelector(`#current--0`);
const currentScore1El = document.querySelector(`#current--1`);
const diceEl = document.querySelector(`.dice`);
const btnRollEl = document.querySelector(`.btn--roll`);
const btnHoldEl = document.querySelector(`.btn--hold`);
const btnNewEl = document.querySelector(`.btn--new`);
const player0El = document.querySelector(`.player--0`);
const player1El = document.querySelector(`.player--1`);
// starting condition //

let scores, currentScore, activePlayer, playing;

const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  score0El.textContent = 0;
  score1El.textContent = 0;
  currentScore0El.textContent = 0;
  currentScore1El.textContent = 0;
  playing = true;
  diceEl.classList.add(`hidden`);
  player0El.classList.remove(`player--winner`);
  player1El.classList.remove(`player--winner`);
  player0El.classList.add(`player--active`);
  player1El.classList.remove(`player--active`);
};
// aqui llamamos a nuestra funcion
init();
const swithcingPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  player0El.classList.toggle(`player--active`);
  player1El.classList.toggle(`player--active`);
};

// Aqui agregaremos la funcionalidad de los botones,
// 1 hacer que el boton me de un numero aleatorio
// recuerda almacenar el resultado do en una variable.
btnRollEl.addEventListener(`click`, function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6 + 1);
    // 2 mostrar el dado
    diceEl.classList.remove(`hidden`);
    diceEl.src = `dice-${dice}.png`;
    // 3 comprobar si es un ==1
    if (dice !== 1) {
      // en esta parate hacemos que se actualize el score dinamicamente.
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      swithcingPlayer();
    }
  }
});

// ahora tengo que trabajar en el boton de hold.
// las funciones que tiene el boton de hold.
//1. al precionar hold se cambia de jugador y los puntos se van al score.
btnHoldEl.addEventListener(`click`, function () {
  if (playing) {
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    //aqui verificaremos los scores para determinar un aganador.
    if (scores[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add(`player--winner`);
      diceEl.classList.add(`hidden`);

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove(`player--active`);
    } else {
      swithcingPlayer();
    }
  }
});

// con el boton new tenemos que restablecer los marcadores a cero//
// creamos una funcion que pudiera algvergar toda la info para el boton de //
// reset.
btnNewEl.addEventListener(`click`, init);
