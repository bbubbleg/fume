# FumeRecycle AI Development Instructions

## Project Overview

FumeRecycle is a B2B vape recycling & incentive platform for gas stations and convenience stores. It operates two programs:

### 1. **Recycling Roulette Program** (Primary)

- Customers scan **store-location QR code** at checkout
- Fill recycling form: vape model/brand, DNI, contact
- Enter roulette (random win/loss for promotional prize)
- **If wins**: promotional inventory at store decreases by 1
- **Recycled vape** logged to store inventory (tracked per product/store)
- **Admin manages**: promotional stock per store, recycled vapes inventory per store

### 2. **Points/Rewards Program** (Secondary)

- Each vape box has unique **product QR code**
- Customer scans → points added to DNI-linked account
- Web profile shows accumulated points & redeemable rewards
- **Admin manages**: reward catalog, point values, stock per store

### Three Client Apps

- **Admin Dashboard** (Vue 3 + TypeScript + TailAdmin) — inventory, analytics, settings
- **Mobile App** (Flutter) — QR scanner, roulette, profile
- **Web Client** (Nuxt 3) — landing page, QR redirect to form, user profile

**Core Admin Features**: Manage stores, products, rewards, promotional inventory, recycled inventory, client participation

---

## Critical Architecture Decisions

### 1. Supabase as Single Source of Truth

- **All data flows through Supabase PostgREST API** via auto-generated types
- Generated types live in `admin-dashboard/src/types/supabase.ts` (1700+ lines)
- Services use `createClient<Database>()` for type safety (see `supabase.ts`)
- **Important**: Some custom tables like `vape_products` don't have generated types yet → use `supabase as any` with eslint disable

### 2. Service Layer Pattern

Each domain (stores, products, rewards) has a dedicated service:

```typescript
// admin-dashboard/src/services/{products|rewards|stores}.service.ts
export const productsService = {
  async getAll() {
    /* fetch vape_products */
  },
  async create(product: ProductInsert) {
    /* insert */
  },
  async update(id, product) {
    /* update */
  },
  async deactivate(id) {
    /* soft delete */
  },
}
```

- Always use `normalizeProduct()` helper to filter `undefined` fields before insert
- Services handle all Supabase queries—never call supabase directly in components

### 3. Vue Component Structure

All views follow this pattern:

```vue
<template>
  <AdminLayout>
    <!-- Page content with tables/modals -->
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
// Import services & components
// Define refs, computed, methods
</script>

<style scoped>
/* Tailwind + custom CSS (see examples below) */
</style>
```

### 4. Modal & Form Patterns

Modal components use consistent structure (see `ProductFormModal.vue`, `RewardFormModal.vue`):

- Overlay div with `@click.self="$emit('close')"` closes only on overlay click
- Header with title and close button (×)
- Body with form group divs (grid layout, labels, inputs)
- Footer with Cancel/Submit buttons
- Always emit `'close'` and `'saved'` events
- Validation in `handleSubmit()` method before service call

### 5. Table & List View Pattern

All list views (ProductsList, RewardsList):

- Loading spinner while fetching
- SVG icons (not emojis) for edit/delete/add actions
- Modal for create/edit forms
- Inline action buttons with hover states
- Empty state when no data
- `router-link` for detail views (ProductsList → ProductDetailView)

---

## Database Schema Essentials

### Core Tables (Supabase PostgreSQL)

**User & Auth**
| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **auth.users** | Supabase auth | `id`, `email`, `created_at` |
| **profiles** | User profiles | `id` (FK auth.users), `full_name`, `dni`, `points`, `status` |

**Stores & Locations**
| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **stores** | Gas stations, convenience stores | `id`, `name`, `location`, `latitude`, `longitude`, `status` |
| **store_reward_inventory** | Promotional stock per store | `store_id`, `reward_id`, `quantity`, `min_quantity_alert` |
| **store_product_inventory** | Recycled vape count per store | `store_id`, `product_id`, `quantity` |

**Products & Rewards**
| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **vape_products** | Product catalog (what customers recycle) | `id`, `model`, `brand`, `points_value`, `recycle_points`, `image_url`, `status` |
| **product_qr_codes** | Unique QR per vape box (rewards program) | `id`, `product_id`, `qr_code_unique`, `status` |
| **rewards** | Promotional prizes (roulette prizes) | `id`, `name`, `type` (promo/discount), `value`, `points_required`, `image_url`, `status` |

**Transactions & Logs**
| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **recycle_logs** | Roulette participation + recycling record | `id`, `user_id`, `store_id`, `product_id`, `reward_won` (FK rewards or null), `created_at` |
| **rewards_claimed** | User reward redemptions | `id`, `user_id`, `reward_id`, `claimed_at` |
| **points_history** | Points transactions | `id`, `user_id`, `points_delta`, `reason` (recycled/roulette_win/redeemed), `created_at` |
| **qr_scans** | Product QR scan tracking (points) | `id`, `user_id`, `qr_code_id`, `store_id`, `scanned_at` |

### Data Flow Diagram

```
RECYCLING ROULETTE:
  Store QR Code Scan → Recycling Form (vape model, DNI) → recycle_logs entry
  → random(0,1) chance → if win: store_reward_inventory ↓1, rewards_claimed entry
  → recycled vape tracked in store_product_inventory

POINTS/REWARDS:
  Product QR Code Scan → qr_scans entry → points_history +N
  → User profile points increased → can redeem via rewards_claimed
```

### Row Level Security (RLS)

All tables have RLS enabled. Service accounts use `VITE_SUPABASE_SERVICE_ROLE_KEY` for admin operations.

---

## Development Workflows

### Admin Dashboard Setup

