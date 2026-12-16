(function (Drupal) {
  'use strict';

  Drupal.behaviors.skenografiaResponsiveSidebar = {
    detach(context, settings, trigger) {
      if (trigger !== 'unload') {
        return;
      }

      // Let Bootstrap release the focus trap and scroll lock before Views
      // replaces the sidebar. The original toggle will no longer exist.
      context.querySelectorAll('.js-responsive-sidebar').forEach((panel) => {
        const sidebar = window.bootstrap?.Offcanvas?.getInstance(panel);
        if (!sidebar) {
          return;
        }
        if (!panel.matches('.show, .showing, .hiding')) {
          sidebar.dispose();
          return;
        }

        panel.addEventListener('hidden.bs.offcanvas', () => {
          sidebar.dispose();
          const toggle = document.querySelector(`[aria-controls="${panel.id}"]`);
          toggle?.focus({ preventScroll: true });
        }, { once: true });
        sidebar.hide();
      });
    },
  };
})(Drupal);
