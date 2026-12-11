/* V3.5 — apply the master config to CSS and image elements. */
(() => {
  const cfg = window.SURYA_CONFIG || {};
  const root = document.documentElement;
  const set = (name, value) => { if (value !== undefined && value !== null && value !== '') root.style.setProperty(name, String(value)); };
  const effects = cfg.effects || {};
  const cursor = cfg.cursor || {};
  const journey = cfg.journey || {};
  const road = journey.roadside || {};
  const appearance = cfg.appearance || {};
  const display = cfg.imageDisplay || {};

  /* Global layout, typography and interaction tokens. */
  set('--site-max-width', appearance.layout?.contentMaxWidth);
  set('--site-section-gap', appearance.layout?.sectionGap);
  set('--site-nav-height', cfg.navigation?.height || appearance.layout?.navHeight);
  set('--site-card-radius', cfg.components?.cards?.radius || appearance.layout?.cardRadius);
  set('--site-button-radius', cfg.components?.buttons?.radius || appearance.layout?.buttonRadius);
  set('--site-grid-size', appearance.backgrounds?.gridSize || '46px');
  set('--site-texture-opacity', appearance.backgrounds?.textureOpacity ?? .16);
  set('--site-page-glow-opacity', appearance.backgrounds?.pageGlowOpacity ?? .12);
  set('--site-reveal-duration', `${appearance.animation?.revealDurationMs || 650}ms`);
  set('--site-hover-duration', `${appearance.animation?.hoverDurationMs || 250}ms`);
  set('--site-font-heading', appearance.typography?.heading || 'Playfair Display');
  set('--site-font-body', appearance.typography?.body || 'DM Sans');
  set('--site-base-size', appearance.typography?.baseSize || '16px');
  set('--cert-logo-tile-size', display.certificationCard?.logoTile || '84px');
  set('--cert-card-gap', display.certificationCard?.gap || '20px');
  set('--cert-card-padding', display.certificationCard?.padding || '24px');
  set('--cert-card-radius', display.certificationCard?.radius || '16px');
  set('--cert-logo-tile-size-mobile', display.certificationCard?.mobile?.logoTile || '58px');
  set('--cert-card-gap-mobile', display.certificationCard?.mobile?.gap || '14px');
  set('--cert-card-padding-mobile', display.certificationCard?.mobile?.padding || '17px');
  set('--surya-card-shadow', effects.cardShadow);
  set('--surya-glow-opacity', cursor.glowOpacity ?? effects.cursorGlow?.intensity ?? effects.glowIntensity);
  set('--journey-scroll-desktop', journey.scroll?.desktopHeight || '500svh');
  set('--journey-scroll-tablet', journey.scroll?.tabletHeight || '242svh');
  set('--journey-scroll-mobile', journey.scroll?.mobileHeight || '232svh');
  set('--journey-grass-width', road.grassWidth ? `${road.grassWidth}px` : null);
  set('--journey-grass-edge-width', road.grassEdgeWidth ? `${road.grassEdgeWidth}px` : null);
  set('--journey-sidewalk-width', road.sidewalkWidth ? `${road.sidewalkWidth}px` : null);
  set('--journey-curb-width', road.curbWidth ? `${road.curbWidth}px` : null);
  set('--journey-asphalt-width', road.asphaltWidth ? `${road.asphaltWidth}px` : null);
  set('--journey-center-width', road.centerLineWidth ? `${road.centerLineWidth}px` : null);
  set('--journey-center-dash', road.centerLineDash);
  set('--journey-grass-opacity', road.grassOpacity);
  set('--journey-grass-texture-opacity', road.grassTextureOpacity);
  set('--journey-grass-wind-angle', road.grassWindAngle);
  set('--journey-grass-wind-duration', road.grassWindDuration);
  set('--journey-pedestrian-duration', road.pedestrianWalkDuration);
  set('--journey-pedestrian-opacity', road.pedestrianOpacity);
  set('--journey-house-shadow', road.houseShadow);
  set('--journey-sidewalk-joint-opacity', road.sidewalkJointOpacity);
  set('--journey-sidewalk-start', road.sidewalkColorStart);
  set('--journey-sidewalk-mid', road.sidewalkColorMid);
  set('--journey-sidewalk-end', road.sidewalkColorEnd);
  set('--journey-asphalt-top', road.asphaltColorTop);
  set('--journey-asphalt-mid', road.asphaltColorMid);
  set('--journey-asphalt-bottom', road.asphaltColorBottom);
  set('--journey-road-center-color', road.centerLineColor);
  set('--journey-center-opacity', road.centerLineOpacity);
  set('--journey-curb-color', road.curbColor);
  set('--journey-house-roof', road.houseRoofColor);
  set('--journey-house-wall', road.houseWallColor);
  set('--journey-tree-color', road.treeCanopyColor);
  set('--journey-grass-texture-opacity', road.grassTextureOpacity);
  /* Feature toggles for optional roadside layers. */
  document.querySelectorAll('.road-grass-verge,.road-grass-texture,.road-grass-edge,.grass-patch').forEach(el => { if (road.grassLayer === false) el.style.display = 'none'; });
  document.querySelectorAll('.landscape-tree').forEach(el => { if (road.trees === false) el.style.display = 'none'; });
  const furniture = document.querySelector('.journey-street-furniture');
  if (furniture && road.streetFurniture === false) furniture.style.display = 'none';
  document.querySelectorAll('.journey-pedestrian').forEach((el, i) => {
    if (road.pedestrianAnimation === false) el.style.animation = 'none';
    if (i >= Number(road.pedestrianCount ?? 4)) el.style.display = 'none';
  });
  if (journey.routePath) {
    document.querySelectorAll('.road-grass-verge,.road-grass-texture,.road-grass-edge,.road-sidewalk,.sidewalk-joints,.road-outline,.road-curb-highlight,.road-surface,.road-texture,.road-center,.road-progress').forEach(el => el.setAttribute('d', journey.routePath));
  }
  set('--journey-avatar-ring-width', journey.avatarOptions?.ringWidth ? `${journey.avatarOptions.ringWidth}px` : null);
  const mobileRoad = road.mobile || {};
  set('--journey-grass-width-mobile', mobileRoad.grassWidth ? `${mobileRoad.grassWidth}px` : null);
  set('--journey-grass-edge-width-mobile', mobileRoad.grassEdgeWidth ? `${mobileRoad.grassEdgeWidth}px` : null);
  set('--journey-sidewalk-width-mobile', mobileRoad.sidewalkWidth ? `${mobileRoad.sidewalkWidth}px` : null);
  set('--journey-curb-width-mobile', mobileRoad.curbWidth ? `${mobileRoad.curbWidth}px` : null);
  set('--journey-asphalt-width-mobile', mobileRoad.asphaltWidth ? `${mobileRoad.asphaltWidth}px` : null);
  set('--journey-pedestrian-scale-mobile', mobileRoad.pedestrianScale || 1.1);

  /* Cursor glow: theme accent is always used unless a fixed color is specified. */
  const glow = document.getElementById('glow');
  const glowEnabled = cursor.enabled !== false && cursor.glowEnabled !== false && effects.cursorGlow?.enabled !== false;
  if (glow) {
    const size = cursor.glowSize || effects.cursorGlow?.size || effects.glowSize || '420px';
    const opacity = Number(cursor.glowOpacity ?? effects.cursorGlow?.intensity ?? effects.glowIntensity ?? .3);
    const softness = Number(cursor.glowSoftness ?? effects.cursorGlow?.softness ?? 72);
    const color = cursor.glowColor && cursor.glowColor !== 'theme' ? cursor.glowColor : 'var(--wine)';
    glow.style.width = size;
    glow.style.height = size;
    glow.style.opacity = glowEnabled ? String(Math.max(0, Math.min(1, opacity))) : '0';
    glow.style.background = `radial-gradient(circle, color-mix(in srgb, ${color} 38%, transparent), transparent ${Math.max(40, Math.min(95, softness))}%)`;
    glow.style.mixBlendMode = cursor.blendMode || 'normal';
    if (!glowEnabled) glow.hidden = true;
  }

  /* Every commonly edited image path and image size is configurable from this file. */
  const imageCfg = cfg.images || {};
  const heroImage = document.querySelector('.hero img, .hero-portrait img');
  if (heroImage && imageCfg.heroPortrait) heroImage.src = imageCfg.heroPortrait;
  const standing = document.querySelector('.standing-portrait img');
  if (standing && imageCfg.standingPortrait) standing.src = imageCfg.standingPortrait;
  const applyImageStyle = (selector, style = {}) => {
    document.querySelectorAll(selector).forEach(img => Object.entries(style).forEach(([key, value]) => {
      if (key !== 'mobile' && value !== undefined && value !== null && value !== '') img.style[key] = value;
    }));
  };
  const applyMobileImageStyle = (selector, style = {}) => {
    if (!style || !style.mobile || !window.matchMedia('(max-width: 680px)').matches) return;
    applyImageStyle(selector, style.mobile);
  };
  applyImageStyle('.hero .hpa img, .hero-portrait img', display.heroPortrait);
  applyImageStyle('.standing-portrait img', display.standingPortrait);
  applyMobileImageStyle('.standing-portrait img', display.standingPortrait);
  applyImageStyle('.project-card > img', display.projectCovers);
  applyImageStyle('.render-modal-grid img, .render-detail-grid img', display.projectGallery || display.renderCards);
  applyImageStyle('.hobby-dialog-media img, .hobby-card img', display.hobbyImages);
  Object.entries(imageCfg.contactIcons || {}).forEach(([key, src]) => {
    const socialKey = key === 'email' ? 'email' : key;
    const img = document.querySelector(`[data-social="${socialKey}"] img`);
    if (img && src) img.src = src;
  });
  const portrait = display.standingPortrait;
  if (standing && portrait) Object.entries(portrait).forEach(([key, value]) => { if (key !== 'mobile') standing.style[key] = value; });
  const contactCards = display.contactCards || cfg.components?.contact || {};
  set('--contact-icon-gap', contactCards.iconGap || '26px');
  document.querySelectorAll('.contact-icon').forEach(card => {
    if (contactCards.width) card.style.width = contactCards.width;
    if (contactCards.height) card.style.height = contactCards.height;
    if (contactCards.radius) card.style.borderRadius = contactCards.radius;
    if (contactCards.padding) card.style.padding = contactCards.padding;
  });
  const renderImages = display.renderCards || {};
  document.querySelectorAll('.render-modal-grid img,.project-card>img,.render-detail-grid img').forEach(img => {
    if (renderImages.objectFit) img.style.objectFit = renderImages.objectFit;
    if (renderImages.aspectRatio) img.style.aspectRatio = renderImages.aspectRatio;
  });
  const logoMap = {
    coa: '.certification-card[data-cert="coa"] .cert-provider-logo img',
    governmentOfIndia: '.certification-card[data-cert="amateurRadio"] .cert-provider-logo img',
    udemy: '.certification-card[data-cert="udemy"] .cert-provider-logo img',
    linkedin: '.certification-card[data-cert="linkedinDesign"] .cert-provider-logo img, .certification-card[data-cert="linkedinSpeaking"] .cert-provider-logo img',
    coursera: '.certification-card[data-cert="coursera"] .cert-provider-logo img',
    phone: '[data-social="phone"] img', gmail: '[data-social="email"] img',
    instagram: '[data-social="instagram"] img', contactLinkedin: '[data-social="linkedin"] img'
  };
  Object.entries(display.logos || {}).forEach(([key, size]) => {
    const selectors = (logoMap[key] || '').split(',').map(v => v.trim()).filter(Boolean);
    selectors.forEach(selector => document.querySelectorAll(selector).forEach(img => {
      if (size.width) img.style.width = size.width;
      if (size.height) img.style.height = size.height;
      if (size.fit) img.style.objectFit = size.fit;
      if (size.padding !== undefined) img.style.padding = size.padding;
    }));
  });
  /* Building, tree and pedestrian positions/scales are also editable in config.js. */
  (road.buildings || []).forEach((item, i) => { const el = document.querySelector(`.villa-${['one','two','three','four'][i]}`); if (el) el.setAttribute('transform', `translate(${item.x} ${item.y}) scale(${(item.scale ?? 1) * (Number(road.houseScale) || 1)})`); });
  (road.trees || []).forEach((item, i) => { const el = document.querySelectorAll('.landscape-tree')[i]; if (el) el.setAttribute('transform', `translate(${item.x} ${item.y}) scale(${item.scale ?? 1})`); });
  (road.pedestrians || []).forEach((item, i) => { const el = document.querySelectorAll('.journey-pedestrian')[i]; if (el) { el.setAttribute('transform', `translate(${item.x} ${item.y}) scale(${item.scale ?? 1})`); if (item.duration) el.style.animationDuration = item.duration; } });
  const avatar = document.getElementById('journeyTraveller');
  if (avatar) {
    const opts = journey.avatarOptions || {};
    const size = Number(opts.size || display.journeyAvatar?.width?.replace?.('px','') || journey.avatarSize || 78);
    avatar.setAttribute('width', size); avatar.setAttribute('height', size);
    avatar.setAttribute('href', journey.avatar || 'assets/images/journey-avatar.png');
    const avatarStyle = display.journeyAvatarImage || {};
    if (avatarStyle.fit) avatar.setAttribute('preserveAspectRatio', avatarStyle.fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice');
  }
  const faviconPath = appearance.favicon || 'assets/images/favicon.png';
  let favicon = document.querySelector('link[rel~="icon"]');
  if (!favicon) { favicon = document.createElement('link'); favicon.rel = 'icon'; document.head.appendChild(favicon); }
  favicon.type = 'image/png'; favicon.href = faviconPath;
})();
