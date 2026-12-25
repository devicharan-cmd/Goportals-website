/** Enhance the static Astro page. Returns a disposer for tests or future navigation. */
export function initInteractions(doc: Document, win: Pick<Window, 'matchMedia' | 'scrollY' | 'innerHeight' | 'addEventListener' | 'removeEventListener' | 'dispatchEvent' | 'setTimeout' | 'clearTimeout'>): () => void {
  const cleanups: (() => void)[] = [];
  const listen = (target: EventTarget, type: string, handler: EventListener) => {
    target.addEventListener(type, handler);
    cleanups.push(() => target.removeEventListener(type, handler));
  };

  const journeyStats = doc.querySelector<HTMLElement>('.about-journey-stats');
  const countValues = journeyStats ? [...journeyStats.querySelectorAll<HTMLElement>('[data-count-target]')] : [];
  if (journeyStats && countValues.length && 'IntersectionObserver' in window) {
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
  const menuClose = doc.querySelector<HTMLButtonElement>('.mobile-menu-close');
  const navigationBackdrop = doc.querySelector<HTMLButtonElement>('.nav-backdrop');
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
    if (open) menuClose?.focus();
    if (restoreFocus) menuToggle?.focus();
  };

  if (menuToggle) listen(menuToggle, 'click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  if (menuClose) listen(menuClose, 'click', () => setMenu(false, true));
  if (navigationBackdrop) listen(navigationBackdrop, 'click', () => setMenu(false));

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
      if (element === menuToggle && menuClose) return false;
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
  const contactSlot = doc.querySelector<HTMLElement>('[data-contact-form-slot]');
  const contactContent = contactSlot?.querySelector<HTMLElement>('[data-contact-form-content]');
  const contactDialog = doc.querySelector<HTMLDialogElement>('[data-contact-enquiry-dialog]');
  const contactModalContent = contactDialog?.querySelector<HTMLElement>('[data-contact-modal-content]');
  if (contactSlot && contactContent && contactDialog && contactModalContent && pageScroll) {
    const contactMobile = win.matchMedia('(max-width: 680px)');
    const scrollThreshold = 60;
    let autoOpened = false;
    let scrollStart = 0;
    const syncContactForm = () => {
      if (contactMobile.matches) {
        scrollStart = pageScroll?.scrollTop ?? 0;
      } else {
        if (contactDialog.open) contactDialog.close();
        if (contactContent.parentElement !== contactSlot) contactSlot.append(contactContent);
      }
    };
    const openContact = () => {
      if (!contactMobile.matches || contactDialog.open) return;
      autoOpened = true;
      contactModalContent.append(contactContent);
      contactDialog.showModal();
    };
    listen(contactDialog, 'close', () => contactSlot.append(contactContent));
    listen(contactDialog, 'click', (event) => {
      if (event.target instanceof Element && event.target.closest('[data-contact-modal-close]')) {
        contactDialog.close();
        return;
      }
      if (event.target !== contactDialog) return;
      const rect = contactDialog.getBoundingClientRect();
      const click = event as MouseEvent;
      if (click.clientX < rect.left || click.clientX > rect.right || click.clientY < rect.top || click.clientY > rect.bottom) contactDialog.close();
    });
    listen(pageScroll, 'scroll', () => {
      if (!autoOpened && contactMobile.matches && pageScroll.scrollTop - scrollStart >= scrollThreshold) openContact();
    });
    listen(contactMobile, 'change', syncContactForm);
    cleanups.push(() => {
      if (contactDialog.open) contactDialog.close();
      contactSlot.append(contactContent);
    });
  }
  if (backToTop) {
    let previousVisible = false;
    const updateBackToTop = () => {
      const scrollTop = pageScroll?.scrollTop ?? win.scrollY;
      const visible = scrollTop > 320;
      if (visible) {
        const scrollRange = pageScroll ? pageScroll.scrollHeight - pageScroll.clientHeight : doc.documentElement.scrollHeight - win.innerHeight;
        const progress = scrollRange > 0 ? (scrollTop / scrollRange) * 100 : 0;
        backToTop.style.setProperty('--scroll-progress', `${Math.min(100, Math.max(0, progress))}%`);
      }
      if (visible === previousVisible) return;
      previousVisible = visible;
      backToTop.classList.toggle('is-visible', visible);
      backToTop.setAttribute('aria-hidden', String(!visible));
      backToTop.tabIndex = visible ? 0 : -1;
    };
    listen(pageScroll ?? win as Window, 'scroll', updateBackToTop);
    listen(win as Window, 'resize', updateBackToTop);
    // Scroll and resize events update the control without forcing startup layout.
    listen(win as Window, 'pageshow', (event) => {
      if ((event as PageTransitionEvent).persisted) updateBackToTop();
    });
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
    let initialized = false;
    const initialize = () => {
      if (initialized) return;
      initialized = true;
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
    };
    // Measuring an off-screen carousel forces layout of the page during startup.
    if (typeof IntersectionObserver !== 'undefined') {
      const visibility = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          initialize();
          visibility.disconnect();
        }
      }, { root: null, rootMargin: '200px' });
      visibility.observe(carousel);
      cleanups.push(() => visibility.disconnect());
    } else initialize();
    listen(carousel, 'focusin', initialize);
    const move = (direction: number) => {
      initialize();
      if (slideOffsets.length !== slides.length) slideOffsets = slides.map((slide) => slide.offsetLeft);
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

  const contactSuccessDialog = doc.querySelector<HTMLDialogElement>('[data-contact-success-dialog]');
  if (contactSuccessDialog) {
    listen(contactSuccessDialog, 'click', (event) => {
      const target = event.target as Element | null;
      if (target?.closest('[data-contact-success-close]')) contactSuccessDialog.close();
    });
  }

  doc.querySelectorAll<HTMLElement>('[data-contact-form]').forEach((form) => {
    const serviceSelect = form.querySelector<HTMLInputElement>('[data-service-select]');
    const serviceOptions = [...form.querySelectorAll<HTMLElement>('.service-select-options [role="option"]')];
    const serviceOptionsList = form.querySelector<HTMLElement>('.service-select-options');
    const status = form.querySelector<HTMLElement>('#form-status');
    const nativeForm = form.tagName === 'FORM' ? form as HTMLFormElement : null;
    const submitButton = form.querySelector<HTMLButtonElement>('[data-form-submit]');
    const responseTarget = form.getAttribute('target');
    const responseFrame = responseTarget ? doc.querySelector<HTMLIFrameElement>(`iframe[name="${responseTarget}"]`) : null;
    const requestIdField = form.querySelector<HTMLInputElement>('[data-request-id]');
    const startedAtField = form.querySelector<HTMLInputElement>('[data-started-at]');
    let pendingRequestId = '';
    let responseTimeout: number | undefined;

    if (nativeForm?.hasAttribute('action') && responseFrame && requestIdField && startedAtField && submitButton) {
      startedAtField.value = String(Date.now());
      listen(win, 'message', (event) => {
        const response = event as MessageEvent<unknown>;
        // Apps Script's HTML response runs inside a Google-managed nested frame.
        // Its message source is not the outer iframe's contentWindow.
        if (!pendingRequestId || !/^(?:null|https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+\.)*googleusercontent\.com))$/.test(response.origin)
          || !response.data || typeof response.data !== 'object') return;
        const payload = response.data as { type?: unknown; requestId?: unknown; ok?: unknown };
        if (payload.type !== 'goportals-contact-result' || payload.requestId !== pendingRequestId || typeof payload.ok !== 'boolean') return;

        win.clearTimeout(responseTimeout);
        responseTimeout = undefined;
        pendingRequestId = '';
        submitButton.disabled = false;
        if (!payload.ok) {
          if (status) status.textContent = 'We could not save your enquiry. Please contact us by email or WhatsApp.';
          return;
        }

        nativeForm.reset();
        startedAtField.value = String(Date.now());
        serviceOptions.forEach((option) => option.setAttribute('aria-selected', 'false'));
        form.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
        form.querySelectorAll<HTMLElement>('.field-error').forEach((error) => { error.textContent = ''; });
        if (status) status.textContent = '';
        if (contactDialog?.open) contactDialog.close();
        contactSuccessDialog?.showModal();
      });

      listen(nativeForm, 'submit', (event) => {
        if (pendingRequestId) {
          event.preventDefault();
          return;
        }
        const startedAt = Number(startedAtField.value);
        const elapsed = Date.now() - startedAt;
        if (!Number.isFinite(startedAt) || elapsed < 1500) {
          event.preventDefault();
          if (status) status.textContent = 'Please take a moment to review your enquiry before submitting.';
          return;
        }
        if (elapsed > 60 * 60 * 1000) {
          event.preventDefault();
          startedAtField.value = String(Date.now());
          if (status) status.textContent = 'Please submit again. The form was open for over an hour.';
          return;
        }

        pendingRequestId = crypto.randomUUID();
        requestIdField.value = pendingRequestId;
        submitButton.disabled = true;
        if (status) status.textContent = 'Sending your enquiry…';
        responseTimeout = win.setTimeout(() => {
          pendingRequestId = '';
          submitButton.disabled = false;
          if (status) status.textContent = 'Submission is taking longer than expected. Please call or email our team before trying again.';
        }, 30000);
      });
    }
    let activeServiceIndex = -1;
    const setActiveService = (index: number) => {
      if (!serviceSelect || !serviceOptions.length) return;
      activeServiceIndex = (index + serviceOptions.length) % serviceOptions.length;
      serviceOptions.forEach((option, optionIndex) => option.classList.toggle('is-active', optionIndex === activeServiceIndex));
      serviceSelect.setAttribute('aria-activedescendant', serviceOptions[activeServiceIndex].id);
    };
    const closeServiceOptions = () => {
      if (!serviceSelect || !serviceOptionsList) return;
      serviceSelect.setAttribute('aria-expanded', 'false');
      serviceOptionsList.hidden = true;
      serviceSelect.removeAttribute('aria-activedescendant');
      serviceOptions.forEach((option) => option.classList.remove('is-active'));
      activeServiceIndex = -1;
    };
    const openServiceOptions = () => {
      if (!serviceSelect || !serviceOptionsList) return;
      serviceOptionsList.hidden = false;
      serviceSelect.setAttribute('aria-expanded', 'true');
      const selectedIndex = serviceOptions.findIndex((option) => option.dataset.value === serviceSelect.value);
      setActiveService(selectedIndex >= 0 ? selectedIndex : 0);
    };
    const selectServiceOption = (option: HTMLElement) => {
      if (!serviceSelect) return;
      serviceSelect.value = option.dataset.value ?? '';
      serviceOptions.forEach((serviceOption) => serviceOption.setAttribute('aria-selected', String(serviceOption === option)));
      closeServiceOptions();
      serviceSelect.dispatchEvent(new Event('input', { bubbles: true }));
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    };

    if (serviceSelect) {
      listen(serviceSelect, 'click', () => {
        if (serviceSelect.getAttribute('aria-expanded') === 'true') closeServiceOptions();
        else openServiceOptions();
      });
      listen(serviceSelect, 'keydown', (event) => {
        const keyboard = event as KeyboardEvent;
        const isOpen = serviceSelect.getAttribute('aria-expanded') === 'true';
        if (keyboard.key === 'ArrowDown' || keyboard.key === 'ArrowUp') {
          keyboard.preventDefault();
          if (!isOpen) openServiceOptions();
          else setActiveService(activeServiceIndex + (keyboard.key === 'ArrowDown' ? 1 : -1));
        } else if (keyboard.key === 'Home' && isOpen) {
          keyboard.preventDefault();
          setActiveService(0);
        } else if (keyboard.key === 'End' && isOpen) {
          keyboard.preventDefault();
          setActiveService(serviceOptions.length - 1);
        } else if (keyboard.key === 'Enter' || keyboard.key === ' ') {
          keyboard.preventDefault();
          if (!isOpen) openServiceOptions();
          else if (activeServiceIndex >= 0) selectServiceOption(serviceOptions[activeServiceIndex]);
        } else if (keyboard.key === 'Escape' && isOpen) {
          keyboard.preventDefault();
          closeServiceOptions();
        }
      });
      serviceOptions.forEach((option) => {
        listen(option, 'click', () => selectServiceOption(option));
        listen(option, 'pointerenter', () => setActiveService(serviceOptions.indexOf(option)));
      });
      listen(doc, 'pointerdown', (event) => {
        if (!(event.target as Element).closest('.service-select')) closeServiceOptions();
      });
      listen(serviceSelect, 'blur', () => {
        window.setTimeout(() => {
          if (!serviceSelect.closest('.service-select')?.contains(doc.activeElement)) closeServiceOptions();
        }, 0);
      });
    }

    const getError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string => {
      if (field.name !== 'phone') return '';
      const value = field.value.trim();
      if (field.required && !value) return 'Enter your phone number.';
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
      if (startedAtField && Date.now() - Number(startedAtField.value) > 60 * 60 * 1000) startedAtField.value = String(Date.now());
      if (target.getAttribute('aria-invalid') === 'true') setError(target);
      if (status?.textContent) status.textContent = '';
    });
    listen(form, 'change', (event) => {
      const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (target.name && target.getAttribute('aria-invalid') === 'true') setError(target);
      if (status?.textContent) status.textContent = '';
    });
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
