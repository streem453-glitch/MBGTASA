
const playButtons = [
  document.getElementById("playButton"),
  document.getElementById("playButtonBottom")
];

const loader = document.getElementById("loader");
const progressBar = document.getElementById("progressBar");
const percent = document.getElementById("percent");
const loaderTitle = document.getElementById("loaderTitle");
const loaderMessage = document.getElementById("loaderMessage");
const closeLoader = document.getElementById("closeLoader");

const settingsButton = document.getElementById("settingsButton");
const settingsModal = document.getElementById("settingsModal");
const closeSettings = document.getElementById("closeSettings");
const settingsDone = document.getElementById("settingsDone");
const motionToggle = document.getElementById("motionToggle");

let timer = null;
let progress = 0;

const messages = [
  "Подготовка игрового интерфейса...",
  "Проверка браузера...",
  "Подготовка графики...",
  "Инициализация системы...",
  "Проверка игровых компонентов..."
];

function startGame() {
  clearInterval(timer);

  loader.classList.add("active");
  progress = 0;

  progressBar.style.width = "0%";
  percent.textContent = "0%";
  loaderTitle.textContent = "ПОДГОТОВКА...";
  loaderMessage.textContent = messages[0];
  closeLoader.textContent = "ОТМЕНА";

  timer = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 2;

    if (progress >= 100) progress = 100;

    progressBar.style.width = progress + "%";
    percent.textContent = progress + "%";

    if (progress < 20) {
      loaderTitle.textContent = "ПОДГОТОВКА...";
      loaderMessage.textContent = messages[0];
    } else if (progress < 40) {
      loaderTitle.textContent = "ПРОВЕРКА БРАУЗЕРА...";
      loaderMessage.textContent = messages[1];
    } else if (progress < 60) {
      loaderTitle.textContent = "ГРАФИКА...";
      loaderMessage.textContent = messages[2];
    } else if (progress < 85) {
      loaderTitle.textContent = "ИНИЦИАЛИЗАЦИЯ...";
      loaderMessage.textContent = messages[3];
    } else {
      loaderTitle.textContent = "ПОЧТИ ГОТОВО...";
      loaderMessage.textContent = messages[4];
    }

    if (progress === 100) {
      clearInterval(timer);

      loaderTitle.textContent = "MBGTASA READY";

      loaderMessage.textContent =
        "Демонстрация завершена. Настоящий игровой движок пока не подключён.";

      closeLoader.textContent = "ВЕРНУТЬСЯ НА САЙТ";
    }
  }, 160);
}

playButtons.forEach(button => {
  if (button) {
    button.addEventListener("click", startGame);
  }
});

closeLoader.addEventListener("click", () => {
  clearInterval(timer);
  loader.classList.remove("active");
});

settingsButton.addEventListener("click", () => {
  settingsModal.classList.add("active");
});

function hideSettings() {
  settingsModal.classList.remove("active");
}

closeSettings.addEventListener("click", hideSettings);
settingsDone.addEventListener("click", hideSettings);

settingsModal.addEventListener("click", event => {
  if (event.target === settingsModal) {
    hideSettings();
  }
});

motionToggle.addEventListener("change", () => {
  document.body.classList.toggle(
    "no-motion",
    !motionToggle.checked
  );
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    clearInterval(timer);
    loader.classList.remove("active");
    hideSettings();
  }
});
