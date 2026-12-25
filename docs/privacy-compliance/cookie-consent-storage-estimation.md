# Cookie Consent Storage Estimation & Retention Strategy

**Project:** `organica-prod` (`cxrndkybpmaeswmjsahq`, Supabase Free Plan — 500 MB DB limit)  
**Target Table:** `public.cookie_consent_events`  
**Initial Storage Budget:** **10 MB** (`10,485,760 bytes`, table + indexes combined)  
**Additional Supabase Monthly Cost:** **\$0.00 / month** (remains well within Free Plan limits)

---

## 1. Exact Compact Row-Size Calculation (PostgreSQL 17.6, 64-bit)

Column ordering is aligned to minimize 8-byte `MAXALIGN` padding:

| Component | PostgreSQL Type | Bytes | Notes |
|---|---|---|---|
| Heap Tuple Header | internal | 24 B | Standard PG tuple header |
| `id` | `bigint GENERATED ALWAYS AS IDENTITY` | 8 B | 50% smaller than UUID PK |
| `created_at` | `timestamptz NOT NULL DEFAULT now()` | 8 B | Server-generated timestamp |
| `consent_id` | `uuid NOT NULL` | 16 B | Random pseudonymous v4 UUID |
| `idempotency_key` | `uuid NOT NULL` | 16 B | Duplicate/retry prevention |
| `action` | `public.consent_action` (ENUM) | 4 B | `'accepted'`, `'rejected'`, `'customized'`, `'withdrawn'` |
| `functional` | `boolean NOT NULL` | 1 B | Consent flag |
| `analytics` | `boolean NOT NULL` | 1 B | Consent flag |
| `marketing` | `boolean NOT NULL` | 1 B | Consent flag |
| `policy_version` | `varchar(32) NOT NULL` | ~14 B | e.g., `'2026-12-25.v1'` (1B len + 13B) |
| Alignment Padding + Line Pointer | internal | ~7 B | Padded to 8-byte boundary + 4B item ptr |
| **Heap Row Total** | | **~100 B / row** | Zero TOAST overhead |

### Essential Index Overhead (3 Indexes Only)
1. `PRIMARY KEY (id)` (bigint B-tree): **~30 B / row**
2. `UNIQUE INDEX cookie_consent_events_idempotency_key_uidx (idempotency_key)` (UUID B-tree): **~48 B / row**
3. `INDEX cookie_consent_events_created_at_idx (created_at)` (timestamptz B-tree): **~30 B / row**
- Plus ~20% B-tree page fillfactor / free-space slack: **~35–42 B / row**

> **Conservative Planning Estimate:** **~250 bytes / row** (heap + all 3 indexes + page overhead combined).

*(Note: After migration approval on staging/production, exact live byte sizes are measured via `SELECT * FROM public.cookie_consent_storage_status();`.)*

---

## 2. Projected Storage Growth by Explicit Consent Volume

Because events are written **only** when a user explicitly submits or changes consent (never on page views, refreshes, navigation, or EN/FR/AR switches):

| Explicit Decisions / Month | 180-Day Steady State (Rows) | Est. Table + Index Size | % of 10 MB Budget | % of 500 MB Free Plan |
|---|---|---|---|---|
| 500 / mo | 3,000 | **0.75 MB** | 7.5% | 0.15% |
| 1,500 / mo | 9,000 | **2.25 MB** | 22.5% | 0.45% |
| 3,000 / mo | 18,000 | **4.50 MB** | 45.0% | 0.90% |
| 5,000 / mo | 30,000 | **7.50 MB** | 75.0% | 1.50% |
| 6,600 / mo | 39,600 | **9.90 MB** | 99.0% | 1.98% |

**Capacity under 10 MB budget:** approximately **38,000–42,000 consent events** before reaching 10 MB.

---

## 3. Storage Budget Thresholds & Safe Response Policy

Monitored via `public.cookie_consent_storage_status()` (no DB reads on normal page navigation):

| Threshold | Status | Required Action |
|---|---|---|
| `< 7.0 MB` (`< 70%`) | `OK` | Normal operation; weekly batched cleanup removes expired rows only |
| `7.0 MB – 8.49 MB` (`70–84%`) | `WARNING_70` | Review volume for abnormal spikes / bots; verify scheduled cleanup job is active |
| `8.5 MB – 9.99 MB` (`85–99%`) | `CRITICAL_85` | Run archived export of oldest expired/eligible rows if needed; review rate-limit settings |
| `>= 10.0 MB` (`100%`) | `BUDGET_REACHED_100` | Alert owner immediately; export older evidence to encrypted offline backup or adjust budget with owner approval. **Never silently discard unexpired consent evidence.** |

---

## 4. Retention Strategy & PostgreSQL Space Reuse

- **Cookie Lifetime (`mo_consent_v1`)** = **180 days** (6 months, matching CNIL/EDPB re-prompting practice).
- **Evidence Log Retention (`p_retention_days`)** = configurable parameter, **initial proposal 180 days** to protect the Supabase Free Plan while aligning with the active consent lifecycle.
  - *Legal Note:* Cookie expiration and evidence retention do **not** have to be identical. If Moroccan legal counsel (Law 09-08) or EU/UK counsel (GDPR Art. 5(2)/7(1) accountability) recommends keeping consent proof for **12–36 months**, simply pass `p_retention_days => 365` (or `1095`) — at 1,500 decisions/month, 12 months is still only **~4.5 MB** (`0.9%` of Free Plan).
- **Batched Cleanup:** `cleanup_expired_cookie_consent_events(180, 1000)` deletes at most `1,000` expired rows per call ordered by `created_at ASC`, with a hard safety floor preventing `p_retention_days < 30`.
- **How PostgreSQL Reuses Freed Space:** Regular `DELETE` marks dead tuples so PostgreSQL's **autovacuum** reclaims them inside the **Free Space Map (FSM)** for future `INSERT`s — table size stabilizes at steady state without shrinking OS file size. Only run `VACUUM FULL` during low-traffic maintenance if a rare massive burst needs physical file shrinkage back to disk.

---

## 5. Final Cost Summary

| Service | Current Plan | Added Consent Logging Cost |
|---|---|---|
| **Supabase Database** | Free Plan (`500 MB` limit, currently `20 MB` used) | **\$0.00 / mo** (~0.75–4.50 MB steady state) |
| **Vercel** | Pro Plan (`POST /api/privacy/consent-event` only on explicit clicks) | **Negligible** (zero invocations on page views/refreshes) |
| **Paid Add-ons / Upgrades** | None requested or activated | **\$0.00 / mo** |
