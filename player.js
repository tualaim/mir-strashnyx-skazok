document.addEventListener('DOMContentLoaded', () => {
  const pageBandName = document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '';

  // 1. Добавляем кнопку рандомайзера по всей группе под шапкой
  const header = document.querySelector('header');
  if (header && document.querySelector('.album')) {
    header.insertAdjacentHTML('afterend', `
      <div class="random-bar">
        <button id="groupRandomBtn" class="random-btn">🎲 Случайная песня группы</button>
        <label class="shuffle-label" title="Если включено, после окончания трека включится случайная песня">
          <input type="checkbox" id="shuffleMode" checked>
          Перемешивать дальше
        </label>
      </div>
    `);
  }

  // 2. Добавляем кнопку «🎲 Случайная из альбома» под обложкой каждого альбома
  document.querySelectorAll('.album').forEach((albumEl, albumIdx) => {
    const albumLeft = albumEl.querySelector('.album-left');
    if (albumLeft) {
      const btn = document.createElement('button');
      btn.className = 'album-random-btn';
      btn.textContent = '🎲 Случайная из альбома';
      btn.dataset.albumIndex = albumIdx;
      albumLeft.appendChild(btn);
    }
  });

  // 3. Создаём всплывающее окно плеера
  document.body.insertAdjacentHTML('beforeend', `
    <div id="songModal" class="modal-overlay">
      <div class="modal-window">
        <button class="modal-close" id="closeModal" title="Закрыть">&times;</button>
        <h2 id="modalTitle" class="modal-title"></h2>
        <div id="modalSubtitle" class="modal-subtitle"></div>

        <audio id="modalAudio"></audio>

        <div id="customPlayer" class="custom-player">
          <button id="prevTrackBtn" class="nav-track-btn" title="Предыдущая песня">⏮</button>
          <button id="playPauseBtn" class="play-btn" title="Пауза / Воспроизвести">▶</button>
          <button id="nextTrackBtn" class="nav-track-btn" title="Следующая песня">⏭</button>
          <span id="timeDisplay" class="time-display">0:00 / 0:00</span>
          <input type="range" id="seekSlider" class="slider" min="0" max="100" value="0" step="0.1">
          <span class="volume-icon">🔊</span>
          <input type="range" id="volumeSlider" class="slider" min="0" max="1" value="1" step="0.05" title="Громкость">
        </div>

        <div id="modalLyrics" class="modal-lyrics"></div>
      </div>
    </div>
  `);

  const modal = document.getElementById('songModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const audio = document.getElementById('modalAudio');
  const customPlayer = document.getElementById('customPlayer');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const timeDisplay = document.getElementById('timeDisplay');
  const seekSlider = document.getElementById('seekSlider');
  const volumeSlider = document.getElementById('volumeSlider');
  const modalLyrics = document.getElementById('modalLyrics');
  const shuffleCheckbox = document.getElementById('shuffleMode');

  let activePlaylist = [];
  let currentIndex = -1;

  function getSongData(title) {
    if (typeof songsData !== 'undefined' && songsData[title]) {
      return songsData[title];
    }
    return null;
  }

  // Сбор плейлиста: onlyReady = true берёт только уже заполненные вами песни
  function buildPlaylist(onlyAlbumIndex = null, onlyReady = false) {
    const list = [];
    document.querySelectorAll('.album').forEach((albumEl, aIdx) => {
      if (onlyAlbumIndex !== null && aIdx !== onlyAlbumIndex) return;
      const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : '';

      albumEl.querySelectorAll('ol li').forEach(li => {
        const title = li.textContent.trim();
        const data = getSongData(title);
        const isReady = data && data.lyrics && !data.lyrics.startsWith('Вставьте текст');

        if (!onlyReady || isReady) {
          list.push({
            band: pageBandName,
            album: albumTitle,
            title: title
          });
        }
      });
    });
    return list;
  }

  function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function updateSliderFill(slider) {
    const val = ((slider.value - slider.min) / (slider.max - slider.min)) * 100 || 0;
    slider.style.background = `linear-gradient(to right, #ff5252 ${val}%, #333333 ${val}%)`;
  }

  function openSongFromPlaylist(index) {
    if (activePlaylist.length === 0) return;
    if (index < 0) index = activePlaylist.length - 1;
    if (index >= activePlaylist.length) index = 0;

    currentIndex = index;
    const track = activePlaylist[currentIndex];
    const data = getSongData(track.title);

    modalTitle.textContent = track.title;
    modalSubtitle.textContent = track.album ? `${track.band} • Альбом «${track.album}»` : track.band;
    modalLyrics.scrollTop = 0;

    if (data) {
      modalLyrics.textContent = data.lyrics;
      audio.src = data.audio;
      seekSlider.value = 0;
      updateSliderFill(seekSlider);
      timeDisplay.textContent = '0:00 / 0:00';
      customPlayer.style.display = 'flex';
      audio.play().catch(() => { playPauseBtn.textContent = '▶'; });
    } else {
      modalLyrics.textContent = 'Текст и аудио для этой песни пока не добавлены.';
      audio.pause();
      audio.removeAttribute('src');
      customPlayer.style.display = 'none';
    }

    modal.style.display = 'flex';
  }

  function playRandomFromActive() {
    if (activePlaylist.length === 0) return;
    if (activePlaylist.length === 1) {
      openSongFromPlaylist(0);
      return;
    }
    let rnd;
    do {
      rnd = Math.floor(Math.random() * activePlaylist.length);
    } while (rnd === currentIndex);
    openSongFromPlaylist(rnd);
  }

  function playNext() {
    if (shuffleCheckbox && shuffleCheckbox.checked) {
      playRandomFromActive();
    } else {
      openSongFromPlaylist(currentIndex + 1);
    }
  }

  // Кнопка «🎲 Случайная песня группы» (выбирает только из готовых песен!)
  const groupBtn = document.getElementById('groupRandomBtn');
  if (groupBtn) {
    groupBtn.addEventListener('click', () => {
      currentIndex = -1;
      activePlaylist = buildPlaylist(null, true);
      if (activePlaylist.length === 0) {
        alert('Пока ни одна песня не заполнена в файле songs-kish.js!');
        return;
      }
      playRandomFromActive();
    });
  }

  // Кнопки «🎲 Случайная из альбома» под обложками
  document.querySelectorAll('.album-random-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const aIdx = parseInt(btn.dataset.albumIndex, 10);
      currentIndex = -1;
      // Сначала ищем готовые в этом альбоме, если их нет — берём все песни альбома
      let list = buildPlaylist(aIdx, true);
      if (list.length === 0) list = buildPlaylist(aIdx, false);
      activePlaylist = list;
      playRandomFromActive();
    });
  });

  // Обычный клик по песне в списке
  document.querySelectorAll('.album ol li').forEach((li, globalIdx) => {
    li.addEventListener('click', () => {
      activePlaylist = buildPlaylist(null, false);
      openSongFromPlaylist(globalIdx);
    });
  });

  // Кнопки управления в плеере
  playPauseBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  prevTrackBtn.addEventListener('click', () => openSongFromPlaylist(currentIndex - 1));
  nextTrackBtn.addEventListener('click', playNext);
  audio.addEventListener('ended', playNext);

  audio.addEventListener('play', () => { playPauseBtn.textContent = '⏸'; });
  audio.addEventListener('pause', () => { playPauseBtn.textContent = '▶'; });

  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      seekSlider.max = audio.duration;
      seekSlider.value = audio.currentTime;
      updateSliderFill(seekSlider);
      timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    seekSlider.max = audio.duration;
    timeDisplay.textContent = `0:00 / ${formatTime(audio.duration)}`;
    updateSliderFill(seekSlider);
  });

  seekSlider.addEventListener('input', () => {
    audio.currentTime = seekSlider.value;
    updateSliderFill(seekSlider);
  });

  volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
    updateSliderFill(volumeSlider);
  });
  updateSliderFill(volumeSlider);

  const closeModal = () => {
    modal.style.display = 'none';
    audio.pause();
    audio.currentTime = 0;
  };

  document.getElementById('closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
});
