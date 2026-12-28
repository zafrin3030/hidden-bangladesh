/**
 * Hidden Bangladesh — Vanilla JS Application Router, State & Interactions
 */
import {
  SCREENS,
  DESTINATIONS,
  PACKAGES,
  INITIAL_TRIPS,
  ONBOARDING_SLIDES,
  calculateBookingTotals,
  toggleWishlistId,
  formatCardNumber,
  detectCardBrand,
  validateBookingInfo,
  validatePaymentForm,
  generateBookingRef,
  pushScreenHistory,
  popScreenHistory,
} from './logic.js';
import { ICONS, renderScreenHtml } from './ui-renderers.js';

const params = new URLSearchParams(window.location.search);
const initialScreen = params.get('autostart') === '1' ? 'home' : 'splash';

const state = {
  currentScreen: initialScreen,
  history: [initialScreen],
  onboardingIndex: 0,
  user: {
    name: 'Zafrin Jahan',
    email: 'zafrin@hiddenbd.travel',
    phone: '+880 1711-048291',
  },
  otpDigits: ['', '', '', ''],
  otpTimer: 30,
  homeCategory: 'All',
  exploreFilters: {
    query: '',
    category: 'All',
    maxPrice: 15000,
    minRating: 0,
  },
  selectedDestinationId: DESTINATIONS[0].id,
  packagesDestFilter: null,
  packagesSort: 'recommended',
  selectedPackageId: PACKAGES[0].id,
  packageGalleryIndex: 0,
  bookingInfo: {
    fullName: 'Zafrin Jahan',
    email: 'zafrin@hiddenbd.travel',
    checkInDate: '2027-07-18',
    guests: 2,
    roomTier: 'scenic',
    insuranceSelected: true,
    transferSelected: false,
    notes: '',
  },
  promoCode: '',
  payment: {
    method: 'card',
    cardHolder: 'Zafrin Jahan',
    cardNumber: '4242 8810 3920 4242',
    expiry: '08/29',
    cvv: '842',
  },
  lastBooking: null,
  trips: [...INITIAL_TRIPS],
  tripsTab: 'upcoming',
  wishlist: ['dest-sajek', 'dest-tanguar', 'pkg-saint-martins'],
  settings: {
    notifications: true,
    priceAlerts: true,
    motion3d: true,
  },
  openFaqIds: ['faq-1'],
  ui: {
    showLoginPass: false,
    authError: '',
    regError: '',
    otpError: '',
    bookingErrors: {},
    paymentErrors: {},
  },
};

let splashTimeoutId = null;
let otpIntervalId = null;
let toastTimeoutId = null;

const viewportEl = document.getElementById('app-viewport');
const phoneScreenEl = document.getElementById('phone-screen');
const bottomTabBarEl = document.getElementById('bottom-tab-bar');
const pickerListEl = document.getElementById('screen-picker-list');
const pickerPanelEl = document.getElementById('screen-picker-panel');
const pickerBackdropEl = document.getElementById('picker-backdrop');
const mobilePickerTrigger = document.getElementById('mobile-picker-trigger');
const pickerCloseBtn = document.getElementById('picker-close-btn');
const resetPrototypeBtn = document.getElementById('reset-prototype-btn');
const toastBannerEl = document.getElementById('toast-banner');

export function showToast(message) {
  if (!toastBannerEl) return;
  toastBannerEl.textContent = message;
  toastBannerEl.hidden = false;
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toastBannerEl.hidden = true;
  }, 2400);
}

export function showScreen(screenId, { pushHistory = true, focusViewport = false } = {}) {
  const targetMeta = SCREENS.find((s) => s.id === screenId);
  if (!targetMeta) return;

  if (screenId !== 'splash' && splashTimeoutId) {
    clearTimeout(splashTimeoutId);
    splashTimeoutId = null;
  }

  state.currentScreen = screenId;
  if (pushHistory) {
    state.history = pushScreenHistory(state.history, screenId);
  }

  phoneScreenEl.setAttribute('data-current-screen', screenId);
  renderCurrentScreen();
  renderBottomNav();
  renderScreenPicker();
  closeMobilePicker();

  if (screenId === 'splash') {
    scheduleSplashAutoAdvance();
  }
  if (screenId === 'otp') {
    startOtpCountdown();
  } else {
    stopOtpCountdown();
  }

  if (focusViewport && viewportEl) {
    viewportEl.focus({ preventScroll: true });
  }
}

function goBack() {
  const { previousScreen, nextHistory } = popScreenHistory(state.history);
  state.history = nextHistory;
  showScreen(previousScreen, { pushHistory: false });
}

