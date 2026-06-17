// electron/tenantConfig.cjs

/* =========================================================
   NOSTUR — CONFIGURACIÓN ELECTRON / TENANT MASTER

   Este archivo lo usa Electron.

   IMPORTANTE:
   - No poner acá claves privadas.
   - Este proyecto queda como NOSTUR-MASTER.
   - Cada cliente tendrá su propio clon con su tenantConfig.
========================================================= */

module.exports = {
  productName: "NOSTUR",
  tenantId: "master",
  tenantSlug: "master",
  tenantName: "NOSTUR MASTER",
  tenantLegalName: "NOSTUR",
  tenantDisplayName: "NOSTUR MASTER",
  supportEmail: "soporte@nostur.com.ar",
  updateBaseUrl: "https://updates.nostur.com.ar/master/desktop"
};