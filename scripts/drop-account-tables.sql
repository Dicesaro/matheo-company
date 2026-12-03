-- ============================================================
-- ELIMINACIÓN DE TABLAS DE CUENTAS (IRREVERSIBLE)
-- ============================================================
-- Ejecutar en: Supabase Dashboard > SQL Editor > New query
-- Proyecto: matheo-company
--
-- Borra permanentemente:
--   - public.account_movements  (movimientos de las 5 cuentas)
--   - public.account_month_config (saldo inicial por mes/cuenta)
--
-- Incluye datos, índices, constraints, triggers y políticas RLS.
-- NO se puede deshacer. Haz un backup/export antes si lo necesitas.
--
-- Opcional: consultar cuántas filas se van a borrar antes de ejecutar:
-- select 'account_movements' as tabla, count(*) as filas from public.account_movements
-- union all
-- select 'account_month_config', count(*) from public.account_month_config;
-- ============================================================

begin;

drop table if exists public.account_movements cascade;
drop table if exists public.account_month_config cascade;

commit;