function scheduleSplashAutoAdvance() {
  clearTimeout(splashTimeoutId);
  splashTimeoutId = setTimeout(() => {
    if (state.currentScreen === 'splash') {
      showScreen('onboarding');
    }
  }, 2350);
}

function startOtpCountdown() {
  stopOtpCountdown();
  otpIntervalId = setInterval(() => {
    if (state.currentScreen !== 'otp') {
      stopOtpCountdown();
      return;
    }
    if (state.otpTimer > 0) {
      state.otpTimer -= 1;
      const row = viewportEl.querySelector('.otp-resend-row');
      if (row) {
        row.innerHTML = `
          <span class="tabular">
            ${
              state.otpTimer > 0
                ? `Resend available in 00:${String(state.otpTimer).padStart(2, '0')}`
                : 'Ready to resend code'
            }
          </span>
          <button
            type="button"
            class="cta-link"
            data-action="resend-otp"
            ${state.otpTimer > 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}
          >
            Resend Code
          </button>
        `;
      }
    } else {
      stopOtpCountdown();
    }
  }, 1000);
}

function stopOtpCountdown() {
  if (otpIntervalId) {
    clearInterval(otpIntervalId);
    otpIntervalId = null;
  }
}

function renderCurrentScreen() {
  if (!viewportEl) return;
  viewportEl.innerHTML = renderScreenHtml(state.currentScreen, state);
  viewportEl.scrollTop = 0;
  bindScreenSpecificInputs();
  attach3DTiltHandlers();
}

function renderBottomNav() {
  if (!bottomTabBarEl) return;
  const currentMeta = SCREENS.find((s) => s.id === state.currentScreen);
  if (!currentMeta || !currentMeta.bottomNav) {
    bottomTabBarEl.hidden = true;
    bottomTabBarEl.innerHTML = '';
    return;
  }

  const tabs = [
    { id: 'home', label: 'Home', icon: ICONS.homeTab },
    { id: 'explore', label: 'Explore', icon: ICONS.exploreTab },
    { id: 'my-trips', label: 'My Trips', icon: ICONS.tripsTab },
    { id: 'wishlist', label: 'Wishlist', icon: ICONS.wishlistTab },
    { id: 'profile', label: 'Profile', icon: ICONS.profileTab },
  ];

  bottomTabBarEl.hidden = false;
  bottomTabBarEl.innerHTML = tabs
    .map(
      (t) => `
    <button
      type="button"
      class="tab-btn ${state.currentScreen === t.id ? 'is-active' : ''}"
      data-nav="${t.id}"
      aria-label="${t.label}"
      aria-current="${state.currentScreen === t.id ? 'page' : 'false'}"
    >
      ${t.icon}
      <span>${t.label}</span>
    </button>
  `
    )
    .join('');
}

function renderScreenPicker() {
  if (!pickerListEl) return;
  const groups = ['Onboarding & Auth', 'Discovery', 'Booking Flow', 'Account & Support'];
  pickerListEl.innerHTML = groups
    .map((group) => {
      const items = SCREENS.filter((s) => s.group === group);
      return `
      <div class="picker-group">
        <div class="picker-group-label">${group}</div>
        <div class="picker-list">
          ${items
            .map(
              (s) => `
            <button
              type="button"
              class="picker-item-btn ${state.currentScreen === s.id ? 'is-active' : ''}"
              data-nav="${s.id}"
              aria-current="${state.currentScreen === s.id ? 'page' : 'false'}"
            >
              <span class="picker-item-num">${String(s.num).padStart(2, '0')}</span>
              <span class="picker-item-name">${s.title}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
    })
    .join('');
}

