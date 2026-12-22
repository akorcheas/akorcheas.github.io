(function () {
  var consentKey = 'akorcheas.analyticsConsent';
  var measurementId = document.currentScript.getAttribute('data-google-analytics-id');
  var banner = document.createElement('div');
  var message = document.createElement('span');
  var learnMore = document.createElement('a');
  var status = document.createElement('span');
  var acceptButton = document.createElement('button');
  var rejectButton = document.createElement('button');

  if (!measurementId) {
    console.error('Google Analytics no está configurado: falta el ID de medición.');
    return;
  }

  banner.id = 'cookie-notice';
  banner.className = 'alert alert-secondary fixed-bottom rounded-0 mb-0 d-flex flex-column flex-md-row align-items-center justify-content-center gap-2';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Preferencias de cookies');
  banner.hidden = true;

  message.textContent = 'Usamos almacenamiento local para recordar tu elección. Google Analytics solo se activa si aceptas las cookies de análisis.';
  message.className = 'cookie-notice-message';

  learnMore.href = 'cookies.html';
  learnMore.textContent = 'Más información';

  status.id = 'cookie-notice-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  acceptButton.id = 'accept-analytics';
  acceptButton.className = 'btn btn-danger';
  acceptButton.type = 'button';
  acceptButton.textContent = 'Aceptar analíticas';

  rejectButton.id = 'reject-analytics';
  rejectButton.className = 'btn btn-outline-dark';
  rejectButton.type = 'button';
  rejectButton.textContent = 'Rechazar analíticas';

  banner.appendChild(message);
  banner.appendChild(learnMore);
  banner.appendChild(status);
  banner.appendChild(acceptButton);
  banner.appendChild(rejectButton);
  document.body.appendChild(banner);

  function clearAnalyticsCookies() {
    var cookieNames = document.cookie.split(';').map(function (cookie) {
      return cookie.split('=')[0].trim();
    });
    var hostnameParts = window.location.hostname.split('.');
    var rootDomain = hostnameParts.slice(-2).join('.');
    var domains = ['', '; domain=' + window.location.hostname, '; domain=.' + rootDomain];

    cookieNames.forEach(function (name) {
      if (name !== '_ga' && name.indexOf('_ga_') !== 0) {
        return;
      }

      domains.forEach(function (domain) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; SameSite=Lax';
      });
    });
  }

  function disableAnalytics() {
    window['ga-disable-' + measurementId] = true;
    clearAnalyticsCookies();
  }

  function enableAnalytics() {
    if (window.__akorcheasAnalyticsLoaded) {
      return;
    }

    window.__akorcheasAnalyticsLoaded = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);

    var analyticsScript = document.createElement('script');
    analyticsScript.async = true;
    analyticsScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    analyticsScript.onerror = function () {
      console.error('No se pudo cargar Google Analytics.');
    };
    document.head.appendChild(analyticsScript);
  }

  function readConsent() {
    try {
      return window.localStorage.getItem(consentKey);
    } catch (error) {
      console.error('No se pudo leer la preferencia de cookies.', error);
      return null;
    }
  }

  function saveConsent(choice) {
    try {
      window.localStorage.setItem(consentKey, choice);
    } catch (error) {
      console.error('No se pudo guardar la preferencia de cookies.', error);
      status.textContent = 'No se pudo guardar tu preferencia. Google Analytics no se activará.';
      if (choice === 'rejected') {
        disableAnalytics();
      }
      return;
    }

    status.textContent = '';
    banner.hidden = true;

    if (choice === 'accepted') {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
  }

  var consent = readConsent();
  if (consent === 'accepted') {
    enableAnalytics();
  } else if (consent === 'rejected') {
    disableAnalytics();
  } else {
    disableAnalytics();
    banner.hidden = false;
  }

  acceptButton.addEventListener('click', function () {
    saveConsent('accepted');
  });

  rejectButton.addEventListener('click', function () {
    saveConsent('rejected');
  });

  var manageButton = document.getElementById('manage-analytics-consent');
  if (manageButton) {
    manageButton.addEventListener('click', function () {
      status.textContent = '';
      banner.hidden = false;
      acceptButton.focus();
    });
  }
})();
