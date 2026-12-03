// Interactive Hover GIF Preview & Click Lightbox for Community vs. Pro comparison tables in Docusaurus.

const FEATURE_GIF_CATALOG = [
  {
    keywords: ['multi-exchange real-time', 'dữ liệu đa sàn'],
    gif: 'multi-exchange-demo.gif',
    tier: 'free-pro',
    titleEn: 'Multi-Exchange Real-Time Feeds',
    titleVi: 'Dữ Liệu Đa Sàn Thời Gian Thực',
    descEn: 'Personal Watchlist, Market Watch & Ctrl+K quick search across Spot and Derivatives.',
    descVi: 'Personal Watchlist, Market Watch & tìm mã nhanh Ctrl+K trên Spot và Phái sinh.'
  },
  {
    keywords: ['price target alerts', 'cảnh báo mức giá'],
    gif: 'price-alerts-demo.gif',
    tier: 'free-pro',
    titleEn: 'Price Target Alerts',
    titleVi: 'Cảnh Báo Mức Giá Mục Tiêu',
    descEn: 'On-chart alert lines with live +/- % tags, Toast, Sound & Telegram delivery.',
    descVi: 'Đường cảnh báo trên biểu đồ kèm nhãn +/- %, gửi qua Toast, Âm thanh & Telegram.'
  },
  {
    keywords: ['technical indicator alerts', 'cảnh báo chỉ báo kỹ thuật'],
    gif: 'indicator-alerts-demo.gif',
    tier: 'free-pro',
    titleEn: 'Technical Indicator Alerts',
    titleVi: 'Cảnh Báo Chỉ Báo Kỹ Thuật',
    descEn: 'Trigger alerts on RSI, MACD crossovers, EMA & SDK plugins on bar close or intrabar.',
    descVi: 'Bắt điểm RSI, MACD cắt Signal, EMA & plugin SDK theo đóng nến hoặc thời gian thực.'
  },
  {
    keywords: ['crypto screener', 'bộ lọc coin'],
    gif: 'crypto-screener-demo.gif',
    tier: 'free-pro',
    titleEn: 'Crypto Screener',
    titleVi: 'Bộ Lọc Coin (Crypto Screener)',
    descEn: '2-stage Spot & Perpetual market scanner across 8 core technical indicators.',
    descVi: 'Quét 2 giai đoạn Spot & Perpetual theo 8 chỉ báo kỹ thuật đa khung thời gian.'
  },
  {
    keywords: ['crypto market heatmap', 'bản đồ nhiệt'],
    gif: 'market-heatmap-demo.gif',
    tier: 'free-pro',
    titleEn: 'Crypto Market Heatmap',
    titleVi: 'Bản Đồ Nhiệt Thị Trường',
    descEn: 'Full-height treemap with 1H/4H/24H/7D windows, tooltips & AI breadth analysis.',
    descVi: 'Treemap đa sàn 1H/4H/24H/7D, thẻ Tooltip chi tiết & phân tích độ rộng bằng AI.'
  },
  {
    keywords: ['workspace tabs', 'concurrent charts', 'số tab làm việc', 'số biểu đồ trong mỗi tab'],
    gif: 'multi-chart-grid-demo.gif',
    tier: 'free-pro',
    titleEn: 'Workspace Tabs & Multi-Chart Grids',
    titleVi: 'Đa Tab & Lưới Nhiều Biểu Đồ',
    descEn: 'Switch smoothly across Single, Split, 1+2, and synchronized 2×2 chart layouts.',
    descVi: 'Chuyển mượt từ biểu đồ đơn sang chia đôi, 1+2 và lưới 2×2 đồng bộ.'
  },
  {
    keywords: ['indicators per chart', 'chỉ báo trên mỗi biểu đồ'],
    gif: 'indicators-suite-demo.gif',
    tier: 'free-pro',
    titleEn: '40+ Indicators & Data Window',
    titleVi: '40+ Chỉ Báo & Cửa Sổ Dữ Liệu',
    descEn: 'Ctrl+I quick indicator search, Indicator Manager & real-time Data Window readouts.',
    descVi: 'Tìm nhanh chỉ báo Ctrl+I, quản lý tham số & đọc giá trị trên Data Window.'
  },
  {
    keywords: ['custom c# sdk plugins', 'external mcp', 'plugin c# ngoài', 'giao thức mcp'],
    gif: 'sdk-plugins-demo.gif',
    tier: 'free-pro',
    titleEn: 'PTView.SDK Plugins & 134 MCP Tools',
    titleVi: 'Plugin C# (PTView.SDK) & 134 Công Cụ MCP',
    descEn: 'Isolated .NET 10 plugins alongside unrestricted 134-tool MCP automation across 15 domains.',
    descVi: 'Chạy plugin .NET 10 cô lập và kết nối toàn bộ 134 công cụ tự động hóa MCP trên 15 miền.'
  },
  {
    keywords: ['ai copilot', 'react automation'],
    gif: 'ai-copilot-demo.gif',
    tier: 'free-pro',
    titleEn: 'AI Copilot & Multi-Account Failover',
    titleVi: 'AI Copilot & Xoay Vòng Đa Tài Khoản',
    descEn: 'AI runs chart tools, draws support/Fib zones & auto-rotates keys on 429 rate limits.',
    descVi: 'AI tự gắn chỉ báo, vẽ vùng hỗ trợ & tự xoay vòng API Key khi chạm giới hạn 429.'
  },
  {
    keywords: ['breaking news', 'tin tức nóng'],
    gif: 'breaking-news-demo.gif',
    tier: 'free-pro',
    titleEn: 'Breaking News & AI Telegram Alerts',
    titleVi: 'Tin Tức Nóng & Báo Telegram AI',
    descEn: 'Multi-source news dock, full-article reader, AI bullet translation & Telegram routing.',
    descVi: 'Khung tin nóng, trình đọc toàn văn, tóm tắt dịch AI & gửi thẳng về Telegram Bot.'
  },
  {
    keywords: ['historical candle memory buffer', 'bộ đệm lịch sử nến'],
    gif: 'history-buffer-demo.gif',
    tier: 'free-pro',
    titleEn: 'Historical Candle Buffer & Drawing Suite',
    titleVi: 'Bộ Đệm Lịch Sử Nến & Bộ Công Cụ Vẽ',
    descEn: 'Deep zooming up to 50,000 bars/timeframe with persisted Fibonacci & zone drawings.',
    descVi: 'Thu phóng lịch sử đến 50.000 nến/khung kèm lưu bền vững Fibonacci & vùng giá.'
  },
  {
    keywords: ['bar replay', 'tua lại nến'],
    gif: 'bar-replay-demo.gif',
    tier: 'free-pro',
    titleEn: 'Bar Replay Backtesting',
    titleVi: 'Tua Lại Nến (Bar Replay Backtesting)',
    descEn: 'Cut chart history with zero lookahead, step -1/+1, auto-play 0.5×–10× & practice with @replay AI Coach.',
    descVi: 'Cắt lịch sử nến không lộ tương lai, tiến/lùi từng nến, tua 0.5×–10× và luyện tập cùng @replay AI Coach.'
  },
  {
    keywords: ['volume profile', 'position tool', 'position r:r'],
    gif: 'history-buffer-demo.gif',
    tier: 'free-pro',
    titleEn: 'Volume Profile (FRVP, VRVP & SVP) & Position R:R',
    titleVi: 'Volume Profile (FRVP, VRVP & SVP) & Kèo R:R',
    descEn: 'Full Fixed Range (FRVP), auto Visible Range (VRVP) & Session Volume Profile (SVP) histograms.',
    descVi: 'Đầy đủ biểu đồ FRVP, VRVP tự động theo khung nhìn và SVP theo phiên giao dịch.'
  },
  {
    keywords: ['strategy lab', 'bot console'],
    gif: 'strategy-lab-overview.png',
    tier: 'free-pro',
    titleEn: 'Strategy Lab & 24/7 Bot Console',
    titleVi: 'Strategy Lab & Bot Console 24/7',
    descEn: 'Backtest, Portfolio, 2D Grid Optimizer, Walk-Forward, Monte Carlo, custom C# plugins & multi-bot 24/7.',
    descVi: 'Backtest, Portfolio, Tối ưu 2D, Walk-Forward, Monte Carlo, plugin C# & đa Bot 24/7.'
  }
];