```bash
cd admin-dashboard
npm install
npm run dev          # Vite dev server on :5173
npm run type-check   # Check TypeScript
npm run lint         # ESLint + Prettier
```

### Environment Variables

Create `.env` in `admin-dashboard/`:

```
VITE_SUPABASE_URL=https://[project].supabase.co
VITE_SUPABASE_ANON_KEY=[anon-key]
```

### Generate TypeScript Types

After schema changes in Supabase:

```bash
# Run in Supabase dashboard or CLI
supabase gen types typescript > src/types/supabase.ts
```

### Build & Deploy

```bash
npm run build        # Production build to dist/
# Deploy dist/ to static hosting (Vercel/Netlify)
```

---

## Common Patterns & Conventions

### Form Validation Pattern

```typescript
async function handleSubmit() {
  error.value = ''

  // Step 1: Validate inputs
  if (!formData.value.model.trim()) {
    error.value = 'El modelo es obligatorio'
    return
  }

  // Step 2: Normalize data
  const payload = {
    ...formData.value,
    points_value: Number(formData.value.points_value),
  }

  // Step 3: Call service & handle errors
  submitting.value = true
  try {
    if (isEditing.value) {
      await productsService.update(product.id, payload)
    } else {
      await productsService.create(payload)
    }
    emit('saved')
    emit('close')
  } catch (err) {
    error.value = 'Error occurred'
  } finally {
    submitting.value = false
  }
}
```

### Status Badge Classes

```typescript
function statusClass(status: string | null | undefined) {
  return {
    status: true,
    'status-active': status === 'active',
    'status-inactive': status === 'inactive',
  }
}

// CSS:
.status { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.25rem 0.75rem; border-radius: 9999px; font-weight: 600; }
.status-active { background: #dcfce7; color: #166534; }
.status-inactive { background: #fee2e2; color: #991b1b; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
```

### SVG Icon Pattern

```vue
<!-- Edit button -->
<button @click="edit(item)">
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
  </svg>
</button>

<!-- CSS for icons -->
.icon-sm { width: 18px; height: 18px; stroke-width: 2.5px; }
```

### Tailwind Grid Patterns

```vue
<!-- Two column form -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div class="form-group"><!-- field --></div>
  <div class="form-group"><!-- field --></div>
</div>

<!-- Table with responsive columns -->
<table>
  <thead>
    <tr>
      <th>Column 1</th>
      <th class="text-right">Right-aligned</th>
    </tr>
  </thead>
</table>
```

---

## Key Files by Purpose

### Services

- `src/services/supabase.ts` — Supabase client + auth setup + helper types
- `src/services/products.service.ts` — CRUD for vape_products
- `src/services/rewards.service.ts` — CRUD for rewards
- `src/services/stores.service.ts` — CRUD for stores
- `src/services/stores-extended.service.ts` — Stats, inventory, activity for store detail page

### Views (Pages)

- `src/views/products/ProductsList.vue` — List all products with CRUD modals
- `src/views/products/ProductDetailView.vue` — View single product + inventory per store
- `src/views/rewards/RewardsList.vue` — List all rewards with CRUD modals
- `src/views/stores/index.vue` — List all stores
- `src/views/stores/StoreDetails.vue` — Store stats, inventory, activity logs

### Components

- `src/components/products/ProductFormModal.vue` — Create/edit product (with image preview)
- `src/components/products/TransferModal.vue` — Transfer inventory between stores
- `src/components/rewards/RewardFormModal.vue` — Create/edit reward
- `src/components/stores/StoreFormModal.vue` — Create/edit store
- `src/components/layout/AdminLayout.vue` — Main layout with sidebar/header

### Types

- `src/types/supabase.ts` — Generated types for all Supabase tables (auto-generated, DO NOT EDIT manually)

### Router

- `src/router/index.ts` — All routes with `requiresAuth` meta flag; auth guard checks localStorage for token

---

## Debugging Tips

### "Property does not exist" on Supabase table

→ Table not in generated types. Use `supabase as any` with `@ts-ignore` or `@eslint-disable`

### Modal not closing

→ Check that parent component is setting ref to `false` in `@close` handler

### Data not loading in table

→ Check browser network tab for Supabase API response; ensure RLS policies allow anon access or add auth header

### Vite build error with CSS

→ Check for malformed selectors in `<style scoped>` (e.g., `th,td {` must have closing `}`)

---

## Next Steps / Priority Roadmap

### Phase 1: Admin Inventory Management (Current)

- [x] Products CRUD (vape_products) with image preview
- [x] Rewards CRUD (rewards)
- [x] Stores CRUD (with location)
- [x] Product detail page showing recycled count per store
- [ ] Promotional inventory management (store_reward_inventory)
  - Add inventory adjustment UI
  - Set min quantity alerts
  - Track promotional usage per roulette spin
- [ ] Recycled vape inventory dashboard
  - Show count per product per store
  - Manual adjustment/correction
  - Historical tracking

### Phase 2: Client Participation Tracking

- [ ] Clients list (profiles) with recycling attempts
- [ ] Roulette spin history (recycle_logs) filtered by store
- [ ] Win/loss statistics per store
- [ ] Points transactions history (points_history)

### Phase 3: Mobile & Web Client Features

- [ ] Mobile app QR scanner (store + product codes)
- [ ] Roulette UI (spinning animation, win/loss result)
- [ ] User profile page (points, claimed rewards)
- [ ] Web landing page with QR redirect logic

### Phase 4: Analytics & Optimization

- [ ] Recycling statistics (trends, top products)
- [ ] Promotional efficiency (win rate, cost per recycling)
- [ ] Points leaderboard per store
- [ ] Real-time inventory alerts
