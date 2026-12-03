(async function FarpostPVHParser() {
  const SCROLL_DELAY = 2000;
  const MAX_SCROLL_ATTEMPTS = 200;
  const allItems = [];
  const seenIds = new Set();

  function getCategoryTitle() {
    const h1 = document.querySelector('#subject_placeholder h1');
    if (h1) {
      return h1.textContent.trim();
    }
    return document.title || 'Результаты поиска';
  }

  function log(msg) {
    console.log('%c[PVH Parser] ' + msg, 'color:#1D9E75;font-weight:bold;font-size:14px');
  }

  function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
  }

  function extractNumericPrice(priceText) {
    if (!priceText) return 0;
    const cleaned = priceText.replace(/[^\d]/g, '');
    return parseInt(cleaned) || 0;
  }

  // Универсальное извлечение бренда/коллекции
  function extractBrand(title) {
    if (!title) return 'Без названия';
    // Убираем лишние пробелы
    title = title.replace(/\s+/g, ' ').trim();

    // Стратегия 1: Ищем паттерн "Бренд Коллекция" (слова ЗАГЛАВНЫМИ или с большой буквы)
    const upperCasePattern = /([A-ZА-Я]{2,}(?:\s+[A-ZА-Я][a-zа-я]+)*)\s+([A-ZА-Я][a-zа-я]+(?:\s+[A-ZА-Я][a-zа-я]+)*)/;
    const upperMatch = title.match(upperCasePattern);
    if (upperMatch) {
      const brand = upperMatch[1] + ' ' + upperMatch[2];
      if (brand.length > 3 && brand.length < 50) {
        return brand;
      }
    }

    // Стратегия 2: Берем первые слова до цифр или технических характеристик
    const beforeNumbers = title.split(/\s+\d/)[0];
    if (beforeNumbers && beforeNumbers.length > 5) {
      // Берем первые 2-4 слова
      const words = beforeNumbers.split(/\s+/);
      if (words.length >= 2) {
        // Проверяем, не является ли это общим описанием
        const commonWords = ['плитка', 'пвх', 'ламинат', 'кварцвинил', 'spc', 'lvt', 'wpc', 'клеевая', 'замковая'];
        let brandWords = [];
        for (let word of words) {
          if (!commonWords.includes(word.toLowerCase()) && word.length > 2) {
            brandWords.push(word);
            if (brandWords.length >= 2) break;
          }
        }
        if (brandWords.length >= 2) {
          return brandWords.join(' ');
        }
      }
    }

    // Стратегия 3: Ищем последовательность слов с заглавных букв
    const words = title.split(/\s+/);
    const capitalWords = [];
    for (let word of words) {
      // Пропускаем числа и единицы измерения
      if (/^\d/.test(word) || /[м²ммсмкл]/.test(word.toLowerCase())) continue;
      // Пропускаем общие слова
      if (/^(плитка|пвх|ламинат|пол|покрытие|класс|защитный|слой)$/i.test(word)) continue;
      if (/^[A-ZА-Я]/.test(word)) {
        capitalWords.push(word);
        if (capitalWords.length >= 2) break;
      }
    }

    if (capitalWords.length >= 2) {
      return capitalWords.join(' ');
    }

    // Стратегия 4: Просто первые 3 слова, исключая общие
    const filteredWords = words.filter(w => {
      if (w.length < 3) return false;
      if (/^\d/.test(w)) return false;
      if (/^(плитка|пвх|пол|для|во|на|с|по|из|от|до)$/i.test(w)) return false;
      return true;
    });

    if (filteredWords.length >= 3) {
      return filteredWords.slice(0, 3).join(' ');
    } else if (filteredWords.length >= 2) {
      return filteredWords.slice(0, 2).join(' ');
    }

    // Если ничего не подошло - берем первые 30 символов
    return title.substring(0, 30) + (title.length > 30 ? '...' : '');
  }

  function parseItems() {
    const rows = document.querySelectorAll('.bull-list-item-js');
    let added = 0;

    rows.forEach(row => {
      try {
        const linkEl = row.querySelector('.bulletinLink');
        const priceEl = row.querySelector('[data-role="price"]');
        const viewsEl = row.querySelector('.nano-eye-text');
        const dateEl = row.querySelector('.date');
        const sellerEl = row.querySelector('.ellipsis-text__left-side');
        const deliveryEl = row.querySelector('.bull-local-delivery');
        const imgEl = row.querySelector('img');

        const title = linkEl ? linkEl.textContent.trim() : '';
        const href = linkEl ? linkEl.href : '';
        const match = href.match(/(\d{5,})\.html/);
        const id = match ? match[1] : href.slice(-20);

        if (!title || seenIds.has(id)) return;
        seenIds.add(id);

        const priceText = priceEl ? priceEl.textContent.trim() : '';
        const priceNumeric = extractNumericPrice(priceText);

        const viewsText = viewsEl ? viewsEl.textContent.trim().replace(/[^\d]/g, '') : '0';
        const views = parseInt(viewsText) || 0;

        const date = dateEl ? dateEl.textContent.trim() : '';
        const seller = sellerEl ? sellerEl.textContent.trim() : 'Частное лицо';

        let delivery = '';
        if (deliveryEl) {
          const txt = deliveryEl.textContent.trim();
          delivery = txt.includes('бесплатно') ? 'Бесплатно' : txt.replace('доставка по городу', '').trim();
        }

        const img = imgEl ? (imgEl.src || '') : '';
        const brand = extractBrand(title);

        allItems.push({
          id, title, priceText, priceNumeric, views, date,
          seller, delivery, href, img, brand
        });
        added++;
      } catch (e) {}
    });
    return added;
  }

  async function loadAllContent() {
    let lastItemCount = 0;
    let noNewItemsCount = 0;
    let scrollAttempt = 0;

    log('Загрузка через бесконечный скролл...');

    while (scrollAttempt < MAX_SCROLL_ATTEMPTS) {
      const added = parseItems();
      const currentCount = allItems.length;

      if (currentCount > lastItemCount) {
        log('+ ' + added + ' новых. Всего: ' + currentCount);
        lastItemCount = currentCount;
        noNewItemsCount = 0;
      } else {
        noNewItemsCount++;
      }

      if (noNewItemsCount >= 5) break;

      window.scrollTo(0, document.body.scrollHeight);
      await sleep(SCROLL_DELAY);
      scrollAttempt++;
    }

    parseItems();
    log('Готово. Собрано: ' + allItems.length);
  }

  function analyzeSellers(items) {
    const totalItems = items.length;
    const sellers = {};

    items.forEach(item => {
      if (!sellers[item.seller]) {
        sellers[item.seller] = {
          items: [],
          minPrice: Infinity,
          minPriceText: '',
          maxPrice: 0,
          maxPriceText: '',
          totalViews: 0,
          brands: {},
          priceSegments: { budget: 0, medium: 0, premium: 0 }
        };
      }

      const seller = sellers[item.seller];
      seller.items.push(item);
      seller.totalViews += item.views;

      // Собираем бренды
      if (item.brand) {
        seller.brands[item.brand] = (seller.brands[item.brand] || 0) + 1;
      }

      if (item.priceNumeric > 0) {
        if (item.priceNumeric < seller.minPrice) {
          seller.minPrice = item.priceNumeric;
          seller.minPriceText = item.priceText;
        }
        if (item.priceNumeric > seller.maxPrice) {
          seller.maxPrice = item.priceNumeric;
          seller.maxPriceText = item.priceText;
        }

        if (item.priceNumeric < 50000) seller.priceSegments.budget++;
        else if (item.priceNumeric < 100000) seller.priceSegments.medium++;
        else seller.priceSegments.premium++;
      }
    });

    Object.keys(sellers).forEach(name => {
      const seller = sellers[name];
      seller.share = (seller.items.length / totalItems) * 100;
      if (seller.minPrice === Infinity) {
        seller.minPrice = 0;
        seller.minPriceText = '—';
      }
      // Сортируем бренды по популярности
      seller.topBrands = Object.entries(seller.brands)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    });

    return sellers;
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/[&<>"]/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
    });
  }

  function buildTable(items, categoryTitle) {
    const sellersData = analyzeSellers(items);
    const sellers = Object.keys(sellersData).sort((a, b) => sellersData[b].items.length - sellersData[a].items.length);
    const totalItems = items.length;

    const topSellers = sellers.slice(0, 30).map(name => ({
      name: name,
      count: sellersData[name].items.length,
      share: sellersData[name].share
    }));

    let sellersHtml = '';

    sellers.forEach(sellerName => {
      const data = sellersData[sellerName];
      const items = data.items;
      items.sort((a, b) => a.priceNumeric - b.priceNumeric);

      const sellerId = sellerName.replace(/[^a-zA-Z0-9]/g, '_');

      // Формируем строку с брендами
      const brandsHtml = data.topBrands.map(([brand, count]) =>
        `<span class="brand-tag" onclick="filterByBrand('${escapeHtml(sellerName).replace(/'/g, "\\'")}', '${escapeHtml(brand).replace(/'/g, "\\'")}')">${escapeHtml(brand)} (${count})</span>`
      ).join('');

      let itemsHtml = '';
      items.forEach(i => {
        const imgTag = i.img ? `<img src="${escapeHtml(i.img)}" class="thumb" loading="lazy" alt="фото">` : '<div class="no-photo">📷</div>';
        const viewsDisplay = i.views > 0 ? i.views.toLocaleString('ru') : '—';
        const deliveryDisplay = i.delivery === 'Бесплатно' ? '<span class="free">✓ Бесплатно</span>' : (i.delivery ? `<span class="paid">${escapeHtml(i.delivery)}</span>` : '—');

        itemsHtml += `<tr class="item-row" data-price="${i.priceNumeric}" data-brand="${escapeHtml(i.brand)}" data-title="${escapeHtml(i.title.toLowerCase())}">
          <td class="photo-cell">${imgTag}</td>
          <td><a href="${escapeHtml(i.href)}" target="_blank" class="item-link">${escapeHtml(i.title)}</a></td>
          <td><strong>${escapeHtml(i.priceText)}</strong></td>
          <td>${deliveryDisplay}</td>
          <td>${viewsDisplay}</td>
          <td>${escapeHtml(i.date)}</td>
        </tr>`;
      });

      sellersHtml += `<div class="seller-card" data-seller="${escapeHtml(sellerName)}" data-count="${items.length}">
        <div class="seller-header" onclick="toggleSeller(this)">
          <div class="seller-title">
            <span class="seller-name">${escapeHtml(sellerName)}</span>
            <span class="badge-count">${items.length} объявлений</span>
            <span class="share-badge">${data.share.toFixed(1)}% рынка</span>
            <span class="views-badge">👁 ${data.totalViews.toLocaleString('ru')}</span>
          </div>
          <div class="seller-summary">
            <span class="price-range">${data.minPriceText} — ${data.maxPriceText}</span>
            <span class="toggle-arrow">▼</span>
          </div>
        </div>
        <div class="seller-stats">
          <div class="stat-item"><span class="segment budget">Эконом</span> ${data.priceSegments.budget} (${data.items.length ? ((data.priceSegments.budget/data.items.length)*100).toFixed(1) : 0}%)</div>
          <div class="stat-item"><span class="segment medium">Средний</span> ${data.priceSegments.medium} (${data.items.length ? ((data.priceSegments.medium/data.items.length)*100).toFixed(1) : 0}%)</div>
          <div class="stat-item"><span class="segment premium">Премиум</span> ${data.priceSegments.premium} (${data.items.length ? ((data.priceSegments.premium/data.items.length)*100).toFixed(1) : 0}%)</div>
          <div class="stat-item">👁 Просмотров: ${data.totalViews.toLocaleString('ru')}</div>
        </div>
        ${data.topBrands.length > 0 ? `
        <div class="seller-brands">
          <span class="brands-label">🏷️ Бренды:</span>
          <div class="brands-list">
            ${brandsHtml}
          </div>
        </div>
        ` : ''}
        <div class="seller-body">
          <div class="filter-bar">
            <input type="text" class="price-filter" placeholder="Мин. цена" oninput="filterItems('${escapeHtml(sellerName)}')">
            <input type="text" class="price-filter" placeholder="Макс. цена" oninput="filterItems('${escapeHtml(sellerName)}')">
            <button class="btn-reset" onclick="resetFilter('${escapeHtml(sellerName)}')">Сбросить</button>
            <span class="item-count">Показано: <span id="count-${sellerId}">${items.length}</span></span>
          </div>
          <table class="items-table">
            <thead>
              <tr>
                <th style="width:70px">Фото</th>
                <th onclick="sortTable('${escapeHtml(sellerName)}', 'title')">Название <span class="sort-indicator"></span></th>
                <th style="width:130px" onclick="sortTable('${escapeHtml(sellerName)}', 'price')">Цена <span class="sort-indicator"></span></th>
                <th style="width:120px">Доставка</th>
                <th style="width:100px">Просмотры</th>
                <th style="width:110px">Дата</th>
              </tr>
            </thead>
            <tbody id="tbody-${sellerId}">${itemsHtml}</tbody>
          </table>
        </div>
      </div>`;
    });

    let sellerButtonsHtml = '';
    topSellers.forEach((seller, index) => {
      const hue = (index * 37) % 360;
      const color = `hsl(${hue}, 70%, 55%)`;
      sellerButtonsHtml += `<div class="seller-btn" style="background: ${color};" onclick="scrollToSeller('${escapeHtml(seller.name).replace(/'/g, "\\'")}')">
        <span class="seller-btn-name">${escapeHtml(seller.name)}</span>
        <span class="seller-btn-count">${seller.count}</span>
      </div>`;
    });

    return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>${escapeHtml(categoryTitle)}</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  padding: 24px;
  background: #f0f2f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
.container { max-width: 1400px; margin: 0 auto; }

h1 { font-size: 24px; font-weight: 600; color: #1a1a1a; margin-bottom: 8px; }
.subtitle { color: #666; font-size: 14px; margin-bottom: 24px; }

.scroll-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: #198754;
  color: #fff;
  border: none;
  border-radius: 25px;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: all 0.2s;
  z-index: 1000;
  display: none;
  align-items: center;
  justify-content: center;
}
.scroll-top:hover { background: #146c43; transform: translateY(-3px); }
.scroll-top.visible { display: flex; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.stat-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #e8e8e8;
}
.stat-val { font-size: 32px; font-weight: 700; color: #198754; line-height: 1.2; }
.stat-lbl { font-size: 14px; color: #888; margin-top: 4px; }

.control-bar {
  background: #fff;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.btn {
  padding: 10px 18px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  color: #333;
}
.btn:hover { background: #f5f5f5; border-color: #ccc; }
#searchBox {
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  width: 280px;
  background: #fff;
}
#searchBox:focus { outline: none; border-color: #198754; }

.sellers-widget {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #e8e8e8;
}
.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.widget-header h3 { font-size: 16px; font-weight: 600; color: #333; }
.sellers-buttons { display: flex; flex-wrap: wrap; gap: 10px; }
.seller-btn {
  padding: 12px 18px;
  border-radius: 12px;
  color: #fff;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.seller-btn:hover { opacity: 0.9; transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.15); }
.seller-btn-name { font-size: 14px; text-shadow: 1px 1px 2px rgba(0,0,0,0.2); max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.seller-btn-count { background: rgba(255,255,255,0.25); border-radius: 20px; padding: 2px 8px; font-size: 13px; font-weight: 600; }

.seller-card {
  background: #fff;
  border-radius: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #e8e8e8;
  overflow: hidden;
}
.seller-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s;
}
.seller-header:hover { background: #fafafa; }
.seller-title { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.seller-name { font-weight: 600; font-size: 16px; color: #1a1a1a; }
.badge-count {
  background: #198754;
  color: #fff;
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 500;
}
.share-badge {
  background: #e8e8e8;
  color: #555;
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 13px;
}
.views-badge {
  background: #fff3e0;
  color: #e65100;
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 13px;
}
.seller-summary { display: flex; align-items: center; gap: 12px; }
.price-range { font-size: 15px; color: #333; font-weight: 500; }
.toggle-arrow { font-size: 18px; color: #888; transition: transform 0.2s; }

.seller-stats {
  display: flex;
  gap: 24px;
  padding: 12px 20px;
  background: #fafafa;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  flex-wrap: wrap;
}
.stat-item { font-size: 13px; display: flex; align-items: center; gap: 6px; }
.segment {
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}
.segment.budget { background: #e3f2fd; color: #1976d2; }
.segment.medium { background: #fff3e0; color: #f57c00; }
.segment.premium { background: #fce4ec; color: #c2185b; }

.seller-brands {
  padding: 12px 20px;
  background: #fff;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}
.brands-label { font-size: 13px; font-weight: 600; color: #555; }
.brands-list { display: flex; flex-wrap: wrap; gap: 8px; }
.brand-tag {
  background: #f0f0f0;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s;
  color: #333;
}
.brand-tag:hover { background: #198754; color: #fff; }

.seller-body { padding: 0 20px 20px 20px; }
.filter-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 0;
  flex-wrap: wrap;
}
.price-filter {
  width: 120px;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
}
.price-filter:focus { outline: none; border-color: #198754; }
.btn-reset {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
}
.btn-reset:hover { background: #f5f5f5; }
.item-count { margin-left: auto; font-size: 14px; color: #888; }

.items-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.items-table th {
  text-align: left;
  padding: 14px 12px;
  background: #f8f8f8;
  font-weight: 600;
  color: #555;
  cursor: pointer;
  white-space: nowrap;
  border-bottom: 2px solid #e0e0e0;
  font-size: 13px;
}
.items-table th:hover { background: #efefef; }
.items-table td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  vertical-align: middle;
}
.photo-cell { width: 70px; text-align: center; }
.item-link { color: #198754; text-decoration: none; font-weight: 500; }
.item-link:hover { text-decoration: underline; }
.thumb {
  width: 55px;
  height: 40px;
  object-fit: cover;
  border-radius: 6px;
  background: #f0f0f0;
}
.no-photo {
  width: 55px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  border-radius: 6px;
  font-size: 20px;
  margin: 0 auto;
}
.free { color: #198754; font-weight: 500; }
.paid { color: #888; }
.sort-indicator { font-size: 10px; margin-left: 4px; opacity: 0.5; }
</style>
</head>
<body>
<button class="scroll-top" onclick="scrollToTop()">↑</button>

<div class="container">
  <h1>📊 ${escapeHtml(categoryTitle)}</h1>
  <div class="subtitle">Собрано: ${new Date().toLocaleString('ru')}</div>

  <div class="stats-grid">
    <div class="stat-card"><div class="stat-val">${totalItems}</div><div class="stat-lbl">Всего объявлений</div></div>
    <div class="stat-card"><div class="stat-val">${sellers.length}</div><div class="stat-lbl">Продавцов</div></div>
  </div>

  <div class="sellers-widget" id="sellersWidget">
    <div class="widget-header">
      <h3>🏪 Продавцы (нажмите для перехода)</h3>
      <button class="btn" onclick="toggleSellersWidget()">Свернуть</button>
    </div>
    <div class="sellers-buttons" id="sellersButtons">${sellerButtonsHtml}</div>
  </div>

  <div class="control-bar">
    <input id="searchBox" type="text" placeholder="🔍 Поиск по названию или продавцу...">
    <button class="btn" onclick="expandAll()">📂 Развернуть всё</button>
    <button class="btn" onclick="collapseAll()">📁 Свернуть всё</button>
  </div>

  <div id="sellers-container">${sellersHtml}</div>
</div>

<script>
window.addEventListener('scroll', function() {
  document.querySelector('.scroll-top').classList.toggle('visible', window.scrollY > 300);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSellersWidget() {
  const container = document.getElementById('sellersButtons');
  const btn = document.querySelector('.sellers-widget .btn');
  if (container.style.display === 'none') {
    container.style.display = 'flex';
    btn.textContent = 'Свернуть';
  } else {
    container.style.display = 'none';
    btn.textContent = 'Развернуть';
  }
}

function scrollToSeller(sellerName) {
  const escapedName = sellerName.replace(/'/g, "\\\\'").replace(/"/g, '\\\\"');
  const card = document.querySelector(\`.seller-card[data-seller="\${escapedName}"]\`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.style.boxShadow = '0 0 0 3px #198754';
    setTimeout(() => card.style.boxShadow = '', 2000);
    const body = card.querySelector('.seller-body');
    const arrow = card.querySelector('.toggle-arrow');
    if (body.style.display === 'none') {
      body.style.display = '';
      arrow.textContent = '▼';
    }
  }
}

function toggleSeller(el) {
  const card = el.closest('.seller-card');
  const body = card.querySelector('.seller-body');
  const arrow = el.querySelector('.toggle-arrow');
  if (body.style.display === 'none') {
    body.style.display = '';
    arrow.textContent = '▼';
  } else {
    body.style.display = 'none';
    arrow.textContent = '►';
  }
}

function expandAll() {
  document.querySelectorAll('.seller-body').forEach(b => b.style.display = '');
  document.querySelectorAll('.toggle-arrow').forEach(a => a.textContent = '▼');
}

function collapseAll() {
  document.querySelectorAll('.seller-body').forEach(b => b.style.display = 'none');
  document.querySelectorAll('.toggle-arrow').forEach(a => a.textContent = '►');
}

document.getElementById('searchBox').addEventListener('input', function(e) {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.seller-card').forEach(card => {
    const seller = card.dataset.seller.toLowerCase();
    let visible = 0;
    card.querySelectorAll('.item-row').forEach(row => {
      const match = row.dataset.title.includes(q) || seller.includes(q);
      row.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    card.style.display = visible > 0 ? '' : 'none';
    updateCount(card);
  });
});

function filterByBrand(sellerName, brand) {
  const escapedName = sellerName.replace(/'/g, "\\\\'").replace(/"/g, '\\\\"');
  const card = document.querySelector(\`.seller-card[data-seller="\${escapedName}"]\`);
  if (!card) return;

  card.querySelectorAll('.item-row').forEach(row => {
    row.style.display = row.dataset.brand === brand ? '' : 'none';
  });
  updateCount(card);

  // Подсвечиваем активный бренд
  card.querySelectorAll('.brand-tag').forEach(tag => {
    tag.style.background = tag.textContent.includes(brand) ? '#198754' : '#f0f0f0';
    tag.style.color = tag.textContent.includes(brand) ? '#fff' : '#333';
  });
}

function filterItems(sellerName) {
  const escapedName = sellerName.replace(/'/g, "\\\\'").replace(/"/g, '\\\\"');
  const card = document.querySelector(\`.seller-card[data-seller="\${escapedName}"]\`);
  if (!card) return;
  const inputs = card.querySelectorAll('.price-filter');

  let minPrice = 0, maxPrice = Infinity;

  if (inputs[0]?.value) {
    const minStr = inputs[0].value.replace(/[^\\d]/g, '');
    minPrice = parseInt(minStr) || 0;
  }
  if (inputs[1]?.value) {
    const maxStr = inputs[1].value.replace(/[^\\d]/g, '');
    maxPrice = parseInt(maxStr) || Infinity;
  }

  card.querySelectorAll('.item-row').forEach(row => {
    const price = parseInt(row.dataset.price) || 0;
    row.style.display = price >= minPrice && price <= maxPrice ? '' : 'none';
  });

  updateCount(card);
}

function resetFilter(sellerName) {
  const escapedName = sellerName.replace(/'/g, "\\\\'").replace(/"/g, '\\\\"');
  const card = document.querySelector(\`.seller-card[data-seller="\${escapedName}"]\`);
  if (!card) return;
  card.querySelectorAll('.price-filter').forEach(i => i.value = '');
  card.querySelectorAll('.item-row').forEach(r => r.style.display = '');
  card.querySelectorAll('.brand-tag').forEach(tag => {
    tag.style.background = '#f0f0f0';
    tag.style.color = '#333';
  });
  updateCount(card);
}

function updateCount(card) {
  const visible = card.querySelectorAll('.item-row:not([style*="display: none"])').length;
  const span = card.querySelector('[id^="count-"]');
  if (span) span.textContent = visible;
}

const sortState = {};
function sortTable(sellerName, by) {
  const sellerId = sellerName.replace(/[^a-zA-Z0-9]/g, '_');
  const tbody = document.getElementById('tbody-' + sellerId);
  if (!tbody) return;

  const key = sellerId + '_' + by;
  sortState[key] = sortState[key] === 'asc' ? 'desc' : 'asc';
  const direction = sortState[key];

  const rows = Array.from(tbody.querySelectorAll('tr'));
  rows.sort((a, b) => {
    let aVal, bVal;
    if (by === 'price') {
      aVal = parseInt(a.dataset.price) || 0;
      bVal = parseInt(b.dataset.price) || 0;
    } else {
      aVal = a.dataset.title || '';
      bVal = b.dataset.title || '';
    }
    return direction === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
  });

  rows.forEach(r => tbody.appendChild(r));
}

// По умолчанию все карточки свернуты
document.querySelectorAll('.seller-body').forEach(b => b.style.display = 'none');
</script>
</body>
</html>`;
  }

  const categoryTitle = getCategoryTitle();
  log('🚀 Старт парсера... Категория: ' + categoryTitle);
  await loadAllContent();
  log('📊 Строим отчет...');

  const html = buildTable(allItems, categoryTitle);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'farpost_' + new Date().toISOString().slice(0,10) + '.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  log('✅ Готово! Файл сохранен.');
  window.farpostData = allItems;
})();
