
const playButton = document.getElementById("playButton");
const loader = document.getElementById("loader");
const progressBar = document.getElementById("progressBar");
const percent = document.getElementById("percent");
const loadingText = document.getElementById("loadingText");
const loaderMessage = document.getElementById("loaderMessage");
const closeLoader = document.getElementById("closeLoader");

let loadingInterval = null;
let loadingProgress = 0;

const loadingSteps = [
  "Подготовка игрового интерфейса...",
  "Проверка браузера...",
  "Подготовка графики...",
  "Инициализация MBGTASA...",
  "Почти готово..."
];

playButton.addEventListener("click", startGame);

function startGame() {
  loader.classList.add("active");

  loadingProgress = 0;

  progressBar.style.width = "0%";
  percent.textContent = "0%";

  loadingText.textContent = "INITIALIZING...";
  loaderMessage.textContent = loadingSteps[0];

  clearInterval(loadingInterval);

  loadingInterval = setInterval(() => {
    loadingProgress += Math.floor(Math.random() * 5) + 2;

    if (loadingProgress >= 100) {
      loadingProgress = 100;
    }

    progressBar.style.width = loadingProgress + "%";
    percent.textContent = loadingProgress + "%";

    if (loadingProgress < 20) {
      loadingText.textContent = "INITIALIZING...";
      loaderMessage.textContent = loadingSteps[0];
    } else if (loadingProgress < 40) {
      loadingText.textContent = "CHECKING SYSTEM...";
      loaderMessage.textContent = loadingSteps[1];
    } else if (loadingProgress < 60) {
      loadingText.textContent = "LOADING GRAPHICS...";
      loaderMessage.textContent = loadingSteps[2];
    } else if (loadingProgress < 85) {
      loadingText.textContent = "STARTING ENGINE...";
      loaderMessage.textContent = loadingSteps[3];
    } else {
      loadingText.textContent = "ALMOST READY...";
      loaderMessage.textContent = loadingSteps[4];
    }

    if (loadingProgress >= 100) {
      clearInterval(loadingInterval);

      loadingText.textContent = "WELCOME TO MBGTASA";

      loaderMessage.textContent =
        "Демонстрация готова. Игровой движок ещё не подключён.";

      closeLoader.textContent = "BACK TO WEBSITE";
    }

  }, 180);
}

closeLoader.addEventListener("click", () => {
  clearInterval(loadingInterval);

  loader.classList.remove("active");

  closeLoader.textContent = "CANCEL";
});
