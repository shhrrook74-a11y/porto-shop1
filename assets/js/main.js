/* ==========================================================================
   Porto Shop 1 clone — storefront interactions
   ========================================================================== */
(function () {
  'use strict';

  const products = window.PORTO_PRODUCTS || [];
  const byId = window.PORTO_PRODUCTS_BY_ID || {};
  const I18N = window.PORTO_I18N || null;
  const tr = (key) => (I18N ? I18N.t(key) : key);
  const trd = (key, vars) => (I18N ? I18N.dyn(key, vars) : key);
  const trColor = (name) => (I18N ? I18N.color(name) : name);
  const pTitle = (product) => (I18N ? I18N.t(product.title) : product.title);
  const pCat = (product) => (I18N ? I18N.t(product.category) : product.category);
  const pPrice = (product) => (I18N ? I18N.priceHTML(product) : product.priceHTML);
  const money = (value) => (I18N ? I18N.money(value) : '$' + Number(value || 0).toFixed(2));
  const refreshI18n = (root) => {
    if (I18N) I18N.apply(root || document.body);
  };
  const $ = (selector, context) => (context || document).querySelector(selector);
  const $$ = (selector, context) => Array.from((context || document).querySelectorAll(selector));
  const CART_KEY = 'porto_shop1_cart';
  const WISH_KEY = 'porto_shop1_wishlist';
  const SHIPPING_THRESHOLD = 99;

  const icon = (name, className) =>
    '<svg class="' + (className || 'ico') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';

  const starsHTML = (rating) => {
    const width = Math.max(0, Math.min(5, Number(rating) || 0)) * 20;
    return (
      '<span class="star-rating" aria-label="' +
      (Number(rating) || 0) +
      ' out of 5">' +
      '<span class="fill" style="width:' +
      width +
      '%">★★★★★</span>★★★★★</span>'
    );
  };

  const optionText = (line) => [trColor(line.color), line.size ? tr(line.size) : ''].filter(Boolean).join(' / ');

  /* ---------------------------------------------------------------------
     Storage
     --------------------------------------------------------------------- */
  function readJSON(key, fallback) {
    try {
      const val = JSON.parse(localStorage.getItem(key));
      return val == null ? fallback : val;
    } catch (error) {
      return fallback;
    }
  }

  let cart = readJSON(CART_KEY, []);
  if (!Array.isArray(cart)) cart = [];
  const wishlist = new Set(readJSON(WISH_KEY, []));

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* storage can be unavailable on some file:// setups */
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(Array.from(wishlist)));
    } catch (error) {
      /* ignore */
    }
  }

  function cartCount() {
    return cart.reduce((total, line) => total + Number(line.qty || 0), 0);
  }

  function cartSubtotal() {
    return cart.reduce((total, line) => {
      const product = byId[line.id];
      return total + (product ? product.price * Number(line.qty || 0) : 0);
    }, 0);
  }

  /* ---------------------------------------------------------------------
     Toast
     --------------------------------------------------------------------- */
  let toastTimer = null;
  const toast = $('#toast');
  function showToast(message) {
    if (!toast) return;
    toast.innerHTML = icon('check') + '<span>' + message + '</span>';
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ---------------------------------------------------------------------
     Product card markup
     --------------------------------------------------------------------- */
  function productCard(product) {
    const badge = product.badge ? '<span class="badge-hot">' + tr(product.badge) + '</span>' : '';
    const inWishlist = wishlist.has(product.id);
    const title = pTitle(product);
    const category = pCat(product);
    return (
      '<article class="product-card" data-card="' + product.id + '">' +
      '<div class="product-thumb">' +
      badge +
      '<a class="thumb-link" href="product.html?id=' + product.id + '" aria-label="' + title + '">' +
      '<img class="img-main" src="' + product.image + '" alt="' + title + '" width="300" height="300" loading="lazy">' +
      '<img class="img-hover" src="' + product.imageHover + '" alt="" width="300" height="300" loading="lazy" aria-hidden="true">' +
      '</a>' +
      '<div class="product-actions">' +
      '<button class="action-btn wishlist-btn' + (inWishlist ? ' is-active' : '') + '" type="button" data-wishlist="' + product.id + '" aria-label="' + title + '" aria-pressed="' + inWishlist + '">' +
      icon('heart', 'ico wish-lined') + icon('heart', 'ico wish-filled') +
      '</button>' +
      '<button class="action-btn" type="button" data-quickview="' + product.id + '" aria-label="' + title + '">' +
      icon('eye') +
      '</button>' +
      '<button class="action-btn" type="button" data-compare="' + product.id + '" aria-label="' + title + '">' +
      icon('compare') +
      '</button>' +
      '</div>' +
      '<button class="add-to-cart-bar" type="button" data-add="' + product.id + '">' + tr('Add to cart') + '</button>' +
      '</div>' +
      '<div class="product-info">' +
      '<a class="product-cat" href="shop.html?cat=' + (product.tags[0] || 'all') + '">' + category + '</a>' +
      '<h3 class="product-title"><a href="product.html?id=' + product.id + '">' + title + '</a></h3>' +
      starsHTML(product.rating) +
      '<div class="product-price">' + pPrice(product) + '</div>' +
      '</div>' +
      '</article>'
    );
  }

  /* ---------------------------------------------------------------------
     Cart / wishlist panels
     --------------------------------------------------------------------- */
  const cartPanel = $('#cartPanel');
  const wishPanel = $('#wishlistPanel');
  const cartToggle = $('#cartToggle');
  const wishToggle = $('#wishlistToggle');

  function clearPanels() {
    if (cartPanel) cartPanel.classList.remove('open');
    if (wishPanel) wishPanel.classList.remove('open');
    if (cartToggle) cartToggle.setAttribute('aria-expanded', 'false');
    if (wishToggle) wishToggle.setAttribute('aria-expanded', 'false');
    $$('.search-pop.open').forEach((pop) => pop.classList.remove('open'));
  }

  function syncBadges() {
    const count = cartCount();
    $$('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.classList.add('show');
    });
    const wishCount = wishlist.size;
    $$('[data-wish-count]').forEach((el) => {
      el.textContent = wishCount;
      el.classList.toggle('show', wishCount > 0);
    });
    if (wishToggle) wishToggle.classList.toggle('is-active', wishCount > 0);
    $$('[data-wishlist]').forEach((button) => {
      const active = wishlist.has(button.dataset.wishlist);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const pageWish = $('[data-page-wishlist]');
    if (pageWish && currentProduct) {
      const active = wishlist.has(currentProduct.id);
      pageWish.classList.toggle('is-active', active);
      pageWish.setAttribute('aria-pressed', String(active));
      const label = pageWish.querySelector('span');
      if (label) label.textContent = active ? tr('Already in Wishlist') : tr('Add to Wishlist');
    }
  }

  function renderCart() {
    const body = $('[data-cart-body]');
    if (!body) return;
    if (!cart.length) {
      body.innerHTML =
        '<div class="empty-panel">' +
        icon('bag') +
        '<p>No products in the cart.</p>' +
        '<a class="btn btn-primary btn-sm" href="shop.html">Start shopping</a>' +
        '</div>';
      refreshI18n(body);
      return;
    }
    const items = cart
      .map((line, index) => {
        const product = byId[line.id];
        if (!product) return '';
        const opts = optionText(line);
        return (
          '<div class="mini-item">' +
          '<a href="product.html?id=' + product.id + '"><img src="' + product.image + '" alt="' + pTitle(product) + '" width="66" height="66"></a>' +
          '<div class="mini-item-body">' +
          '<a class="mini-item-title" href="product.html?id=' + product.id + '">' + pTitle(product) + '</a>' +
          (opts ? '<div class="mini-item-meta">' + opts + '</div>' : '') +
          '<div class="mini-item-row">' +
          '<div class="mini-qty">' +
          '<button type="button" data-cart-qty="-1" data-line="' + index + '" aria-label="Decrease quantity">−</button>' +
          '<span>' + line.qty + '</span>' +
          '<button type="button" data-cart-qty="1" data-line="' + index + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<span class="mini-item-price">' + money(product.price * line.qty) + '</span>' +
          '<button class="mini-remove" type="button" data-cart-remove="' + index + '" aria-label="Remove item">' + icon('close', 'ico') + '</button>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
    const subtotal = cartSubtotal();
    const freeShipping = subtotal >= SHIPPING_THRESHOLD;
    body.innerHTML =
      '<div class="mini-items">' + items + '</div>' +
      '<div class="mini-total"><span>' + trd('subtotal') + '</span><strong>' + money(subtotal) + '</strong></div>' +
      '<div class="mini-actions">' +
      '<a class="btn btn-outline" href="#">' + trd('viewCart') + '</a>' +
      '<a class="btn btn-primary" href="#">' + trd('checkout') + '</a>' +
      '</div>' +
      '<p class="mini-note">' +
      (freeShipping
        ? trd('freeShippingYes')
        : trd('freeShippingNo', { amount: money(SHIPPING_THRESHOLD - subtotal) })) +
      '</p>';
    refreshI18n(body);
  }

  function renderWishlist() {
    const body = $('[data-wishlist-body]');
    if (!body) return;
    if (!wishlist.size) {
      body.innerHTML =
        '<div class="empty-panel">' +
        icon('heart') +
        '<p>No products in the wishlist.</p>' +
        '<a class="btn btn-primary btn-sm" href="shop.html">Discover products</a>' +
        '</div>';
      refreshI18n(body);
      return;
    }
    const items = Array.from(wishlist)
      .map((id) => {
        const product = byId[id];
        if (!product) return '';
        return (
          '<div class="mini-item mini-wish-item">' +
          '<a href="product.html?id=' + product.id + '"><img src="' + product.image + '" alt="' + pTitle(product) + '" width="66" height="66"></a>' +
          '<div class="mini-item-body">' +
          '<a class="mini-item-title" href="product.html?id=' + product.id + '">' + pTitle(product) + '</a>' +
          '<div class="mini-item-price">' + pPrice(product) + '</div>' +
          '<div class="mini-wish-actions">' +
          '<button type="button" data-add="' + product.id + '">' + tr('Add to cart') + '</button>' +
          '<button type="button" class="remove-wish" data-wish-remove="' + product.id + '">' + tr('Remove') + '</button>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
    body.innerHTML = '<div class="mini-items">' + items + '</div>';
    refreshI18n(body);
  }

  function refreshCommerce() {
    saveCart();
    saveWishlist();
    syncBadges();
    renderCart();
    renderWishlist();
  }

  function addToCart(id, qty, color, size) {
    const product = byId[id];
    if (!product) return;
    const quantity = Math.max(1, Number(qty) || 1);
    const line = cart.find(
      (item) => item.id === id && (item.color || '') === (color || '') && (item.size || '') === (size || '')
    );
    if (line) {
      line.qty += quantity;
    } else {
      cart.push({ id, qty: quantity, color: color || '', size: size || '' });
    }
    refreshCommerce();
    showToast(trd('addedToCart', { title: pTitle(product) }));
    openCart();
  }

  function toggleWishlist(id) {
    const product = byId[id];
    if (!product) return;
    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast(trd('removedFromWishlist', { title: pTitle(product) }));
    } else {
      wishlist.add(id);
      showToast(trd('addedToWishlist', { title: pTitle(product) }));
    }
    refreshCommerce();
  }

  function openCart() {
    if (!cartPanel) return;
    if (wishPanel) {
      wishPanel.classList.remove('open');
      if (wishToggle) wishToggle.setAttribute('aria-expanded', 'false');
    }
    renderCart();
    cartPanel.classList.add('open');
    if (cartToggle) cartToggle.setAttribute('aria-expanded', 'true');
  }

  function openWishlist() {
    if (!wishPanel) return;
    if (cartPanel) {
      cartPanel.classList.remove('open');
      if (cartToggle) cartToggle.setAttribute('aria-expanded', 'false');
    }
    renderWishlist();
    wishPanel.classList.add('open');
    if (wishToggle) wishToggle.setAttribute('aria-expanded', 'true');
  }

  if (cartToggle) {
    cartToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (cartPanel && cartPanel.classList.contains('open')) {
        cartPanel.classList.remove('open');
        cartToggle.setAttribute('aria-expanded', 'false');
      } else {
        openCart();
      }
    });
  }
  if (wishToggle) {
    wishToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (wishPanel && wishPanel.classList.contains('open')) {
        wishPanel.classList.remove('open');
        wishToggle.setAttribute('aria-expanded', 'false');
      } else {
        openWishlist();
      }
    });
  }

  $$('.mini-close').forEach((button) => {
    button.addEventListener('click', clearPanels);
  });

  /* ---------------------------------------------------------------------
     Generic fade slider
     --------------------------------------------------------------------- */
  function initSlider(slider) {
    const slides = $$('.slide, .hero-slide', slider);
    const dotsWrap = $('.slider-dots', slider);
    if (!slides.length) return;
    let index = slides.findIndex((slide) => slide.classList.contains('active'));
    if (index < 0) index = 0;
    let timer = null;
    const delay = Number(slider.dataset.autoplay || 0);

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((slide, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        button.addEventListener('click', () => {
          go(i);
          restart();
        });
        dotsWrap.appendChild(button);
      });
    }

    function go(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
      if (dotsWrap) {
        $$('button', dotsWrap).forEach((dot, i) => dot.classList.toggle('active', i === index));
      }
    }

    function start() {
      if (timer) window.clearInterval(timer);
      if (delay > 500) {
        timer = window.setInterval(() => go(index + 1), delay);
      }
    }
    function stop() {
      if (timer) window.clearInterval(timer);
    }
    function restart() {
      stop();
      start();
    }

    go(index);
    start();

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', function (event) {
      if (!slider.contains(event.relatedTarget)) start();
    });
  }
  $$('[data-slider]').forEach(initSlider);

  /* ---------------------------------------------------------------------
     Featured products carousel
     --------------------------------------------------------------------- */
  $$('[data-carousel-wrap]').forEach((wrap) => {
    const viewport = $('[data-carousel-track]', wrap);
    const track = viewport ? $('.products-track', viewport) : null;
    if (!viewport || !track) return;
    const prev = $('[data-carousel-dir="prev"]', wrap);
    const next = $('[data-carousel-dir="next"]', wrap);
    const cards = $$('.product-card', track);
    if (!cards.length) return;
    let index = 0;

    function metrics() {
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 20;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const visible = Math.max(1, Math.round((viewport.clientWidth + gap) / (cardWidth + gap)));
      const maxIndex = Math.max(0, cards.length - visible);
      return { gap, cardWidth, maxIndex };
    }

    function render() {
      const { gap, cardWidth, maxIndex } = metrics();
      index = Math.max(0, Math.min(index, maxIndex));
      track.style.transform = 'translateX(' + -index * (cardWidth + gap) + 'px)';
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIndex;
    }

    if (prev) prev.addEventListener('click', () => { index -= 1; render(); });
    if (next) next.addEventListener('click', () => { index += 1; render(); });
    window.addEventListener('resize', render);
    render();
  });

  /* ---------------------------------------------------------------------
     Search
     --------------------------------------------------------------------- */
  $$('.header-search').forEach((box) => {
    const input = $('.search-input', box);
    const pop = $('.search-pop', box);
    if (!input || !pop) return;
    const keywords = ['Shoes', 'Bags', 'Watches', 'Dresses', 'Sunglasses', 'Jumpers'];

    function popular() {
      pop.innerHTML =
        '<div class="search-pop-title"><span>' + trd('popular') + '</span></div>' +
        '<div class="search-keywords">' +
        keywords.map((word) => '<button type="button" data-keyword="' + word + '">' + tr(word) + '</button>').join('') +
        '</div>';
      refreshI18n(pop);
    }

    function results(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        popular();
        return;
      }
      const matches = products
        .filter((product) => (product.title + ' ' + product.category + ' ' + pTitle(product) + ' ' + pCat(product)).toLowerCase().includes(q))
        .slice(0, 5);
      if (!matches.length) {
        pop.innerHTML =
          '<div class="search-pop-title"><span>' + tr('Search results') + '</span></div>' +
          '<div class="search-empty">' + trd('noResults', { q: query }) + '</div>';
        refreshI18n(pop);
        return;
      }
      pop.innerHTML =
        '<div class="search-pop-title"><span>' + tr('Products') + '</span><a href="shop.html?q=' + encodeURIComponent(query) + '">' + tr('View all') + '</a></div>' +
        '<div class="search-results">' +
        matches
          .map(
            (product) =>
              '<a class="search-result" href="product.html?id=' + product.id + '">' +
              '<img src="' + product.image + '" alt="' + pTitle(product) + '" width="48" height="48">' +
              '<span class="search-result-info">' +
              '<span class="search-result-title">' + pTitle(product) + '</span>' +
              '<span class="search-result-price">' + pPrice(product) + '</span>' +
              '</span>' +
              '</a>'
          )
          .join('') +
        '</div>';
      refreshI18n(pop);
    }

    function open() {
      pop.classList.add('open');
    }

    input.addEventListener('focus', () => {
      if (!input.value.trim()) popular();
      else results(input.value);
      open();
    });
    input.addEventListener('input', () => {
      results(input.value);
      open();
    });
    pop.addEventListener('click', (event) => {
      const keyword = event.target.closest('[data-keyword]');
      if (!keyword) return;
      input.value = keyword.dataset.keyword;
      results(input.value);
      input.focus();
    });
  });

  /* ---------------------------------------------------------------------
     Quick view
     --------------------------------------------------------------------- */
  const quickview = $('#quickview');
  const quickviewBody = $('#quickviewBody');
  let quickProduct = null;
  let quickColor = '';
  let quickSize = '';
  let quickQty = 1;

  function openQuickview(id) {
    const product = byId[id];
    if (!product || !quickview || !quickviewBody) return;
    clearPanels();
    quickProduct = product;
    quickColor = product.colors[0] ? product.colors[0].name : '';
    quickSize = product.sizes[0] || '';
    quickQty = 1;
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    quickviewBody.innerHTML =
      '<div class="qv-grid">' +
      '<div class="qv-media">' +
      '<div class="qv-main"><img id="qvMainImage" src="' + gallery[0] + '" alt="' + pTitle(product) + '"></div>' +
      (gallery.length > 1
        ? '<div class="qv-thumbs">' +
          gallery
            .map(
              (src, i) =>
                '<button type="button" class="' + (i === 0 ? 'active' : '') + '" data-qv-thumb="' + src + '" aria-label="View image ' + (i + 1) + '"><img src="' + src + '" alt=""></button>'
            )
            .join('') +
          '</div>'
        : '') +
      '</div>' +
      '<div class="qv-info">' +
      '<div class="qv-cat">' + pCat(product) + '</div>' +
      '<h2 class="qv-title">' + pTitle(product) + '</h2>' +
      '<div class="qv-rating">' + starsHTML(product.rating) + '</div>' +
      '<div class="qv-price">' + pPrice(product) + '</div>' +
      '<p class="qv-desc">' + product.short + '</p>' +
      '<div class="qv-variants">' +
      (product.colors.length
        ? '<div class="variant-row"><span class="variant-label">Color:</span><div class="variant-values">' +
          product.colors
            .map(
              (color, i) =>
                '<button type="button" class="swatch' + (i === 0 ? ' active' : '') + (color.hex.toLowerCase() === '#f5f5f5' || color.hex.toLowerCase() === '#f2f2f2' ? ' light' : '') + '" style="background-color:' + color.hex + '" data-qv-color="' + color.name + '" aria-label="' + color.name + '" aria-pressed="' + (i === 0) + '"></button>'
            )
            .join('') +
          '</div></div>'
        : '') +
      (product.sizes.length
        ? '<div class="variant-row"><span class="variant-label">Size:</span><div class="variant-values">' +
          product.sizes
            .map(
              (size, i) =>
                '<button type="button" class="size-pill' + (i === 0 ? ' active' : '') + '" data-qv-size="' + size + '">' + size + '</button>'
            )
            .join('') +
          '</div></div>'
        : '') +
      '</div>' +
      '<div class="qv-actions">' +
      '<div class="qty-box"><button type="button" data-qv-qty="-1" aria-label="Decrease quantity">−</button><input id="qvQty" type="number" value="1" min="1" aria-label="Quantity"><button type="button" data-qv-qty="1" aria-label="Increase quantity">+</button></div>' +
      '<button class="btn btn-dark" type="button" data-qv-add>Add to cart</button>' +
      '</div>' +
      '<a class="qv-more" href="product.html?id=' + product.id + '">View full details</a>' +
      '</div>' +
      '</div>';
    quickview.classList.add('open');
    quickview.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    refreshI18n(quickviewBody);
  }

  function closeQuickview() {
    if (!quickview) return;
    quickview.classList.remove('open');
    quickview.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  if (quickview) {
    quickview.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) {
        closeQuickview();
        return;
      }
      const thumb = event.target.closest('[data-qv-thumb]');
      if (thumb) {
        const image = $('#qvMainImage');
        if (image) image.src = thumb.dataset.qvThumb;
        $$('.qv-thumbs button', quickview).forEach((btn) => btn.classList.toggle('active', btn === thumb));
        return;
      }
      const color = event.target.closest('[data-qv-color]');
      if (color) {
        quickColor = color.dataset.qvColor;
        $$('[data-qv-color]', quickview).forEach((btn) => {
          btn.classList.toggle('active', btn === color);
          btn.setAttribute('aria-pressed', String(btn === color));
        });
        return;
      }
      const size = event.target.closest('[data-qv-size]');
      if (size) {
        quickSize = size.dataset.qvSize;
        $$('[data-qv-size]', quickview).forEach((btn) => btn.classList.toggle('active', btn === size));
        return;
      }
      const qtyBtn = event.target.closest('[data-qv-qty]');
      if (qtyBtn) {
        quickQty = Math.max(1, quickQty + Number(qtyBtn.dataset.qvQty));
        const input = $('#qvQty');
        if (input) input.value = quickQty;
        return;
      }
      if (event.target.closest('[data-qv-add]') && quickProduct) {
        event.stopPropagation();
        addToCart(quickProduct.id, quickQty, quickColor, quickSize);
        closeQuickview();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Lightbox
     --------------------------------------------------------------------- */
  const lightbox = $('#lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.closest('.lightbox-close')) {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
      }
    });
  }
  function openLightbox(src) {
    if (!lightbox) return;
    const image = $('img', lightbox);
    if (image) image.src = src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  /* ---------------------------------------------------------------------
     Mobile drawer
     --------------------------------------------------------------------- */
  const drawer = $('#mobileDrawer');
  const overlay = $('#pageOverlay');
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.classList.add('no-scroll');
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }
  const mobileToggle = $('#mobileToggle');
  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  $$('[data-close-drawer]').forEach((button) => button.addEventListener('click', closeDrawer));
  if (overlay) overlay.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeDrawer();
    });
  }

  /* ---------------------------------------------------------------------
     Product page
     --------------------------------------------------------------------- */
  let currentProduct = null;
  let selectedColor = '';
  let selectedSize = '';
  const productPage = $('[data-product-page]');

  function relatedProducts(product) {
    if (product.related && product.related.length) {
      return product.related.map((id) => byId[id]).filter(Boolean).slice(0, 4);
    }
    return products.filter((item) => item.id !== product.id).slice(0, 4);
  }

  function renderProductPage(product) {
    currentProduct = product;
    selectedColor = '';
    selectedSize = '';

    document.title = (I18N ? I18N.t(product.title) : product.title) + ' – ' + (I18N ? I18N.t('Porto Shop 1') : 'Porto Shop 1');

    const setText = (selector, value) => {
      const el = $(selector);
      if (el) el.textContent = value;
    };
    const setHTML = (selector, value) => {
      const el = $(selector);
      if (el) el.innerHTML = value;
    };

    setText('[data-pd-title]', product.title);
    setText('[data-pd-crumb]', product.title);
    setText('[data-pd-cat-crumb]', product.category);
    setText('[data-pd-sku]', product.sku);
    setText('[data-pd-short]', product.short);
    setText('[data-pd-desc]', product.description);
    setText('[data-pd-review-count]', String(product.reviews));
    setHTML('[data-pd-price]', pPrice(product));
    setHTML('[data-pd-stars]', starsHTML(product.rating));

    const badge = $('[data-pd-badge]');
    if (badge) {
      badge.textContent = product.badge || '';
      badge.style.display = product.badge ? '' : 'none';
    }

    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    const mainImage = $('#productMainImage');
    if (mainImage) {
      mainImage.src = gallery[0];
      mainImage.alt = product.title;
    }
    const thumbs = $('#galleryThumbs');
    if (thumbs) {
      thumbs.innerHTML = gallery
        .map(
          (src, index) =>
            '<button class="gallery-thumb' + (index === 0 ? ' active' : '') + '" type="button" data-gallery-src="' + src + '" aria-label="View image ' + (index + 1) + '"><img src="' + src + '" alt="' + product.title + ' image ' + (index + 1) + '"></button>'
        )
        .join('');
    }

    const colorsWrap = $('[data-pd-colors]');
    if (colorsWrap) {
      colorsWrap.innerHTML = product.colors
        .map((color) => {
          const light = ['#f5f5f5', '#f2f2f2', '#e9ded0', '#d8c3a5'].includes(color.hex.toLowerCase());
          return '<button type="button" class="swatch' + (light ? ' light' : '') + '" style="background-color:' + color.hex + '" data-pd-color="' + color.name + '" aria-label="' + color.name + '" aria-pressed="false"></button>';
        })
        .join('');
    }
    const sizesWrap = $('[data-pd-sizes]');
    if (sizesWrap) {
      sizesWrap.innerHTML = product.sizes
        .map((size) => '<button type="button" class="size-pill" data-pd-size="' + size + '">' + size + '</button>')
        .join('');
    }

    const index = products.findIndex((item) => item.id === product.id);
    const prev = products[(index - 1 + products.length) % products.length];
    const next = products[(index + 1) % products.length];
    const prevLink = $('[data-pd-prev]');
    const nextLink = $('[data-pd-next]');
    if (prevLink) {
      prevLink.href = 'product.html?id=' + prev.id;
      prevLink.setAttribute('aria-label', 'Previous product: ' + prev.title);
    }
    if (nextLink) {
      nextLink.href = 'product.html?id=' + next.id;
      nextLink.setAttribute('aria-label', 'Next product: ' + next.title);
    }

    const relatedGrid = $('[data-related-grid]');
    if (relatedGrid) relatedGrid.innerHTML = relatedProducts(product).map(productCard).join('');

    const reviewTabButton = $('#tabTitleReviews');
    if (reviewTabButton) reviewTabButton.textContent = trd('reviewsWithCount', { count: product.reviews });

    const qtyInput = $('#productQty');
    if (qtyInput) qtyInput.value = '1';
    const hint = $('[data-variant-hint]');
    if (hint) hint.classList.remove('show');

    refreshCommerce();
    refreshI18n(productPage);
  }

  if (productPage) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('id');
    const product = byId[requested] || products[0];
    if (product) renderProductPage(product);

    productPage.addEventListener('click', (event) => {
      const thumb = event.target.closest('[data-gallery-src]');
      if (thumb) {
        const main = $('#productMainImage');
        if (main) {
          main.src = thumb.dataset.gallerySrc;
          main.alt = currentProduct ? currentProduct.title : '';
        }
        $$('.gallery-thumb', productPage).forEach((btn) => btn.classList.toggle('active', btn === thumb));
        return;
      }

      const color = event.target.closest('[data-pd-color]');
      if (color) {
        selectedColor = color.dataset.pdColor;
        $$('[data-pd-color]', productPage).forEach((btn) => {
          btn.classList.toggle('active', btn === color);
          btn.setAttribute('aria-pressed', String(btn === color));
        });
        const hint = $('[data-variant-hint]');
        if (hint) hint.classList.remove('show');
        return;
      }

      const size = event.target.closest('[data-pd-size]');
      if (size) {
        selectedSize = size.dataset.pdSize;
        $$('[data-pd-size]', productPage).forEach((btn) => btn.classList.toggle('active', btn === size));
        const hint = $('[data-variant-hint]');
        if (hint) hint.classList.remove('show');
        return;
      }

      const clear = event.target.closest('[data-clear-variants]');
      if (clear) {
        selectedColor = '';
        selectedSize = '';
        $$('[data-pd-color], [data-pd-size]', productPage).forEach((btn) => btn.classList.remove('active'));
        return;
      }

      const qtyBtn = event.target.closest('[data-pd-qty]');
      if (qtyBtn) {
        const input = $('#productQty');
        if (input) {
          const nextValue = Math.max(1, Number(input.value || 1) + Number(qtyBtn.dataset.pdQty));
          input.value = nextValue;
        }
        return;
      }

      const tabButton = event.target.closest('[data-tab]');
      if (tabButton) {
        const target = tabButton.dataset.tab;
        $$('[data-tab]', productPage).forEach((btn) => btn.classList.toggle('active', btn === tabButton));
        $$('[data-tab-panel]', productPage).forEach((panel) => panel.classList.toggle('active', panel.id === target));
        return;
      }

      const openTab = event.target.closest('[data-open-tab]');
      if (openTab) {
        event.preventDefault();
        const target = openTab.dataset.openTab;
        const tab = $('[data-tab="' + target + '"]', productPage);
        if (tab) tab.click();
        const tabsSection = $('#productTabs');
        if (tabsSection) tabsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (event.target.closest('[data-zoom]')) {
        const main = $('#productMainImage');
        if (main) openLightbox(main.src);
        return;
      }

      if (event.target.closest('[data-page-wishlist]') && currentProduct) {
        toggleWishlist(currentProduct.id);
        return;
      }

      if (event.target.closest('[data-add-to-cart]') && currentProduct) {
        event.stopPropagation();
        const colorMissing = currentProduct.colors.length && !selectedColor;
        const sizeMissing = currentProduct.sizes.length && !selectedSize;
        if (colorMissing || sizeMissing) {
          const hint = $('[data-variant-hint]');
          if (hint) {
            hint.textContent = trd(colorMissing ? 'selectColor' : 'selectSize');
            hint.classList.add('show');
          }
          showToast(trd('selectOptions'));
          return;
        }
        const qty = Number($('#productQty') && $('#productQty').value) || 1;
        addToCart(currentProduct.id, qty, selectedColor, selectedSize);
      }
    });

    const reviewForm = $('[data-review-form]');
    if (reviewForm) {
      reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = ($('#reviewName') && $('#reviewName').value.trim()) || tr('Guest');
        const rating = Number($('#reviewRating') && $('#reviewRating').value) || 5;
        const text = ($('#reviewText') && $('#reviewText').value.trim()) || 'Great product!';
        const list = $('[data-reviews-list]');
        if (list) {
          const review = document.createElement('div');
          review.className = 'review-item';
          review.innerHTML =
            '<div class="review-avatar">' + name.slice(0, 2).toUpperCase() + '</div>' +
            '<div class="review-body">' +
            '<div class="review-head"><strong>' + name.replace(/</g, '&lt;') + '</strong><span class="review-date">' + tr('Just now') + '</span></div>' +
            starsHTML(rating) +
            '<p>' + text.replace(/</g, '&lt;') + '</p>' +
            '</div>';
          list.prepend(review);
        }
        if (currentProduct) {
          currentProduct.reviews += 1;
          const reviewTabButton = $('#tabTitleReviews');
          if (reviewTabButton) reviewTabButton.textContent = trd('reviewsWithCount', { count: currentProduct.reviews });
          const reviewCount = $('[data-pd-review-count]');
          if (reviewCount) reviewCount.textContent = String(currentProduct.reviews);
        }
        reviewForm.reset();
        showToast(trd('reviewThanks'));
      });
    }
  }

  /* ---------------------------------------------------------------------
     Shop page
     --------------------------------------------------------------------- */
  const shopGrid = $('#shopGrid');
  if (shopGrid) {
    const categoryLinks = $$('[data-shop-cat]');
    const priceInput = $('#priceRange');
    const priceOutput = $('[data-price-output]');
    const sortSelect = $('#shopSort');
    const resultCount = $('[data-results-count]');
    const emptyState = $('#shopEmpty');
    const activeFilters = $('#activeFilters');
    const filtersToggle = $('#filtersToggle');
    const shopSidebar = $('#shopSidebar');
    const clearButtons = $$('[data-clear-filters]');
    const params = new URLSearchParams(window.location.search);

    const state = {
      category: params.get('cat') || 'all',
      query: (params.get('q') || '').trim(),
      maxPrice: 500,
      sort: 'default'
    };

    function categoryCount(tag) {
      return products.filter((product) => product.tags.includes(tag)).length;
    }

    function apply() {
      let list = products.slice();
      if (state.category !== 'all') {
        list = list.filter((product) => product.tags.includes(state.category));
      }
      if (state.query) {
        const q = state.query.toLowerCase();
        list = list.filter((product) => (product.title + ' ' + product.category + ' ' + pTitle(product) + ' ' + pCat(product)).toLowerCase().includes(q));
      }
      if (state.maxPrice < 500) {
        list = list.filter((product) => product.price <= state.maxPrice);
      }
      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      if (state.sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));

      shopGrid.innerHTML = list.map(productCard).join('');
      if (resultCount) {
        resultCount.innerHTML = list.length
          ? '<strong>' + trd('showing', { from: 1, to: list.length, total: list.length }) + '</strong>'
          : '<strong>' + trd('showingZero') + '</strong>';
      }
      if (emptyState) emptyState.classList.toggle('show', !list.length);

      categoryLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.shopCat === state.category);
      });

      if (activeFilters) {
        const chips = [];
        if (state.category !== 'all') {
          const catLabels = {
            cloth: 'Clothing',
            shoes: 'Shoes',
            dress: 'Dresses',
            bags: 'Bags',
            accessories: 'Accessories',
            watches: 'Watches'
          };
          const label = tr(catLabels[state.category] || state.category);
          chips.push('<span class="filter-chip">' + label + '<button type="button" data-remove-filter="category" aria-label="Remove category filter">' + icon('close') + '</button></span>');
        }
        if (state.query) {
          chips.push('<span class="filter-chip">' + trd('searchChip', { q: state.query.replace(/</g, '&lt;') }) + '<button type="button" data-remove-filter="query" aria-label="Remove search filter">' + icon('close') + '</button></span>');
        }
        if (state.maxPrice < 500) {
          chips.push('<span class="filter-chip">' + trd('upTo', { price: money(state.maxPrice) }) + '<button type="button" data-remove-filter="price" aria-label="Remove price filter">' + icon('close') + '</button></span>');
        }
        activeFilters.innerHTML = chips.join('');
        activeFilters.style.display = chips.length ? '' : 'none';
      }
      refreshI18n();
    }

    function updateURL() {
      const u = new URL(window.location.href);
      if (state.category !== 'all') u.searchParams.set('cat', state.category);
      else u.searchParams.delete('cat');
      if (state.query) u.searchParams.set('q', state.query);
      else u.searchParams.delete('q');
      window.history.replaceState({}, '', u);
    }

    categoryLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        state.category = link.dataset.shopCat;
        updateURL();
        apply();
        shopGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (priceInput) {
      priceInput.addEventListener('input', () => {
        state.maxPrice = Number(priceInput.value);
        if (priceOutput) priceOutput.textContent = money(0) + ' – ' + money(state.maxPrice);
        apply();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        apply();
      });
    }

    if (activeFilters) {
      activeFilters.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-remove-filter]');
        if (!remove) return;
        if (remove.dataset.removeFilter === 'category') state.category = 'all';
        if (remove.dataset.removeFilter === 'query') state.query = '';
        if (remove.dataset.removeFilter === 'price') {
          state.maxPrice = 500;
          if (priceInput) priceInput.value = '500';
          if (priceOutput) priceOutput.textContent = money(0) + ' – ' + money(500);
        }
        updateURL();
        apply();
      });
    }

    clearButtons.forEach((button) => {
      button.addEventListener('click', () => {
        state.category = 'all';
        state.query = '';
        state.maxPrice = 500;
        state.sort = 'default';
        if (priceInput) priceInput.value = '500';
        if (priceOutput) priceOutput.textContent = money(0) + ' – ' + money(500);
        if (sortSelect) sortSelect.value = 'default';
        updateURL();
        apply();
      });
    });

    if (filtersToggle && shopSidebar) {
      filtersToggle.addEventListener('click', () => {
        shopSidebar.classList.toggle('open');
        filtersToggle.setAttribute('aria-expanded', String(shopSidebar.classList.contains('open')));
      });
    }

    if (priceOutput) priceOutput.textContent = money(0) + ' – ' + money(500);
    apply();
  }

  /* ---------------------------------------------------------------------
     Newsletter
     --------------------------------------------------------------------- */
  $$('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = $('.form-note', form);
      if (note) note.classList.add('show');
      form.reset();
    });
  });

  /* ---------------------------------------------------------------------
     Global click handling
     --------------------------------------------------------------------- */
  document.addEventListener('click', (event) => {
    const openMiniCart = event.target.closest('[data-open-mini-cart]');
    if (openMiniCart) {
      event.preventDefault();
      openCart();
      return;
    }

    const openMiniWish = event.target.closest('[data-open-mini-wishlist]');
    if (openMiniWish) {
      event.preventDefault();
      openWishlist();
      return;
    }

    if (event.target.closest('.js-article-link')) {
      event.preventDefault();
      showToast(trd('articleDemo'));
      return;
    }

    const wishButton = event.target.closest('[data-wishlist]');
    if (wishButton) {
      toggleWishlist(wishButton.dataset.wishlist);
      return;
    }

    const quickviewButton = event.target.closest('[data-quickview]');
    if (quickviewButton) {
      openQuickview(quickviewButton.dataset.quickview);
      return;
    }

    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToCart(addButton.dataset.add, 1);
      return;
    }

    const compareButton = event.target.closest('[data-compare]');
    if (compareButton) {
      showToast(trd('addedToCompare'));
      return;
    }

    const quantityButton = event.target.closest('[data-cart-qty]');
    if (quantityButton) {
      const index = Number(quantityButton.dataset.line);
      const line = cart[index];
      if (line) {
        line.qty += Number(quantityButton.dataset.cartQty);
        if (line.qty < 1) cart.splice(index, 1);
        refreshCommerce();
      }
      return;
    }

    const removeButton = event.target.closest('[data-cart-remove]');
    if (removeButton) {
      cart.splice(Number(removeButton.dataset.cartRemove), 1);
      refreshCommerce();
      return;
    }

    const removeWish = event.target.closest('[data-wish-remove]');
    if (removeWish) {
      wishlist.delete(removeWish.dataset.wishRemove);
      refreshCommerce();
      return;
    }

    const switcherChoice = event.target.closest('.switcher-menu a');
    if (switcherChoice) {
      const details = switcherChoice.closest('details');
      if (details) details.removeAttribute('open');
      event.preventDefault();
      return;
    }

    if (!event.target.closest('.mini-wrap')) {
      if (cartPanel) cartPanel.classList.remove('open');
      if (wishPanel) wishPanel.classList.remove('open');
      if (cartToggle) cartToggle.setAttribute('aria-expanded', 'false');
      if (wishToggle) wishToggle.setAttribute('aria-expanded', 'false');
    }
    if (!event.target.closest('.header-search')) {
      $$('.search-pop.open').forEach((pop) => pop.classList.remove('open'));
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    clearPanels();
    closeQuickview();
    closeDrawer();
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('no-scroll');
  });

  /* ---------------------------------------------------------------------
     Back to top
     --------------------------------------------------------------------- */
  const backTop = $('#backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------------------------------------------------------------
     Init
     --------------------------------------------------------------------- */
  renderCart();
  renderWishlist();
  syncBadges();
  refreshI18n();
})();
