(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const DEMO_STORAGE_KEY = "orin_the_piper_demo_requests_v1";
  const THEME_STORAGE_KEY = "orin_the_piper_theme";
  let currentPhotoIndex = 0;

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function $(id) {
    return document.getElementById(id);
  }

  function cameraIconSvg() {
    return `
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
        <circle cx="12" cy="13" r="4"></circle>
      </svg>
    `;
  }

  function playIconSvg() {
    return `
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M8 5.14v14l11-7-11-7z"></path>
      </svg>
    `;
  }

  function toVideoEmbedUrl(type, url) {
    if (!url) return "";
    if (type === "youtube") {
      try {
        const parsed = new URL(url);
        if (parsed.hostname.includes("youtu.be")) {
          return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}?autoplay=1&rel=0`;
        }
        const v = parsed.searchParams.get("v");
        if (v) return `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`;
        if (parsed.pathname.includes("/embed/")) return url;
      } catch {
        return url;
      }
    }
    if (type === "vimeo") {
      try {
        const parsed = new URL(url);
        const id = parsed.pathname.split("/").filter(Boolean).pop();
        if (id && !parsed.hostname.includes("player.vimeo.com")) {
          return `https://player.vimeo.com/video/${id}?autoplay=1`;
        }
      } catch {
        return url;
      }
    }
    return url;
  }

  // ---------- Text bindings ----------
  function bindTextContent() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (key && typeof config[key] === "string") {
        el.textContent = config[key];
      }
    });
    const yearEl = $("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------- Hero Portrait ----------
  function renderHeroPhoto() {
    const frame = $("hero-frame");
    if (!frame) return;
    const hero = config.heroPhoto || {};
    if (hero.src) {
      frame.innerHTML = `<img src="${escapeHtml(hero.src)}" alt="${escapeHtml(hero.alt || config.brandName)}" />`;
    } else {
      frame.innerHTML = `
        <div class="media-placeholder media-placeholder--hero">
          <span class="placeholder-icon">${cameraIconSvg()}</span>
          <span class="placeholder-title">${escapeHtml(hero.placeholderTitle || "Portrait Coming Soon")}</span>
          <span class="placeholder-sub">${escapeHtml(hero.placeholderSub || "Coming soon")}</span>
        </div>
      `;
    }
  }

  // ---------- About Meta & Occasions ----------
  function renderAbout() {
    const metaEl = $("about-meta");
    if (metaEl && Array.isArray(config.aboutMeta)) {
      metaEl.innerHTML = config.aboutMeta
        .map(
          (item) => `
            <div class="meta-pill">
              <span class="meta-pill-label">${escapeHtml(item.label)}</span>
              <span class="meta-pill-value">${escapeHtml(item.value)}</span>
            </div>
          `
        )
        .join("");
    }

    const occEl = $("occasions-grid");
    if (occEl && Array.isArray(config.occasions)) {
      occEl.innerHTML = config.occasions
        .map(
          (occ) => `
            <article class="occasion-card">
              <h3>${escapeHtml(occ.title)}</h3>
              <p>${escapeHtml(occ.description)}</p>
            </article>
          `
        )
        .join("");
    }
  }

  // ---------- Gallery ----------
  function renderGallery() {
    const grid = $("gallery-grid");
    if (!grid || !Array.isArray(config.photos)) return;

    grid.innerHTML = config.photos
      .map((photo, index) => {
        const isPlaceholder = !photo.src;
        const inner = isPlaceholder
          ? `
            <div class="media-placeholder media-placeholder--light">
              <span class="placeholder-icon">${cameraIconSvg()}</span>
              <span class="placeholder-title">${escapeHtml(photo.caption || "Photo Coming Soon")}</span>
              <span class="placeholder-sub">${escapeHtml(photo.placeholderSub || "Coming soon")}</span>
            </div>
          `
          : `<img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt || photo.caption || "")}" loading="lazy" />`;

        return `
          <button
            type="button"
            class="gallery-item ${isPlaceholder ? "is-placeholder" : ""}"
            data-photo-index="${index}"
            aria-label="View ${escapeHtml(photo.caption || `photo ${index + 1}`)}"
          >
            ${inner}
            ${isPlaceholder ? "" : `<span class="gallery-caption-bar">${escapeHtml(photo.caption || "")}</span>`}
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-photo-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-photo-index")));
      });
    });
  }

  // ---------- Lightbox ----------
  function updateLightboxView() {
    const stage = $("lightbox-stage");
    const caption = $("lightbox-caption");
    const photo = config.photos[currentPhotoIndex];
    if (!stage || !caption || !photo) return;

    if (photo.src) {
      stage.innerHTML = `<img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt || photo.caption || "")}" />`;
    } else {
      stage.innerHTML = `
        <div class="media-placeholder media-placeholder--hero">
          <span class="placeholder-icon">${cameraIconSvg()}</span>
          <span class="placeholder-title">${escapeHtml(photo.caption || "Photo Coming Soon")}</span>
          <span class="placeholder-sub">${escapeHtml(photo.placeholderSub || "Performance photo coming soon.")}</span>
        </div>
      `;
    }
    caption.textContent = `${photo.caption || "Photo"} (${currentPhotoIndex + 1} of ${config.photos.length})`;
  }

  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxView();
    const modal = $("lightbox-modal");
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal(which) {
    const modal = $(which === "lightbox" ? "lightbox-modal" : "video-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (which === "video") {
      const stage = $("video-stage");
      if (stage) stage.innerHTML = "";
    }
  }

  function bindModals() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.getAttribute("data-close-modal")));
    });

    const prev = $("lightbox-prev");
    const next = $("lightbox-next");
    if (prev) {
      prev.addEventListener("click", () => {
        currentPhotoIndex = (currentPhotoIndex - 1 + config.photos.length) % config.photos.length;
        updateLightboxView();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        currentPhotoIndex = (currentPhotoIndex + 1) % config.photos.length;
        updateLightboxView();
      });
    }

    document.addEventListener("keydown", (e) => {
      const lb = $("lightbox-modal");
      const vm = $("video-modal");
      const lightboxOpen = Boolean(lb && !lb.hidden);
      const videoOpen = Boolean(vm && !vm.hidden);
      if (e.key === "Escape") {
        if (lightboxOpen) closeModal("lightbox");
        if (videoOpen) closeModal("video");
      } else if (lightboxOpen && e.key === "ArrowLeft") {
        currentPhotoIndex = (currentPhotoIndex - 1 + config.photos.length) % config.photos.length;
        updateLightboxView();
      } else if (lightboxOpen && e.key === "ArrowRight") {
        currentPhotoIndex = (currentPhotoIndex + 1) % config.photos.length;
        updateLightboxView();
      }
    });
  }

  // ---------- Videos ----------
  function renderVideos() {
    const grid = $("videos-grid");
    if (!grid || !Array.isArray(config.videos)) return;

    const limitAttr = grid.getAttribute("data-video-limit");
    const limit = limitAttr ? Number(limitAttr) : config.videos.length;
    const items = Number.isFinite(limit) && limit > 0 ? config.videos.slice(0, limit) : config.videos;

    grid.innerHTML = items
      .map((vid, index) => {
        const thumbContent = vid.thumbnail
          ? `<img src="${escapeHtml(vid.thumbnail)}" alt="${escapeHtml(vid.title)}" loading="lazy" />`
          : `
            <div class="media-placeholder media-placeholder--video">
              <span class="placeholder-sub">Coming Soon</span>
            </div>
          `;

        return `
          <article class="video-card">
            <button
              type="button"
              class="video-thumb-btn"
              data-video-index="${index}"
              aria-label="Play ${escapeHtml(vid.title)}"
            >
              ${thumbContent}
              <span class="play-badge">${playIconSvg()}</span>
            </button>
            <div class="video-body">
              <span class="video-meta">${escapeHtml(vid.label || "Performance")}</span>
              <h3>${escapeHtml(vid.title)}</h3>
              <p>${escapeHtml(vid.description || "")}</p>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-video-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideoModal(Number(btn.getAttribute("data-video-index")));
      });
    });
  }

  function openVideoModal(index) {
    const vid = config.videos[index];
    const modal = $("video-modal");
    const stage = $("video-stage");
    const title = $("video-modal-title");
    const desc = $("video-modal-desc");
    if (!vid || !modal || !stage) return;

    if (vid.type === "mp4" && vid.url) {
      stage.innerHTML = `
        <video controls autoplay playsinline src="${escapeHtml(vid.url)}">
          Your browser does not support video playback.
        </video>
      `;
    } else if ((vid.type === "youtube" || vid.type === "vimeo") && vid.url) {
      const embedUrl = toVideoEmbedUrl(vid.type, vid.url);
      stage.innerHTML = `
        <iframe
          src="${escapeHtml(embedUrl)}"
          title="${escapeHtml(vid.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    } else {
      stage.innerHTML = `
        <div class="media-placeholder media-placeholder--video">
          <span class="placeholder-icon">${playIconSvg()}</span>
          <span class="placeholder-title">Coming Soon</span>
          <span class="placeholder-sub">A live recording of "${escapeHtml(vid.title)}" will be available here soon.</span>
        </div>
      `;
    }

    title.textContent = vid.title || "";
    desc.textContent = vid.description || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  // ---------- Rate Estimator ----------
  function renderRates() {
    const container = $("rate-estimator");
    const calc = config.rateCalculator;
    if (!container || !calc) return;

    const travelOptions = Array.isArray(calc.travelOptions) ? calc.travelOptions : [];
    const durationOptions = Array.isArray(calc.durationOptions) ? calc.durationOptions : [];
    const breakdown = Array.isArray(calc.breakdown) ? calc.breakdown : [];
    const basePrice = Number(calc.basePrice) || 250;

    container.innerHTML = `
      <div class="estimator-card">
        <div class="estimator-controls">
          <h3 class="estimator-heading">Calculate Your Estimate</h3>
          <p class="estimator-sub">Select your estimated drive time from Monmouth, IL and how long Orin will perform.</p>

          <div class="field">
            <label for="calc-travel">Travel Time (from Monmouth, IL)</label>
            <select id="calc-travel">
              ${travelOptions
                .map((opt, idx) => `<option value="${idx}">${escapeHtml(opt.label)}</option>`)
                .join("")}
            </select>
          </div>

          <div class="field">
            <label for="calc-duration">Performance Length</label>
            <select id="calc-duration">
              ${durationOptions
                .map((opt, idx) => `<option value="${idx}">${escapeHtml(opt.label)}</option>`)
                .join("")}
            </select>
          </div>
        </div>

        <div class="estimator-result">
          <span class="estimator-label">Estimated Total</span>
          <div class="estimator-total" id="calc-total">$${basePrice}</div>
          <p class="estimator-note" id="calc-note">Includes 0–30 min travel &amp; 0–30 min performance.</p>

          <dl class="estimator-breakdown" id="calc-breakdown">
            <div><dt>Base rate</dt><dd>$${basePrice}</dd></div>
            <div><dt>Additional travel</dt><dd id="calc-travel-fee">$0</dd></div>
            <div><dt>Additional performance time</dt><dd id="calc-duration-fee">$0</dd></div>
          </dl>

          <button type="button" class="btn btn-primary btn-block" id="calc-book-btn">
            Schedule a Performance
          </button>
        </div>
      </div>

      ${
        breakdown.length
          ? `
        <div class="rate-schedule">
          <h3 class="rate-schedule-title">Rate Breakdown</h3>
          <dl class="rate-schedule-list">
            ${breakdown
              .map(
                (row) => `
                <div class="rate-schedule-row">
                  <dt>${escapeHtml(row.label)}</dt>
                  <dd>${escapeHtml(row.value)}</dd>
                </div>
              `
              )
              .join("")}
          </dl>
        </div>
      `
          : ""
      }
    `;

    const travelSelect = $("calc-travel");
    const durationSelect = $("calc-duration");
    const totalEl = $("calc-total");
    const noteEl = $("calc-note");
    const travelFeeEl = $("calc-travel-fee");
    const durationFeeEl = $("calc-duration-fee");
    const bookBtn = $("calc-book-btn");

    function updateEstimate() {
      const tOpt = travelOptions[Number(travelSelect.value)] || { extra: 0 };
      const dOpt = durationOptions[Number(durationSelect.value)] || { extra: 0 };

      if (tOpt.extra === null || dOpt.extra === null) {
        totalEl.textContent = "Custom Quote";
        noteEl.textContent = "For travel or performances over 2 hours, reach out below for an exact quote.";
        travelFeeEl.textContent = tOpt.extra === null ? "Custom" : tOpt.extra === 0 ? "$0" : `+$${tOpt.extra}`;
        durationFeeEl.textContent = dOpt.extra === null ? "Custom" : dOpt.extra === 0 ? "$0" : `+$${dOpt.extra}`;
        return;
      }

      const total = basePrice + tOpt.extra + dOpt.extra;
      totalEl.textContent = `$${total}`;
      noteEl.textContent = "Estimate only — clarifying questions will be answered upon contact.";
      travelFeeEl.textContent = tOpt.extra === 0 ? "$0" : `+$${tOpt.extra}`;
      durationFeeEl.textContent = dOpt.extra === 0 ? "$0" : `+$${dOpt.extra}`;
    }

    if (travelSelect && durationSelect) {
      travelSelect.addEventListener("change", updateEstimate);
      durationSelect.addEventListener("change", updateEstimate);
      updateEstimate();
    }

    if (bookBtn) {
      bookBtn.addEventListener("click", () => {
        const selectedDuration = durationOptions[Number(durationSelect && durationSelect.value)];
        const durationInput = $("book-duration");
        if (durationInput && selectedDuration) {
          const targetVal = selectedDuration.extra === null ? "Other" : selectedDuration.label;
          if ([...durationInput.options].some((o) => o.value === targetVal)) {
            durationInput.value = targetVal;
          }
        }
        switchTab("booking");
        resetFormVisibility();
        const bookForm = $("book-form");
        if (bookForm) bookForm.scrollIntoView({ behavior: "smooth" });
        const nameInput = $("book-name");
        if (nameInput) setTimeout(() => nameInput.focus(), 450);
      });
    }
  }

  // ---------- Contact Info & Notification Status ----------
  function renderContactCard() {
    const card = $("contact-card");
    const c = config.contact || {};
    if (card) {
      const emailLink = c.email && c.email.includes("@")
        ? `<a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a>`
        : escapeHtml(c.email || "Coming soon");

      const phoneDigits = String(c.phone || "").replace(/\D/g, "");
      const phoneLink = phoneDigits.length >= 7
        ? `<a href="tel:${phoneDigits.length === 10 ? "+1" : ""}${phoneDigits}">${escapeHtml(c.phone)}</a>`
        : escapeHtml(c.phone || "Coming soon");

      card.innerHTML = `
        <div class="contact-row">
          <span class="contact-label">Email</span>
          <span class="contact-value">${emailLink}</span>
        </div>
        <div class="contact-row">
          <span class="contact-label">Phone</span>
          <span class="contact-value">${phoneLink}</span>
        </div>
        <div class="contact-row">
          <span class="contact-label">Service Area</span>
          <span class="contact-value">${escapeHtml(c.location || "")}</span>
        </div>
        <div class="contact-row">
          <span class="contact-label">Travel</span>
          <span class="contact-value" style="font-weight:500;color:var(--ink-muted)">${escapeHtml(c.travelNote || "")}</span>
        </div>
      `;
    }

    const isLocalPreview =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.search.includes("demo=1");

    const statusBox = $("notification-status-box");
    const mode = (config.notifications && config.notifications.mode) || "demo";
    if (statusBox) {
      if (mode === "demo") {
        statusBox.innerHTML = `
          <strong>Online Booking Coming Soon:</strong> Direct email submission is being finalized. Please check back shortly to send your request right here.
        `;
      } else if (mode === "mailto") {
        const to = (config.notifications && config.notifications.recipientLabel) || c.email;
        statusBox.innerHTML = `
          <strong>Direct Email:</strong> Submitting this form opens your email app addressed to <strong>${escapeHtml(to)}</strong> with your details filled in — just click <strong>Send</strong>.
        `;
      } else {
        statusBox.innerHTML = `
          <strong>Direct Notifications Enabled:</strong> Submissions are delivered directly to Orin, who typically responds within 24 hours.
        `;
      }
    }

    if (mode === "demo" && isLocalPreview) {
      renderDemoInbox();
    }
  }

  function renderOptionalCalendarEmbed() {
    const url = (config.bookingEmbedUrl || "").trim();
    const wrap = $("calendar-embed-wrap");
    const container = $("calendar-embed");
    if (!url || !wrap || !container) return;

    wrap.hidden = false;
    container.innerHTML = `
      <iframe
        src="${escapeHtml(url)}"
        title="Schedule a time with Orin the Piper"
        style="width:100%;min-height:660px;border:0;border-radius:12px;background:#fff;"
      ></iframe>
    `;
  }

  // ---------- Demo Storage ----------
  function getDemoRequests() {
    try {
      return JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveDemoRequest(entry) {
    const items = getDemoRequests();
    items.unshift(entry);
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(items.slice(0, 10)));
    renderDemoInbox();
  }

  function isLocalPreviewMode() {
    return (
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.search.includes("demo=1")
    );
  }

  function renderDemoInbox() {
    const inbox = $("demo-inbox");
    const list = $("demo-inbox-list");
    if (!inbox || !list) return;

    if (!isLocalPreviewMode()) {
      inbox.hidden = true;
      return;
    }

    const items = getDemoRequests();
    if (items.length === 0) {
      inbox.hidden = true;
      return;
    }

    inbox.hidden = false;
    list.innerHTML = items
      .map(
        (item) => `
          <li class="demo-inbox-item">
            <strong>${escapeHtml(item.type === "booking" ? "Booking Request" : "Message")}</strong> · ${escapeHtml(item.name)}<br />
            <span style="color:var(--ink-muted)">
              ${escapeHtml(item.email)}
              ${item.eventDate ? ` · ${escapeHtml(item.eventDate)} ${escapeHtml(item.eventTime || "")}` : ""}
              ${item.subject ? ` · ${escapeHtml(item.subject)}` : ""}
            </span>
          </li>
        `
      )
      .join("");
  }

  // ---------- Form Switcher & Validation ----------
  let activeFormMode = "booking";

  function switchTab(target) {
    const panelBooking = $("panel-booking");
    const panelContact = $("panel-contact");
    const titleEl = $("form-mode-title");
    const toggleBtn = $("form-mode-toggle");
    const confirm = $("form-confirmation");
    if (!panelBooking || !panelContact) return;

    const isBooking = target === "booking";
    activeFormMode = isBooking ? "booking" : "contact";

    panelBooking.hidden = !isBooking;
    panelContact.hidden = isBooking;
    if (titleEl) {
      titleEl.textContent = isBooking ? "Schedule a Performance" : "Send a Message";
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("data-active-tab", activeFormMode);
      toggleBtn.innerHTML = isBooking ? "Send a Message &rarr;" : "Schedule a Performance &rarr;";
    }
    if (confirm) confirm.hidden = true;
  }

  function resetFormVisibility() {
    switchTab(activeFormMode);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
  }

  function clearError(el) {
    if (!el) return;
    el.textContent = "";
    el.hidden = true;
  }

  function formatNotificationPreview(payload) {
    const to = (config.notifications && config.notifications.recipientLabel) || config.contact.email;
    const lines = [
      `TO: ${to}`,
      `SUBJECT: ${
        payload.type === "booking"
          ? `New Booking Request — ${payload.eventType} (${payload.eventDate})`
          : `New Website Message — ${payload.subject}`
      }`,
      `FROM: ${payload.name} <${payload.email}>`,
    ];
    if (payload.phone) lines.push(`PHONE: ${payload.phone}`);
    if (payload.type === "booking") {
      lines.push(`EVENT: ${payload.eventType}`);
      if (payload.package) lines.push(`PACKAGE: ${payload.package}`);
      lines.push(`WHEN: ${payload.eventDate} at ${payload.eventTime} (${payload.duration})`);
      lines.push(`LOCATION: ${payload.location}`);
      if (payload.notes) lines.push(`NOTES: ${payload.notes}`);
    } else {
      lines.push(`MESSAGE: ${payload.message}`);
    }
    return lines.join("\n");
  }

  function buildMailtoUrl(payload) {
    const to =
      ((config.notifications && config.notifications.recipientLabel) || (config.contact && config.contact.email) || "").trim();
    const subject =
      payload.type === "booking"
        ? `Booking Request — ${payload.eventType} (${payload.eventDate})`
        : `Website Message — ${payload.subject}`;
    const bodyLines = [`Name: ${payload.name}`, `Email: ${payload.email}`];
    if (payload.phone) bodyLines.push(`Phone: ${payload.phone}`);
    if (payload.type === "booking") {
      bodyLines.push(`Event Type: ${payload.eventType}`);
      bodyLines.push(`Date: ${payload.eventDate}`);
      bodyLines.push(`Start Time: ${payload.eventTime}`);
      if (payload.duration) bodyLines.push(`Duration: ${payload.duration}`);
      bodyLines.push(`Venue / City: ${payload.location}`);
      if (payload.notes) {
        bodyLines.push("");
        bodyLines.push(`Details & Song Requests:\n${payload.notes}`);
      }
    } else {
      bodyLines.push("");
      bodyLines.push(payload.message);
    }
    return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  async function deliverSubmission(payload) {
    const notif = config.notifications || { mode: "demo" };

    if (notif.mode === "mailto") {
      const to = ((notif.recipientLabel || (config.contact && config.contact.email)) || "").trim();
      if (!to || !to.includes("@")) {
        throw new Error("Recipient email is missing in js/config.js.");
      }
      const mailtoUrl = buildMailtoUrl(payload);
      window.location.href = mailtoUrl;
      return { ok: true, mode: "mailto", mailtoUrl };
    }

    if (notif.mode === "demo") {
      saveDemoRequest(payload);
      return { ok: true, mode: "demo" };
    }

    if (notif.mode === "formspree") {
      if (!notif.endpoint) {
        throw new Error("Formspree endpoint is missing in js/config.js.");
      }
      const res = await fetch(notif.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject:
            payload.type === "booking"
              ? `Booking Request: ${payload.eventType} (${payload.eventDate})`
              : `Website Inquiry: ${payload.subject}`,
          ...payload,
        }),
      });
      if (!res.ok) throw new Error("Unable to send right now. Please try again or email Orin directly.");
      return { ok: true, mode: "formspree" };
    }

    if (notif.mode === "web3forms") {
      if (!notif.accessKey) {
        throw new Error("Web3Forms accessKey is missing in js/config.js.");
      }
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: notif.accessKey,
          subject:
            payload.type === "booking"
              ? `Orin the Piper — Booking Request (${payload.eventDate})`
              : `Orin the Piper — Message: ${payload.subject}`,
          from_name: payload.name,
          ...payload,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to send right now. Please try again.");
      }
      return { ok: true, mode: "web3forms" };
    }

    if (notif.mode === "php") {
      const res = await fetch(notif.phpEndpoint || "contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to send right now. Please try again or email Orin directly.");
      }
      return { ok: true, mode: "php" };
    }

    throw new Error(`Unknown notifications.mode: ${notif.mode}`);
  }

  function showConfirmation(payload, mode, mailtoUrl) {
    $("panel-booking").hidden = true;
    $("panel-contact").hidden = true;
    const confirm = $("form-confirmation");
    const title = $("confirm-title");
    const msg = $("confirm-message");
    const preview = $("confirm-preview");
    const mailtoLink = $("confirm-mailto-link");

    if (mailtoLink) {
      if (mode === "mailto" && mailtoUrl) {
        mailtoLink.href = mailtoUrl;
        mailtoLink.hidden = false;
      } else {
        mailtoLink.hidden = true;
      }
    }

    if (mode === "mailto") {
      title.textContent = "Almost Done — Send Your Email";
      msg.textContent =
        "Your email app should open with everything filled in — just click Send. If it didn't open automatically, use the button below or copy the message into your email app.";
      preview.textContent = formatNotificationPreview(payload);
      preview.hidden = false;
    } else if (mode === "demo") {
      const isLocalPreview =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.search.includes("demo=1");
      title.textContent = "Online Booking Coming Soon";
      msg.textContent =
        "Thank you for your interest! Direct email submission is currently being finalized, so this request was not sent yet. Please check back soon to reach Orin.";
      if (isLocalPreview) {
        preview.textContent = formatNotificationPreview(payload);
        preview.hidden = false;
      } else {
        preview.hidden = true;
      }
    } else {
      title.textContent = payload.type === "booking" ? "Booking Request Sent" : "Message Sent";
      msg.textContent = `Thank you, ${payload.name}! Orin has been notified and will reply to ${payload.email} shortly.`;
      preview.hidden = true;
    }

    confirm.hidden = false;
    confirm.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function bindForms() {
    const bookingForm = $("panel-booking");
    const contactForm = $("panel-contact");
    if (!bookingForm || !contactForm) return;

    const toggleBtn = $("form-mode-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        switchTab(activeFormMode === "booking" ? "contact" : "booking");
      });
    }

    const resetBtn = $("confirm-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        bookingForm.reset();
        contactForm.reset();
        resetFormVisibility();
      });
    }

    const clearBtn = $("clear-demo-requests");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(DEMO_STORAGE_KEY);
        renderDemoInbox();
      });
    }

    // Set min date on booking date picker to today
    const dateInput = $("book-date");
    if (dateInput) {
      const today = new Date();
      const iso = today.toISOString().split("T")[0];
      dateInput.min = iso;
    }

    // Support URL query param like booking.html?tab=contact
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "contact") {
      switchTab("contact");
    }

    // Booking form submit
    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = $("booking-error");
      const btn = $("booking-submit");
      clearError(errEl);

      const formData = new FormData(bookingForm);
      if (String(formData.get("website") || "").trim()) return; // honeypot

      const payload = {
        type: "booking",
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        eventType: String(formData.get("eventType") || "").trim(),
        eventDate: String(formData.get("eventDate") || "").trim(),
        eventTime: String(formData.get("eventTime") || "").trim(),
        duration: String(formData.get("duration") || "").trim(),
        location: String(formData.get("location") || "").trim(),
        notes: String(formData.get("notes") || "").trim(),
        submittedAt: new Date().toISOString(),
      };

      if (!payload.name || !payload.email || !payload.eventType || !payload.eventDate || !payload.eventTime || !payload.location) {
        return showError(errEl, "Please fill out all required fields marked with *.");
      }
      if (!isValidEmail(payload.email)) {
        return showError(errEl, "Please enter a valid email address.");
      }

      btn.disabled = true;
      btn.textContent = "Sending Request…";
      try {
        const result = await deliverSubmission(payload);
        showConfirmation(payload, result.mode, result.mailtoUrl);
      } catch (err) {
        showError(errEl, err.message || "Something went wrong sending your request.");
      } finally {
        btn.disabled = false;
        btn.textContent = "Request This Booking";
      }
    });

    // Contact form submit
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = $("contact-error");
      const btn = $("contact-submit");
      clearError(errEl);

      const formData = new FormData(contactForm);
      if (String(formData.get("website") || "").trim()) return; // honeypot

      const payload = {
        type: "contact",
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        subject: String(formData.get("subject") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        submittedAt: new Date().toISOString(),
      };

      if (!payload.name || !payload.email || !payload.subject || !payload.message) {
        return showError(errEl, "Please fill out all required fields marked with *.");
      }
      if (!isValidEmail(payload.email)) {
        return showError(errEl, "Please enter a valid email address.");
      }

      btn.disabled = true;
      btn.textContent = "Sending Message…";
      try {
        const result = await deliverSubmission(payload);
        showConfirmation(payload, result.mode, result.mailtoUrl);
      } catch (err) {
        showError(errEl, err.message || "Something went wrong sending your message.");
      } finally {
        btn.disabled = false;
        btn.textContent = "Send Message";
      }
    });
  }

  // ---------- Header & Mobile Nav ----------
  function bindHeader() {
    const header = $("site-header");
    const toggle = $("nav-toggle");
    const nav = $("site-nav");

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // ---------- Theme Toggle (Light / Dark) ----------
  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = resolved;
    const btn = $("theme-toggle");
    if (btn) {
      const isDark = resolved === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function bindThemeToggle() {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    applyTheme(current);

    const btn = $("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors (private browsing, etc.)
      }
    });
  }

  // ---------- Initial Hash Scroll (after dynamic content renders) ----------
  function scrollToInitialHash() {
    const hash = window.location.hash;
    if (!hash || hash === "#") return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: "instant", block: "start" });
  }

  // ---------- Init ----------
  bindThemeToggle();
  bindTextContent();
  renderHeroPhoto();
  renderAbout();
  renderGallery();
  renderVideos();
  renderRates();
  renderContactCard();
  renderOptionalCalendarEmbed();
  bindModals();
  bindForms();
  bindHeader();

  if (window.location.hash) {
    requestAnimationFrame(scrollToInitialHash);
    window.addEventListener("load", scrollToInitialHash, { once: true });
  }
})();
