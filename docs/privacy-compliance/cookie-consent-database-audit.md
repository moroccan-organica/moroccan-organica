# Cookie Consent Database Audit — `organica-prod`

**Audit Date:** December 25, 2026  
**Supabase Project:** `organica-prod` (`cxrndkybpmaeswmjsahq`)  
**Plan:** Supabase Free Plan (**500 MB** database storage limit)  
**PostgreSQL Version:** `17.6` (`aarch64-unknown-linux-gnu`)  
**Access Mode:** Strictly **read-only** MCP inspection (zero DDL/DML executed on production)

---

## 1. Existing Consent Table Check

- Queried `information_schema.tables` for `%consent%`, `%cookie%`, `%privacy%`.
- **Result:** **No application consent table exists.** Only Supabase's built-in internal `auth.oauth_consents` table was present.
- Proposed new table: `public.cookie_consent_events` (see [cookie-consent-migration.sql](./cookie-consent-migration.sql)).

---

## 2. Current Database Size & Available Headroom

Measured directly via `pg_database_size(current_database())`:

| Metric | Value |
|---|---|
| Total Database Size | **20,573,331 bytes (20 MB)** |
| Supabase Free Plan Limit | **524,288,000 bytes (500 MB)** |
| Estimated Free Headroom | **~480 MB** |
| Current Utilization | **3.92%** |
| Proposed Consent Subsystem Budget | **10 MB** (table + indexes = **2.0%** of Free Plan limit) |
| Remaining Headroom After Full 10 MB Budget | **~470 MB** |

### Top Existing Relations by Size (`public` & `private_backups`)

| Schema | Table | Total Size | Table Size | Indexes Size | RLS Enabled |
|---|---|---|---|---|---|
| `public` | `ProductTranslation` | 2928 kB | 1112 kB | 224 kB | `true` |
| `private_backups` | `ProductTranslation_backup_phase02_2` | 2280 kB | 1024 kB | 0 bytes | `true` |
| `public` | `BlogPost` | 528 kB | 80 kB | 64 kB | `true` |
| `public` | `Product` | 208 kB | 96 kB | 72 kB | `true` |
| `public` | `ProductVariant` | 200 kB | 64 kB | 96 kB | `true` |
| `public` | `ProductImage` | 184 kB | 104 kB | 40 kB | `true` |
| `public` | `StaticPageTranslation` | 112 kB | 32 kB | 48 kB | `true` |
| `public` | `CategoryTranslation` | 96 kB | 16 kB | 48 kB | `true` |
| `public` | `Order` | 80 kB | 8192 bytes | 64 kB | `true` |
| `public` | `Customer` | 64 kB | 8192 bytes | 48 kB | `true` |

All **21** existing tables across `public` and `private_backups` have **`rowsecurity = true`**.

---

## 3. Security Policies & Realtime Publication

- Public `SELECT`-only policies exist strictly on public catalog/content tables (`Product*`, `Category*`, `Blog*`, `Post*`, `StaticPage*`, `GlobalSeo*`).
- Sensitive tables (`Order`, `OrderItem`, `Customer`, `Address`, `User`, `private_backups."ProductTranslation_backup_phase02_2"`) have **zero public policies** (deny-all for `anon` / `authenticated`).
- `supabase_realtime` publication currently contains **0 tables** (`[]`). `cookie_consent_events` will **never** be added to Realtime.

---

## 4. Scheduled Cleanup Availability (`pg_cron`)

Queried `pg_available_extensions`:

| Extension | Default Version | Installed Version |
|---|---|---|
| `pg_cron` | `1.6.4` | `null` (available, not yet enabled) |
| `pg_stat_statements` | `1.11` | `1.11` |
| `pgcrypto` | `1.3` | `1.3` |

`pg_cron 1.6.4` is available on the current Supabase project and can be optionally enabled after owner approval to run `public.cleanup_expired_cookie_consent_events(180, 1000)` weekly (Sundays `03:15 UTC`). Alternatively, the same bounded cleanup function can be invoked via a manual SQL run or lightweight scheduled endpoint.