let initialized = false;
let popoverEl = null;
let lightboxEl = null;
let activeTrigger = null;
let showTimer = null;
let hideTimer = null;

function isVietnameseLocale() {
  if (typeof window === 'undefined') return false;
  const path = window.location?.pathname || '/';
  return path === '/vi' || path.startsWith('/vi/');
}

function getCurrentThemeFolder() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function resolveGifUrl(fileName) {
  return `/img/screenshots/${getCurrentThemeFolder()}/${fileName}`;
}

function ensureOverlayElements() {
  if (typeof document === 'undefined') return;

  if (!popoverEl) {
    popoverEl = document.createElement('div');
    popoverEl.id = 'ptv-docs-gif-popover';
    popoverEl.className = 'ptv-gif-popover';
    popoverEl.setAttribute('role', 'tooltip');
    popoverEl.setAttribute('aria-hidden', 'true');
    popoverEl.innerHTML = `
      <div class="ptv-gif-popover-head">
        <span class="ptv-gif-popover-title"></span>
        <span class="ptv-gif-popover-tier"></span>
      </div>
      <div class="ptv-gif-popover-media">
        <img src="" alt="" width="1040" height="604" />
      </div>
      <div class="ptv-gif-popover-foot">
        <span class="ptv-gif-popover-desc"></span>
        <span class="ptv-gif-popover-zoom"></span>
      </div>
    `;
    document.body.appendChild(popoverEl);
  }

  if (!lightboxEl) {
    lightboxEl = document.createElement('div');
    lightboxEl.id = 'ptv-docs-gif-lightbox';
    lightboxEl.className = 'ptv-gif-lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.setAttribute('aria-hidden', 'true');
    lightboxEl.innerHTML = `
      <button type="button" class="ptv-gif-lightbox-close" aria-label="Close preview">×</button>
      <img src="" alt="" />
    `;
    document.body.appendChild(lightboxEl);

    const closeBtn = lightboxEl.querySelector('.ptv-gif-lightbox-close');
    closeBtn?.addEventListener('click', closeLightbox);
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }
}

