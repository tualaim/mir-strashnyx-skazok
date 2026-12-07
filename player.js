document.addEventListener('DOMContentLoaded', () => {
  const pageBandName = document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '';

  // 1. Панель рандомайзера и кнопка настроек под шапкой
  const header = document.querySelector('header');
  if (header && document.querySelector('.album')) {
    header.insertAdjacentHTML('afterend', `
      <div class="random-bar">
        <button id="groupRandomBtn" class="random-btn">🎲 Случайная песня группы</button>
        <button id="openFilterBtn" class="settings-btn">⚙️ Настроить рандомайзер</button>
        <label class="shuffle-label" title="Если включено, очередь перемешивается заранее">
          <input type="checkbox" id="shuffleMode" checked>
          Перемешивать дальше
        </label>
      </div>
    `);
  }

  // 2. Добавляем две кнопки под обложкой каждого альбома: «По порядку» и «Случайная»
  document.querySelectorAll('.album').forEach((albumEl, albumIdx) => {
    const albumLeft = albumEl.querySelector('.album-left');
    if (albumLeft) {
      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'album-actions';

      const orderBtn = document.createElement('button');
      orderBtn.className = 'album-order-btn';
      orderBtn.textContent = '▶ Слушать по порядку';
      orderBtn.dataset.albumIndex = albumIdx;

      const rndBtn = document.createElement('button');
      rndBtn.className = 'album-random-btn';
      rndBtn.textContent = '🎲 Случайная из альбома';
      rndBtn.dataset.albumIndex = albumIdx;

      actionsDiv.appendChild(orderBtn);
      actionsDiv.appendChild(rndBtn);
      albumLeft.appendChild(actionsDiv);
    }
  });

  // 3. Создаём окно плеера И окно настроек рандомайзера
  document.body.insertAdjacentHTML('beforeend', `
    <div id="songModal" class="modal-overlay">
      <div class="modal-window">
        <button class="modal-close" id="closeModal" title="Закрыть">&times;</button>

        <div class="modal-header-info">
          <img id="modalCover" class="modal-cover" src="" alt="Обложка">
          <div>
            <h2 id="modalTitle" class="modal-title"></h2>
            <div id="modalSubtitle" class="modal-subtitle"></div>
          </div>
        </div>

        <audio id="modalAudio"></audio>

        <div id="customPlayer" class="custom-player">
          <div class="progress-row">
            <span id="currentTimeLabel" class="time-label">0:00</span>
            <input type="range" id="seekSlider" class="slider" min="0" max="100" value="0" step="0.1">
            <span id="durationLabel" class="time-label">0:00</span>
          </div>
          <div class="controls-row">
            <div style="width: 78px;"></div>
            <div class="main-buttons">
              <button id="prevTrackBtn" class="nav-track-btn" title="Предыдущая песня">⏮</button>
              <button id="playPauseBtn" class="play-btn" title="Пауза / Воспроизвести">▶</button>
              <button id="nextTrackBtn" class="nav-track-btn" title="Следующая песня">⏭</button>
            </div>
            <div class="volume-box">
              <span class="volume-icon">🔊</span>
              <input type="range" id="volumeSlider" class="slider" min="0" max="1" value="1" step="0.05" title="Громкость">
            </div>
          </div>
        </div>

        <div id="upNextBox" class="up-next-box">
          <span>⏭ Далее: <span id="upNextTitle" class="up-next-title" title="Нажмите, чтобы включить сейчас">—</span></span>
        </div>

        <div id="modalLyrics" class="modal-lyrics"></div>
      </div>
    </div>

    <!-- Окно настроек рандомайзера -->
    <div id="filterModal" class="modal-overlay">
      <div class="modal-window">
        <button class="modal-close" id="closeFilterModal" title="Закрыть">&times;</button>
        <h2 class="modal-title" style="margin-bottom: 6px;">Настройки рандомайзера</h2>
        <div class="modal-subtitle" style="margin-bottom: 12px;">Отметьте альбомы и песни, которые должны попадаться в случайном выборе</div>

        <div class="filter-actions-top">
          <button id="selectAllFilterBtn" class="mini-action-btn">Выбрать все</button>
          <button id="deselectAllFilterBtn" class="mini-action-btn">Снять все</button>
        </div>

        <div id="filterList" class="filter-list"></div>

        <button id="applyFilterRandomBtn" class="random-btn" style="width: 100%;">🎲 Запустить с этими настройками</button>
      </div>
    </div>
  `);

  const modal = document.getElementById('songModal');
  const modalCover = document.getElementById('modalCover');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const audio = document.getElementById('modalAudio');
  const customPlayer = document.getElementById('customPlayer');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const currentTimeLabel = document.getElementById('currentTimeLabel');
  const durationLabel = document.getElementById('durationLabel');
  const seekSlider = document.getElementById('seekSlider');
  const volumeSlider = document.getElementById('volumeSlider');
  const modalLyrics = document.getElementById('modalLyrics');
  const shuffleCheckbox = document.getElementById('shuffleMode');
  const upNextBox = document.getElementById('upNextBox');
  const upNextTitle = document.getElementById('upNextTitle');

  const filterModal = document.getElementById('filterModal');
  const filterList = document.getElementById('filterList');

  // Заполняем окно настроек альбомами и раскрывающимися песнями
  document.querySelectorAll('.album').forEach((albumEl, aIdx) => {
    const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : `Альбом ${aIdx + 1}`;
    const card = document.createElement('div');
    card.className = 'filter-album-card';

    const headerDiv = document.createElement('div');
    headerDiv.className = 'filter-album-header';

    const leftLabel = document.createElement('label');
    leftLabel.className = 'filter-album-left';
    const albumCb = document.createElement('input');
    albumCb.type = 'checkbox';
    albumCb.checked = true;
    albumCb.dataset.albumIndex = aIdx;
    leftLabel.appendChild(albumCb);
    leftLabel.appendChild(document.createTextNode(albumTitle));

    const expandBtn = document.createElement('button');
    expandBtn.className = 'expand-btn';
    expandBtn.textContent = 'Песни ▼';

    headerDiv.appendChild(leftLabel);
    headerDiv.appendChild(expandBtn);

    const songsBody = document.createElement('div');
    songsBody.className = 'filter-songs-body';

    albumEl.querySelectorAll('ol li').forEach((li, sIdx) => {
      const sTitle = li.textContent.trim();
      const sLabel = document.createElement('label');
      sLabel.className = 'filter-song-item';
      const sCb = document.createElement('input');
      sCb.type = 'checkbox';
      sCb.checked = true;
      sCb.dataset.albumIndex = aIdx;
      sCb.dataset.songTitle = sTitle;

      // Если сняли все песни вручную — снимаем галочку с альбома
      sCb.addEventListener('change', () => {
        const allSongCbs = Array.from(songsBody.querySelectorAll('input[type="checkbox"]'));
        albumCb.checked = allSongCbs.some(cb => cb.checked);
      });

      sLabel.appendChild(sCb);
      sLabel.appendChild(document.createTextNode(sTitle));
      songsBody.appendChild(sLabel);
    });

    // Галочка альбома включает/выключает все песни внутри него
    albumCb.addEventListener('change', () => {
      songsBody.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = albumCb.checked;
      });
    });

    // Раскрытие / сворачивание списка песен альбома
    expandBtn.addEventListener('click', () => {
      const isOpen = songsBody.classList.toggle('open');
      expandBtn.textContent = isOpen ? 'Скрыть ▲' : 'Песни ▼';
    });

    card.appendChild(headerDiv);
    card.appendChild(songsBody);
    filterList.appendChild(card);
  });
  let basePlaylist = [];
  let playQueue = [];
  let currentIndex = -1;

  function getSongData(title) {
    if (typeof songsData !== 'undefined' && songsData[title]) {
      return songsData[title];
    }
    return null;
  }

  // Сбор плейлиста с учётом альбома, готовности и галочек в окне настроек
  function buildPlaylist(onlyAlbumIndex = null, onlyReady = false, useFilter = false) {
    const list = [];
    document.querySelectorAll('.album').forEach((albumEl, aIdx) => {
      if (onlyAlbumIndex !== null && aIdx !== onlyAlbumIndex) return;
      const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : '';

      albumEl.querySelectorAll('ol li').forEach(li => {
        const title = li.textContent.trim();

        // Проверяем галочку песни в окне настроек рандомайзера
        if (useFilter) {
          const cb = filterList.querySelector(`input[data-album-index="${aIdx}"][data-song-title="${title.replace(/"/g, '\\"')}"]`);
          if (cb && !cb.checked) return;
        }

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

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function rebuildQueue(keepCurrentTrack = null) {
    if (shuffleCheckbox && shuffleCheckbox.checked) {
      if (keepCurrentTrack) {
        const rest = basePlaylist.filter(t => !(t.title === keepCurrentTrack.title && t.album === keepCurrentTrack.album));
        playQueue = [keepCurrentTrack, ...shuffleArray(rest)];
        currentIndex = 0;
      } else {
        playQueue = shuffleArray(basePlaylist);
        currentIndex = 0;
      }
    } else {
      playQueue = [...basePlaylist];
      if (keepCurrentTrack) {
        const idx = playQueue.findIndex(t => t.title === keepCurrentTrack.title && t.album === keepCurrentTrack.album);
        currentIndex = idx !== -1 ? idx : 0;
      } else {
        currentIndex = 0;
      }
    }
  }

  function updateUpNextDisplay() {
    if (playQueue.length <= 1) {
      upNextBox.style.display = 'none';
      return;
    }
    upNextBox.style.display = 'flex';
    const nextIdx = (currentIndex + 1) % playQueue.length;
    upNextTitle.textContent = playQueue[nextIdx].title;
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

  function openSongFromQueue(index) {
    if (playQueue.length === 0) return;
    if (index < 0) index = playQueue.length - 1;
    if (index >= playQueue.length) index = 0;

    currentIndex = index;
    const track = playQueue[currentIndex];
    const data = getSongData(track.title);

    modalTitle.textContent = track.title;
    modalSubtitle.textContent = track.album ? `${track.band} • Альбом «${track.album}»` : track.band;
    modalLyrics.scrollTop = 0;
    updateUpNextDisplay();

    // Подставляем обложку и фирменный цвет текущего альбома
    const albumEl = Array.from(document.querySelectorAll('.album')).find(el => el.querySelector('h2').textContent.trim() === track.album);
    const modalWin = document.querySelector('#songModal .modal-window');
    if (albumEl) {
      const coverImg = albumEl.querySelector('.album-cover');
      if (coverImg && modalCover) {
        modalCover.src = coverImg.src;
        modalCover.style.display = 'block';
      }
      if (modalWin) {
        modalWin.style.borderTopColor = getComputedStyle(albumEl).borderLeftColor;
      }
    } else if (modalCover) {
      modalCover.style.display = 'none';
    }

    if (data) {
      modalLyrics.textContent = data.lyrics;
      audio.src = data.audio;
      seekSlider.value = 0;
      updateSliderFill(seekSlider);
      currentTimeLabel.textContent = '0:00';
      durationLabel.textContent = '0:00';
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

  // Функция запуска рандомайзера группы с учётом выбранных настроек
  function startGroupRandomWithFilter() {
    basePlaylist = buildPlaylist(null, true, true);
    if (basePlaylist.length === 0) {
      alert('Среди выбранных альбомов и песен нет готовых треков! Отметьте больше песен в настройках.');
      return;
    }
    if (shuffleCheckbox) shuffleCheckbox.checked = true;
    playQueue = shuffleArray(basePlaylist);
    openSongFromQueue(0);
  }

  // Управление окном настроек рандомайзера
  const openFilterBtn = document.getElementById('openFilterBtn');
  if (openFilterBtn) {
    openFilterBtn.addEventListener('click', () => {
      filterModal.style.display = 'flex';
    });
  }

  document.getElementById('closeFilterModal').addEventListener('click', () => {
    filterModal.style.display = 'none';
  });

  filterModal.addEventListener('click', e => {
    if (e.target === filterModal) filterModal.style.display = 'none';
  });

  document.getElementById('selectAllFilterBtn').addEventListener('click', () => {
    filterList.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
  });

  document.getElementById('deselectAllFilterBtn').addEventListener('click', () => {
    filterList.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  });

  document.getElementById('applyFilterRandomBtn').addEventListener('click', () => {
    filterModal.style.display = 'none';
    startGroupRandomWithFilter();
  });

  // 1. Кнопка «🎲 Случайная песня группы»
  const groupBtn = document.getElementById('groupRandomBtn');
  if (groupBtn) {
    groupBtn.addEventListener('click', startGroupRandomWithFilter);
  }

  // 2. Кнопка «▶ Слушать по порядку» внутри каждого альбома
  document.querySelectorAll('.album-order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const aIdx = parseInt(btn.dataset.albumIndex, 10);
      basePlaylist = buildPlaylist(aIdx, false, false);
      if (shuffleCheckbox) shuffleCheckbox.checked = false; // Выключаем перемешивание, чтобы играло строго по порядку
      playQueue = [...basePlaylist];
      openSongFromQueue(0);
    });
  });

  // 3. Кнопка «🎲 Случайная из альбома» внутри каждого альбома
  document.querySelectorAll('.album-random-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const aIdx = parseInt(btn.dataset.albumIndex, 10);
      let list = buildPlaylist(aIdx, true, false);
      if (list.length === 0) list = buildPlaylist(aIdx, false, false);
      basePlaylist = list;
      if (shuffleCheckbox) shuffleCheckbox.checked = true;
      playQueue = shuffleArray(basePlaylist);
      openSongFromQueue(0);
    });
  });

  // 4. Обычный клик по песне в списке
  document.querySelectorAll('.album ol li').forEach((li, globalIdx) => {
    li.addEventListener('click', () => {
      basePlaylist = buildPlaylist(null, false, false);
      const clickedTrack = basePlaylist[globalIdx];
      rebuildQueue(clickedTrack);
      openSongFromQueue(currentIndex);
    });
  });

  // Переключение галочки «Перемешивать дальше» на лету
  if (shuffleCheckbox) {
    shuffleCheckbox.addEventListener('change', () => {
      if (playQueue.length > 0 && currentIndex >= 0) {
        const currentTrack = playQueue[currentIndex];
        rebuildQueue(currentTrack);
        updateUpNextDisplay();
      }
    });
  }

  upNextTitle.addEventListener('click', () => openSongFromQueue(currentIndex + 1));

  // Кнопки управления в плеере
  playPauseBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  prevTrackBtn.addEventListener('click', () => openSongFromQueue(currentIndex - 1));
  nextTrackBtn.addEventListener('click', () => openSongFromQueue(currentIndex + 1));
  audio.addEventListener('ended', () => openSongFromQueue(currentIndex + 1));

  audio.addEventListener('play', () => { playPauseBtn.textContent = '⏸'; });
  audio.addEventListener('pause', () => { playPauseBtn.textContent = '▶'; });

  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      seekSlider.max = audio.duration;
      seekSlider.value = audio.currentTime;
      updateSliderFill(seekSlider);
      currentTimeLabel.textContent = formatTime(audio.currentTime);
      durationLabel.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    seekSlider.max = audio.duration;
    currentTimeLabel.textContent = '0:00';
    durationLabel.textContent = formatTime(audio.duration);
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
  // 5. Живой поиск по названиям песен и текстам
  const randomBar = document.querySelector('.random-bar');
  const mainEl = document.querySelector('main');

  if (randomBar && mainEl) {
    randomBar.insertAdjacentHTML('afterend', `
      <div class="search-bar-box">
        <input type="text" id="songSearchInput" class="search-input" placeholder="🔍 Поиск песни по названию или словам из текста...">
        <button id="clearSearchBtn" class="search-clear-btn" title="Очистить поиск">&times;</button>
      </div>
    `);

    mainEl.insertAdjacentHTML('afterbegin', `
      <div id="noResultsMsg" class="no-results-msg">По вашему запросу песен не найдено</div>
    `);

    const searchInput = document.getElementById('songSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const noResultsMsg = document.getElementById('noResultsMsg');

    function filterSongsOnPage() {
      const query = searchInput.value.trim().toLowerCase();
      clearSearchBtn.style.display = query.length > 0 ? 'block' : 'none';

      let visibleAlbumsCount = 0;

      document.querySelectorAll('.album').forEach(albumEl => {
        let visibleSongsInAlbum = 0;

        albumEl.querySelectorAll('ol li').forEach(li => {
          const title = li.textContent.trim();
          const data = getSongData(title);
          const lyrics = (data && data.lyrics && !data.lyrics.startsWith('Вставьте текст'))
            ? data.lyrics.toLowerCase()
            : '';

          // Ищем совпадение и в названии, и в тексте песни
          const isMatch = title.toLowerCase().includes(query) || lyrics.includes(query);

          li.style.display = isMatch ? '' : 'none';
          if (isMatch) visibleSongsInAlbum++;
        });

        // Прячем весь альбом, если в нём нет ни одной подходящей песни
        if (visibleSongsInAlbum > 0) {
          albumEl.style.display = '';
          visibleAlbumsCount++;
        } else {
          albumEl.style.display = 'none';
        }
      });

      noResultsMsg.style.display = visibleAlbumsCount === 0 ? 'block' : 'none';
    }

    searchInput.addEventListener('input', filterSongsOnPage);

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterSongsOnPage();
      searchInput.focus();
    });
  }

});
