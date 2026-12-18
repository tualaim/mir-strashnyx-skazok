document.addEventListener('DOMContentLoaded', () => {
 if (window.playerInitialized) return;
  window.playerInitialized = true;
  const pageBandName = document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '';

  function getCleanSongTitle(li) {
    const span = li.querySelector('.song-title-text');
    return span ? span.textContent.trim() : li.textContent.replace(/[❤️🤍]/g, '').trim();
  }

  // 1. Панель рандомайзера + Избранное + Свиток цитат под шапкой
  const header = document.querySelector('header');
   if (header && document.querySelector('.album')) {
    const flotQuotes = [
      { text: "«Мы не пытаемся копировать прошлое — мы берём весь наш опыт и двигаемся вперёд, в открытое море».", author: "Александр «Ренегат» Леонтьев" },
      { text: "«Название „Северный Флот“ родилось из нашей старой песни — в нём есть дух братства, шторма и движения только вперёд».", author: "Факт из истории группы" },
      { text: "«Дебютный альбом „Всё внутри“ стал для нас точкой отсчёта новой истории, где каждый вложил душу в каждую ноту».", author: "Яков Цвиркунов" },
      { text: "«Живой концерт — это честный разговор со слушателем без фонограмм и фальши».", author: "Александр «Ренегат» Леонтьев" },
      { text: "«Мы любим тяжёлый плотный звук, но мелодия и смысл текста всегда остаются на первом месте».", author: "Павел Сажинов" }
    ];

    const activeQuotes = pageBandName.includes('Северный Флот') ? flotQuotes : [

  { text: "«Мы не просто играем музыку — мы ставим страшные сказки, в которых каждый сам решает, на чей он стороне».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«В наших песнях нет бытовухи. Если уж рассказывать историю, то такую, чтобы мурашки по спине бежали!»", author: "Андрей «Князь» Князев" },
  { text: "«Панк-рок — это не грязь и не разрушение, это внутренняя свобода и честность перед самим собой».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Скрипка Маши Нефёдовой появилась в группе почти случайно — и сразу превратила наш панк в настоящий фолк-хоррор».", author: "Факт из истории группы" },
  { text: "«Песня „Лесник“ родилась ещё в начале 90-х, и мы даже не думали, что она станет главным гимном на десятилетия вперёд».", author: "Из воспоминаний участников" },
  { text: "«Я всегда хотел сделать настоящий рок-мюзикл, где музыка и театр сливаются воедино. Так появился „TODD“».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Когда мы рисовали обложки к альбомам, мы придумывали целые вселенные со своими персонажами».", author: "Андрей «Князь» Князев" },
  { text: "«Сцена для меня — это жизнь. Выходя к людям, ты обязан отдать им всего себя без остатка, иначе зачем вообще брать в руки гитару».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Главный секрет наших песен в том, что мы сами верили в каждого лешего, колдуна и старого пирата, о которых пели».", author: "Андрей «Князь» Князев" },
  { text: "«Акустический альбом 1999 года стал для многих неожиданностью — там раскрылась наша театральная, балладная сторона».", author: "Факт из истории группы" },
  { text: "«Люди устали от серой реальности, им всегда нужна сказка — пусть даже страшная, но с живыми эмоциями».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Мы с Михой дополняли друг друга: он отвечал за безумный драйв и сказочную анархию, а я выстраивал сюжеты как в кино».", author: "Андрей «Князь» Князев" },
  { text: "«Музыка не должна быть фоном для ужина. Она должна встряхивать человека и заставлять его думать и чувствовать».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Название „Король и Шут“ появилось не сразу: сначала мы назывались „Контора“, но для наших сказок нужно было что-то по-настоящему королевское».", author: "Факт из истории группы" },
  { text: "«Если песня цепляет за душу под одну акустическую гитару у костра — значит, она будет жить вечно».", author: "Андрей «Князь» Князев" },
  { text: "«Я никогда не стремился быть удобным или модным. Главное — оставаться верным своему стилю до самого конца».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Альбом „Театръ демона“ мы записали в стиле арт-панка — без привычного перегруза гитар, сделав ставку на живые инструменты».", author: "Факт из истории группы" },
  { text: "«Хорошая история всегда строится на неожиданном финале. Слушатель должен улыбнуться или вздрогнуть на последней строчке».", author: "Андрей «Князь» Князев" },
  { text: "«Наш слушатель — это человек с богатым воображением, который умеет читать между строк».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Пока поют наши песни и помнят наши истории — сказка продолжается».", author: "Из наследия группы" },
  { text: "«Мы познакомились с Князем в реставрационном училище, и сразу стало ясно, что нас тянет в одну сторону — в мир фэнтези и рока».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Каждая песня — это маленький спектакль на три минуты, где у каждого инструмента своя актёрская роль».", author: "Андрей «Князь» Князев" },
  { text: "«Настоящий панк — это не тот, кто кричит громче всех, а тот, кто не продаёт свои убеждения».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Первые выступления группы проходили в легендарном питерском клубе „ТаМтАм“, где царила атмосфера полного творческого беспредела».", author: "Факт из истории группы" },
  { text: "«Когда я придумываю текст, я сначала вижу картинку: старый лес, заброшенный дом, свечи — а уже потом подбираю слова».", author: "Андрей «Князь» Князев" },
  { text: "«В фольклоре спрятана вся мудрость и все страхи человечества. Мы просто переложили это на язык рок-н-ролла».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«В „Кукле колдуна“ мы объединили мистику и мелодичность так, что песню запела вся страна».", author: "Факт из истории группы" },
  { text: "«Мне всегда нравились книги Гоголя, Булгакова и Лавкрафта — их дух незримо присутствует в наших альбомах».", author: "Андрей «Князь» Князев" },
  { text: "«Если зал поёт громче колонок — значит, концерт удался на все двести процентов».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Барабаны в нашей музыке — это сердцебиение сказки, которое задаёт темп всему сюжету».", author: "Александр «Поручик» Щиголев" },
  { text: "«Мы никогда не боялись экспериментировать: от жёсткого хардкора в „Бунте на корабле“ до театральной акустики».", author: "Яков Цвиркунов" },
  { text: "«В песне „Ели мясо мужики“ заложена простая народная ирония, которую каждый понимает по-своему».", author: "Андрей «Князь» Князев" },
  { text: "«Я не хочу быть кумиром. Я хочу быть рассказчиком, который открывает людям дверь в другой мир».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Обложка альбома „Как в старой сказке“ с шутом стала одним из самых узнаваемых символов русского рока».", author: "Факт из истории группы" },
  { text: "«Юмор в страшных историях необходим — без самоиронии любая мистика превращается в скучную проповедь».", author: "Андрей «Князь» Князев" },
  { text: "«Рок-музыка должна быть живой, со всеми её шероховатостями, нервом и настоящим драйвом».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Когда мы записывали „Воспоминания о былой любви“, хотелось передать светлую грусть, которая есть в каждом человеке».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Персонажи наших песен не делятся строго на плохих и хороших — у каждого своя правда и своя беда».", author: "Андрей «Князь» Князев" },
  { text: "«Песня „Северный флот“ родилась из восхищения морской романтикой, суровыми походами и духом братства».", author: "Александр «Ренегат» Леонтьев" },
  { text: "«Сказка — это способ сказать о самых серьёзных вещах так, чтобы тебя услышали и поняли».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Мы могли часами сидеть на репетиционной точке, придумывая один-единственный переход, чтобы он звучал идеально».", author: "Александр «Балу» Балунов" },
  { text: "«В „Проклятом старом доме“ каждый аккорд работает на создание напряжения, как в хорошем триллере».", author: "Факт из истории группы" },
  { text: "«Я всегда считал, что группа должна развиваться, а не записывать один и тот же альбом десять раз подряд».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Лучшая награда для автора — когда люди приходят на концерт в костюмах твоих персонажей».", author: "Андрей «Князь» Князев" },
  { text: "«Зонг-опера „TODD“ потребовала колоссальной работы — это была совершенно новая вершина для всей команды».", author: "Павел Сажинов" },
  { text: "«В панк-роке важна искренность: фальшь слушатель чувствует с первой же ноты».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Многие наши ранние песни записывались на простые магнитофоны, но в них уже была та самая энергия».", author: "Факт из истории группы" },
  { text: "«Люблю, когда в песне есть тайна, которую слушатель разгадывает только после пятого прослушивания».", author: "Андрей «Князь» Князев" },
  { text: "«Музыка объединяет поколения: на наши концерты приходили и те, кто вырос на кассетах 90-х, и совсем юные ребята».", author: "Из воспоминаний участников" },
  { text: "«Пока в сердце горит огонь и есть о чём рассказать — останавливаться нельзя».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«В каждой песне должен быть нерв — если он есть, то даже под расстроенную гитару люди будут слушать затаив дыхание».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Мы создавали свой собственный фольклор: брали старинные легенды и докручивали их так, чтобы финал был непредсказуемым».", author: "Андрей «Князь» Князев" },
  { text: "«Песня „Мёртвый анархист“ изначально задумывалась как весёлый панк-боевик с театральным размахом».", author: "Факт из истории группы" },
  { text: "«Настоящее искусство не стареет, потому что оно говорит о вечных вещах — о смелости, любви, страхе и выборе».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Мне всегда было интересно рисовать словами: чтобы человек закрыл глаза и увидел трактир, лес или старинный замок».", author: "Андрей «Князь» Князев" },
  { text: "«Когда мы впервые вышли на сцену фестиваля „Нашествие“, стало понятно, что наши сказки нужны сотням тысяч людей».", author: "Из воспоминаний участников" },
  { text: "«Скрипка в панк-роке даёт ту самую народную душу и драматизм, которые невозможно сыграть на одной электрогитаре».", author: "Дмитрий «Casper» Ришко" },
  { text: "«Я не люблю, когда мне диктуют правила. Свобода творчества — это главное, ради чего мы вообще собрались».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Альбом „Жаль, нет ружья“ получился особенно плотным и драйвовым — каждая песня там как отдельный боевик».", author: "Факт из истории группы" },
  { text: "«В хорошем сюжете даже отрицательный герой вызывает интерес, если у него есть характер и своя история».", author: "Андрей «Князь» Князев" },
  { text: "«Концерт — это обмен энергией. Если ты выходишь уставшим или равнодушным, зал сразу это почувствует и закроется».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Песня „Прыгну со скалы“ долго ждала своего часа и раскрылась по-настоящему именно в акустическом звучании».", author: "Факт из истории группы" },
  { text: "«Мы никогда не делили слушателей по возрасту — наши сказки одинаково понимали и подростки, и взрослые люди».", author: "Яков Цвиркунов" },
  { text: "«Театр и рок-н-ролл — родные братья: и там, и там нужна полная самоотдача и вера в происходящее на сцене».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Когда придумываешь историю про колдуна или разбойников, важно не переборщить с мрачностью — всегда нужен лучик света или иронии».", author: "Андрей «Князь» Князев" },
  { text: "«Альбом „Продавец кошмаров“ стал одной из самых концептуальных и атмосферных наших работ».", author: "Факт из истории группы" },
  { text: "«Гитара в руках должна звучать так, чтобы у человека по телу пробегал электрический разряд».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Многие идеи для песен рождались прямо в дороге, во время долгих гастрольных переездов между городами».", author: "Из воспоминаний участников" },
  { text: "«В песне „Медведь“ соединились мощная музыка и глубокая философская притча о природе человека».", author: "Факт из истории группы" },
  { text: "«Я всегда восхищался старыми сказочниками — братьями Гримм, Андерсеном, Пушкиным. Они не боялись показывать мир без прикрас».", author: "Андрей «Князь» Князев" },
  { text: "«Панк-рок — это не мода на ирокезы и косухи, это состояние души, которое остаётся с тобой навсегда».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«В „Театре демона“ мы сознательно отказались от привычных шаблонов, чтобы проверить, как наши песни зазвучат в камерном стиле».", author: "Павел Сажинов" },
  { text: "«Если после песни хочется задуматься или переслушать её ещё раз — значит, мы всё сделали правильно».", author: "Андрей «Князь» Князев" },
  { text: "«Самое страшное для музыканта — превратиться в ремесленника, который просто отрабатывает программу по шаблону».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Песня „Дурак и молния“ стала одной из визитных карточек раннего „Короля и Шута“ благодаря своему бешеному темпу».", author: "Факт из истории группы" },
  { text: "«Когда мы работали над „Героями и Злодеями“, хотелось сделать альбом более жёстким и бескомпромиссным».", author: "Александр «Балу» Балунов" },
  { text: "«В каждом человеке живёт ребёнок, который любит страшные истории у костра — мы просто напомнили об этом».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Хорошая мелодия должна запоминаться с первого раза, но при этом не надоедать годами».", author: "Андрей «Князь» Князев" },
  { text: "«На сцене ты не имеешь права жалеть себя — нужно выкладываться так, будто этот концерт последний».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Альбом „Тень клоуна“ объединил в себе цирковую эстетику, мистику и классический панк-драйв».", author: "Факт из истории группы" },
  { text: "«Люблю, когда в аранжировке каждая деталь на своём месте: от басовой линии до последнего удара тарелок».", author: "Сергей «Захар» Захаров" },
  { text: "«Наши песни — это как старая книга с потёртым переплётом: открываешь любую страницу и сразу попадаешь в приключение».", author: "Андрей «Князь» Князев" },
  { text: "«В музыке главное — честность. Если ты сам не горишь тем, что поёшь, никто тебе не поверит».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Песня „Ром“ мгновенно превращала любой зал в единую пиратскую команду, поющую хором».", author: "Факт из истории группы" },
  { text: "«Сюжеты не берутся из пустоты — всё вокруг нас подсказывает образы, нужно только уметь их разглядеть».", author: "Андрей «Князь» Князев" },
  { text: "«Мне всегда хотелось, чтобы наша музыка давала людям силы и заряжала их настоящей жизнью».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Работа над зонг-оперой „TODD“ показала, что „Король и Шут“ способен на масштабные театральные постановки».", author: "Факт из истории группы" },
  { text: "«Даже самая фантастическая сказка в итоге рассказывает о реальных человеческих чувствах и поступках».", author: "Андрей «Князь» Князев" },
  { text: "«Мы прошли путь от маленьких подвальных клубов до огромных стадионов, но в душе остались теми же парнями, влюблёнными в рок».", author: "Александр «Поручик» Щиголев" },
  { text: "«Пока жив дух свободы и фантазии — рок-н-ролл никогда не умрёт».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«В песне „Танец злобного гения“ мы постарались передать атмосферу старинного театра и загадочного представления».", author: "Факт из истории группы" },
  { text: "«Каждая обложка альбома — это ключ к пониманию того, какие истории ждут слушателя внутри».", author: "Андрей «Князь» Князев" },
  { text: "«Музыка — это единственный язык, который понимают все без перевода, если он идёт от сердца».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Песня „Камнем по голове“ дала название первому студийному альбому и задала вектор всему дальнейшему творчеству».", author: "Факт из истории группы" },
  { text: "«Когда зал подхватывает припев с первых слов — это ни с чем не сравнимое чувство единения».", author: "Яков Цвиркунов" },
  { text: "«Я всегда верил, что сказка сильнее серой обыденности, потому что в ней есть место чуду и подвигу».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Наши герои продолжают жить в песнях, пока их слушают и поют под гитару во дворах и на концертах».", author: "Андрей «Князь» Князев" },
  { text: "«В „Балладе о бедном цирюльнике“ весь драматизм „TODD“ раскрывается буквально за несколько минут».", author: "Факт из истории группы" },
  { text: "«Не бойтесь быть собой и идти своим путём, даже если он кажется другим странным или сказочным».", author: "Михаил «Горшок» Горшенёв" },
  { text: "«Сказка не заканчивается с последним аккордом — она остаётся в памяти навсегда».", author: "Из наследия группы" }
];

    
       
    const startQuote = activeQuotes[Math.floor(Math.random() * activeQuotes.length)];

    header.insertAdjacentHTML('afterend', `
      <div class="quote-scroll-box">
        <div class="quote-content">
          <p id="quoteText" class="quote-text">${startQuote.text}</p>
          <div id="quoteAuthor" class="quote-author">— ${startQuote.author}</div>
        </div>
        <button id="nextQuoteBtn" class="next-quote-btn">📜 Ещё цитата</button>
      </div>

      <div class="random-bar">
        <button id="groupRandomBtn" class="random-btn">🎲 Случайная песня группы</button>
        <button id="playFavBtn" class="fav-play-btn">❤️ Мои любимые (<span id="favCount">0</span>)</button>
        <button id="openFilterBtn" class="settings-btn">⚙️ Настроить рандомайзер</button>
            </div>
    `);

    let lastQuoteIdx = activeQuotes.indexOf(startQuote);
    document.getElementById('nextQuoteBtn').addEventListener('click', () => {
      let nextIdx;
      do {
        nextIdx = Math.floor(Math.random() * activeQuotes.length);
      } while (nextIdx === lastQuoteIdx && activeQuotes.length > 1);
      lastQuoteIdx = nextIdx;
      document.getElementById('quoteText').textContent = activeQuotes[nextIdx].text;
      document.getElementById('quoteAuthor').textContent = `— ${activeQuotes[nextIdx].author}`;
    });
  }


  // 2. Добавляем кнопки под обложкой каждого альбома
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
  // 3. Создаём большой плеер, нижний фоновый мини-плеер и окно настроек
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

        <div id="miniPlayer" class="mini-player">
      <div id="miniInfoBtn" class="mini-info" title="Нажмите, чтобы открыть текст песни">
        <img id="miniCover" class="mini-cover" src="" alt="">
        <div class="mini-text">
          <div id="miniTitle" class="mini-title">Название песни</div>
          <div class="mini-hint">📄 Открыть текст</div>
          <div id="miniUpNextWrap" class="mini-next-hint">⏭ Далее: <span id="miniUpNextTitle">—</span></div>
        </div>
      </div>

      <div class="mini-controls">
        <button id="miniPrevBtn" class="nav-track-btn" title="Предыдущая">⏮</button>
        <button id="miniPlayBtn" class="mini-play-btn" title="Пауза / Играть">▶</button>
        <button id="miniNextBtn" class="nav-track-btn" title="Следующая">⏭</button>
        <span id="miniCurrentTime" class="time-label mini-time">0:00</span>
        <input type="range" id="miniSeekSlider" class="slider" min="0" max="100" value="0" step="0.1">
        <span id="miniDurationLabel" class="time-label mini-time">0:00</span>
      </div>

      <div class="mini-vol-box">
        <span class="volume-icon">🔊</span>
        <input type="range" id="miniVolumeSlider" class="slider mini-vol-slider" min="0" max="1" value="1" step="0.05" title="Громкость">
      </div>

      <button id="miniStopBtn" class="mini-stop-btn" title="Выключить музыку">✕</button>
    </div>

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

   <label class="shuffle-label" style="display:flex; align-items:center; gap:8px; margin-bottom:14px; cursor:pointer; color:#e0e0e0; font-size:0.95em;">
     <input type="checkbox" id="shuffleMode" checked style="accent-color:#ff5252; width:16px; height:16px;">
    Случайный порядок очереди
   </label>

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

  const miniPlayer = document.getElementById('miniPlayer');
  const miniCover = document.getElementById('miniCover');
  const miniTitle = document.getElementById('miniTitle');
  const miniPlayBtn = document.getElementById('miniPlayBtn');
  const miniCurrentTime = document.getElementById('miniCurrentTime');
  const miniDurationLabel = document.getElementById('miniDurationLabel');
  const miniSeekSlider = document.getElementById('miniSeekSlider');

  const filterModal = document.getElementById('filterModal');
  const filterList = document.getElementById('filterList');
  // Заполняем окно настроек альбомами и песнями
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

    albumEl.querySelectorAll('ol li').forEach(li => {
      const sTitle = getCleanSongTitle(li);
      const sLabel = document.createElement('label');
      sLabel.className = 'filter-song-item';
      const sCb = document.createElement('input');
      sCb.type = 'checkbox';
      sCb.checked = true;
      sCb.dataset.albumIndex = aIdx;
      sCb.dataset.songTitle = sTitle;

      sCb.addEventListener('change', () => {
        const allSongCbs = Array.from(songsBody.querySelectorAll('input[type="checkbox"]'));
        albumCb.checked = allSongCbs.some(cb => cb.checked);
      });

      sLabel.appendChild(sCb);
      sLabel.appendChild(document.createTextNode(sTitle));
      songsBody.appendChild(sLabel);
    });

    albumCb.addEventListener('change', () => {
      songsBody.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = albumCb.checked;
      });
    });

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
  let isDraggingSeek = false;

  function getSongData(title, album = '') {
    if (typeof songsData === 'undefined') return null;
    if (album && songsData[`${title} (${album})`]) {
      return songsData[`${title} (${album})`];
    }
    return songsData[title] || null;
  }

  function buildPlaylist(onlyAlbumIndex = null, onlyReady = false, useFilter = false) {
    const list = [];
    document.querySelectorAll('.album').forEach((albumEl, aIdx) => {
      if (onlyAlbumIndex !== null && aIdx !== onlyAlbumIndex) return;
      const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : '';

      albumEl.querySelectorAll('ol li').forEach(li => {
        const title = getCleanSongTitle(li);

        if (useFilter) {
          const cb = filterList.querySelector(`input[data-album-index="${aIdx}"][data-song-title="${title.replace(/"/g, '\\"')}"]`);
          if (cb && !cb.checked) return;
        }

        const data = getSongData(title, albumTitle);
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
    const miniNextWrap = document.getElementById('miniUpNextWrap');
const miniNextTitle = document.getElementById('miniUpNextTitle');
if (playQueue.length <= 1) {
  upNextBox.style.display = 'none';
  if (miniNextWrap) miniNextWrap.style.display = 'none';
  return;
}
upNextBox.style.display = 'flex';
if (miniNextWrap) miniNextWrap.style.display = 'block';
const nextIdx = (currentIndex + 1) % playQueue.length;
upNextTitle.textContent = playQueue[nextIdx].title;
if (miniNextTitle) miniNextTitle.textContent = playQueue[nextIdx].title;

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
    const data = getSongData(track.title, track.album);

    modalTitle.textContent = track.title;
    modalSubtitle.textContent = track.album ? `${track.band} • Альбом «${track.album}»` : track.band;
    modalLyrics.scrollTop = 0;
    updateUpNextDisplay();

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
      miniSeekSlider.value = 0;
      updateSliderFill(seekSlider);
      updateSliderFill(miniSeekSlider);
      currentTimeLabel.textContent = '0:00';
      durationLabel.textContent = '0:00';
      miniCurrentTime.textContent = '0:00';
      miniDurationLabel.textContent = '0:00';
            customPlayer.style.display = 'flex';

      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: track.title,
          artist: track.band,
          album: track.album || '',
          artwork: modalCover && modalCover.src && modalCover.style.display !== 'none'
            ? [{ src: modalCover.src, sizes: '512x512', type: 'image/jpeg' }]
            : []
        });
        navigator.mediaSession.setActionHandler('play', () => audio.play());
        navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        navigator.mediaSession.setActionHandler('previoustrack', () => openSongFromQueue(currentIndex - 1));
        navigator.mediaSession.setActionHandler('nexttrack', () => openSongFromQueue(currentIndex + 1));
      }

      audio.play().catch(() => {
        playPauseBtn.textContent = '▶';
        miniPlayBtn.textContent = '▶';
      });

    } else {
      modalLyrics.textContent = 'Текст и аудио для этой песни пока не добавлены.';
      audio.pause();
      audio.removeAttribute('src');
      customPlayer.style.display = 'none';
    }

    if (miniPlayer.style.display === 'flex') {
      miniTitle.textContent = track.title;
      if (modalCover && modalCover.src && modalCover.style.display !== 'none') {
        miniCover.src = modalCover.src;
        miniCover.style.display = 'block';
      }
    } else {
      modal.style.display = 'flex';
    }
  }
  function startGroupRandomWithFilter() {
    basePlaylist = buildPlaylist(null, false, true);
    if (basePlaylist.length === 0) {
      alert('Среди выбранных альбомов и песен нет готовых треков!');
      return;
    }
    if (shuffleCheckbox) shuffleCheckbox.checked = true;
    playQueue = shuffleArray(basePlaylist);
    openSongFromQueue(0);
  }

  const openFilterBtn = document.getElementById('openFilterBtn');
  if (openFilterBtn) openFilterBtn.addEventListener('click', () => filterModal.style.display = 'flex');
  document.getElementById('closeFilterModal').addEventListener('click', () => filterModal.style.display = 'none');
  filterModal.addEventListener('click', e => { if (e.target === filterModal) filterModal.style.display = 'none'; });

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

  const groupBtn = document.getElementById('groupRandomBtn');
  if (groupBtn) groupBtn.addEventListener('click', startGroupRandomWithFilter);

  document.querySelectorAll('.album-order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const aIdx = parseInt(btn.dataset.albumIndex, 10);
      basePlaylist = buildPlaylist(aIdx, false, false);
      if (shuffleCheckbox) shuffleCheckbox.checked = false;
      playQueue = [...basePlaylist];
      openSongFromQueue(0);
    });
  });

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

  document.querySelectorAll('.album ol li').forEach((li, globalIdx) => {
    li.addEventListener('click', () => {
      basePlaylist = buildPlaylist(null, false, false);
      const clickedTrack = basePlaylist[globalIdx];
      rebuildQueue(clickedTrack);
      openSongFromQueue(currentIndex);
    });
  });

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

  playPauseBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  prevTrackBtn.addEventListener('click', () => openSongFromQueue(currentIndex - 1));
  nextTrackBtn.addEventListener('click', () => openSongFromQueue(currentIndex + 1));
  audio.addEventListener('ended', () => openSongFromQueue(currentIndex + 1));

    audio.addEventListener('play', () => {
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'INNER_AUDIO_PLAY' }, '*');
    }
    playPauseBtn.textContent = '⏸';
    miniPlayBtn.textContent = '⏸';

    miniTitle.textContent = modalTitle.textContent;
    if (modalCover.src && modalCover.style.display !== 'none') {
      miniCover.src = modalCover.src;
      miniCover.style.display = 'block';
    }
    if (modal.style.display === 'none') {
      miniPlayer.style.display = 'flex';
    }
  });

  audio.addEventListener('pause', () => {
    playPauseBtn.textContent = '▶';
    miniPlayBtn.textContent = '▶';
  });

  audio.addEventListener('timeupdate', () => {
    if (audio.duration && !isDraggingSeek) {
      seekSlider.max = audio.duration;
      seekSlider.value = audio.currentTime;
      updateSliderFill(seekSlider);
      currentTimeLabel.textContent = formatTime(audio.currentTime);
      durationLabel.textContent = formatTime(audio.duration);

      miniSeekSlider.max = audio.duration;
      miniSeekSlider.value = audio.currentTime;
      updateSliderFill(miniSeekSlider);
      miniCurrentTime.textContent = formatTime(audio.currentTime);
      miniDurationLabel.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    seekSlider.max = audio.duration;
    miniSeekSlider.max = audio.duration;
    currentTimeLabel.textContent = '0:00';
    durationLabel.textContent = formatTime(audio.duration);
    miniCurrentTime.textContent = '0:00';
    miniDurationLabel.textContent = formatTime(audio.duration);
    updateSliderFill(seekSlider);
    updateSliderFill(miniSeekSlider);
  });

  seekSlider.addEventListener('input', () => {
    isDraggingSeek = true;
    updateSliderFill(seekSlider);
    currentTimeLabel.textContent = formatTime(seekSlider.value);
  });
  seekSlider.addEventListener('change', () => {
    audio.currentTime = seekSlider.value;
    isDraggingSeek = false;
  });

  miniSeekSlider.addEventListener('input', () => {
    isDraggingSeek = true;
    updateSliderFill(miniSeekSlider);
    miniCurrentTime.textContent = formatTime(miniSeekSlider.value);
  });
  miniSeekSlider.addEventListener('change', () => {
    audio.currentTime = miniSeekSlider.value;
    isDraggingSeek = false;
  });

    const miniVolumeSlider = document.getElementById('miniVolumeSlider');
  const miniNextTitleBtn = document.getElementById('miniUpNextTitle');
  if (miniNextTitleBtn) {
    miniNextTitleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openSongFromQueue(currentIndex + 1);
    });
  }
  if (miniVolumeSlider) {
    updateSliderFill(miniVolumeSlider);
    miniVolumeSlider.addEventListener('input', () => {
      audio.volume = miniVolumeSlider.value;
      volumeSlider.value = miniVolumeSlider.value;
      updateSliderFill(miniVolumeSlider);
      updateSliderFill(volumeSlider);
    });
    volumeSlider.addEventListener('input', () => {
      miniVolumeSlider.value = volumeSlider.value;
      updateSliderFill(miniVolumeSlider);
    });
  }


  miniPlayBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  document.getElementById('miniPrevBtn').addEventListener('click', () => openSongFromQueue(currentIndex - 1));
  document.getElementById('miniNextBtn').addEventListener('click', () => openSongFromQueue(currentIndex + 1));

  document.getElementById('miniInfoBtn').addEventListener('click', () => {
    miniPlayer.style.display = 'none';
    modal.style.display = 'flex';
  });

  document.getElementById('miniStopBtn').addEventListener('click', () => {
    miniPlayer.style.display = 'none';
    audio.pause();
    audio.currentTime = 0;
  });

  const closeModal = () => {
    modal.style.display = 'none';
    if (audio.src && !audio.paused) {
      miniPlayer.style.display = 'flex';
    }
  };

  document.getElementById('closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // 5. Живой поиск по названиям и текстам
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
        const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : '';
        let visibleSongsInAlbum = 0;

        albumEl.querySelectorAll('ol li').forEach(li => {
          const title = getCleanSongTitle(li);
          const data = getSongData(title, albumTitle);
          const lyrics = (data && data.lyrics && !data.lyrics.startsWith('Вставьте текст'))
            ? data.lyrics.toLowerCase()
            : '';

          const isMatch = title.toLowerCase().includes(query) || lyrics.includes(query);
          li.style.display = isMatch ? '' : 'none';
          if (isMatch) visibleSongsInAlbum++;
        });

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

  // 6. Система «Избранное» (Лайки)
  let favoriteSongs = JSON.parse(localStorage.getItem('kish_favorites') || '[]');

  function updateAllHeartsUI() {
    document.querySelectorAll('.fav-heart-btn').forEach(btn => {
      const isLiked = favoriteSongs.includes(btn.dataset.song);
      btn.textContent = isLiked ? '❤️' : '🤍';
      btn.classList.toggle('liked', isLiked);
    });
    if (modalFavBtn) {
      const currentTitle = modalTitle.textContent.trim();
      modalFavBtn.textContent = favoriteSongs.includes(currentTitle) ? '❤️' : '🤍';
    }
  }

  function saveFavorites() {
    localStorage.setItem('kish_favorites', JSON.stringify(favoriteSongs));
    const countEl = document.getElementById('favCount');
    if (countEl) countEl.textContent = favoriteSongs.length;
    updateAllHeartsUI();
  }

    function toggleFavorite(songTitle) {
    if (favoriteSongs.includes(songTitle)) {
      favoriteSongs = favoriteSongs.filter(t => t !== songTitle);
    } else {
      favoriteSongs.push(songTitle);
    }
    saveFavorites();
  }

  const modalHeaderInfo = document.querySelector('.modal-header-info');
  let modalFavBtn = null;
  if (modalHeaderInfo) {
    modalFavBtn = document.createElement('button');
    modalFavBtn.className = 'modal-fav-btn';
    modalFavBtn.title = 'Добавить в любимые / Убрать';
    modalFavBtn.textContent = '🤍';
    modalHeaderInfo.appendChild(modalFavBtn);

    modalFavBtn.addEventListener('click', () => {
      const currentTitle = modalTitle.textContent.trim();
      if (currentTitle) toggleFavorite(currentTitle);
    });
  }

  document.querySelectorAll('.album ol li').forEach(li => {
    const rawTitle = getCleanSongTitle(li);
    li.textContent = '';

    const textSpan = document.createElement('span');
    textSpan.className = 'song-title-text';
    textSpan.textContent = rawTitle;

    const heartBtn = document.createElement('button');
    heartBtn.className = 'fav-heart-btn';
    heartBtn.title = 'В любимые';
    heartBtn.dataset.song = rawTitle;
    heartBtn.textContent = favoriteSongs.includes(rawTitle) ? '❤️' : '🤍';
    if (favoriteSongs.includes(rawTitle)) heartBtn.classList.add('liked');

    heartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(rawTitle);
    });

    li.appendChild(textSpan);
    li.appendChild(heartBtn);
  });

  const titleObserver = new MutationObserver(() => updateAllHeartsUI());
  titleObserver.observe(modalTitle, { childList: true });

    // Создаём всплывающее окно для списка «Мои любимые»
  document.body.insertAdjacentHTML('beforeend', `
    <div id="favModal" class="modal-overlay">
      <div class="modal-window">
        <button class="modal-close" id="closeFavModal" title="Закрыть">&times;</button>
        <h2 class="modal-title" style="margin-bottom: 6px;">❤️ Мои любимые песни</h2>
        <div class="modal-subtitle" style="margin-bottom: 14px;">Нажмите на песню, чтобы включить её, или запустите случайный порядок</div>

        <div id="favListContainer" class="fav-list-container"></div>

        <div class="fav-modal-buttons">
          <button id="playFavOrderBtn" class="settings-btn">▶ По порядку</button>
          <button id="playFavRandomBtn" class="random-btn">🎲 Случайная из любимых</button>
        </div>
      </div>
    </div>
  `);

  const favModal = document.getElementById('favModal');
  const favListContainer = document.getElementById('favListContainer');

  // Функция отрисовки списка любимых песен внутри окна
  function renderFavoritesModal() {
    favListContainer.innerHTML = '';
    const allTracks = buildPlaylist(null, false, false);
    const favTracks = allTracks.filter(t => favoriteSongs.includes(t.title));

    if (favTracks.length === 0) {
      favListContainer.innerHTML = '<div style="text-align:center; color:#9e9e9e; padding: 30px 10px;">Список пуст. Нажмите на сердечко 🤍 рядом с любой песней на сайте!</div>';
      return;
    }

    favTracks.forEach((track, idx) => {
      const row = document.createElement('div');
      row.className = 'fav-item-row';

      const infoDiv = document.createElement('div');
      infoDiv.className = 'fav-item-info';
      infoDiv.innerHTML = `
        <div class="fav-item-title">▶ ${track.title}</div>
        <div class="fav-item-album">Альбом «${track.album}»</div>
      `;

      // Клик по песне запускает её и ставит очередь из любимых треков
      infoDiv.addEventListener('click', () => {
        favModal.style.display = 'none';
        basePlaylist = favTracks;
        rebuildQueue(track);
        openSongFromQueue(currentIndex);
      });

      // Кнопка удаления песни из любимых прямо внутри окна
      const delBtn = document.createElement('button');
      delBtn.className = 'fav-remove-btn';
      delBtn.title = 'Убрать из любимых';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', () => {
        toggleFavorite(track.title);
        renderFavoritesModal();
      });

      row.appendChild(infoDiv);
      row.appendChild(delBtn);
      favListContainer.appendChild(row);
    });
  }

  // Открытие окна при нажатии на верхнюю кнопку «❤️ Мои любимые»
  const playFavBtn = document.getElementById('playFavBtn');
  if (playFavBtn) {
    playFavBtn.addEventListener('click', () => {
      renderFavoritesModal();
      favModal.style.display = 'flex';
    });
  }

  // Закрытие окна любимых
  document.getElementById('closeFavModal').addEventListener('click', () => favModal.style.display = 'none');
  favModal.addEventListener('click', e => { if (e.target === favModal) favModal.style.display = 'none'; });

  // Кнопка «▶ По порядку» внутри окна любимых
  document.getElementById('playFavOrderBtn').addEventListener('click', () => {
    const allTracks = buildPlaylist(null, false, false);
    basePlaylist = allTracks.filter(t => favoriteSongs.includes(t.title));
    if (basePlaylist.length === 0) return;
    favModal.style.display = 'none';
    if (shuffleCheckbox) shuffleCheckbox.checked = false;
    playQueue = [...basePlaylist];
    openSongFromQueue(0);
  });

  // Кнопка «🎲 Случайная из любимых» внутри окна любимых
  document.getElementById('playFavRandomBtn').addEventListener('click', () => {
    const allTracks = buildPlaylist(null, false, false);
    basePlaylist = allTracks.filter(t => favoriteSongs.includes(t.title));
    if (basePlaylist.length === 0) return;
    favModal.style.display = 'none';
    if (shuffleCheckbox) shuffleCheckbox.checked = true;
    playQueue = shuffleArray(basePlaylist);
    openSongFromQueue(0);
  });

  saveFavorites();


  // 7. Плавающая кнопка «Наверх» при прокрутке страницы
  document.body.insertAdjacentHTML('beforeend', `<button id="scrollTopBtn" class="scroll-top-btn" title="Наверх">⬆</button>`);
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 8. Виниловые пластинки за обложками и шкала прогресса архива
  document.querySelectorAll('.album-cover').forEach(img => {
    const wrap = document.createElement('div');
    wrap.className = 'cover-vinyl-wrap';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    const disc = document.createElement('div');
    disc.className = 'vinyl-disc';
    wrap.appendChild(disc);
  });

  
  // 9. Быстрая навигация по годам альбомов
  const searchBox = document.querySelector('.search-bar-box');
  if (searchBox) {
    const yearsBar = document.createElement('div');
    yearsBar.className = 'years-nav-bar';

    document.querySelectorAll('.album').forEach(albumEl => {
      const yearEl = albumEl.querySelector('.year');
      const albumTitle = albumEl.querySelector('h2') ? albumEl.querySelector('h2').textContent.trim() : '';
      if (yearEl) {
        const yearMatch = yearEl.textContent.match(/\d{4}/);
        if (yearMatch) {
          const btn = document.createElement('button');
          btn.className = 'year-jump-btn';
          btn.textContent = yearMatch[0];
          btn.title = albumTitle;
          btn.addEventListener('click', () => {
            albumEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
          yearsBar.appendChild(btn);
        }
      }
    });

    searchBox.insertAdjacentElement('afterend', yearsBar);
  }

  // 10. Управление с клавиатуры (Пробел, Esc, Стрелки влево/вправо)
  window.addEventListener('keydown', (e) => {
    const active = document.activeElement;
    if (active && (active.type === 'text' || active.tagName === 'TEXTAREA')) return;

    if (e.code === 'Space' && audio.src) {
      e.preventDefault();
      if (active && active.tagName === 'BUTTON') active.blur();
      audio.paused ? audio.play() : audio.pause();
       } else if (e.code === 'Escape') {
      if (filterModal && filterModal.style.display === 'flex') {
        filterModal.style.display = 'none';
      } else if (favModal && favModal.style.display === 'flex') {
        favModal.style.display = 'none';
      } else if (modal && modal.style.display === 'flex') {
        closeModal();
      }
    

    } else if (e.code === 'ArrowRight' && audio.src) {
      e.preventDefault();
      audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
    } else if (e.code === 'ArrowLeft' && audio.src) {
      e.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    }
  });
   // 11. Атмосферный задний фон с ночным лесом, луной и искрами
  const embersContainer = document.createElement('div');
  embersContainer.className = 'embers-bg';

  embersContainer.innerHTML = `
    <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice">
      <circle cx="1180" cy="145" r="56" fill="#ff5252" opacity="0.22"/>
      <circle cx="1180" cy="145" r="45" fill="#ffcdd2" opacity="0.3"/>
      <path fill="#18181f" d="M0,800 L0,580 L35,490 L60,570 L95,440 L130,575 L170,480 L205,580 L250,420 L295,570 L340,495 L380,585 L430,450 L475,575 L520,500 L560,590 L615,430 L660,575 L710,490 L755,580 L810,440 L860,575 L910,505 L955,585 L1010,425 L1060,570 L1110,485 L1155,580 L1210,435 L1265,575 L1315,495 L1360,580 L1405,460 L1440,570 L1440,800 Z"/>
      <path fill="#0d0d11" d="M0,800 L0,650 L45,550 L85,655 L135,510 L185,650 L235,560 L280,660 L335,500 L390,655 L445,570 L495,665 L550,525 L605,655 L660,565 L715,660 L770,515 L825,655 L885,575 L940,665 L995,510 L1050,655 L1110,560 L1165,660 L1225,520 L1280,655 L1340,570 L1395,660 L1440,580 L1440,800 Z"/>
    </svg>
  `;

  document.body.prepend(embersContainer);

  for (let i = 0; i < 28; i++) {
    const ember = document.createElement('div');
    ember.className = 'ember-dot';
    const size = (Math.random() * 3.5 + 2).toFixed(1);
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.animationDuration = `${(Math.random() * 8 + 7).toFixed(1)}s`;
    ember.style.animationDelay = `${(Math.random() * 10).toFixed(1)}s`;
    embersContainer.appendChild(ember);
  }

 
    // Если страница открыта внутри главной (через фрейм), сообщаем ей о возврате и передаём трек
   if (window.parent !== window) {
    document.addEventListener('click', (e) => {
      const backLink = e.target.closest('a[href="index.html"]');
      if (backLink) {
        e.preventDefault();
        // Берём название из большого или из мини-плеера
        const activeTitle = (modalTitle && modalTitle.textContent.trim())
          || (miniTitle && miniTitle.textContent.trim())
          || '';
        window.parent.postMessage({
          type: 'CLOSE_SECTION_FRAME',
          trackName: audio && audio.src ? activeTitle : '',
          isPlaying: audio ? !audio.paused : false,
          currentTime: audio ? audio.currentTime : 0
        }, '*');
        if (audio) audio.pause();
      }
    });
  }

});