function positionPopover(trigger) {
  if (!popoverEl) return;
  const rect = trigger.getBoundingClientRect();
  const popW = Math.min(470, window.innerWidth - 24);
  const estH = Math.round(popW * (604 / 1040)) + 84;
  const gap = 14;

  let left = rect.right + gap;
  let top;

  if (left + popW <= window.innerWidth - 12) {
    top = Math.max(12, Math.min(rect.top - estH * 0.35, window.innerHeight - estH - 12));
  } else if (rect.left - gap - popW >= 12) {
    left = rect.left - gap - popW;
    top = Math.max(12, Math.min(rect.top - estH * 0.35, window.innerHeight - estH - 12));
  } else {
    left = Math.max(12, Math.min(rect.left + (rect.width - popW) * 0.5, window.innerWidth - popW - 12));
    top = rect.top >= estH + gap + 12
      ? rect.top - estH - gap
      : Math.min(rect.bottom + gap, window.innerHeight - estH - 12);
  }

  popoverEl.style.left = `${Math.round(left)}px`;
  popoverEl.style.top = `${Math.round(top)}px`;
}

function showPopover(trigger) {
  ensureOverlayElements();
  if (!popoverEl) return;

  const gifFile = trigger.getAttribute('data-ptv-gif');
  if (!gifFile) return;

  const isVi = isVietnameseLocale();
  const title = trigger.getAttribute('data-ptv-title') || trigger.textContent.trim();
  const desc = trigger.getAttribute('data-ptv-desc') || '';
  const tier = trigger.getAttribute('data-ptv-tier') || 'free-pro';

  const titleNode = popoverEl.querySelector('.ptv-gif-popover-title');
  const tierNode = popoverEl.querySelector('.ptv-gif-popover-tier');
  const imgNode = popoverEl.querySelector('.ptv-gif-popover-media img');
  const descNode = popoverEl.querySelector('.ptv-gif-popover-desc');
  const zoomNode = popoverEl.querySelector('.ptv-gif-popover-zoom');

  if (titleNode) titleNode.textContent = title;
  if (descNode) descNode.textContent = desc;
  if (zoomNode) zoomNode.textContent = isVi ? 'Nhấn để phóng to ↗' : 'Click to zoom ↗';
  if (tierNode) {
    const isProOnly = tier === 'pro';
    tierNode.setAttribute('data-tier', isProOnly ? 'pro' : 'free-pro');
    tierNode.textContent = isProOnly ? 'PTView Pro' : 'Free & Pro';
  }
  if (imgNode) {
    const nextUrl = resolveGifUrl(gifFile);
    if (imgNode.getAttribute('src') !== nextUrl) {
      imgNode.setAttribute('src', nextUrl);
    }
    imgNode.setAttribute('alt', title);
  }

  activeTrigger = trigger;
  positionPopover(trigger);
  popoverEl.classList.add('open');
  popoverEl.setAttribute('aria-hidden', 'false');
}

function hidePopover() {
  clearTimeout(showTimer);
  if (!popoverEl) return;
  popoverEl.classList.remove('open');
  popoverEl.setAttribute('aria-hidden', 'true');
  activeTrigger = null;
}

function openLightbox(trigger) {
  ensureOverlayElements();
  if (!lightboxEl) return;

  const gifFile = trigger.getAttribute('data-ptv-gif');
  if (!gifFile) return;

  const title = trigger.getAttribute('data-ptv-title') || 'Feature preview';
  const imgNode = lightboxEl.querySelector('img');
  if (imgNode) {
    imgNode.setAttribute('data-ptv-gif-file', gifFile);
    imgNode.setAttribute('src', resolveGifUrl(gifFile));
    imgNode.setAttribute('alt', title);
  }

  hidePopover();
  lightboxEl.classList.add('open');
  lightboxEl.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.remove('open');
  lightboxEl.setAttribute('aria-hidden', 'true');
}

