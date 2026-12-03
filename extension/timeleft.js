(() => {
  'use strict';
  if (location.protocol !== 'https:' || location.hostname !== 'app.timeleft.com' || window.top !== window) return;
  // Enable selection on every route, including navigation within the app.
  document.documentElement.setAttribute('data-timeleft-selectable', '');
})();
