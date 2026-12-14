/** Enhance the static Astro page. Returns a disposer for tests or future navigation. */
export function initInteractions(doc: Document, win: Pick<Window, 'matchMedia' | 'scrollY' | 'addEventListener' | 'removeEventListener'>): () => void {
  const cleanups: (() => void)[] = [];
  const listen = (target: EventTarget, type: string, handler: EventListener) => {
    target.addEventListener(type, handler);
    cleanups.push(() => target.removeEventListener(type, handler));
  };

  const journeyStats = doc.querySelector<HTMLElement>('.about-journey-stats');
  const countValues = journeyStats ? [...journeyStats.querySelectorAll<HTMLElement>('[data-count-target]')] : [];
  if (countValues.length && 'IntersectionObserver' in window) {
    const reducedMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderValue = (element: HTMLElement, value: number) => {
      const prefix = element.dataset.countPrefix ?? '';
      const suffix = element.dataset.countSuffix ?? '';
      element.textContent = `${prefix}${value}${suffix}`;
    };
    const finish = () => countValues.forEach((element) => renderValue(element, Number(element.dataset.countTarget ?? 0)));
    if (reducedMotion) finish();
    else {
      let started = false;
      const observer = new IntersectionObserver((entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        const startedAt = performance.now();
        const duration = 1400;
        const animate = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - ((1 - progress) ** 3);
          countValues.forEach((element) => renderValue(element, Math.round(Number(element.dataset.countTarget ?? 0) * eased)));
          if (progress < 1) window.requestAnimationFrame(animate);
        };
        window.requestAnimationFrame(animate);
        observer.disconnect();
      }, { threshold: 0.35 });
      observer.observe(journeyStats);
      cleanups.push(() => observer.disconnect());
    }
  }

  const mobile = win.matchMedia('(max-width: 1100px)');
  const header = doc.querySelector<HTMLElement>('.site-header');
  const navigation = doc.querySelector<HTMLElement>('#main-navigation');
  const menuToggle = doc.querySelector<HTMLButtonElement>('.menu-toggle');
  const groups = [...doc.querySelectorAll<HTMLDetailsElement>('.nav-group')];

  const closeGroups = (except?: HTMLDetailsElement) => {
    groups.forEach((group) => { if (group !== except) group.open = false; });
  };
  const setMenu = (open: boolean, restoreFocus = false) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navigation?.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-is-open', open);
    if (!open) closeGroups();
    if (restoreFocus) menuToggle?.focus();
  };

  if (menuToggle) listen(menuToggle, 'click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  groups.forEach((group) => {
    const hoverRegion = group.matches('.nav-group-services')
      ? group.closest('.nav-services-item') ?? group
      : group;
    listen(hoverRegion, 'pointerenter', () => {
      if (!mobile.matches) { closeGroups(group); group.open = true; }
    });
    listen(hoverRegion, 'pointerleave', () => {
      if (!mobile.matches && !group.contains(doc.activeElement)) group.open = false;
    });
    const summary = group.querySelector('summary');
    if (summary) listen(summary, 'click', () => closeGroups(group));
    listen(group, 'focusout', (event) => {
      if (!mobile.matches && !group.contains((event as FocusEvent).relatedTarget as Node | null)) group.open = false;
    });
  });

  if (navigation) listen(navigation, 'click', (event) => {
    const target = (event.target as Element).closest('a');
    if (target) setMenu(false);
  });
  listen(doc, 'pointerdown', (event) => {
    if (header && !header.contains(event.target as Node)) setMenu(false);
  });
  listen(doc, 'keydown', (event) => {
    const keyboard = event as KeyboardEvent;
    if (keyboard.key === 'Escape') {
      if (menuToggle?.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      } else {
        const openGroup = groups.find((group) => group.open);
        closeGroups();
        openGroup?.querySelector('summary')?.focus();
      }
    }
    if (keyboard.key !== 'Tab' || menuToggle?.getAttribute('aria-expanded') !== 'true' || !header) return;
    const focusable = [...header.querySelectorAll<HTMLElement>('a[href], summary, button')].filter((element) => {
      const closedGroup = element.closest('details:not([open])');
      return !closedGroup || element.tagName === 'SUMMARY';
    });
    const first = focusable[0];
    const last = focusable.at(-1);
    if (keyboard.shiftKey && doc.activeElement === first) { keyboard.preventDefault(); last?.focus(); }
    else if (!keyboard.shiftKey && doc.activeElement === last) { keyboard.preventDefault(); first?.focus(); }
  });
  listen(mobile, 'change', () => setMenu(false));

  const backToTop = doc.querySelector<HTMLAnchorElement>('.floating-back-to-top');
  const pageScroll = doc.querySelector<HTMLElement>('#page-scroll');
  if (backToTop) {
    let previousVisible = false;
    const updateBackToTop = () => {
      const scrollTop = pageScroll?.scrollTop ?? win.scrollY;
      const scrollHeight = pageScroll?.scrollHeight ?? doc.documentElement.scrollHeight;
      const viewportHeight = pageScroll?.clientHeight ?? win.innerHeight;
      const progress = scrollHeight > viewportHeight ? (scrollTop / (scrollHeight - viewportHeight)) * 100 : 0;
      backToTop.style.setProperty('--scroll-progress', `${Math.min(100, Math.max(0, progress))}%`);
      const visible = scrollTop > 320;
      if (visible === previousVisible) return;
      previousVisible = visible;
      backToTop.classList.toggle('is-visible', visible);
      backToTop.setAttribute('aria-hidden', String(!visible));
      backToTop.tabIndex = visible ? 0 : -1;
    };
    if (pageScroll) {
      pageScroll.addEventListener('scroll', updateBackToTop, { passive: true });
      cleanups.push(() => pageScroll.removeEventListener('scroll', updateBackToTop));
    } else {
      win.addEventListener('scroll', updateBackToTop, { passive: true });
      cleanups.push(() => win.removeEventListener('scroll', updateBackToTop));
    }
    updateBackToTop();
  }

  doc.querySelectorAll<HTMLElement>('[data-case-carousel]').forEach((carousel) => {
    const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
    const slides = [...carousel.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
    const previous = carousel.parentElement?.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const next = carousel.parentElement?.querySelector<HTMLButtonElement>('[data-carousel-next]');
    const status = carousel.parentElement?.querySelector<HTMLElement>('[data-carousel-status]');
    if (!track || slides.length < 2) return;
    let slideOffsets: number[] = [];
    let refreshQueued = false;
    const schedule = (callback: () => void) => {
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(callback);
      else setTimeout(callback, 0);
    };
    let previousActiveIndex = -1;
    const activeIndex = () => slideOffsets.reduce((closest, offset, index) =>
      Math.abs(offset - track.scrollLeft) < Math.abs(slideOffsets[closest] - track.scrollLeft) ? index : closest, 0);
    const update = () => {
      const index = activeIndex();
      if (status && index !== previousActiveIndex) {
        status.textContent = `${index + 1} / ${slides.length}`;
        previousActiveIndex = index;
      }
    };
    const refreshSlideOffsets = () => {
      if (refreshQueued) return;
      refreshQueued = true;
      schedule(() => {
        slideOffsets = slides.map((slide) => slide.offsetLeft);
        refreshQueued = false;
        update();
      });
    };
    refreshSlideOffsets();
    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(refreshSlideOffsets);
      resizeObserver.observe(track);
      slides.forEach((slide) => resizeObserver.observe(slide));
      cleanups.push(() => resizeObserver.disconnect());
    } else {
      win.addEventListener('resize', refreshSlideOffsets);
      cleanups.push(() => win.removeEventListener('resize', refreshSlideOffsets));
    }
    const move = (direction: number) => {
      if (slideOffsets.length !== slides.length) refreshSlideOffsets();
      const index = (activeIndex() + direction + slides.length) % slides.length;
      track.scrollTo({ left: slideOffsets[index] ?? 0, behavior: win.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      update();
    };
    if (previous) listen(previous, 'click', () => move(-1));
    if (next) listen(next, 'click', () => move(1));
    listen(track, 'scroll', update);
  });

  doc.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = root.querySelector<HTMLSelectElement>('select');
    const activate = (index: number, focus = false) => {
      if (!Number.isInteger(index) || !tabs[index]) return;
      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = doc.getElementById(tab.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = !selected;
      });
      if (select) select.value = String(index);
      if (focus) tabs[index].focus();
    };
    tabs.forEach((tab, index) => {
      listen(tab, 'click', () => activate(index));
      listen(tab, 'keydown', (event) => {
        const keyboard = event as KeyboardEvent;
        let next: number;
        if (keyboard.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (keyboard.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (keyboard.key === 'Home') next = 0;
        else if (keyboard.key === 'End') next = tabs.length - 1;
        else return;
        keyboard.preventDefault();
        activate(next, true);
      });
    });
    if (select) listen(select, 'change', () => activate(Number(select.value)));
    // In-page links such as "Learn more" on a service card open their matching tab; the browser still scrolls to the section.
    doc.querySelectorAll<HTMLAnchorElement>('a[data-tab]').forEach((link) => {
      const target = doc.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (target?.contains(root)) listen(link, 'click', () => activate(Number(link.dataset.tab)));
    });
  });

  doc.querySelectorAll<HTMLElement>('[data-accordion]').forEach((root) => {
    const triggers = [...root.querySelectorAll<HTMLButtonElement>('.finance-trigger')];
    const images = [...root.querySelectorAll<HTMLElement>('[data-accordion-image]')];
    triggers.forEach((trigger, index) => {
      listen(trigger, 'click', () => {
        const expand = trigger.getAttribute('aria-expanded') !== 'true';
        triggers.forEach((other, otherIndex) => {
          const expanded = expand && index === otherIndex;
          other.setAttribute('aria-expanded', String(expanded));
          const content = doc.getElementById(other.getAttribute('aria-controls') ?? '');
          if (content) content.hidden = !expanded;
        });
        images.forEach((image, imageIndex) => { image.hidden = imageIndex !== index; });
      });
    });
  });

  const motionControl = doc.querySelector<HTMLButtonElement>('.motion-control');
  if (motionControl) listen(motionControl, 'click', () => {
    const paused = doc.documentElement.classList.toggle('motion-paused');
    const label = paused ? 'Resume animated content' : 'Pause animated content';
    motionControl.setAttribute('aria-pressed', String(paused));
    motionControl.setAttribute('aria-label', label);
    motionControl.title = label;
    const icon = motionControl.querySelector('span');
    if (icon) icon.textContent = paused ? '▶' : 'Ⅱ';
  });

  doc.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    const fields = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[name], select[name], textarea[name]')];
    const getError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string => {
      const value = field.value.trim();
      if (field.required && !value) {
        if (field.name === 'name') return 'Enter your name.';
        if (field.name === 'email') return 'Enter your work email.';
        if (field.name === 'service') return 'Choose the service you need help with.';
        if (field.name === 'message') return 'Tell us a little about your brand.';
        return 'This field is required.';
      }
      if (field.name === 'name' && value.length < 2) return 'Enter your name using at least 2 characters.';
      if (field.name === 'email' && field.validity.typeMismatch) return 'Enter a valid email address.';
      if (field.name === 'phone' && value && field.validity.patternMismatch) return 'Use at least 8 characters: digits, spaces, +, parentheses or hyphens.';
      if (field.name === 'service' && !value) return 'Choose the service you need help with.';
      if (field.name === 'message' && value.length < 10) return 'Add at least 10 characters about your brand.';
      return '';
    };
    const setError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      const message = getError(field);
      const error = form.querySelector<HTMLElement>(`#${field.name}-error`);
      field.setAttribute('aria-invalid', String(Boolean(message)));
      if (error) error.textContent = message;
      return message;
    };

    listen(form, 'input', (event) => {
      const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (!target.name) return;
      if (target.getAttribute('aria-invalid') === 'true') setError(target);
      const status = form.querySelector<HTMLElement>('#form-status');
      if (status?.textContent) status.textContent = '';
    });
    listen(form, 'change', (event) => {
      const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (target.name && target.getAttribute('aria-invalid') === 'true') setError(target);
      const status = form.querySelector<HTMLElement>('#form-status');
      if (status?.textContent) status.textContent = '';
    });
    listen(form, 'submit', (event) => {
      event.preventDefault();
      let firstInvalid: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | undefined;
      fields.forEach((field) => {
        if (setError(field) && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      form.reset();
      fields.forEach((field) => {
        field.setAttribute('aria-invalid', 'false');
        const error = form.querySelector<HTMLElement>(`#${field.name}-error`);
        if (error) error.textContent = '';
      });
      const status = form.querySelector<HTMLElement>('#form-status');
      if (status) status.textContent = 'Thank you — your enquiry has been submitted on this page only. It was not sent or stored. Contact GoPortals by email, phone or WhatsApp to reach the team.';
    });
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
