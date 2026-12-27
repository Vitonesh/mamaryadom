(function () {
  'use strict';

  var PRODUCT_INFO = {
    all: {
      name: 'Всё из «Спокойствия»',
      price: '1490 ₽',
      summary: 'Три платных набора и «Музыка для мамы» целиком в одной покупке — доступ ко всем функциям остаётся навсегда. Отключение рекламы в этот набор не входит.',
      parts: ['diary', 'letters', 'album', 'music'],
      notes: [
        'Три набора по отдельности стоят 1570 ₽; «Музыка для мамы» доступна только в наборе. В этой покупке — 1490 ₽, выгода 80 ₽.',
        'Отключение рекламы можно купить отдельно за 299 ₽ или выбрать набор «Всё из „Спокойствия“ + без рекламы» за 1690 ₽.'
      ]
    },
    all_noads: {
      name: 'Всё из «Спокойствия» + без рекламы',
      price: '1690 ₽',
      summary: 'Три платных набора, «Музыка для мамы» и отключение рекламы во всём приложении — навсегда.',
      parts: ['diary', 'letters', 'album', 'music', 'noads_forever'],
      notes: [
        'Если покупать всё по отдельности, выйдет 1869 ₽. В этом наборе — 1690 ₽, выгода 179 ₽.',
        'Реклама выключается сразу после оплаты и больше не возвращается.'
      ]
    },
    music: {
      name: 'Музыка для мамы',
      price: '',
      summary: 'Пять спокойных инструментальных треков — тихий фон для себя, рядом с малышом или перед сном.',
      items: [
        '5 оригинальных инструментальных треков: «Тихий вечер», «Дыхание 4-7-8», «Ночная пауза», «Мамины руки», «Тёплый берег»',
        'Плеер с таймером остановки (15, 30 или 60 минут) и регулировкой громкости',
        'Работает без интернета; музыка написана для приложения, без чужих песен и лицензий'
      ],
      notes: ['Входит в покупки «Всё из „Спокойствия“» и «Всё из „Спокойствия“ + без рекламы». Отдельно не продаётся.']
    },
    diary: {
      name: 'Дневник и настроение',
      price: '590 ₽',
      summary: 'Подробная картина вашего состояния и бережные инструменты, чтобы завершить день.',
      items: [
        'График настроения за 14 дней с переключением шкал «Настроение», «Силы» и «Тело»',
        'Ритм по дням недели',
        'Карта настроения за 30 дней',
        'Календарь настроения',
        'Дневник недели и итог за 7 дней',
        'Раздел «Что помогает именно вам»',
        '«Вечерний сброс»: три строки перед сном',
        '«3 вопроса приёму» и экспорт текста для врача (6 строк)'
      ],
      notes: ['В бесплатной версии остаются сегодняшние шкалы настроения и слово дня.']
    },
    letters: {
      name: 'Письма и практики',
      price: '490 ₽',
      summary: 'Бережные практики, спокойные минуты и идеи для особенного события.',
      items: [
        'Письмо себе после родов',
        '3 расширенные практики: «Безопасное место», «Письмо тревоге», «Когда страшно за ребёнка»',
        'Движение для тела: 3 дополнительных упражнения по 3 минуты — «Потянуться вверх», «Круги плечами», «Стопы и лодыжки»',
        'Спокойные минуты: 3 дополнительных ролика — «Тёплые ладони», «Двойня: пауза вдвоём», «Тройня: три огонька»',
        'Идеи гендер-пати: 6 дополнительных идей — дымовые шашки, квест, скрэтч-карты, пиньята, цветной напиток, сюрприз для бабушек и дедушек'
      ],
      notes: ['Бесплатно остаются базовые практики, «Ходьба на месте», «Волна 4-7-8» и три простые идеи гендер-пати.']
    },
    album: {
      name: 'Баннеры и альбом',
      price: '490 ₽',
      summary: 'Больше места для кадров и премиальные детские дизайны баннеров.',
      items: [
        'Альбом малыша: до 30 кадров вместо 12',
        'Фото ожидания для мамы: до 24 кадров вместо 10',
        '9 премиальных дизайнов баннеров с 6–8 фото: «Золотая рамка», «Ночное стекло», «Мальчик: космос», «Девочка: звёзды», «Нейтральный: луна», «Океан», «Лавандовое поле», «Золотая луна», «Персиковый закат»'
      ],
      notes: ['Бесплатные 7 дизайнов, обычный альбом (до 12 кадров о малыше и до 10 о маме) и скачивание PNG, включая печать A4, остаются доступны всем.']
    },
    noads_forever: {
      name: 'Без рекламы навсегда',
      price: '299 ₽',
      summary: 'Тишина во всём приложении — один платёж и без возврата рекламы.',
      items: [
        'Отключает рекламные баннеры и межстраничные блоки во всём приложении',
        'Реклама не возвращается — доступ бессрочный',
        'Все бесплатные разделы и справочник работают как раньше'
      ],
      notItems: ['Платные наборы «Дневник и настроение», «Письма и практики» и «Баннеры и альбом» в эту покупку не входят.'],
      notes: ['Если в бесплатной версии реклама уже была показана, после оплаты она выключается сразу и больше не появляется.']
    }
  };

  var CARD_TO_PRODUCT = {
    'Всё из «Спокойствия» + без рекламы': 'all_noads',
    'Всё из «Спокойствия»': 'all',
    'Дневник и настроение': 'diary',
    'Письма и практики': 'letters',
    'Баннеры и альбом': 'album',
    'Без рекламы навсегда': 'noads_forever'
  };

  var modal = null;
  var plan = '';
  var prevFocus = null;

  function listHtml(items) {
    if (!items || !items.length) return '';
    return '<ul class="product-detail-list">' + items.map(function (item) {
      return '<li>' + item + '</li>';
    }).join('') + '</ul>';
  }

  function bodyHtml(info) {
    var html = '';
    if (info.parts) {
      info.parts.forEach(function (key) {
        var sub = PRODUCT_INFO[key];
        if (!sub) return;
        html += '<div class="product-detail-group"><h3>' + sub.name + '</h3>' + listHtml(sub.items) + '</div>';
      });
    } else {
      html += '<div class="product-detail-group"><h3>Что входит</h3>' + listHtml(info.items) + '</div>';
    }
    if (info.notItems && info.notItems.length) {
      html += '<div class="product-detail-group"><h3>Что не входит</h3>' + listHtml(info.notItems) + '</div>';
    }
    (info.notes || []).forEach(function (note) {
      html += '<p class="product-detail-note">' + note + '</p>';
    });
    html += '<p class="product-detail-note">Бесплатно остаются лента недели, чек-листы, тревожный режим, справочник, раздел «Малыш», вода и вес, а также экстренные номера.</p>';
    return html;
  }

  function openProduct(id) {
    var info = PRODUCT_INFO[id];
    if (!info || !modal) return;
    plan = id;
    prevFocus = document.activeElement;
    document.getElementById('product-modal-title').textContent = info.name;
    document.getElementById('product-modal-price').textContent = info.price;
    document.getElementById('product-modal-summary').textContent = info.summary;
    document.getElementById('product-modal-body').innerHTML = bodyHtml(info);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    var close = document.getElementById('product-modal-close');
    if (close) setTimeout(function () { try { close.focus(); } catch (e) {} }, 30);
  }

  function closeProduct() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    plan = '';
    if (prevFocus && typeof prevFocus.focus === 'function') {
      try { prevFocus.focus(); } catch (e) {}
    }
  }

  function init() {
    modal = document.getElementById('product-modal');
    if (!modal) return;

    document.querySelectorAll('#pricing .price-card').forEach(function (card) {
      var nameEl = card.querySelector('.price-name');
      if (!nameEl) return;
      var name = nameEl.textContent.replace(/\s+/g, ' ').trim();
      var id = CARD_TO_PRODUCT[name];
      if (!id) return;
      if (!card.querySelector('.product-more')) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'product-more';
        btn.textContent = 'Подробнее о составе';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.addEventListener('click', function () { openProduct(id); });
        card.appendChild(btn);
      }
    });

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeProduct();
    });
    var close = document.getElementById('product-modal-close');
    if (close) close.addEventListener('click', closeProduct);
    var ok = document.getElementById('product-modal-ok');
    if (ok) ok.addEventListener('click', closeProduct);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('open')) closeProduct();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
