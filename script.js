/**
 * M6 咖啡廳官方網站 — 全站共用原生 JavaScript (Vanilla JS)
 * 模組：
 * 1. 跨頁導覽列漢堡選單開合 (initNavbar)
 * 2. 菜單即時分類／條件篩選 (initMenuFilter)
 * 3. 單品詳情 Modal 燈箱與空間大圖預覽 (initModal / initSpaceLightbox)
 * 4. 訂位前防呆 3 項確認勾選解鎖 (initBookingGate)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMenuFilter();
  initItemModal();
  initSpaceLightbox();
  initBookingGate();
});

/**
 * 1. 全站共用：手機版導覽列漢堡選單開合控制
 */
function initNavbar() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (!toggleBtn || !navMenu) return;

  const setMenuState = (isOpen) => {
    navMenu.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? '關閉導覽選單' : '開啟導覽選單');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!isExpanded);
  });

  // 點擊選單內任一連結後自動收合
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  });

  // 按下 Esc 鍵收合選單並還原焦點
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  // 視窗放大至平板／桌機斷點 (>= 768px) 時重置選單狀態
  const desktopMedia = window.matchMedia('(min-width: 768px)');
  const handleViewportChange = (e) => {
    if (e.matches && navMenu.classList.contains('is-open')) {
      setMenuState(false);
    }
  };
  if (typeof desktopMedia.addEventListener === 'function') {
    desktopMedia.addEventListener('change', handleViewportChange);
  }
}

/**
 * 2. 菜單頁：分類按鈕 + 輔助條件標籤即時篩選
 */
function initMenuFilter() {
  const categoryButtons = document.querySelectorAll('[data-filter-category]');
  const tagButtons = document.querySelectorAll('[data-filter-tag]');
  const cards = document.querySelectorAll('.menu-card');
  const countEl = document.getElementById('menu-result-count');
  const emptyEl = document.getElementById('menu-empty-state');
  const resetBtn = document.getElementById('menu-reset-btn');

  if (!cards.length || !categoryButtons.length) return;

  let activeCategory = 'all';
  const activeTags = new Set();

  const applyFilters = () => {
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCat = card.dataset.category || '';
      const cardTags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);

      const matchesCategory = activeCategory === 'all' || cardCat === activeCategory;
      const matchesTags = Array.from(activeTags).every((tag) => cardTags.includes(tag));

      const shouldShow = matchesCategory && matchesTags;
      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = `目前顯示 ${visibleCount} 項餐點與飲品`;
    }
    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  };

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filterCategory || 'all';
      categoryButtons.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('is-active', isCurrent);
        other.setAttribute('aria-pressed', String(isCurrent));
      });
      applyFilters();
    });
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.filterTag;
      if (!tag) return;

      if (activeTags.has(tag)) {
        activeTags.delete(tag);
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        activeTags.add(tag);
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      }
      applyFilters();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = 'all';
      activeTags.clear();
      categoryButtons.forEach((btn) => {
        const isAll = btn.dataset.filterCategory === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', String(isAll));
      });
      tagButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      applyFilters();
    });
  }

  applyFilters();
}

/**
 * 共用燈箱開閉輔助函式
 */
function setupModalLifecycle(modal, onCloseCleanup) {
  const closeTriggers = modal.querySelectorAll('[data-modal-close]');
  let lastFocused = null;

  const openModal = (triggerEl) => {
    lastFocused = triggerEl || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (typeof onCloseCleanup === 'function') onCloseCleanup();
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  closeTriggers.forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  return { openModal, closeModal };
}

/**
 * 3A. 菜單頁：單品詳情 Modal 燈箱
 */
function initItemModal() {
  const modal = document.getElementById('item-modal');
  const cards = document.querySelectorAll('.menu-card');
  if (!modal || !cards.length) return;

  const imgEl = document.getElementById('modal-item-img');
  const categoryEl = document.getElementById('modal-item-category');
  const titleEl = document.getElementById('modal-item-title');
  const priceEl = document.getElementById('modal-item-price');
  const portionEl = document.getElementById('modal-item-portion');
  const sweetnessEl = document.getElementById('modal-item-sweetness');
  const descEl = document.getElementById('modal-item-desc');

  const { openModal } = setupModalLifecycle(modal);

  const openCardModal = (card) => {
    if (imgEl) {
      imgEl.src = card.dataset.image || '';
      imgEl.alt = card.dataset.title || '';
    }
    if (categoryEl) categoryEl.textContent = card.dataset.categoryLabel || '';
    if (titleEl) titleEl.textContent = card.dataset.title || '';
    if (priceEl) priceEl.textContent = card.dataset.price || '';
    if (portionEl) portionEl.textContent = card.dataset.portion || '';
    if (sweetnessEl) sweetnessEl.textContent = card.dataset.sweetness || '';
    if (descEl) descEl.textContent = card.dataset.description || '';

    openModal(card);
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => openCardModal(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCardModal(card);
      }
    });
  });
}

/**
 * 3B. 空間頁：3 區實景照片放大預覽燈箱
 */
function initSpaceLightbox() {
  const modal = document.getElementById('space-lightbox');
  const cards = document.querySelectorAll('.space-card');
  if (!modal || !cards.length) return;

  const imgEl = document.getElementById('lightbox-img');
  const zoneEl = document.getElementById('lightbox-zone');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');

  const { openModal } = setupModalLifecycle(modal);

  const openSpaceModal = (card) => {
    if (imgEl) {
      imgEl.src = card.dataset.image || '';
      imgEl.alt = card.dataset.title || '';
    }
    if (zoneEl) zoneEl.textContent = card.dataset.zone || '';
    if (titleEl) titleEl.textContent = card.dataset.title || '';
    if (descEl) descEl.textContent = card.dataset.description || '';

    openModal(card);
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => openSpaceModal(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openSpaceModal(card);
      }
    });
  });
}

/**
 * 4. 空間／訂位須知頁：訂位前防呆 3 項確認勾選解鎖邏輯
 */
function initBookingGate() {
  const checkboxes = document.querySelectorAll('.booking-check');
  const gateBtn = document.getElementById('booking-gate-btn');
  const hintEl = document.getElementById('booking-gate-hint');
  if (!checkboxes.length || !gateBtn) return;

  const updateGateState = () => {
    const checkedCount = Array.from(checkboxes).filter((cb) => cb.checked).length;
    const allChecked = checkedCount === checkboxes.length;

    gateBtn.classList.toggle('is-locked', !allChecked);
    gateBtn.classList.toggle('is-unlocked', allChecked);
    gateBtn.setAttribute('aria-disabled', String(!allChecked));

    if (hintEl) {
      hintEl.classList.toggle('is-ready', allChecked);
      hintEl.textContent = allChecked
        ? '已確認全部店規，歡迎前往 inline 線上訂位系統預訂座位！'
        : `請先勾選以上全部 3 項訂位須知（已完成 ${checkedCount} / ${checkboxes.length}）即可解鎖訂位按鈕。`;
    }
  };

  checkboxes.forEach((cb) => cb.addEventListener('change', updateGateState));

  gateBtn.addEventListener('click', (event) => {
    const isLocked = gateBtn.getAttribute('aria-disabled') === 'true';
    if (isLocked) {
      event.preventDefault();
      if (hintEl) {
        hintEl.textContent = '⚠ 提醒您：請先勾選上方 3 項店內規範確認，再前往 inline 訂位。';
      }
      const firstUnchecked = Array.from(checkboxes).find((cb) => !cb.checked);
      if (firstUnchecked) firstUnchecked.focus();
    }
  });

  updateGateState();
}
