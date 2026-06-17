// src/config/tenantConfig.ts

/* =========================================================
   NOSTUR — CONFIGURACIÓN DE CLIENTE / TENANT

   Este archivo centraliza la configuración por cliente.

   IMPORTANTE:
   - NOSTUR es el producto.
   - Este proyecto queda como NOSTUR-MASTER.
   - Cada cliente tendrá su propio clon:
     ejemplo: nostur-nossix, nostur-cliente2, etc.
   - Para cada nuevo cliente se cambia esta configuración.
========================================================= */

export type NosturTenantModules = {
  home: boolean;
  comunicaciones: boolean;
  clientes: boolean;
  carritos: boolean;
  presupuestos: boolean;
  caja: boolean;
  files: boolean;
  facturas: boolean;
  metas: boolean;
  nia: boolean;
  cande: boolean;
  configuracion: boolean;
};

export type NosturTenantConfig = {
  productName: string;
  tenantId: string;
  tenantSlug: string;
  tenantName: string;
  tenantLegalName: string;
  tenantDisplayName: string;
  supportEmail: string;
  updateBaseUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  modules: NosturTenantModules;
};

export const tenantConfig: NosturTenantConfig = {
  productName: "NOSTUR",

  tenantId: "master",
  tenantSlug: "master",
  tenantName: "NOSTUR MASTER",
  tenantLegalName: "NOSTUR",
  tenantDisplayName: "NOSTUR MASTER",

  supportEmail: "soporte@nostur.com.ar",

  updateBaseUrl: "https://updates.nostur.com.ar/master/desktop",

  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",

  modules: {
    home: true,
    comunicaciones: true,
    clientes: true,
    carritos: true,
    presupuestos: true,
    caja: true,
    files: true,
    facturas: true,
    metas: true,
    nia: true,
    cande: true,
    configuracion: true
  }
};