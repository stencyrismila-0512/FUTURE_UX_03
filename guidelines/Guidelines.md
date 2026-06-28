# EventSphere Design Guidelines

## Stance
Precision premium SaaS — structured, data-dense, and quietly elegant. Dark indigo sidebar anchors the layout; light slate content area provides relief. Every element earns its place through utility and clarity.

## Palette
- **Primary / Interactive:** Indigo `#4F46E5` — CTAs, active nav, focus rings
- **Secondary / Accent surfaces:** Purple `#8B5CF6` — gradient pairings, category tags
- **Accent / Urgency:** Orange `#F97316` — alerts, highlights, due-date markers
- **Success:** Emerald `#22C55E` — positive states, completed badges
- **Sidebar:** `#0D0B1E` — very dark indigo-tinted navy
- **Canvas:** `#F8FAFC` (slate-50) — page background
- **Card:** `#FFFFFF` — card surfaces with `border-slate-100 shadow-sm`

## Typography
- **Display / Headings:** Plus Jakarta Sans — weights 600–800
- **Body / UI:** Inter — weights 400–500
- **Data labels / Mono:** DM Mono — tabular numbers, timeline times, ranking marks

## Spacing & Radius
- Base radius: `rounded-xl` (12px) for inputs, table rows, chips; `rounded-2xl` (16px) for cards and panels
- Section padding: `p-5` (20px) inside cards; `p-6` (24px) page gutter
- Gap between cards: `gap-4` (16px)

## Sidebar
- Background: `#0D0B1E`
- Active item: `bg-indigo-600` with `shadow-lg shadow-indigo-900/40`
- Inactive items: `text-gray-500` — hover reveals `rgba(255,255,255,0.05)` tint
- Section dividers: `rgba(255,255,255,0.06)`

## Cards
- White background, `rounded-2xl`, `border border-slate-100 shadow-sm`
- Hover state: `hover:shadow-md` — lift without border color change unless interactable (then `hover:border-indigo-100`)

## Data Tables
- Header: `bg-slate-50/80` with `text-xs font-semibold text-slate-500`
- Rows: `divide-y divide-slate-50`; hover: `hover:bg-slate-50/60`
- Action icons: muted by default, color on hover (indigo for edit, red for delete)

## Status Badges
Rounded-full pill, ring-1 border, small font-semibold text:
- Active / Confirmed / Available → emerald
- VIP → purple
- In Progress → indigo
- Pending → amber
- Inactive / Unavailable → slate
- Urgent → red  · High → orange  · Medium → blue  · Low → slate

## Charts (recharts)
- Use `AreaChart` for trends, `BarChart` for comparisons, `LineChart` for growth, `PieChart` for distribution
- Grid: `stroke="#F1F5F9"`, `vertical={false}`, `strokeDasharray="3 3"`
- Axes: no lines/ticks, `fill="#94A3B8"` labels, `fontSize: 11`
- Tooltip: `borderRadius: 12`, `border: "1px solid #E2E8F0"`, `fontSize: 12`
- Gradient fills: subtle opacity (0.18 → 0) for area charts

## KPI Cards
- `bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md`
- Icon in a colored `w-12 h-12 rounded-xl` gradient box (white icon inside)
- Value: `text-2xl font-bold tracking-tight`; Label: `text-sm text-slate-500 font-medium`
- Change indicator: emerald ArrowUpRight + percentage + "vs last month"

## Gradient Hero Banners
Use `bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600` for progress/summary banners. White text throughout; progress bar as `bg-white/20` track with `bg-white` fill.

## Buttons
- **Primary:** `bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm shadow-indigo-200`
- **Secondary:** `border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-semibold`
- **Text link:** `text-indigo-600 hover:text-indigo-800 font-semibold text-xs`
