// -------- CONSTANT --------
const ql = (selector) => document.querySelector(selector);
const qls = (selectors) => document.querySelectorAll(selectors);

const elements = {
  cards: qls(".card"),
  reset: ql(".reset-button"),
};

const state = {
  crownIndex: 0,
  selectedIndex: 0,
  isClicked: false,
};

const cards = [
  { name: "fishbone", src: "static/fishbone.jpg" },
  { name: "crown", src: "static/crown.jpg" },
];

const flipTime = 500;

// -------- LOGIC FUNCTION --------
function handleCardClick() {
  const cardQueue = [...elements.cards];
  const [selected] = cardQueue.splice(state.selectedIndex, 1);
  cardQueue.push(selected);
  cardQueue.forEach((el, i) => {
    setTimeout(() => {
      if (i == state.crownIndex) {
        playFlipAnimation(el, cards[1]);
      } else {
        playFlipAnimation(el, cards[0]);
      }
    }, flipTime * i);
    setTimeout(() => {
      showResetButton();
    }, cardQueue.length * flipTime);
  });
}

function resetGame() {
  state.crownIndex = Math.floor(Math.random() * elements.cards.length);
  state.isClicked = false;
}

// -------- UI --------
function playFlipAnimation(el, card) {
  el.classList.add("flip");
  setTimeout(() => {
    el.src = card.src;
    el.classList.remove("flip");
  }, flipTime / 2);
}

function showResetButton() {
  elements.reset.classList.remove("hidden");
}

function resetScreen() {
  elements.reset.classList.add("hidden");
  elements.cards.forEach((el) => {
    el.src = "static/back.jpg";
  });
}

// -------- EVENT LISTENER -------
elements.cards.forEach((el, i) => {
  el.addEventListener("click", (ev) => {
    if (!state.isClicked) {
      state.isClicked = true;
      state.selectedIndex = i;
      handleCardClick();
    }
  });
});

elements.reset.addEventListener("click", () => {
  resetGame();
  resetScreen();
});

// -------- INITIALZATION --------
state.crownIndex = Math.floor(Math.random() * elements.cards.length);
