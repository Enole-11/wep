/* ==========================================================================
   Decohonor EIRL (RUC: 20543987949) — Lógica Vanilla JS (ES6+)
   Módulos: Vigencia real, Menú móvil, GA4 Inbound Tracking, Acordeón FAQ,
   Filtro de obras en tiempo real, Comunidad Digital y Política de privacidad.
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Constante única de vigencia real de tarifas referenciales.
   * Sin temporizadores falsos ni contadores que se reinicien al recargar.
   */
  const ENTITY_INFO = Object.freeze({
    name: 'Decohonor EIRL',
    ruc: '20543987949',
    vigenciaIso: '2026-12-12',
    vigenciaDisplay: '12/12/2026',
  });

  const COMMUNITY_CHANNELS = Object.freeze({
    espacios: {
      kicker: 'Canal abierto de consultas técnicas',
      title: 'Espacios Listos — Decohonor',
      description:
        'Comparte tu consulta sobre cuidado de pintura, mobiliario en melamina o carpintería de aluminio antes de iniciar tu obra.',
      messageLabel: 'Tu consulta o consejo de mantenimiento *',
      submitLabel: 'Enviar a Espacios Listos',
    },
    galeria: {
      kicker: 'Participación de clientes y aliados',
      title: 'Galería Colaborativa de Proyectos',
      description:
        'Comparte los detalles de tu ambiente terminado o consulta combinaciones de acabados compatibles con nuestro equipo técnico.',
      messageLabel: 'Descripción del proyecto terminado o acabado consultado *',
      submitLabel: 'Compartir en la Galería',
    },
  });

  /* ------------------------------------------------------------------------
     1. Sincronización de fecha real de vigencia (constante ética)
     ------------------------------------------------------------------------ */
  function initTariffValidityDate() {
    const nodes = document.querySelectorAll('[data-vigencia-tarifas]');
    nodes.forEach(function (el) {
      el.textContent = ENTITY_INFO.vigenciaDisplay;
      if (el.tagName.toLowerCase() === 'time') {
        el.setAttribute('datetime', ENTITY_INFO.vigenciaIso);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Seguimiento GA4 (dataLayer + console.log) para enlaces Inbound al Landing
     ------------------------------------------------------------------------ */
  function trackInboundCtaClick(anchor) {
    const href = anchor.getAttribute('href') || '';
    const url = new URL(href, window.location.href);
    const payload = {
      event: 'inbound_cta_click',
      entity_name: ENTITY_INFO.name,
      entity_ruc: ENTITY_INFO.ruc,
      cta_location: anchor.getAttribute('data-cta-location') || 'web',
      cta_text: anchor.textContent.trim().replace(/\s+/g, ' '),
      utm_source: url.searchParams.get('utm_source') || 'web',
      utm_medium: url.searchParams.get('utm_medium') || 'inbound',
      utm_campaign: url.searchParams.get('utm_campaign') || anchor.getAttribute('data-cta-campaign') || '',
      destination_url: href,
      timestamp: new Date().toISOString(),
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    console.log('[GA4 Event] inbound_cta_click', payload);
  }

  function initInboundTracking() {
    const ctaLinks = document.querySelectorAll('[data-ga-cta="true"]');
    ctaLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        trackInboundCtaClick(link);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Menú móvil responsivo
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      nav.hidden = !open;
    }

    toggle.addEventListener('click', function () {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Acordeón accesible para Preguntas Frecuentes (Pieza 2)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    const triggers = accordion.querySelectorAll('.accordion-trigger');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const item = btn.closest('.accordion-item');
        if (!panel || !item) return;

        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
        item.classList.toggle('is-open', !isExpanded);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Filtro en tiempo real de casos en obra (Prueba Social)
     ------------------------------------------------------------------------ */
  function initObraFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.caso-card');
    const statusEl = document.getElementById('filter-status');
    if (!buttons.length || !cards.length) return;

    const labels = {
      todos: 'todas las especialidades',
      pintura: 'Pintura',
      melamina: 'Melamina',
      aluminio: 'Aluminio',
    };

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const selected = btn.getAttribute('data-filter') || 'todos';
        let visibleCount = 0;

        buttons.forEach(function (other) {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });

        cards.forEach(function (card) {
          const category = card.getAttribute('data-category');
          const visible = selected === 'todos' || category === selected;
          card.hidden = !visible;
          if (visible) visibleCount += 1;
        });

        if (statusEl) {
          const plural = visibleCount === 1 ? 'proyecto ejecutado' : 'proyectos ejecutados';
          statusEl.textContent =
            'Mostrando ' + visibleCount + ' ' + plural + ' (' + (labels[selected] || selected) + ').';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Comunidad Digital Interactiva (Modal sin datos falsos)
     ------------------------------------------------------------------------ */
  function initCommunityModal() {
    const modal = document.getElementById('community-modal');
    const closeBtn = document.getElementById('community-modal-close');
    const cancelBtn = document.getElementById('community-cancel-btn');
    const form = document.getElementById('community-form');
    const openButtons = document.querySelectorAll('[data-open-community]');

    if (!modal || !form) return;

    const kickerEl = document.getElementById('community-modal-kicker');
    const titleEl = document.getElementById('community-modal-title');
    const descEl = document.getElementById('community-modal-desc');
    const channelInput = document.getElementById('community-channel');
    const msgLabelEl = document.getElementById('comm-message-label');
    const submitBtn = document.getElementById('community-submit-btn');
    const errorEl = document.getElementById('community-form-error');
    const successEl = document.getElementById('community-form-success');

    const submissionsWrap = document.getElementById('community-submissions');
    const submissionsList = document.getElementById('community-submissions-list');

    let lastFocusedTrigger = null;

    function openModal(channelKey, triggerEl) {
      const config = COMMUNITY_CHANNELS[channelKey] || COMMUNITY_CHANNELS.espacios;
      lastFocusedTrigger = triggerEl || null;

      if (kickerEl) kickerEl.textContent = config.kicker;
      if (titleEl) titleEl.textContent = config.title;
      if (descEl) descEl.textContent = config.description;
      if (channelInput) channelInput.value = channelKey;
      if (msgLabelEl) msgLabelEl.textContent = config.messageLabel;
      if (submitBtn) submitBtn.textContent = config.submitLabel;

      if (errorEl) errorEl.hidden = true;
      if (successEl) successEl.hidden = true;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      const nameField = document.getElementById('comm-name');
      if (nameField) nameField.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const channel = btn.getAttribute('data-open-community') || 'espacios';
        openModal(channel, btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = (document.getElementById('comm-name').value || '').trim();
      const role = document.getElementById('comm-role').value || 'Propietario';
      const specialty = document.getElementById('comm-specialty').value || 'Pintura';
      const district = (document.getElementById('comm-district').value || '').trim();
      const message = (document.getElementById('comm-message').value || '').trim();
      const channelKey = channelInput ? channelInput.value : 'espacios';
      const channelTitle = (COMMUNITY_CHANNELS[channelKey] || COMMUNITY_CHANNELS.espacios).title;

      if (name.length < 2 || message.length < 10) {
        if (errorEl) {
          errorEl.textContent = 'Ingresa tu nombre (mínimo 2 caracteres) y un mensaje de al menos 10 caracteres.';
          errorEl.hidden = false;
        }
        if (successEl) successEl.hidden = true;
        return;
      }

      if (errorEl) errorEl.hidden = true;

      if (submissionsWrap && submissionsList) {
        const item = document.createElement('article');
        item.className = 'submission-item';

        const meta = document.createElement('div');
        meta.className = 'kicker-label';
        meta.textContent =
          channelTitle + ' · ' + specialty + (district ? ' · ' + district : '');

        const authorLine = document.createElement('strong');
        authorLine.textContent = name + ' (' + role + ')';

        const body = document.createElement('p');
        body.className = 'body-sm';
        body.textContent = message;

        item.appendChild(meta);
        item.appendChild(authorLine);
        item.appendChild(body);

        submissionsList.prepend(item);
        submissionsWrap.hidden = false;
      }

      if (successEl) {
        successEl.textContent =
          'Participación registrada en ' + channelTitle + '. Gracias por aportar a la comunidad de Decohonor EIRL.';
        successEl.hidden = false;
      }

      form.reset();
      if (channelInput) channelInput.value = channelKey;
    });
  }

  /* ------------------------------------------------------------------------
     7. Panel de Política de Privacidad (Transparencia)
     ------------------------------------------------------------------------ */
  function initPrivacyToggle() {
    const toggle = document.getElementById('privacy-toggle');
    const panel = document.getElementById('privacy-panel');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', function () {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  }

  /* ------------------------------------------------------------------------
     8. Fallback limpio si el navegador está sin conexión para imágenes externas
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    const images = document.querySelectorAll('img[data-fallback-label]');
    images.forEach(function (img) {
      img.addEventListener('error', function () {
        const parent = img.parentElement;
        if (!parent) return;

        const box = document.createElement('div');
        box.className = 'img-fallback';
        box.setAttribute('role', 'img');
        box.setAttribute('aria-label', img.alt || 'Decohonor EIRL');

        const title = document.createElement('strong');
        title.textContent = img.getAttribute('data-fallback-label') || ENTITY_INFO.name;

        const caption = document.createElement('span');
        caption.textContent = img.alt || ENTITY_INFO.name + ' (RUC: ' + ENTITY_INFO.ruc + ')';

        box.appendChild(title);
        box.appendChild(caption);

        parent.replaceChild(box, img);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTariffValidityDate();
    initInboundTracking();
    initMobileMenu();
    initFaqAccordion();
    initObraFilters();
    initCommunityModal();
    initPrivacyToggle();
    initImageFallbacks();
  });
})();