function refreshOpenThemeMedia() {
  if (popoverEl && popoverEl.classList.contains('open') && activeTrigger) {
    const gifFile = activeTrigger.getAttribute('data-ptv-gif');
    const imgNode = popoverEl.querySelector('.ptv-gif-popover-media img');
    if (gifFile && imgNode) {
      imgNode.setAttribute('src', resolveGifUrl(gifFile));
    }
  }
  if (lightboxEl && lightboxEl.classList.contains('open')) {
    const imgNode = lightboxEl.querySelector('img');
    const gifFile = imgNode?.getAttribute('data-ptv-gif-file');
    if (gifFile && imgNode) {
      imgNode.setAttribute('src', resolveGifUrl(gifFile));
    }
  }
}

function matchFeatureEntry(cellText) {
  const normalized = String(cellText || '').toLowerCase();
  return FEATURE_GIF_CATALOG.find((entry) =>
    entry.keywords.some((kw) => normalized.includes(kw))
  ) || null;
}

function enhanceComparisonTables() {
  if (typeof document === 'undefined') return;

  const isVi = isVietnameseLocale();
  const tables = document.querySelectorAll('.markdown table');
  tables.forEach((table) => {
    const firstHeader = table.querySelector('thead th:first-child')?.textContent?.toLowerCase() || '';
    if (!firstHeader.includes('feature') && !firstHeader.includes('tính năng')) {
      return;
    }

    table.classList.add('ptv-compare-table');
    table.querySelectorAll('tbody tr').forEach((row) => {
      const firstCell = row.querySelector('td:first-child');
      if (!firstCell || firstCell.hasAttribute('data-ptv-gif')) return;

      const entry = matchFeatureEntry(firstCell.textContent);
      if (!entry) return;

      firstCell.classList.add('ptv-feature-gif-cell');
      firstCell.setAttribute('tabindex', '0');
      firstCell.setAttribute('role', 'button');
      firstCell.setAttribute('data-ptv-gif', entry.gif);
      firstCell.setAttribute('data-ptv-tier', entry.tier);
      firstCell.setAttribute('data-ptv-title', isVi ? entry.titleVi : entry.titleEn);
      firstCell.setAttribute('data-ptv-desc', isVi ? entry.descVi : entry.descEn);

      const pill = document.createElement('span');
      pill.className = 'ptv-gif-pill';
      pill.setAttribute('aria-hidden', 'true');
      pill.textContent = 'GIF';
      firstCell.appendChild(pill);
    });
  });
}

function attachGlobalListenersOnce() {
  if (typeof document === 'undefined' || initialized) return;
  initialized = true;

  document.addEventListener('mouseover', (e) => {
    const cell = e.target?.closest?.('[data-ptv-gif]');
    if (!cell) return;
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    showTimer = setTimeout(() => showPopover(cell), activeTrigger ? 25 : 70);
  });

  document.addEventListener('mouseout', (e) => {
    const cell = e.target?.closest?.('[data-ptv-gif]');
    if (!cell) return;
    const next = e.relatedTarget?.closest?.('[data-ptv-gif]');
    if (!next || next !== cell) {
      clearTimeout(showTimer);
      hideTimer = setTimeout(hidePopover, 110);
    }
  });

  document.addEventListener('focusin', (e) => {
    const cell = e.target?.closest?.('[data-ptv-gif]');
    if (cell) showPopover(cell);
  });

  document.addEventListener('focusout', (e) => {
    const cell = e.target?.closest?.('[data-ptv-gif]');
    if (cell) hidePopover();
  });

  document.addEventListener('click', (e) => {
    const cell = e.target?.closest?.('[data-ptv-gif]');
    if (cell) {
      openLightbox(cell);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      hidePopover();
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      const cell = document.activeElement?.closest?.('[data-ptv-gif]');
      if (cell) {
        e.preventDefault();
        openLightbox(cell);
      }
    }
  });

  window.addEventListener('scroll', () => {
    if (activeTrigger && popoverEl?.classList.contains('open')) {
      positionPopover(activeTrigger);
    }
  }, { passive: true });

  const observer = new MutationObserver(() => refreshOpenThemeMedia());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
}

if (typeof window !== 'undefined') {
  attachGlobalListenersOnce();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceComparisonTables);
  } else {
    enhanceComparisonTables();
  }
}

export function onRouteDidUpdate() {
  attachGlobalListenersOnce();
  setTimeout(enhanceComparisonTables, 0);
}
