/**
 * Hidden Bangladesh — Modular HTML Renderers for All 18 Screens
 */
import {
  DESTINATIONS,
  PACKAGES,
  ONBOARDING_SLIDES,
  FAQS,
  filterExploreItems,
  sortPackages,
  calculateBookingTotals,
  formatCardNumber,
  detectCardBrand,
} from './logic.js';

export const ICONS = {
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  heart: (filled) =>
    filled
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  chevronRight: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
  chevronDown: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  compass: `<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><polygon points="16,8 13.8,13.8 8,16 10.2,10.2" fill="currentColor" stroke="none"/></svg>`,
  homeTab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
  exploreTab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5"/></svg>`,
  tripsTab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  wishlistTab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  profileTab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg>`,
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatMoney(amount) {
  return `৳${Number(amount || 0).toLocaleString('en-US')}`;
}

export function getInitials(name) {
  const parts = String(name || 'Zafrin Jahan')
    .trim()
    .split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'ZJ';
}

export function renderScreenHtml(screenId, state) {
  switch (screenId) {
    case 'splash':
      return renderSplash();
    case 'onboarding':
      return renderOnboarding(state);
    case 'login':
      return renderLogin(state);
    case 'registration':
      return renderRegistration(state);
    case 'otp':
      return renderOtp(state);
    case 'home':
      return renderHome(state);
    case 'explore':
      return renderExplore(state);
    case 'destination-details':
      return renderDestinationDetails(state);
    case 'travel-packages':
      return renderTravelPackages(state);
    case 'package-details':
      return renderPackageDetails(state);
    case 'booking-info':
      return renderBookingInfo(state);
    case 'booking-summary':
      return renderBookingSummary(state);
    case 'payment':
      return renderPayment(state);
    case 'booking-confirmation':
      return renderBookingConfirmation(state);
    case 'my-trips':
      return renderMyTrips(state);
    case 'wishlist':
      return renderWishlist(state);
    case 'profile':
      return renderProfile(state);
    case 'help-support':
      return renderHelpSupport(state);
    default:
      return renderHome(state);
  }
}

/* 1. Splash */
function renderSplash() {
  return `
    <section class="screen-view splash-screen" aria-label="Splash Screen">
      <div class="splash-center">
        <div class="splash-emblem" aria-hidden="true">${ICONS.compass}</div>
        <h2 class="splash-title" style="font-size:28px;">Hidden Bangladesh</h2>
        <p class="splash-tagline">Secret hill ridges, haor houseboats & emerald river trails across Bangladesh</p>
      </div>
      <div class="splash-footer">
        <div class="splash-progress-track" aria-label="Loading Hidden Bangladesh">
          <div class="splash-progress-fill"></div>
        </div>
        <button type="button" class="cta-link" data-action="skip-splash">
          Continue to Onboarding
        </button>
      </div>
    </section>
  `;
}

/* 2. Onboarding */
function renderOnboarding(state) {
  const slide = ONBOARDING_SLIDES[state.onboardingIndex] || ONBOARDING_SLIDES[0];
  const isLast = state.onboardingIndex >= ONBOARDING_SLIDES.length - 1;

  return `
    <section class="screen-view onboarding-screen" aria-label="Onboarding">
      <div class="onboarding-media">
        <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.title)}" referrerpolicy="no-referrer" />
        <div class="onboarding-scrim"></div>
        <div class="onboarding-top-bar">
          <span class="onboarding-loc">${escapeHtml(slide.location)}</span>
          <button type="button" class="onboarding-skip" data-nav="login">Skip</button>
        </div>
      </div>

      <div class="onboarding-body">
        <div>
          <h2 class="onboarding-title">${escapeHtml(slide.title)}</h2>
          <p class="onboarding-desc">${escapeHtml(slide.description)}</p>
        </div>

        <div class="onboarding-controls">
          <div class="dots-row" role="tablist" aria-label="Onboarding slides">
            ${ONBOARDING_SLIDES.map(
              (s, idx) => `
              <button
                type="button"
                class="dot-btn ${idx === state.onboardingIndex ? 'is-active' : ''}"
                data-action="set-onboarding-slide"
                data-index="${idx}"
                aria-label="Slide ${idx + 1}: ${escapeHtml(s.title)}"
                aria-selected="${idx === state.onboardingIndex}"
              ></button>
            `
            ).join('')}
          </div>

          ${
            isLast
              ? `<button type="button" class="cta-primary" data-nav="login">Get Started</button>`
              : `<button type="button" class="cta-primary" data-action="next-onboarding">Next</button>`
          }
        </div>
      </div>
    </section>
  `;
}

/* 3. Login */
function renderLogin(state) {
  return `
    <section class="screen-view auth-screen" aria-label="Login">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <button type="button" class="cta-link" data-nav="home">Browse as Guest</button>
      </div>

      <div class="auth-hero">
        <h2 class="auth-title">Welcome back</h2>
        <p class="auth-sub">Sign in to Hidden Bangladesh to manage your haor, hill & island trips.</p>
      </div>

      <form class="glass-card auth-card" id="login-form" novalidate>
        <div class="field-group">
          <label class="field-label" for="login-email">Email Address</label>
          <input
            class="field-input"
            id="login-email"
            type="email"
            value="${escapeHtml(state.user.email)}"
            placeholder="zafrin@hiddenbd.travel"
            required
          />
        </div>

        <div class="field-group">
          <label class="field-label" for="login-password">Password</label>
          <div class="field-input-wrap">
            <input
              class="field-input"
              id="login-password"
              type="${state.ui.showLoginPass ? 'text' : 'password'}"
              value="••••••••••"
              placeholder="Enter password"
              required
            />
            <button
              type="button"
              class="field-input-action"
              data-action="toggle-login-pass"
              aria-label="Toggle password visibility"
            >
              ${state.ui.showLoginPass ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        ${state.ui.authError ? `<p class="field-error">${escapeHtml(state.ui.authError)}</p>` : ''}

        <div style="display:flex; justify-content:flex-end; margin-bottom:14px;">
          <button type="button" class="cta-link" data-nav="otp">Sign in with OTP code</button>
        </div>

        <button type="submit" class="cta-primary">Sign In</button>
      </form>

      <div class="auth-alt-row">
        <span>New to Hidden Bangladesh?</span>
        <button type="button" class="cta-link" data-nav="registration">Create Account</button>
      </div>
    </section>
  `;
}

/* 4. Registration */
function renderRegistration(state) {
  return `
    <section class="screen-view auth-screen" aria-label="Registration">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <span class="screen-header-title">Create Account</span>
        <span style="width:44px"></span>
      </div>

      <div class="auth-hero">
        <h2 class="auth-title">Join Hidden Bangladesh</h2>
        <p class="auth-sub">Create your traveller profile to verify via mobile OTP.</p>
      </div>

      <form class="glass-card auth-card" id="register-form" novalidate>
        <div class="field-group">
          <label class="field-label" for="reg-name">Full Name</label>
          <input
            class="field-input"
            id="reg-name"
            type="text"
            value="${escapeHtml(state.user.name)}"
            placeholder="Zafrin Jahan"
            required
          />
        </div>

        <div class="field-group">
          <label class="field-label" for="reg-email">Email Address</label>
          <input
            class="field-input"
            id="reg-email"
            type="email"
            value="${escapeHtml(state.user.email)}"
            placeholder="zafrin@hiddenbd.travel"
            required
          />
        </div>

        <div class="field-group">
          <label class="field-label" for="reg-phone">Bangladesh Mobile Number</label>
          <input
            class="field-input"
            id="reg-phone"
            type="tel"
            value="${escapeHtml(state.user.phone)}"
            placeholder="+880 1711-048291"
            required
          />
        </div>

        <div class="field-group">
          <label class="field-label" for="reg-password">Password</label>
          <input
            class="field-input"
            id="reg-password"
            type="password"
            value="bangladesh2027"
            placeholder="Minimum 6 characters"
            required
          />
        </div>

        ${state.ui.regError ? `<p class="field-error">${escapeHtml(state.ui.regError)}</p>` : ''}

        <button type="submit" class="cta-primary">Continue & Send OTP</button>
      </form>

      <div class="auth-alt-row">
        <span>Already have an account?</span>
        <button type="button" class="cta-link" data-nav="login">Sign In</button>
      </div>
    </section>
  `;
}

/* 5. OTP Verification */
function renderOtp(state) {
  const timer = state.otpTimer;
  return `
    <section class="screen-view auth-screen" aria-label="OTP Verification">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <span class="screen-header-title">Verification</span>
        <span style="width:44px"></span>
      </div>

      <div class="auth-hero">
        <h2 class="auth-title">Enter 4-digit code</h2>
        <p class="auth-sub">
          Sent to <strong style="color:var(--text-primary)">${escapeHtml(state.user.phone)}</strong>. Enter any 4 digits to verify.
        </p>
      </div>

      <form class="glass-card auth-card" id="otp-form" novalidate>
        <div class="otp-grid" role="group" aria-label="4-digit verification code">
          ${[0, 1, 2, 3]
            .map(
              (idx) => `
            <input
              type="text"
              inputmode="numeric"
              maxlength="1"
              class="otp-digit tabular"
              data-otp-index="${idx}"
              value="${escapeHtml(state.otpDigits[idx] || '')}"
              aria-label="Digit ${idx + 1}"
            />
          `
            )
            .join('')}
        </div>

        <div class="otp-resend-row">
          <span class="tabular">
            ${timer > 0 ? `Resend available in 00:${String(timer).padStart(2, '0')}` : 'Ready to resend code'}
          </span>
          <button
            type="button"
            class="cta-link"
            data-action="resend-otp"
            ${timer > 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}
          >
            Resend Code
          </button>
        </div>

        ${state.ui.otpError ? `<p class="field-error" style="margin-bottom:12px;">${escapeHtml(state.ui.otpError)}</p>` : ''}

        <button type="submit" class="cta-primary">Verify & Enter App</button>
      </form>
    </section>
  `;
}

/* 6. Home */
function renderHome(state) {
  const categories = ['All', 'Hills', 'Haors & Coast', 'Forests', 'Heritage'];
  const featured =
    state.homeCategory === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === state.homeCategory);

  return `
    <section class="screen-view screen-pad" aria-label="Home">
      <div class="home-header">
        <div>
          <p class="home-greeting">Dhaka · Hidden Bangladesh</p>
          <h2 class="home-user">Hello, ${escapeHtml(state.user.name.split(' ')[0])}</h2>
        </div>
        <button
          type="button"
          class="avatar-btn"
          data-nav="profile"
          aria-label="Open profile and settings"
        >
          ${escapeHtml(getInitials(state.user.name))}
        </button>
      </div>

      <button type="button" class="search-trigger-btn" data-action="home-search">
        ${ICONS.search}
        <span>Search Sajek, Tanguar Haor, Sundarbans...</span>
      </button>

      <div class="filter-row" role="tablist" aria-label="Home categories">
        ${categories
          .map(
            (cat) => `
          <button
            type="button"
            class="filter-tab-btn ${state.homeCategory === cat ? 'is-active' : ''}"
            data-action="set-home-category"
            data-category="${cat}"
          >
            ${cat}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="section-head">
        <h3 class="section-title">Hidden & Iconic Spots</h3>
        <button type="button" class="section-action" data-nav="explore">See all</button>
      </div>

      <div class="featured-carousel">
        ${featured
          .map((dest, idx) => {
            const liked = state.wishlist.includes(dest.id);
            return `
            <article class="dest-feature-card tilt-card stagger-item" style="animation-delay:${idx * 45}ms">
              <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" referrerpolicy="no-referrer" />
              <div class="card-scrim"></div>
              <button
                type="button"
                class="card-heart-btn ${liked ? 'is-liked' : ''}"
                data-action="toggle-wishlist"
                data-id="${dest.id}"
                aria-label="${liked ? 'Remove' : 'Save'} ${escapeHtml(dest.name)} to wishlist"
              >
                ${ICONS.heart(liked)}
              </button>
              <button
                type="button"
                class="dest-feature-content"
                style="text-align:left; width:calc(100% - 28px);"
                data-action="open-destination"
                data-id="${dest.id}"
              >
                <h4 class="dest-feature-title">${escapeHtml(dest.name)}</h4>
                <div class="meta-line">
                  <span>${escapeHtml(dest.district)}</span>
                  <span class="meta-sep">·</span>
                  <span class="tabular">${dest.rating.toFixed(1)} ★</span>
                </div>
                <div class="dest-feature-price tabular">From ${formatMoney(dest.startingPrice)}</div>
              </button>
            </article>
          `;
          })
          .join('')}
      </div>

      <div class="section-head">
        <h3 class="section-title">Local Curated Packages</h3>
        <button type="button" class="section-action" data-action="view-all-packages">All packages</button>
      </div>

      <div>
        ${PACKAGES.slice(0, 4)
          .map(
            (pkg, idx) => `
          <div class="glass-card pkg-row-card tilt-card stagger-item" style="animation-delay:${idx * 60}ms">
            <div class="pkg-row-thumb">
              <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
            </div>
            <div class="pkg-row-info">
              <button
                type="button"
                style="text-align:left;"
                data-action="open-package"
                data-id="${pkg.id}"
              >
                <h4 class="pkg-row-title">${escapeHtml(pkg.title)}</h4>
                <div class="meta-line">
                  <span>${pkg.durationDays} Days</span>
                  <span class="meta-sep">·</span>
                  <span>${escapeHtml(pkg.category)}</span>
                  <span class="meta-sep">·</span>
                  <span class="tabular">${pkg.rating.toFixed(1)} ★</span>
                </div>
              </button>
              <div class="pkg-row-bottom">
                <div>
                  <span class="price-tag tabular">${formatMoney(pkg.pricePerGuest)}</span>
                  <span class="price-unit">/ person</span>
                </div>
                <button type="button" class="cta-link" data-action="open-package" data-id="${pkg.id}">
                  Inspect
                </button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

/* 7. Explore */
function renderExplore(state) {
  const categories = ['All', 'Hills', 'Haors & Coast', 'Forests', 'Heritage'];
  const { destinations, packages } = filterExploreItems(DESTINATIONS, PACKAGES, state.exploreFilters);

  return `
    <section class="screen-view screen-pad" aria-label="Explore Destinations">
      <div class="top-nav-row" style="margin-bottom:12px;">
        <h2 class="auth-title" style="font-size:22px; margin:0;">Explore Bangladesh</h2>
        <span class="meta-line tabular">${destinations.length + packages.length} results</span>
      </div>

      <div class="explore-search-box">
        <span class="explore-search-icon">${ICONS.search}</span>
        <input
          type="search"
          id="explore-search-input"
          class="explore-search-input"
          placeholder="Search district, haor, hill, or fort..."
          value="${escapeHtml(state.exploreFilters.query)}"
          aria-label="Search Bangladesh destinations and packages"
        />
        ${
          state.exploreFilters.query
            ? `<button type="button" class="explore-clear-btn" data-action="clear-explore-query" aria-label="Clear search">✕</button>`
            : ''
        }
      </div>

      <div class="filter-row" role="tablist" aria-label="Explore categories">
        ${categories
          .map(
            (cat) => `
          <button
            type="button"
            class="filter-tab-btn ${state.exploreFilters.category === cat ? 'is-active' : ''}"
            data-action="set-explore-category"
            data-category="${cat}"
          >
            ${cat}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="glass-card filter-controls-bar">
        <label class="budget-label tabular" for="explore-budget-range">
          Max ${formatMoney(state.exploreFilters.maxPrice)}
        </label>
        <input
          id="explore-budget-range"
          type="range"
          min="3500"
          max="15000"
          step="500"
          value="${state.exploreFilters.maxPrice}"
          class="budget-range"
        />
        <button
          type="button"
          class="filter-tab-btn ${state.exploreFilters.minRating >= 4.9 ? 'is-active' : ''}"
          style="min-height:32px; padding:4px 10px; font-size:12px;"
          data-action="toggle-top-rated"
        >
          4.9+ ★
        </button>
      </div>

      ${
        destinations.length === 0 && packages.length === 0
          ? `
        <div class="glass-card empty-state">
          <h3 class="empty-state-title">No matching places</h3>
          <p class="empty-state-desc">Try raising your BDT budget slider or resetting your filters.</p>
          <button type="button" class="cta-primary" data-action="reset-explore-filters">Reset Filters</button>
        </div>
      `
          : `
        ${
          destinations.length > 0
            ? `
          <div class="section-head" style="margin-top:8px;">
            <h3 class="section-title">Bangladesh Destinations</h3>
          </div>
          ${destinations
            .map((dest) => {
              const liked = state.wishlist.includes(dest.id);
              return `
              <article class="explore-grid-card tilt-card">
                <div class="explore-grid-media">
                  <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" referrerpolicy="no-referrer" />
                  <div class="card-scrim"></div>
                  <button
                    type="button"
                    class="card-heart-btn ${liked ? 'is-liked' : ''}"
                    data-action="toggle-wishlist"
                    data-id="${dest.id}"
                    aria-label="Toggle wishlist for ${escapeHtml(dest.name)}"
                  >
                    ${ICONS.heart(liked)}
                  </button>
                </div>
                <button
                  type="button"
                  class="explore-grid-body"
                  style="width:100%; text-align:left;"
                  data-action="open-destination"
                  data-id="${dest.id}"
                >
                  <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
                    <h4 class="pkg-row-title" style="font-size:15.5px;">${escapeHtml(dest.name)}</h4>
                    <span class="price-tag tabular">${formatMoney(dest.startingPrice)}</span>
                  </div>
                  <div class="meta-line" style="margin-bottom:6px;">
                    <span>${escapeHtml(dest.district)}</span>
                    <span class="meta-sep">·</span>
                    <span>${escapeHtml(dest.category)}</span>
                    <span class="meta-sep">·</span>
                    <span class="tabular">${dest.rating.toFixed(1)} ★ (${dest.reviews})</span>
                  </div>
                  <p class="itinerary-detail">${escapeHtml(dest.tagline)}</p>
                </button>
              </article>
            `;
            })
            .join('')}
        `
            : ''
        }

        ${
          packages.length > 0
            ? `
          <div class="section-head">
            <h3 class="section-title">Matching Packages</h3>
          </div>
          ${packages
            .map(
              (pkg) => `
            <div class="glass-card pkg-row-card">
              <div class="pkg-row-thumb">
                <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
              </div>
              <div class="pkg-row-info">
                <button type="button" style="text-align:left;" data-action="open-package" data-id="${pkg.id}">
                  <h4 class="pkg-row-title">${escapeHtml(pkg.title)}</h4>
                  <div class="meta-line">
                    <span>${pkg.durationDays} Days</span>
                    <span class="meta-sep">·</span>
                    <span class="tabular">${pkg.rating.toFixed(1)} ★</span>
                  </div>
                </button>
                <div class="pkg-row-bottom">
                  <span class="price-tag tabular">${formatMoney(pkg.pricePerGuest)}</span>
                  <button type="button" class="cta-link" data-action="open-package" data-id="${pkg.id}">Details</button>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        `
            : ''
        }
      `
      }
    </section>
  `;
}

/* 8. Destination Details */
function renderDestinationDetails(state) {
  const dest = DESTINATIONS.find((d) => d.id === state.selectedDestinationId) || DESTINATIONS[0];
  const liked = state.wishlist.includes(dest.id);

  return `
    <section class="screen-view detail-screen" aria-label="Destination Details">
      <div class="detail-hero">
        <img
          src="${escapeHtml(dest.image)}"
          alt="${escapeHtml(dest.name)}"
          class="hero-parallax-img"
          id="hero-parallax-img"
          referrerpolicy="no-referrer"
        />
        <div class="detail-hero-scrim"></div>
        <div class="detail-floating-nav">
          <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
            ${ICONS.back}
          </button>
          <button
            type="button"
            class="icon-circle-btn ${liked ? 'is-liked' : ''}"
            data-action="toggle-wishlist"
            data-id="${dest.id}"
            aria-label="Save destination to wishlist"
          >
            ${ICONS.heart(liked)}
          </button>
        </div>
        <div class="detail-hero-caption">
          <h2 class="detail-title">${escapeHtml(dest.name)}</h2>
          <div class="meta-line">
            <span>${escapeHtml(dest.district)}, ${escapeHtml(dest.division)} Division</span>
            <span class="meta-sep">·</span>
            <span class="tabular">${dest.rating.toFixed(1)} ★ (${dest.reviews} reviews)</span>
          </div>
        </div>
      </div>

      <div class="screen-pad" style="padding-bottom:10px;">
        <div class="glass-card stats-strip">
          <div class="stat-cell">
            <div class="stat-label">Best Season</div>
            <div class="stat-val">${escapeHtml(dest.bestSeason)}</div>
          </div>
          <div class="stat-cell">
            <div class="stat-label">Climate</div>
            <div class="stat-val">${escapeHtml(dest.climate)}</div>
          </div>
          <div class="stat-cell">
            <div class="stat-label">Local Dialect</div>
            <div class="stat-val">${escapeHtml(dest.language)}</div>
          </div>
        </div>

        <div class="section-head" style="margin-top:4px;">
          <h3 class="section-title">Overview</h3>
        </div>
        <p class="itinerary-detail" style="font-size:14px;">${escapeHtml(dest.overview)}</p>

        <div class="section-head">
          <h3 class="section-title">Local Highlights</h3>
        </div>
        <ul class="highlight-list">
          ${dest.highlights
            .map(
              (hl) => `
            <li class="highlight-item">
              <span class="highlight-check" aria-hidden="true">${ICONS.check}</span>
              <span>${escapeHtml(hl)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>

      <div class="sticky-bottom-cta">
        <div class="sticky-price-col">
          <div class="sticky-price-label">Packages from</div>
          <div class="sticky-price-value tabular">${formatMoney(dest.startingPrice)}</div>
        </div>
        <button
          type="button"
          class="cta-primary"
          data-action="view-dest-packages"
          data-dest-id="${dest.id}"
        >
          View Packages
        </button>
      </div>
    </section>
  `;
}

/* 9. Travel Packages */
function renderTravelPackages(state) {
  const filterDest = state.packagesDestFilter
    ? DESTINATIONS.find((d) => d.id === state.packagesDestFilter)
    : null;
  const matched = filterDest
    ? PACKAGES.filter((p) => p.destinationId === filterDest.id || p.category === filterDest.category)
    : PACKAGES;
  const list = sortPackages(matched.length ? matched : PACKAGES, state.packagesSort);

  return `
    <section class="screen-view screen-pad" aria-label="Travel Packages">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <h2 class="screen-header-title">${filterDest ? `${escapeHtml(filterDest.division)} Packages` : 'All Bangladesh Packages'}</h2>
        ${
          filterDest
            ? `<button type="button" class="cta-link" data-action="clear-packages-filter">Show All</button>`
            : `<span style="width:44px"></span>`
        }
      </div>

      <div class="filter-row" style="margin-bottom:14px;" role="tablist" aria-label="Sort travel packages">
        ${[
          { id: 'recommended', label: 'Recommended' },
          { id: 'price-asc', label: 'Price: Low' },
          { id: 'price-desc', label: 'Price: High' },
          { id: 'rating', label: 'Top Rated' },
        ]
          .map(
            (opt) => `
          <button
            type="button"
            class="filter-tab-btn ${state.packagesSort === opt.id ? 'is-active' : ''}"
            data-action="set-packages-sort"
            data-sort="${opt.id}"
          >
            ${opt.label}
          </button>
        `
          )
          .join('')}
      </div>

      ${list
        .map((pkg, idx) => {
          const liked = state.wishlist.includes(pkg.id);
          return `
          <article class="explore-grid-card tilt-card stagger-item" style="animation-delay:${idx * 55}ms">
            <div class="explore-grid-media">
              <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
              <div class="card-scrim"></div>
              <button
                type="button"
                class="card-heart-btn ${liked ? 'is-liked' : ''}"
                data-action="toggle-wishlist"
                data-id="${pkg.id}"
                aria-label="Toggle wishlist for ${escapeHtml(pkg.title)}"
              >
                ${ICONS.heart(liked)}
              </button>
            </div>
            <div class="explore-grid-body">
              <h3 class="pkg-row-title" style="font-size:16px;">${escapeHtml(pkg.title)}</h3>
              <div class="meta-line" style="margin-bottom:10px;">
                <span>${escapeHtml(pkg.location)}</span>
                <span class="meta-sep">·</span>
                <span>${pkg.durationDays} Days / ${pkg.nights} Nights</span>
                <span class="meta-sep">·</span>
                <span class="tabular">${pkg.rating.toFixed(1)} ★</span>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
                <div>
                  <span class="price-tag tabular" style="font-size:17px;">${formatMoney(pkg.pricePerGuest)}</span>
                  <span class="price-unit">/ person</span>
                </div>
                <button
                  type="button"
                  class="cta-primary"
                  style="width:auto; min-height:42px; padding:9px 16px;"
                  data-action="open-package"
                  data-id="${pkg.id}"
                >
                  View Package
                </button>
              </div>
            </div>
          </article>
        `;
        })
        .join('')}
    </section>
  `;
}

/* 10. Package Details */
function renderPackageDetails(state) {
  const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
  const liked = state.wishlist.includes(pkg.id);
  const activeSlide = pkg.gallery[state.packageGalleryIndex] || pkg.gallery[0];

  return `
    <section class="screen-view detail-screen" aria-label="Package Details">
      <div class="detail-hero">
        <img
          src="${escapeHtml(activeSlide.image)}"
          alt="${escapeHtml(activeSlide.caption)}"
          class="hero-parallax-img"
          id="hero-parallax-img"
          style="object-position:${escapeHtml(activeSlide.pos || '50% 50%')};"
          referrerpolicy="no-referrer"
        />
        <div class="detail-hero-scrim"></div>
        <div class="detail-floating-nav">
          <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
            ${ICONS.back}
          </button>
          <button
            type="button"
            class="icon-circle-btn ${liked ? 'is-liked' : ''}"
            data-action="toggle-wishlist"
            data-id="${pkg.id}"
            aria-label="Save package to wishlist"
          >
            ${ICONS.heart(liked)}
          </button>
        </div>
        <div class="detail-hero-caption">
          <h2 class="detail-title" style="font-size:21px;">${escapeHtml(pkg.title)}</h2>
          <div class="meta-line">
            <span>${escapeHtml(pkg.location)}</span>
            <span class="meta-sep">·</span>
            <span>${pkg.durationDays} Days</span>
            <span class="meta-sep">·</span>
            <span class="tabular">${pkg.rating.toFixed(1)} ★ (${pkg.reviews})</span>
          </div>
        </div>
      </div>

      <div class="screen-pad" style="padding-bottom:10px;">
        <div class="gallery-strip" role="group" aria-label="Package photo gallery">
          ${pkg.gallery
            .map(
              (item, idx) => `
            <button
              type="button"
              class="gallery-thumb-btn ${idx === state.packageGalleryIndex ? 'is-active' : ''}"
              data-action="set-pkg-gallery"
              data-index="${idx}"
              aria-label="View gallery photo: ${escapeHtml(item.caption)}"
            >
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.caption)}"
                style="object-position:${escapeHtml(item.pos || '50% 50%')};"
                referrerpolicy="no-referrer"
              />
            </button>
          `
            )
            .join('')}
        </div>

        <div class="section-head" style="margin-top:4px;">
          <h3 class="section-title">What’s Included</h3>
        </div>
        <div class="glass-card" style="padding:14px;">
          <ul class="highlight-list">
            ${pkg.inclusions
              .map(
                (inc) => `
              <li class="highlight-item">
                <span class="highlight-check" aria-hidden="true">${ICONS.check}</span>
                <span>${escapeHtml(inc)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="section-head">
          <h3 class="section-title">Day-by-Day Itinerary</h3>
        </div>
        <div>
          ${pkg.itinerary
            .map(
              (step) => `
            <div class="glass-card itinerary-item">
              <div class="itinerary-day">${escapeHtml(step.day)}</div>
              <h4 class="itinerary-title">${escapeHtml(step.title)}</h4>
              <p class="itinerary-detail">${escapeHtml(step.detail)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="sticky-bottom-cta">
        <div class="sticky-price-col">
          <div class="sticky-price-label">Per person</div>
          <div class="sticky-price-value tabular">${formatMoney(pkg.pricePerGuest)}</div>
        </div>
        <button type="button" class="cta-primary" data-action="start-booking" data-id="${pkg.id}">
          Book This Package
        </button>
      </div>
    </section>
  `;
}

/* 11. Booking Information */
function renderBookingInfo(state) {
  const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
  const info = state.bookingInfo;
  const totals = calculateBookingTotals({
    pricePerGuest: pkg.pricePerGuest,
    guests: info.guests,
    roomTier: info.roomTier,
    insuranceSelected: info.insuranceSelected,
    transferSelected: info.transferSelected,
    promoCode: state.promoCode,
  });

  return `
    <section class="screen-view screen-pad" aria-label="Booking Information">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <h2 class="screen-header-title">Booking Information</h2>
        <span style="width:44px"></span>
      </div>

      <div class="glass-card pkg-row-card" style="margin-bottom:16px;">
        <div class="pkg-row-thumb" style="width:68px; height:68px;">
          <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
        </div>
        <div class="pkg-row-info">
          <h3 class="pkg-row-title">${escapeHtml(pkg.title)}</h3>
          <div class="meta-line">
            <span>${pkg.durationDays} Days</span>
            <span class="meta-sep">·</span>
            <span class="tabular">${formatMoney(pkg.pricePerGuest)} / person</span>
          </div>
        </div>
      </div>

      <form id="booking-info-form" novalidate>
        <div class="glass-card" style="padding:16px; margin-bottom:14px;">
          <div class="field-group">
            <label class="field-label" for="book-name">Lead Traveller Full Name</label>
            <input class="field-input" id="book-name" type="text" value="${escapeHtml(info.fullName)}" required />
            ${state.ui.bookingErrors?.fullName ? `<p class="field-error">${escapeHtml(state.ui.bookingErrors.fullName)}</p>` : ''}
          </div>

          <div class="field-group">
            <label class="field-label" for="book-email">Confirmation Email</label>
            <input class="field-input" id="book-email" type="email" value="${escapeHtml(info.email)}" required />
            ${state.ui.bookingErrors?.email ? `<p class="field-error">${escapeHtml(state.ui.bookingErrors.email)}</p>` : ''}
          </div>

          <div class="form-grid-2">
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label" for="book-date">Departure Date</label>
              <input class="field-input tabular" id="book-date" type="date" value="${escapeHtml(info.checkInDate)}" required />
            </div>
            <div class="field-group" style="margin-bottom:0;">
              <span class="field-label">Travellers</span>
              <div class="stepper-control" style="justify-content:space-between;">
                <button type="button" class="stepper-btn" data-action="dec-guests" aria-label="Decrease travellers">−</button>
                <span class="tabular" id="guests-count-val" style="font-weight:700;">${info.guests}</span>
                <button type="button" class="stepper-btn" data-action="inc-guests" aria-label="Increase travellers">+</button>
              </div>
            </div>
          </div>
        </div>

        <div class="glass-card" style="padding:16px; margin-bottom:14px;">
          <div class="field-group">
            <label class="field-label" for="book-room">Stay & Cabin Tier</label>
            <select class="field-select" id="book-room">
              <option value="garden" ${info.roomTier === 'garden' ? 'selected' : ''}>Standard Eco-Cottage (Included)</option>
              <option value="scenic" ${info.roomTier === 'scenic' ? 'selected' : ''}>Panoramic Valley / Deck (+৳900)</option>
              <option value="pool-villa" ${info.roomTier === 'pool-villa' ? 'selected' : ''}>Private Suite / VIP Cabin (+৳2,400)</option>
            </select>
          </div>

          <label class="glass-card addon-row" style="cursor:pointer;">
            <div>
              <div style="font-size:13.5px; font-weight:600;">Weather & Trip Protection</div>
              <div style="font-size:12px; color:var(--text-muted);">Flexible reschedule for weather · +৳650</div>
            </div>
            <input type="checkbox" class="addon-check" id="addon-insurance" ${info.insuranceSelected ? 'checked' : ''} />
          </label>

          <label class="glass-card addon-row" style="cursor:pointer; margin-bottom:12px;">
            <div>
              <div style="font-size:13.5px; font-weight:600;">Dhaka Doorstep Pickup</div>
              <div style="font-size:12px; color:var(--text-muted);">Private sedan pickup in Dhaka · +৳1,200</div>
            </div>
            <input type="checkbox" class="addon-check" id="addon-transfer" ${info.transferSelected ? 'checked' : ''} />
          </label>

          <div class="field-group" style="margin-bottom:0;">
            <label class="field-label" for="book-notes">Special Requests (Optional)</label>
            <textarea
              class="field-textarea"
              id="book-notes"
              placeholder="Pickup point (Uttara/Dhanmondi/Banani), meal preference..."
            >${escapeHtml(info.notes)}</textarea>
          </div>
        </div>

        <button type="submit" class="cta-primary tabular">
          Continue to Summary · ${formatMoney(totals.total)}
        </button>
      </form>
    </section>
  `;
}

/* 12. Booking Summary */
function renderBookingSummary(state) {
  const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
  const info = state.bookingInfo;
  const totals = calculateBookingTotals({
    pricePerGuest: pkg.pricePerGuest,
    guests: info.guests,
    roomTier: info.roomTier,
    insuranceSelected: info.insuranceSelected,
    transferSelected: info.transferSelected,
    promoCode: state.promoCode,
  });

  const roomLabel =
    info.roomTier === 'pool-villa'
      ? 'Private Suite / VIP Cabin'
      : info.roomTier === 'scenic'
      ? 'Panoramic Valley / Deck'
      : 'Standard Eco-Cottage';

  return `
    <section class="screen-view screen-pad" aria-label="Booking Summary">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <h2 class="screen-header-title">Booking Summary</h2>
        <span style="width:44px"></span>
      </div>

      <div class="glass-card pkg-row-card" style="margin-bottom:14px;">
        <div class="pkg-row-thumb">
          <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
        </div>
        <div class="pkg-row-info">
          <h3 class="pkg-row-title">${escapeHtml(pkg.title)}</h3>
          <div class="meta-line">
            <span class="tabular">Departs: ${escapeHtml(info.checkInDate)}</span>
            <span class="meta-sep">·</span>
            <span class="tabular">${totals.guests} Travellers</span>
          </div>
          <div style="font-size:12.5px; color:var(--accent-emerald); margin-top:4px;">
            ${escapeHtml(roomLabel)} · ${escapeHtml(info.fullName)}
          </div>
        </div>
      </div>

      <div class="glass-card" style="padding:16px; margin-bottom:14px;">
        <h3 class="section-title" style="margin-bottom:10px;">Price Breakdown (BDT)</h3>
        <div class="summary-row">
          <span>Package (${totals.guests} × ${formatMoney(pkg.pricePerGuest)})</span>
          <span class="tabular">${formatMoney(totals.baseSubtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Cabin tier (${escapeHtml(roomLabel)})</span>
          <span class="tabular">${totals.roomUpgrade > 0 ? formatMoney(totals.roomUpgrade) : 'Included'}</span>
        </div>
        ${
          totals.insuranceFee > 0
            ? `<div class="summary-row"><span>Weather & Trip Protection</span><span class="tabular">${formatMoney(totals.insuranceFee)}</span></div>`
            : ''
        }
        ${
          totals.transferFee > 0
            ? `<div class="summary-row"><span>Dhaka Doorstep Pickup</span><span class="tabular">${formatMoney(totals.transferFee)}</span></div>`
            : ''
        }
        ${
          totals.promoApplied
            ? `<div class="summary-row" style="color:var(--accent-emerald);"><span>Promo (${escapeHtml(state.promoCode.toUpperCase())})</span><span class="tabular">−${formatMoney(totals.discountAmount)}</span></div>`
            : ''
        }
        <div class="summary-row">
          <span>Local VAT & permit fee (5%)</span>
          <span class="tabular">${formatMoney(totals.taxesAndFees)}</span>
        </div>

        <div class="summary-divider"></div>

        <div class="summary-total-row">
          <span>Total Payable</span>
          <span class="tabular" id="summary-total-amount">${formatMoney(totals.total)}</span>
        </div>
      </div>

      <form class="promo-inline" id="promo-form">
        <input
          type="text"
          id="promo-code-input"
          class="field-input"
          placeholder="Promo code (try BANGLA10)"
          value="${escapeHtml(state.promoCode)}"
          aria-label="Promo code"
        />
        <button type="submit" class="promo-apply-btn">Apply</button>
      </form>

      <p style="font-size:12px; color:var(--text-muted); margin:0 0 16px;">
        Free reschedule up to 10 days before departure. Hill-tract & boat permits included.
      </p>

      <button type="button" class="cta-primary" data-nav="payment">
        Proceed to Payment
      </button>
    </section>
  `;
}

/* 13. Payment */
function renderPayment(state) {
  const pkg = PACKAGES.find((p) => p.id === state.selectedPackageId) || PACKAGES[0];
  const info = state.bookingInfo;
  const totals = calculateBookingTotals({
    pricePerGuest: pkg.pricePerGuest,
    guests: info.guests,
    roomTier: info.roomTier,
    insuranceSelected: info.insuranceSelected,
    transferSelected: info.transferSelected,
    promoCode: state.promoCode,
  });

  const pay = state.payment;
  const formattedCard = formatCardNumber(pay.cardNumber) || '4242 •••• •••• 4242';
  const brand = detectCardBrand(pay.cardNumber);

  return `
    <section class="screen-view screen-pad" aria-label="Payment">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <h2 class="screen-header-title">Payment</h2>
        <span style="width:44px"></span>
      </div>

      <div class="method-grid" role="tablist" aria-label="Payment method">
        ${[
          { id: 'card', label: 'Card' },
          { id: 'bkash', label: 'bKash' },
          { id: 'nagad', label: 'Nagad' },
        ]
          .map(
            (m) => `
          <button
            type="button"
            class="method-btn ${pay.method === m.id ? 'is-active' : ''}"
            data-action="set-pay-method"
            data-method="${m.id}"
          >
            ${m.label}
          </button>
        `
          )
          .join('')}
      </div>

      ${
        pay.method === 'card'
          ? `
        <div class="payment-card-visual tilt-card">
          <div class="card-visual-top">
            <span>HIDDEN BANGLADESH PAY</span>
            <span id="card-brand-label">${brand}</span>
          </div>
          <div class="card-visual-num tabular" id="card-visual-num">${escapeHtml(formattedCard)}</div>
          <div class="card-visual-bottom">
            <div>
              <div style="font-size:10px; color:var(--text-muted);">CARDHOLDER</div>
              <div id="card-visual-holder" style="color:#fff; font-weight:600;">${escapeHtml(pay.cardHolder || info.fullName).toUpperCase()}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:10px; color:var(--text-muted);">EXPIRES</div>
              <div id="card-visual-exp" class="tabular" style="color:#fff; font-weight:600;">${escapeHtml(pay.expiry || '08/29')}</div>
            </div>
          </div>
        </div>
      `
          : `
        <div class="glass-card" style="padding:18px; margin-bottom:16px; text-align:center;">
          <div style="font-family:var(--font-display); font-size:16px; font-weight:700; margin-bottom:6px;">
            ${pay.method === 'bkash' ? 'bKash Merchant Checkout Ready' : 'Nagad Express Wallet Ready'}
          </div>
          <p style="margin:0; font-size:13px; color:var(--text-secondary);">
            Account: ${escapeHtml(state.user.phone)} · Simulated instant confirmation.
          </p>
        </div>
      `
      }

      <form class="glass-card" style="padding:16px; margin-bottom:14px;" id="payment-form" novalidate>
        ${
          pay.method === 'card'
            ? `
          <div class="field-group">
            <label class="field-label" for="pay-holder">Cardholder Name</label>
            <input class="field-input" id="pay-holder" type="text" value="${escapeHtml(pay.cardHolder)}" required />
            ${state.ui.paymentErrors?.cardHolder ? `<p class="field-error">${escapeHtml(state.ui.paymentErrors.cardHolder)}</p>` : ''}
          </div>
          <div class="field-group">
            <label class="field-label" for="pay-number">Card Number (Prototype)</label>
            <input
              class="field-input tabular"
              id="pay-number"
              type="text"
              inputmode="numeric"
              maxlength="19"
              value="${escapeHtml(formatCardNumber(pay.cardNumber))}"
              required
            />
            ${state.ui.paymentErrors?.cardNumber ? `<p class="field-error">${escapeHtml(state.ui.paymentErrors.cardNumber)}</p>` : ''}
          </div>
          <div class="form-grid-2">
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label" for="pay-expiry">Expiry (MM/YY)</label>
              <input class="field-input tabular" id="pay-expiry" type="text" maxlength="5" value="${escapeHtml(pay.expiry)}" required />
              ${state.ui.paymentErrors?.expiry ? `<p class="field-error">${escapeHtml(state.ui.paymentErrors.expiry)}</p>` : ''}
            </div>
            <div class="field-group" style="margin-bottom:0;">
              <label class="field-label" for="pay-cvv">CVV</label>
              <input class="field-input tabular" id="pay-cvv" type="password" maxlength="4" value="${escapeHtml(pay.cvv)}" required />
              ${state.ui.paymentErrors?.cvv ? `<p class="field-error">${escapeHtml(state.ui.paymentErrors.cvv)}</p>` : ''}
            </div>
          </div>
        `
            : ''
        }

        <p style="font-size:12px; color:var(--text-muted); margin:${pay.method === 'card' ? '14px' : '0'} 0 14px;">
          Prototype preview only — no real payment or BDT deduction occurs.
        </p>

        <button type="submit" class="cta-primary tabular">
          Pay & Confirm · ${formatMoney(totals.total)}
        </button>
      </form>
    </section>
  `;
}

/* 14. Booking Confirmation */
function renderBookingConfirmation(state) {
  const booking = state.lastBooking || {
    title: PACKAGES[0].title,
    location: PACKAGES[0].location,
    dates: state.bookingInfo.checkInDate,
    guests: state.bookingInfo.guests,
    totalPaid: 16816,
    bookingRef: 'HBD-849201',
  };

  return `
    <section class="screen-view confirm-screen" aria-label="Booking Confirmation">
      <div class="check-anim-wrap" aria-hidden="true">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path class="check-path" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 class="auth-title">Booking Confirmed</h2>
      <p class="auth-sub" style="max-width:290px;">
        Your Hidden Bangladesh itinerary & permit pass have been sent to ${escapeHtml(state.bookingInfo.email)}.
      </p>

      <div class="booking-ref-box tabular">
        Ref · ${escapeHtml(booking.bookingRef)}
      </div>

      <div class="glass-card" style="width:100%; padding:16px; text-align:left; margin-bottom:20px;">
        <div class="summary-row">
          <span>Package</span>
          <strong style="color:var(--text-primary); text-align:right;">${escapeHtml(booking.title)}</strong>
        </div>
        <div class="summary-row">
          <span>Location</span>
          <span>${escapeHtml(booking.location)}</span>
        </div>
        <div class="summary-row">
          <span>Departure</span>
          <span class="tabular">${escapeHtml(booking.dates)}</span>
        </div>
        <div class="summary-row">
          <span>Travellers</span>
          <span class="tabular">${booking.guests} Persons</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-total-row" style="font-size:16px;">
          <span>Total Paid</span>
          <span class="tabular" style="color:var(--accent-gold);">${formatMoney(booking.totalPaid)}</span>
        </div>
      </div>

      <div style="width:100%; display:flex; flex-direction:column; gap:10px; margin-top:auto;">
        <button type="button" class="cta-primary" data-nav="my-trips">View My Trips</button>
        <button type="button" class="cta-secondary" data-nav="home">Back to Home</button>
      </div>
    </section>
  `;
}

/* 15. My Trips */
function renderMyTrips(state) {
  const filteredTrips = state.trips.filter((t) => t.status === state.tripsTab);

  return `
    <section class="screen-view screen-pad" aria-label="My Trips">
      <div class="top-nav-row" style="margin-bottom:14px;">
        <h2 class="auth-title" style="font-size:22px; margin:0;">My Trips</h2>
        <span class="meta-line tabular">${state.trips.length} total</span>
      </div>

      <div class="segmented-bar" role="tablist" aria-label="Trip status tabs" style="margin-bottom:16px;">
        <button
          type="button"
          role="tab"
          aria-selected="${state.tripsTab === 'upcoming'}"
          class="segmented-btn ${state.tripsTab === 'upcoming' ? 'is-active' : ''}"
          data-action="set-trips-tab"
          data-tab="upcoming"
        >
          Upcoming (${state.trips.filter((t) => t.status === 'upcoming').length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="${state.tripsTab === 'past'}"
          class="segmented-btn ${state.tripsTab === 'past' ? 'is-active' : ''}"
          data-action="set-trips-tab"
          data-tab="past"
        >
          Past (${state.trips.filter((t) => t.status === 'past').length})
        </button>
      </div>

      ${
        filteredTrips.length === 0
          ? `
        <div class="glass-card empty-state">
          <h3 class="empty-state-title">No ${state.tripsTab} trips</h3>
          <p class="empty-state-desc">Explore hidden hills, haors, and islands across Bangladesh.</p>
          <button type="button" class="cta-primary" data-nav="explore">Explore Bangladesh</button>
        </div>
      `
          : filteredTrips
              .map(
                (trip) => `
          <article class="explore-grid-card tilt-card">
            <div class="explore-grid-media" style="height:136px;">
              <img src="${escapeHtml(trip.image)}" alt="${escapeHtml(trip.title)}" referrerpolicy="no-referrer" />
              <div class="card-scrim"></div>
            </div>
            <div class="explore-grid-body">
              <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
                <h3 class="pkg-row-title" style="font-size:15.5px;">${escapeHtml(trip.title)}</h3>
                <span class="tabular" style="font-family:var(--font-mono); font-size:11.5px; color:var(--accent-emerald); white-space:nowrap; flex-shrink:0;">
                  ${escapeHtml(trip.bookingRef)}
                </span>
              </div>
              <div class="meta-line" style="margin-bottom:10px;">
                <span>${escapeHtml(trip.location)}</span>
                <span class="meta-sep">·</span>
                <span class="tabular">${escapeHtml(trip.dates)}</span>
                <span class="meta-sep">·</span>
                <span class="tabular">${trip.guests} Persons</span>
              </div>
              <div style="display:flex; gap:8px;">
                <button
                  type="button"
                  class="cta-secondary"
                  style="min-height:40px; font-size:13px;"
                  data-action="open-package"
                  data-id="${escapeHtml(trip.packageId)}"
                >
                  View Itinerary
                </button>
                <button
                  type="button"
                  class="cta-secondary"
                  style="min-height:40px; font-size:13px;"
                  data-action="download-pass"
                  data-ref="${escapeHtml(trip.bookingRef)}"
                >
                  Trip Pass
                </button>
              </div>
            </div>
          </article>
        `
              )
              .join('')
      }
    </section>
  `;
}

/* 16. Wishlist */
function renderWishlist(state) {
  const savedDestinations = DESTINATIONS.filter((d) => state.wishlist.includes(d.id));
  const savedPackages = PACKAGES.filter((p) => state.wishlist.includes(p.id));
  const totalSaved = savedDestinations.length + savedPackages.length;

  return `
    <section class="screen-view screen-pad" aria-label="Wishlist">
      <div class="top-nav-row" style="margin-bottom:14px;">
        <h2 class="auth-title" style="font-size:22px; margin:0;">Wishlist</h2>
        <span class="meta-line tabular">${totalSaved} saved</span>
      </div>

      ${
        totalSaved === 0
          ? `
        <div class="glass-card empty-state">
          <h3 class="empty-state-title">Your wishlist is empty</h3>
          <p class="empty-state-desc">Tap the heart icon on any Bangladesh destination or package to save it here.</p>
          <button type="button" class="cta-primary" data-nav="explore">Discover Bangladesh</button>
        </div>
      `
          : `
        ${savedDestinations
          .map(
            (dest) => `
          <div class="glass-card pkg-row-card">
            <div class="pkg-row-thumb">
              <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" referrerpolicy="no-referrer" />
            </div>
            <div class="pkg-row-info">
              <button type="button" style="text-align:left;" data-action="open-destination" data-id="${dest.id}">
                <h3 class="pkg-row-title">${escapeHtml(dest.name)}</h3>
                <div class="meta-line">
                  <span>${escapeHtml(dest.district)}</span>
                  <span class="meta-sep">·</span>
                  <span class="tabular">${dest.rating.toFixed(1)} ★</span>
                </div>
              </button>
              <div class="pkg-row-bottom">
                <span class="price-tag tabular">From ${formatMoney(dest.startingPrice)}</span>
                <button
                  type="button"
                  class="cta-link"
                  style="color:var(--accent-orange);"
                  data-action="toggle-wishlist"
                  data-id="${dest.id}"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}

        ${savedPackages
          .map(
            (pkg) => `
          <div class="glass-card pkg-row-card">
            <div class="pkg-row-thumb">
              <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)}" referrerpolicy="no-referrer" />
            </div>
            <div class="pkg-row-info">
              <button type="button" style="text-align:left;" data-action="open-package" data-id="${pkg.id}">
                <h3 class="pkg-row-title">${escapeHtml(pkg.title)}</h3>
                <div class="meta-line">
                  <span>${pkg.durationDays} Days</span>
                  <span class="meta-sep">·</span>
                  <span class="tabular">${pkg.rating.toFixed(1)} ★</span>
                </div>
              </button>
              <div class="pkg-row-bottom">
                <span class="price-tag tabular">${formatMoney(pkg.pricePerGuest)}</span>
                <button
                  type="button"
                  class="cta-link"
                  style="color:var(--accent-orange);"
                  data-action="toggle-wishlist"
                  data-id="${pkg.id}"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      `
      }
    </section>
  `;
}

/* 17. Profile & Settings */
function renderProfile(state) {
  const s = state.settings;
  return `
    <section class="screen-view screen-pad" aria-label="Profile and Settings">
      <div class="top-nav-row" style="margin-bottom:14px;">
        <h2 class="auth-title" style="font-size:22px; margin:0;">Profile</h2>
        <span style="font-size:12.5px; font-weight:600; color:var(--accent-gold);">Bangla Explorer</span>
      </div>

      <div class="glass-card profile-hero">
        <div class="profile-avatar">${escapeHtml(getInitials(state.user.name))}</div>
        <div style="min-width:0;">
          <h3 class="pkg-row-title" style="font-size:17px;">${escapeHtml(state.user.name)}</h3>
          <div style="font-size:13px; color:var(--text-secondary); overflow:hidden; text-overflow:ellipsis;">
            ${escapeHtml(state.user.email)}
          </div>
          <div class="meta-line tabular" style="margin-top:4px;">
            <span>${state.trips.length} Trips</span>
            <span class="meta-sep">·</span>
            <span>${state.wishlist.length} Saved</span>
            <span class="meta-sep">·</span>
            <span>BDT (৳)</span>
          </div>
        </div>
      </div>

      <div class="section-head" style="margin-top:8px;">
        <h3 class="section-title">Preferences</h3>
      </div>

      <div class="glass-card" style="margin-bottom:14px;">
        ${[
          { key: 'notifications', label: 'Departure & Permit Alerts', desc: 'Sajek, Bandarban & boat updates' },
          { key: 'priceAlerts', label: 'Seasonal Fare Drops', desc: 'Haor & island off-peak alerts' },
          { key: 'motion3d', label: '3D Card Tilt & Parallax', desc: 'Interactive depth effects' },
        ]
          .map(
            (row) => `
          <div class="setting-row">
            <div>
              <div style="font-size:14px; font-weight:600;">${row.label}</div>
              <div style="font-size:12px; color:var(--text-muted);">${row.desc}</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="${Boolean(s[row.key])}"
              aria-label="${row.label}"
              class="toggle-switch"
              data-action="toggle-setting"
              data-key="${row.key}"
            ></button>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-head" style="margin-top:8px;">
        <h3 class="section-title">Account & Support</h3>
      </div>

      <div class="glass-card">
        <button type="button" class="menu-link-row" data-nav="my-trips">
          <span>Booking History & Trip Passes</span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-link-row" data-nav="wishlist">
          <span>Saved Bangladesh Spots (${state.wishlist.length})</span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-link-row" data-nav="help-support">
          <span>Help & Support</span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-link-row" style="color:var(--accent-danger);" data-action="sign-out">
          <span>Sign Out</span>
          ${ICONS.chevronRight}
        </button>
      </div>
    </section>
  `;
}

/* 18. Help & Support */
function renderHelpSupport(state) {
  return `
    <section class="screen-view screen-pad" aria-label="Help and Support">
      <div class="top-nav-row">
        <button type="button" class="icon-circle-btn" data-action="go-back" aria-label="Go back">
          ${ICONS.back}
        </button>
        <h2 class="screen-header-title">Help & Support</h2>
        <span style="width:44px"></span>
      </div>

      <div class="glass-card" style="padding:16px; margin-bottom:16px;">
        <h3 class="section-title" style="margin-bottom:6px;">24/7 Dhaka & Regional Desk</h3>
        <p class="itinerary-detail" style="margin-bottom:12px;">
          Need help with hill-tract permits, Tanguar boat boarding, or Teknaf ferries? Connect anytime.
        </p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <button type="button" class="cta-secondary" style="min-height:42px; font-size:13px;" data-action="contact-concierge" data-channel="Live Chat">
            Live Chat
          </button>
          <button type="button" class="cta-secondary" style="min-height:42px; font-size:13px;" data-action="contact-concierge" data-channel="Dhaka Hotline">
            Dhaka Hotline
          </button>
        </div>
      </div>

      <div class="section-head" style="margin-top:6px;">
        <h3 class="section-title">Frequently Asked Questions</h3>
      </div>

      <div>
        ${FAQS.map((faq) => {
          const isOpen = state.openFaqIds.includes(faq.id);
          return `
          <div class="glass-card faq-card">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${isOpen}"
              data-action="toggle-faq"
              data-id="${faq.id}"
            >
              <span>${escapeHtml(faq.question)}</span>
              <span class="faq-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
            </button>
            ${isOpen ? `<div class="faq-answer">${escapeHtml(faq.answer)}</div>` : ''}
          </div>
        `;
        }).join('')}
      </div>

      <div class="section-head">
        <h3 class="section-title">Send a Message</h3>
      </div>

      <form class="glass-card" style="padding:16px;" id="support-form">
        <div class="field-group">
          <label class="field-label" for="support-topic">Topic</label>
          <select class="field-select" id="support-topic">
            <option>Hill-Tract Permits (Sajek / Bandarban)</option>
            <option>Haor Houseboat & Ferry Boarding</option>
            <option>bKash / Nagad / Promo Codes</option>
            <option>Group & Family Custom Package</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="support-msg">Message</label>
          <textarea class="field-textarea" id="support-msg" placeholder="How can our Bangladesh travel desk assist you?" required></textarea>
        </div>
        <button type="submit" class="cta-primary">Send Support Request</button>
      </form>
    </section>
  `;
}
