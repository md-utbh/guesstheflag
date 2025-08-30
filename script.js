document.addEventListener('DOMContentLoaded', () => {
  // --- DATA NEGARA ---
  const countries = [
    // Asia Tenggara
    { code: 'id', name: ['Indonesia'] },
    { code: 'my', name: ['Malaysia'] },
    { code: 'sg', name: ['Singapura'] },
    { code: 'th', name: ['Thailand'] },
    { code: 'vn', name: ['Vietnam'] },
    { code: 'ph', name: ['Filipina'] },
    { code: 'kh', name: ['Kamboja'] },
    { code: 'la', name: ['Laos'] },
    { code: 'mm', name: ['Myanmar'] },
    { code: 'bn', name: ['Brunei'] },
    // Asia Timur
    { code: 'jp', name: ['Jepang'] },
    { code: 'cn', name: ['Cina', 'China', 'Tiongkok'] },
    { code: 'kr', name: ['Korea Selatan'] },
    { code: 'kp', name: ['Korea Utara'] },
    { code: 'mn', name: ['Mongolia'] },
    { code: 'tw', name: ['Taiwan'] },
    // Eropa
    { code: 'gb', name: ['Inggris', 'United Kingdom', 'Britania Raya'] },
    { code: 'fr', name: ['Prancis'] },
    { code: 'de', name: ['Jerman'] },
    { code: 'it', name: ['Italia'] },
    { code: 'es', name: ['Spanyol'] },
    { code: 'pt', name: ['Portugal'] },
    { code: 'nl', name: ['Belanda'] },
    { code: 'be', name: ['Belgia'] },
    { code: 'ch', name: ['Swiss'] },
    { code: 'at', name: ['Austria'] },
    { code: 'se', name: ['Swedia'] },
    { code: 'no', name: ['Norwegia'] },
    { code: 'dk', name: ['Denmark'] },
    { code: 'fi', name: ['Finlandia'] },
    { code: 'ru', name: ['Rusia'] },
    { code: 'ua', name: ['Ukraina'] },
    { code: 'pl', name: ['Polandia'] },
    { code: 'gr', name: ['Yunani'] },
    { code: 'tr', name: ['Turki'] },
    // Timur Tengah
    { code: 'sa', name: ['Arab Saudi'] },
    { code: 'ae', name: ['Uni Emirat Arab', 'UEA'] },
    { code: 'qa', name: ['Qatar'] },
    { code: 'kw', name: ['Kuwait'] },
    { code: 'om', name: ['Oman'] },
    { code: 'bh', name: ['Bahrain'] },
    { code: 'ir', name: ['Iran'] },
    { code: 'iq', name: ['Irak'] },
    { code: 'sy', name: ['Suriah'] },
    { code: 'jo', name: ['Yordania'] },
    { code: 'lb', name: ['Lebanon'] },
    { code: 'ps', name: ['Palestina'] },
    { code: 'il', name: ['Israel'] },
    { code: 'eg', name: ['Mesir'] },
  ];

  // --- Variabel Global & State ---
  let username = '';
  let currentScore = 0;
  let lives = 3;
  let timerInterval;
  let timeLeft = 0;
  let currentMode = 0;
  let shuffledCountries = [];
  let currentCountryIndex = 0;
  let isGameActive = false;
  let settings = { bgm: true, sfx: true };

  // --- Seleksi Elemen DOM ---
  const screens = {
    username: document.getElementById('username-screen'),
    mainMenu: document.getElementById('main-menu-screen'),
    game: document.getElementById('game-screen'),
  };
  const modals = {
    modeSelection: document.getElementById('mode-selection-modal'),
    scoreboard: document.getElementById('scoreboard-modal'),
    countryList: document.getElementById('country-list-modal'),
    settings: document.getElementById('settings-modal'),
    gameOver: document.getElementById('game-over-modal'),
  };
  const audio = {
    bgm: document.getElementById('bgm'),
    tick: document.getElementById('sfx-tick'),
    tense: document.getElementById('sfx-tense'),
    correct: document.getElementById('sfx-correct'),
    wrong: document.getElementById('sfx-wrong'),
    alarm: document.getElementById('sfx-alarm'),
  };
  const usernameForm = document.getElementById('username-form');
  const usernameInput = document.getElementById('username-input');
  const welcomeMessage = document.getElementById('welcome-message');
  const welcomeMessageMobile = document.getElementById('welcome-message-mobile');
  const changeUsernameBtn = document.getElementById('change-username-btn');
  const startGameBtn = document.getElementById('start-game-btn');
  const scoreboardBtn = document.getElementById('scoreboard-btn');
  const countryListBtn = document.getElementById('country-list-btn');
  const settingsBtn = document.getElementById('settings-btn');
  const flagImage = document.getElementById('flag-image');
  const guessForm = document.getElementById('guess-form');
  const guessInput = document.getElementById('guess-input');
  const timerDisplay = document.getElementById('timer');
  const scoreDisplay = document.getElementById('score');
  const livesDisplay = document.getElementById('lives');
  const countdownOverlay = document.getElementById('countdown-overlay');
  const countdownText = document.getElementById('countdown-text');
  const finalScoreDisplay = document.getElementById('final-score');
  const gameOverMessage = document.getElementById('game-over-message');
  const playAgainBtn = document.getElementById('play-again-btn');
  const backToMenuBtn = document.getElementById('back-to-menu-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const bgmToggle = document.getElementById('bgm-toggle');
  const sfxToggle = document.getElementById('sfx-toggle');

  // --- Fungsi Inisialisasi ---
  function init() {
    loadSettings();
    loadUsername();
    setupEventListeners();
    populateCountryList();
  }

  function loadUsername() {
    const savedUsername = localStorage.getItem('flagQuizUsername');
    if (savedUsername) {
      username = savedUsername;
      welcomeMessage.textContent = `Selamat datang, ${username}!`;
      welcomeMessageMobile.textContent = `Selamat datang, ${username}!`;
      showScreen('mainMenu');
    } else {
      showScreen('username');
    }
  }

  function loadSettings() {
    const savedTheme = localStorage.getItem('flagQuizTheme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggle.checked = true;
    }

    const savedSettings = JSON.parse(localStorage.getItem('flagQuizSettings'));
    if (savedSettings) {
      settings = savedSettings;
    }
    bgmToggle.checked = settings.bgm;
    sfxToggle.checked = settings.sfx;
    // Atur volume audio
    Object.values(audio).forEach((a) => (a.volume = 0.5));
  }

  // --- Manajemen Tampilan (Screen & Modal) ---
  function showScreen(screenName) {
    Object.values(screens).forEach((screen) => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
    if (screenName === 'mainMenu') {
      playAudio(audio.bgm, true);
    } else {
      audio.bgm.pause();
      audio.bgm.currentTime = 0;
    }
  }

  function showModal(modal) {
    modal.classList.add('active');
  }

  function hideAllModals() {
    Object.values(modals).forEach((modal) => modal.classList.remove('active'));
  }

  // --- Event Listeners ---
  function setupEventListeners() {
    usernameForm.addEventListener('submit', (e) => {
      e.preventDefault();
      username = usernameInput.value.trim();
      if (username) {
        localStorage.setItem('flagQuizUsername', username);
        welcomeMessage.textContent = `Selamat datang, ${username}!`;
        welcomeMessageMobile.textContent = `Selamat datang, ${username}!`;
        showScreen('mainMenu');
      }
    });

    changeUsernameBtn.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin mengganti nama?')) {
        localStorage.removeItem('flagQuizUsername');
        window.location.reload();
      }
    });

    startGameBtn.addEventListener('click', () => showModal(modals.modeSelection));
    scoreboardBtn.addEventListener('click', () => {
      displayScoreboard(1); // Tampilkan mode default
      showModal(modals.scoreboard);
    });
    countryListBtn.addEventListener('click', () => showModal(modals.countryList));
    settingsBtn.addEventListener('click', () => showModal(modals.settings));

    document.querySelectorAll('.close-btn').forEach((btn) => {
      btn.addEventListener('click', hideAllModals);
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = parseInt(btn.dataset.time);
        hideAllModals();
        startCountdown();
      });
    });

    guessForm.addEventListener('submit', (e) => {
      e.preventDefault();
      checkAnswer();
    });

    playAgainBtn.addEventListener('click', () => {
      hideAllModals();
      startCountdown();
    });

    backToMenuBtn.addEventListener('click', () => {
      hideAllModals();
      showScreen('mainMenu');
    });

    themeToggle.addEventListener('change', () => {
      document.body.classList.toggle('dark-mode');
      const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      localStorage.setItem('flagQuizTheme', theme);
    });

    bgmToggle.addEventListener('change', () => {
      settings.bgm = bgmToggle.checked;
      saveSettings();
      if (!settings.bgm) stopAllAudio();
    });

    sfxToggle.addEventListener('change', () => {
      settings.sfx = sfxToggle.checked;
      saveSettings();
    });

    // Tangani klik di luar modal untuk menutupnya
    Object.entries(modals).forEach(([key, modal]) => {
      if (key !== 'gameOver') {
        modal.addEventListener('mousedown', (e) => {
          if (e.target === modal) {
            hideAllModals();
          }
        });
      }
    });

    // Papan Skor Tabs
    document.querySelectorAll('.tab-link').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab-link').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        displayScoreboard(parseInt(tab.dataset.mode));
      });
    });
  }

  // --- Logika Permainan ---
  const startCountdownAudio = document.getElementById('start-countdown');
  function startCountdown() {
    countdownOverlay.style.display = 'flex';
    let count = 3;
    countdownText.textContent = count;

    // Mainkan audio countdown khusus
    if (settings.sfx) {
      startCountdownAudio.currentTime = 0;
      startCountdownAudio.play();
    }

    const countdownInterval = setInterval(() => {
      count--;
      if (count > 0) {
        countdownText.textContent = count;
      } else {
        clearInterval(countdownInterval);
        countdownText.textContent = 'Go!';
        setTimeout(() => {
          countdownOverlay.style.display = 'none';
          startGame(currentMode);
        }, 800); // Tampilkan "Go!" selama 0.8 detik
      }
    }, 1000);
  }

  function startGame(minutes) {
    isGameActive = true;
    currentScore = 0;
    lives = 3;
    timeLeft = minutes * 60;

    shuffledCountries = [...countries].sort(() => 0.5 - Math.random());
    currentCountryIndex = 0;

    updateScoreDisplay();
    updateLivesDisplay();
    showScreen('game');
    nextQuestion();
    startTimer();
  }

  function nextQuestion() {
    if (!isGameActive) return;

    if (currentCountryIndex >= shuffledCountries.length) {
      shuffledCountries.sort(() => 0.5 - Math.random());
      currentCountryIndex = 0;
    }

    const country = shuffledCountries[currentCountryIndex];
    flagImage.src = `https://flagcdn.com/w320/${country.code}.png`;
    flagImage.alt = `Bendera ${country.name[0]}`;
    guessInput.value = '';
    guessInput.focus();
  }

  function checkAnswer() {
    if (!isGameActive) return;

    const userAnswer = guessInput.value.trim().toLowerCase();
    const currentCountry = shuffledCountries[currentCountryIndex];
    const correctAnswers = currentCountry.name.map((name) => name.toLowerCase());

    if (correctAnswers.includes(userAnswer)) {
      currentScore += 10;
      updateScoreDisplay();
      playAudio(audio.correct);
      currentCountryIndex++;
      nextQuestion();
    } else {
      lives--;
      updateLivesDisplay();
      playAudio(audio.wrong);
      guessInput.classList.add('shake');
      setTimeout(() => guessInput.classList.remove('shake'), 500);

      if (lives <= 0) {
        endGame('kehabisan nyawa');
      } else {
        currentCountryIndex++;
        nextQuestion();
      }
    }
  }

  function startTimer() {
    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();

      if (settings.sfx) {
        if (timeLeft <= 10 && timeLeft > 0) {
          // Hentikan audio tick
          if (!audio.tick.paused) {
            audio.tick.pause();
            audio.tick.currentTime = 0;
          }
          // Mulai audio tense jika belum berjalan
          if (audio.tense.paused) {
            audio.tense.currentTime = 0;
            audio.tense.loop = true;
            audio.tense.play();
          }
        } else if (timeLeft > 10) {
          // Hentikan audio tense
          if (!audio.tense.paused) {
            audio.tense.pause();
            audio.tense.currentTime = 0;
          }
          // Mainkan audio tick
          audio.tick.currentTime = 0;
          audio.tick.loop = false;
          audio.tick.play();
        }
      }

      if (timeLeft <= 0) {
        endGame('waktu habis');
      }
    }, 1000);
  }

  function endGame(reason) {
    if (!isGameActive) return;
    isGameActive = false;
    clearInterval(timerInterval);
    stopAllAudio();
    playAudio(audio.alarm);

    saveScore(currentMode, currentScore, username);

    gameOverMessage.textContent = `Anda ${reason}.`;
    finalScoreDisplay.textContent = currentScore;
    showModal(modals.gameOver);
  }

  // --- Fungsi Update Tampilan ---
  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `Waktu: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function updateScoreDisplay() {
    scoreDisplay.textContent = `Skor: ${currentScore}`;
  }

  function updateLivesDisplay() {
    livesDisplay.innerHTML = '';
    for (let i = 0; i < lives; i++) {
      const heart = document.createElement('span');
      heart.textContent = '❤️';
      livesDisplay.appendChild(heart);
    }
  }

  // --- Papan Skor & Daftar Negara ---
  function saveScore(mode, score, user) {
    const key = `flagQuizScores_${mode}min`;
    const scores = JSON.parse(localStorage.getItem(key)) || [];
    scores.push({ user, score });
    scores.sort((a, b) => b.score - a.score);
    localStorage.setItem(key, JSON.stringify(scores.slice(0, 10))); // Simpan top 10
  }

  function displayScoreboard(mode) {
    const key = `flagQuizScores_${mode}min`;
    const scores = JSON.parse(localStorage.getItem(key)) || [];
    const content = document.getElementById('scoreboard-content');

    if (scores.length === 0) {
      content.innerHTML = '<p>Belum ada skor untuk mode ini.</p>';
      return;
    }

    const ol = document.createElement('ol');
    scores.forEach((s) => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${s.user}</span><strong>${s.score}</strong>`;
      ol.appendChild(li);
    });
    content.innerHTML = '';
    content.appendChild(ol);
  }

  function populateCountryList() {
    const container = document.getElementById('country-list-content');
    countries
      .sort((a, b) => a.name[0].localeCompare(b.name[0])) // Urutkan berdasarkan abjad
      .forEach((country) => {
        const item = document.createElement('div');
        item.className = 'country-item';
        item.innerHTML = `
                    <img src="https://flagcdn.com/w160/${country.code}.png" alt="${country.name[0]}">
                    <p>${country.name[0]}</p>
                `;
        container.appendChild(item);
      });
  }

  // --- Manajemen Audio & Pengaturan ---
  function saveSettings() {
    localStorage.setItem('flagQuizSettings', JSON.stringify(settings));
  }

  function playAudio(audioElement, loop = false) {
    const isBgm = audioElement === audio.bgm || audioElement === audio.tense;
    if ((isBgm && !settings.bgm) || (!isBgm && !settings.sfx)) {
      return;
    }
    audioElement.loop = loop;
    audioElement.currentTime = 0;
    audioElement.play().catch((e) => console.log('Interaksi pengguna diperlukan untuk memutar audio.'));
  }

  function stopAllAudio() {
    Object.values(audio).forEach((a) => {
      a.pause();
      a.currentTime = 0;
    });
  }

  // --- Mulai Aplikasi ---
  init();
});