function attach3DTiltHandlers() {
  if (!state.settings.motion3d) return;
  const cards = viewportEl.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (ev.clientX - rect.left) / rect.width - 0.5;
      const y = (ev.clientY - rect.top) / rect.height - 0.5;
      const rotX = (-y * 7).toFixed(2);
      const rotY = (x * 7).toFixed(2);
      card.style.transform = `perspective(820px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

if (viewportEl) {
  viewportEl.addEventListener('scroll', () => {
    if (!state.settings.motion3d) return;
    const parallaxImg = viewportEl.querySelector('#hero-parallax-img');
    if (parallaxImg) {
      const offset = Math.min(48, viewportEl.scrollTop * 0.25);
      parallaxImg.style.transform = `translateY(${offset}px) scale(1.04)`;
    }
  });
}

function bindScreenSpecificInputs() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-password').value;
      if (!email || !email.includes('@')) {
        state.ui.authError = 'Please enter a valid email address.';
        renderCurrentScreen();
        return;
      }
      if (!pass || pass.length < 4) {
        state.ui.authError = 'Please enter your password (min 4 characters).';
        renderCurrentScreen();
        return;
      }
      state.ui.authError = '';
      state.user.email = email;
      showToast('Signed in to Hidden Bangladesh');
      showScreen('home');
    });
  }

  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const pass = document.getElementById('reg-password').value;
      if (name.length < 2 || !email.includes('@') || phone.length < 6 || pass.length < 6) {
        state.ui.regError = 'Please fill all fields (password min 6 chars).';
        renderCurrentScreen();
        return;
      }
      state.ui.regError = '';
      state.user = { name, email, phone };
      state.bookingInfo.fullName = name;
      state.bookingInfo.email = email;
      state.payment.cardHolder = name;
      state.otpDigits = ['', '', '', ''];
      state.otpTimer = 30;
      showToast(`Verification code sent to ${phone}`);
      showScreen('otp');
    });
  }

  const otpInputs = viewportEl.querySelectorAll('.otp-digit');
  otpInputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      const digit = e.target.value.replace(/\D/g, '').slice(-1);
      e.target.value = digit;
      state.otpDigits[idx] = digit;
      if (digit && idx < otpInputs.length - 1) {
        otpInputs[idx + 1].focus();
      }
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !e.target.value && idx > 0) {
        otpInputs[idx - 1].focus();
      }
    });
    input.addEventListener('paste', (e) => {
      const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 4);
      if (text.length) {
        e.preventDefault();
        text.split('').forEach((ch, i) => {
          state.otpDigits[i] = ch;
          if (otpInputs[i]) otpInputs[i].value = ch;
        });
        const focusTarget = otpInputs[Math.min(text.length, 3)];
        if (focusTarget) focusTarget.focus();
      }
    });
  });

  const otpForm = document.getElementById('otp-form');
  if (otpForm) {
    otpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = state.otpDigits.join('');
      if (code.length < 4) {
        state.ui.otpError = 'Please enter all 4 digits to verify.';
        renderCurrentScreen();
        return;
      }
      state.ui.otpError = '';
      showToast('Account verified');
      showScreen('home');
    });
  }

  const exploreSearchInput = document.getElementById('explore-search-input');
  if (exploreSearchInput) {
    exploreSearchInput.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.exploreFilters.query = e.target.value;
      renderCurrentScreen();
      const restored = document.getElementById('explore-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    });
  }

  const budgetRange = document.getElementById('explore-budget-range');
  if (budgetRange) {
    budgetRange.addEventListener('input', (e) => {
      state.exploreFilters.maxPrice = Number(e.target.value);
      renderCurrentScreen();
    });
  }

  const bookingInfoForm = document.getElementById('booking-info-form');
  if (bookingInfoForm) {
    const syncBookingInputs = () => {
      state.bookingInfo.fullName = document.getElementById('book-name').value;
      state.bookingInfo.email = document.getElementById('book-email').value;
      state.bookingInfo.checkInDate = document.getElementById('book-date').value;
      state.bookingInfo.roomTier = document.getElementById('book-room').value;
      state.bookingInfo.insuranceSelected = document.getElementById('addon-insurance').checked;
      state.bookingInfo.transferSelected = document.getElementById('addon-transfer').checked;
      state.bookingInfo.notes = document.getElementById('book-notes').value;
    };

    ['book-room', 'addon-insurance', 'addon-transfer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => {
          syncBookingInputs();
          renderCurrentScreen();
        });
      }
    });

    bookingInfoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      syncBookingInputs();
      const validation = validateBookingInfo(state.bookingInfo);
      if (!validation.valid) {
        state.ui.bookingErrors = validation.errors;
        renderCurrentScreen();
        return;
      }
      state.ui.bookingErrors = {};
      showScreen('booking-summary');
    });
  }

  const promoForm = document.getElementById('promo-form');
  if (promoForm) {
    promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('promo-code-input').value.trim();
      state.promoCode = code;
      const normalized = code.toUpperCase();
      if (normalized === 'BANGLA10' || normalized === 'HIDDEN15') {
        showToast(`Promo ${normalized} applied`);
      } else if (code) {
        showToast('Try code BANGLA10 for 10% off');
      }
      renderCurrentScreen();
    });
  }

  const paymentForm = document.getElementById('payment-form');
  if (paymentForm) {
    const numInput = document.getElementById('pay-number');
    const holderInput = document.getElementById('pay-holder');
    const expInput = document.getElementById('pay-expiry');
    const cvvInput = document.getElementById('pay-cvv');

    if (numInput) {
      numInput.addEventListener('input', (e) => {
        const formatted = formatCardNumber(e.target.value);
        e.target.value = formatted;
        state.payment.cardNumber = formatted;
        const visNum = document.getElementById('card-visual-num');
        const brandEl = document.getElementById('card-brand-label');
        if (visNum) visNum.textContent = formatted || '•••• •••• •••• ••••';
        if (brandEl) brandEl.textContent = detectCardBrand(formatted);
      });
    }
    if (holderInput) {
      holderInput.addEventListener('input', (e) => {
        state.payment.cardHolder = e.target.value;
        const visHolder = document.getElementById('card-visual-holder');
        if (visHolder) visHolder.textContent = (e.target.value || 'TRAVELLER').toUpperCase();
      });
    }
    if (expInput) {
      expInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').slice(0, 4);
        if (val.length >= 3) val = `${val.slice(0, 2)}/${val.slice(2)}`;
        e.target.value = val;
        state.payment.expiry = val;
        const visExp = document.getElementById('card-visual-exp');
        if (visExp) visExp.textContent = val || 'MM/YY';
      });
    }
    if (cvvInput) {
      cvvInput.addEventListener('input', (e) => {
        state.payment.cvv = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = state.payment.cvv;
      });
    }

    paymentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const validation = validatePaymentForm(state.payment);
      if (!validation.valid) {
        state.ui.paymentErrors = validation.errors;
        renderCurrentScreen();
        return;
      }
      state.ui.paymentErrors = {};

      const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
      const totals = calculateBookingTotals({
        pricePerGuest: pkg.pricePerGuest,
        guests: state.bookingInfo.guests,
        roomTier: state.bookingInfo.roomTier,
        insuranceSelected: state.bookingInfo.insuranceSelected,
        transferSelected: state.bookingInfo.transferSelected,
        promoCode: state.promoCode,
      });

      const bookingRef = generateBookingRef(Date.now());
      const newTrip = {
        id: `trip-${Date.now()}`,
        packageId: pkg.id,
        title: pkg.title,
        location: pkg.location,
        dates: state.bookingInfo.checkInDate,
        guests: totals.guests,
        totalPaid: totals.total,
        bookingRef,
        status: 'upcoming',
        image: pkg.image,
      };
      state.lastBooking = newTrip;
      state.trips = [newTrip, ...state.trips];
      state.tripsTab = 'upcoming';
      showScreen('booking-confirmation');
    });
  }

  const supportForm = document.getElementById('support-form');
  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('support-msg').value.trim();
      if (!msg) {
        showToast('Please enter a short message first');
        return;
      }
      document.getElementById('support-msg').value = '';
      showToast('Support ticket sent · Dhaka desk will reply shortly');
    });
  }
}

document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    const destScreen = navBtn.getAttribute('data-nav');
    showScreen(destScreen);
    return;
  }

  const actionBtn = e.target.closest('[data-action]');
  if (!actionBtn) return;

  const action = actionBtn.getAttribute('data-action');
  switch (action) {
    case 'go-back':
      goBack();
      break;
    case 'skip-splash':
      showScreen('onboarding');
      break;
    case 'next-onboarding':
      state.onboardingIndex = Math.min(ONBOARDING_SLIDES.length - 1, state.onboardingIndex + 1);
      renderCurrentScreen();
      break;
    case 'set-onboarding-slide':
      state.onboardingIndex = Number(actionBtn.getAttribute('data-index')) || 0;
      renderCurrentScreen();
      break;
    case 'toggle-login-pass':
      state.ui.showLoginPass = !state.ui.showLoginPass;
      renderCurrentScreen();
      break;
    case 'resend-otp':
      if (state.otpTimer === 0) {
        state.otpTimer = 30;
        startOtpCountdown();
        showToast('New 4-digit code sent');
        renderCurrentScreen();
      }
      break;
    case 'home-search':
      showScreen('explore');
      setTimeout(() => {
        const input = document.getElementById('explore-search-input');
        if (input) input.focus();
      }, 60);
      break;
    case 'set-home-category':
      state.homeCategory = actionBtn.getAttribute('data-category') || 'All';
      renderCurrentScreen();
      break;
    case 'set-explore-category':
      state.exploreFilters.category = actionBtn.getAttribute('data-category') || 'All';
      renderCurrentScreen();
      break;
    case 'clear-explore-query':
      state.exploreFilters.query = '';
      renderCurrentScreen();
      break;
    case 'toggle-top-rated':
      state.exploreFilters.minRating = state.exploreFilters.minRating >= 4.9 ? 0 : 4.9;
      renderCurrentScreen();
      break;
    case 'reset-explore-filters':
      state.exploreFilters = { query: '', category: 'All', maxPrice: 15000, minRating: 0 };
      renderCurrentScreen();
      break;
    case 'toggle-wishlist': {
      const id = actionBtn.getAttribute('data-id');
      const wasSaved = state.wishlist.includes(id);
      state.wishlist = toggleWishlistId(state.wishlist, id);
      showToast(wasSaved ? 'Removed from Wishlist' : 'Saved to Wishlist');
      renderCurrentScreen();
      break;
    }
    case 'open-destination':
      state.selectedDestinationId = actionBtn.getAttribute('data-id') || DESTINATIONS[0].id;
      showScreen('destination-details');
      break;
    case 'view-dest-packages':
      state.packagesDestFilter = actionBtn.getAttribute('data-dest-id') || null;
      showScreen('travel-packages');
      break;
    case 'view-all-packages':
      state.packagesDestFilter = null;
      showScreen('travel-packages');
      break;
    case 'clear-packages-filter':
      state.packagesDestFilter = null;
      renderCurrentScreen();
      break;
    case 'set-packages-sort':
      state.packagesSort = actionBtn.getAttribute('data-sort') || 'recommended';
      renderCurrentScreen();
      break;
    case 'open-package':
      state.selectedPackageId = actionBtn.getAttribute('data-id') || PACKAGES[0].id;
      state.packageGalleryIndex = 0;
      showScreen('package-details');
      break;
    case 'set-pkg-gallery':
      state.packageGalleryIndex = Number(actionBtn.getAttribute('data-index')) || 0;
      renderCurrentScreen();
      break;
    case 'start-booking':
      state.selectedPackageId = actionBtn.getAttribute('data-id') || state.selectedPackageId;
      showScreen('booking-info');
      break;
    case 'inc-guests':
      state.bookingInfo.guests = Math.min(8, state.bookingInfo.guests + 1);
      renderCurrentScreen();
      break;
    case 'dec-guests':
      state.bookingInfo.guests = Math.max(1, state.bookingInfo.guests - 1);
      renderCurrentScreen();
      break;
    case 'set-pay-method':
      state.payment.method = actionBtn.getAttribute('data-method') || 'card';
      state.ui.paymentErrors = {};
      renderCurrentScreen();
      break;
    case 'set-trips-tab':
      state.tripsTab = actionBtn.getAttribute('data-tab') || 'upcoming';
      renderCurrentScreen();
      break;
    case 'download-pass':
      showToast(`Trip pass ${actionBtn.getAttribute('data-ref')} ready`);
      break;
    case 'toggle-setting': {
      const key = actionBtn.getAttribute('data-key');
      if (key && key in state.settings) {
        state.settings[key] = !state.settings[key];
        renderCurrentScreen();
        showToast('Preference updated');
      }
      break;
    }
    case 'sign-out':
      showToast('Signed out');
      showScreen('login');
      break;
    case 'toggle-faq': {
      const faqId = actionBtn.getAttribute('data-id');
      if (state.openFaqIds.includes(faqId)) {
        state.openFaqIds = state.openFaqIds.filter((id) => id !== faqId);
      } else {
        state.openFaqIds = [...state.openFaqIds, faqId];
      }
      renderCurrentScreen();
      break;
    }
    case 'contact-concierge':
      showToast(`${actionBtn.getAttribute('data-channel')} connected to Dhaka Travel Desk`);
      break;
    default:
      break;
  }
});

function openMobilePicker() {
  if (!pickerPanelEl || !pickerBackdropEl || !mobilePickerTrigger) return;
  pickerPanelEl.classList.add('is-open');
  pickerBackdropEl.hidden = false;
  mobilePickerTrigger.setAttribute('aria-expanded', 'true');
}

function closeMobilePicker() {
  if (!pickerPanelEl || !pickerBackdropEl || !mobilePickerTrigger) return;
  pickerPanelEl.classList.remove('is-open');
  pickerBackdropEl.hidden = true;
  mobilePickerTrigger.setAttribute('aria-expanded', 'false');
}

if (mobilePickerTrigger) {
  mobilePickerTrigger.addEventListener('click', openMobilePicker);
}
if (pickerCloseBtn) {
  pickerCloseBtn.addEventListener('click', closeMobilePicker);
}
if (pickerBackdropEl) {
  pickerBackdropEl.addEventListener('click', closeMobilePicker);
}
if (resetPrototypeBtn) {
  resetPrototypeBtn.addEventListener('click', () => {
    state.history = ['splash'];
    state.onboardingIndex = 0;
    showScreen('splash', { pushHistory: false });
  });
}

window.showScreen = showScreen;
showScreen(initialScreen, { pushHistory: false });
