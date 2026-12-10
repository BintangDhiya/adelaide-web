# DESIGN.md — Internal Enterprise HR System (Peruri)

## 1. Visual Philosophy & Anti-Slop Rules
- **No AI Clichés:** Strictly prohibit indigo/purple gradients, glowing drop shadows, vertical accent bars (`border-l-4` next to headings), numbered gradient circles, or oversized border radii (`rounded-2xl` / `rounded-3xl`).
- **No Wireframe Annotations:** Never render developer labels like `SCREEN · ADMIN`, `Dapat dikelola`, or internal spreadsheet citations (`Sumber: sheet...`) in the UI.
- **Flat Hierarchy:** Avoid nested cards-inside-cards. Use a `bg-slate-50` page background with flat `bg-white border border-slate-200 rounded-lg` containers and `shadow-none` (or `shadow-xs` max).

## 2. Color Palette & Tokens (Tailwind + shadcn/ui)
- **Canvas:** `bg-slate-50` (`#F8FAFC`)
- **Surface:** `bg-white` (`#FFFFFF`) with `border-slate-200` (`#E2E8F0`)
- **Primary Action:** High-contrast dark slate (`bg-slate-900 hover:bg-slate-800 text-white`) or Peruri corporate navy (`#003366`).
- **Text Hierarchy:**
    - Headings: `text-slate-900 font-semibold tracking-tight`
    - Body/Cells: `text-slate-700 text-sm`
    - Metadata/Muted: `text-slate-500 text-xs`
- **Badges & Codes:** Use `variant="outline"` or subtle neutral tints (`bg-slate-100 text-slate-700 border-slate-200`) instead of bright indigo pills. Use `font-mono text-xs` strictly for competency codes (`INT`, etc.).

## 3. Typography & Spacing
- **Font:** Clean sans-serif (`Plus Jakarta Sans` or `Inter`), with `tabular-nums` on all numbers, grades, and counts.
- **Radius:** Stick to `rounded-md` (6px) for inputs, buttons, and badges; `rounded-lg` (8px) for main table containers.
- **Density:** Optimize for desktop data scanning. Table cells use `px-3 py-2.5` (compact) rather than `px-6 py-4`.

## 4. Component Architecture (shadcn/ui)
- **Single Page Header:** Combine breadcrumbs (`Admin / Direktori Kompetensi`), page title (`Kamus Kompetensi Peruri`), and primary CTA (`+ Tambah Data`) in one compact horizontal flex row.
- **Collapsible Reference Guides:** Never stack static reference panels above the fold. Place `Skala Penguasaan (L1–L5)` and `Skala Grade Jabatan` inside a collapsible `Accordion` or `Sheet` (drawer) triggered from the toolbar so the data table sits immediately above the fold.
- **Data Table Toolbar:** Keep search `Input`, `Select` filters (`Semua Kategori`, `Semua Rumpun Jabatan`), and row count (`Menampilkan 1–15 dari 340`) in one unified toolbar attached to the top of the table.
- **Table Columns:** Combine `Level` and `Nama Level` into one badge column (`L1 · Dasar`) to prevent horizontal scrolling. Keep row action buttons (`DropdownMenu` or icon buttons) pinned cleanly on the right.
