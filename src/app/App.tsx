import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  LayoutDashboard, Users, CalendarDays, Truck, CheckSquare, BarChart3,
  Bell, Search, Settings, TrendingUp, DollarSign, Calendar, Star, Plus,
  MoreHorizontal, Phone, MapPin, Edit2, Trash2, ArrowUpRight, Music, Camera,
  Utensils, Palette, CheckCircle, FileText, Layers, ChevronRight,
} from "lucide-react";

// ─── PALETTE CONSTANTS ──────────────────────────────────────
const C = {
  indigo: "#4F46E5",
  purple: "#8B5CF6",
  orange: "#F97316",
  green: "#22C55E",
  amber: "#F59E0B",
  red: "#EF4444",
  sidebar: "#0D0B1E",
};

// ─── MOCK DATA ───────────────────────────────────────────────

const clients = [
  { id: 1, name: "Sophia Hartwell", company: "Hartwell Corp", email: "sophia@hartwell.com", phone: "+1 555 234 5678", eventType: "Corporate Gala", budget: 45000, status: "Active", events: 3, initials: "SH" },
  { id: 2, name: "Marcus Chen", company: "Chen Ventures", email: "marcus@chenventures.com", phone: "+1 555 345 6789", eventType: "Product Launch", budget: 28000, status: "Active", events: 2, initials: "MC" },
  { id: 3, name: "Isabella Moreau", company: "Moreau Group", email: "isabella@moreau.fr", phone: "+1 555 456 7890", eventType: "Wedding", budget: 75000, status: "VIP", events: 1, initials: "IM" },
  { id: 4, name: "James Okafor", company: "Okafor Industries", email: "james@okafor.ng", phone: "+1 555 567 8901", eventType: "Conference", budget: 32000, status: "Active", events: 4, initials: "JO" },
  { id: 5, name: "Priya Nair", company: "Nair Enterprises", email: "priya@nair.in", phone: "+1 555 678 9012", eventType: "Award Ceremony", budget: 18500, status: "Inactive", events: 1, initials: "PN" },
  { id: 6, name: "Lucas Fontaine", company: "Fontaine Media", email: "lucas@fontainemedia.com", phone: "+1 555 789 0123", eventType: "Brand Activation", budget: 22000, status: "Active", events: 2, initials: "LF" },
  { id: 7, name: "Aisha Rahman", company: "Rahman Holdings", email: "aisha@rahmans.ae", phone: "+1 555 890 1234", eventType: "Charity Gala", budget: 55000, status: "VIP", events: 2, initials: "AR" },
  { id: 8, name: "Dmitri Volkov", company: "Volkov Capital", email: "dmitri@volkov.ru", phone: "+1 555 901 2345", eventType: "Investor Summit", budget: 40000, status: "Active", events: 1, initials: "DV" },
];

const initialKanban: Record<string, KanbanCard[]> = {
  Inquiry: [
    { id: "e1", title: "Tech Summit 2025", client: "Chen Ventures", date: "Aug 15", budget: 28000, guests: 200, priority: "High" },
    { id: "e2", title: "Autumn Gala Night", client: "Fontaine Media", date: "Sep 20", budget: 22000, guests: 150, priority: "Medium" },
  ],
  Planning: [
    { id: "e3", title: "Executive Retreat", client: "Volkov Capital", date: "Jul 8", budget: 40000, guests: 80, priority: "High" },
    { id: "e4", title: "Product Launch 3.0", client: "Hartwell Corp", date: "Jul 30", budget: 35000, guests: 300, priority: "High" },
  ],
  Confirmed: [
    { id: "e5", title: "Moreau Wedding", client: "Moreau Group", date: "Jun 28", budget: 75000, guests: 250, priority: "VIP" },
    { id: "e6", title: "Okafor Conference", client: "Okafor Industries", date: "Jul 5", budget: 32000, guests: 400, priority: "Medium" },
  ],
  Ongoing: [
    { id: "e7", title: "Rahman Charity Ball", client: "Rahman Holdings", date: "Jun 12", budget: 55000, guests: 500, priority: "VIP" },
  ],
  Completed: [
    { id: "e8", title: "Nair Awards 2025", client: "Nair Enterprises", date: "May 22", budget: 18500, guests: 200, priority: "Low" },
    { id: "e9", title: "Spring Conference", client: "Hartwell Corp", date: "Apr 14", budget: 26000, guests: 350, priority: "Medium" },
  ],
};

type KanbanCard = { id: string; title: string; client: string; date: string; budget: number; guests: number; priority: string };

const vendors = [
  { id: 1, name: "Le Petit Bistro Catering", category: "Catering", rating: 4.9, reviews: 87, price: "$$$", availability: "Available", location: "Downtown", contact: "+1 555 111 2222", events: 34 },
  { id: 2, name: "Luminary Photography", category: "Photography", rating: 4.8, reviews: 112, price: "$$$$", availability: "Available", location: "Midtown", contact: "+1 555 222 3333", events: 58 },
  { id: 3, name: "Bloom & Blossom Decor", category: "Decoration", rating: 4.7, reviews: 65, price: "$$$", availability: "Busy", location: "West Side", contact: "+1 555 333 4444", events: 41 },
  { id: 4, name: "Harmony Live Music", category: "Music", rating: 4.9, reviews: 93, price: "$$$", availability: "Available", location: "Eastside", contact: "+1 555 444 5555", events: 72 },
  { id: 5, name: "Fusion Kitchen Co.", category: "Catering", rating: 4.6, reviews: 54, price: "$$", availability: "Available", location: "Suburbs", contact: "+1 555 555 6666", events: 29 },
  { id: 6, name: "Frame & Moment Studio", category: "Photography", rating: 4.5, reviews: 38, price: "$$$", availability: "Unavailable", location: "Uptown", contact: "+1 555 666 7777", events: 21 },
  { id: 7, name: "Enchanted Spaces", category: "Decoration", rating: 4.8, reviews: 76, price: "$$$$", availability: "Available", location: "Downtown", contact: "+1 555 777 8888", events: 48 },
  { id: 8, name: "The String Quartet", category: "Music", rating: 5.0, reviews: 44, price: "$$$$", availability: "Busy", location: "Midtown", contact: "+1 555 888 9999", events: 37 },
];

const tasks = [
  { id: 1, title: "Finalize venue contract for Moreau Wedding", assignee: "Sarah K.", due: "Jun 25", priority: "Urgent", status: "In Progress", event: "Moreau Wedding" },
  { id: 2, title: "Confirm catering headcount for Okafor Conference", assignee: "Mike T.", due: "Jun 30", priority: "High", status: "Pending", event: "Okafor Conference" },
  { id: 3, title: "Send invitations for Tech Summit 2025", assignee: "Lisa R.", due: "Jul 1", priority: "High", status: "Pending", event: "Tech Summit 2025" },
  { id: 4, title: "Arrange airport transfers for Volkov Retreat", assignee: "James W.", due: "Jul 5", priority: "Medium", status: "Completed", event: "Executive Retreat" },
  { id: 5, title: "Review AV equipment checklist", assignee: "Sarah K.", due: "Jun 28", priority: "Medium", status: "In Progress", event: "Rahman Charity Ball" },
  { id: 6, title: "Coordinate florist delivery schedule", assignee: "Anna P.", due: "Jun 27", priority: "Medium", status: "Pending", event: "Moreau Wedding" },
  { id: 7, title: "Photographer briefing session", assignee: "Mike T.", due: "Jun 29", priority: "Low", status: "Completed", event: "Rahman Charity Ball" },
  { id: 8, title: "Guest dietary requirements collection", assignee: "Lisa R.", due: "Jul 3", priority: "High", status: "Pending", event: "Okafor Conference" },
  { id: 9, title: "Prepare event run-of-show document", assignee: "James W.", due: "Jun 26", priority: "Urgent", status: "In Progress", event: "Moreau Wedding" },
  { id: 10, title: "Budget reconciliation for Nair Awards", assignee: "Anna P.", due: "Jun 24", priority: "Low", status: "Completed", event: "Nair Awards 2025" },
];

const revenueData = [
  { month: "Jan", revenue: 42000, target: 40000 },
  { month: "Feb", revenue: 38000, target: 42000 },
  { month: "Mar", revenue: 55000, target: 45000 },
  { month: "Apr", revenue: 48000, target: 48000 },
  { month: "May", revenue: 62000, target: 52000 },
  { month: "Jun", revenue: 58000, target: 55000 },
  { month: "Jul", revenue: 71000, target: 60000 },
  { month: "Aug", revenue: 68000, target: 63000 },
];

const categoryData = [
  { name: "Corporate", value: 38, color: C.indigo },
  { name: "Wedding", value: 27, color: C.purple },
  { name: "Conference", value: 19, color: C.orange },
  { name: "Social", value: 16, color: C.green },
];

const clientGrowthData = [
  { month: "Jan", clients: 24 },
  { month: "Feb", clients: 28 },
  { month: "Mar", clients: 31 },
  { month: "Apr", clients: 35 },
  { month: "May", clients: 38 },
  { month: "Jun", clients: 44 },
  { month: "Jul", clients: 49 },
  { month: "Aug", clients: 56 },
];

const teamPerf = [
  { name: "Sarah K.", initials: "SK", events: 18, satisfaction: 96, revenue: 145000 },
  { name: "Mike T.", initials: "MT", events: 14, satisfaction: 94, revenue: 112000 },
  { name: "Lisa R.", initials: "LR", events: 12, satisfaction: 97, revenue: 98000 },
  { name: "James W.", initials: "JW", events: 10, satisfaction: 92, revenue: 84000 },
  { name: "Anna P.", initials: "AP", events: 8, satisfaction: 98, revenue: 71000 },
];

const recentActivities = [
  { id: 1, action: "New event created", detail: "Moreau Wedding confirmed for Jun 28", time: "2 min ago", type: "event" },
  { id: 2, action: "Client onboarded", detail: "Dmitri Volkov — Volkov Capital", time: "1 hr ago", type: "client" },
  { id: 3, action: "Payment received", detail: "$28,500 from Rahman Holdings", time: "3 hr ago", type: "payment" },
  { id: 4, action: "Task completed", detail: "Airport transfers arranged by James W.", time: "5 hr ago", type: "task" },
  { id: 5, action: "Vendor booked", detail: "Luminary Photography confirmed", time: "Yesterday", type: "vendor" },
];

const upcomingEvents = [
  { title: "Moreau Wedding", date: "Jun 28", venue: "Grand Ballroom, Ritz Carlton", guests: 250 },
  { title: "Okafor Conference", date: "Jul 5", venue: "Convention Center A", guests: 400 },
  { title: "Executive Retreat", date: "Jul 8", venue: "Highland Resort", guests: 80 },
  { title: "Product Launch 3.0", date: "Jul 30", venue: "Innovation Hub", guests: 300 },
];

// ─── SHARED ATOMS ───────────────────────────────────────────

const BADGE_STYLES: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  VIP: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
  Inactive: "bg-slate-100 text-slate-500 ring-1 ring-slate-200",
  Urgent: "bg-red-50 text-red-700 ring-1 ring-red-200",
  High: "bg-orange-50 text-orange-700 ring-1 ring-orange-200",
  Medium: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Low: "bg-slate-50 text-slate-500 ring-1 ring-slate-200",
  "In Progress": "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  Pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Available: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Confirmed: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  Busy: "bg-orange-50 text-orange-700 ring-1 ring-orange-200",
  Unavailable: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

function Badge({ label }: { label: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${BADGE_STYLES[label] ?? "bg-slate-100 text-slate-600"}`}>
      {label}
    </span>
  );
}

const AVATAR_COLORS = [
  "bg-indigo-100 text-indigo-700",
  "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700",
  "bg-emerald-100 text-emerald-700",
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
];

function Av({ initials, size = "md" }: { initials: string; size?: "sm" | "md" }) {
  const color = AVATAR_COLORS[initials.charCodeAt(0) % AVATAR_COLORS.length];
  const sz = size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm";
  return (
    <div className={`${sz} ${color} rounded-full flex items-center justify-center font-semibold flex-shrink-0`}>
      {initials}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function KpiCard({ icon: Icon, label, value, change, gradient }: { icon: any; label: string; value: string; change: string; gradient: string }) {
  return (
    <Card className="p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tracking-tight">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs text-emerald-600 font-semibold">{change}</span>
            <span className="text-xs text-slate-400 ml-0.5">vs last month</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center shadow-sm`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </Card>
  );
}

// ─── OVERVIEW ───────────────────────────────────────────────

function OverviewView({ setView }: { setView: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Good morning, Alex 👋</h1>
          <p className="text-sm text-slate-500 mt-0.5">Here&apos;s what&apos;s happening across your portfolio today.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <KpiCard icon={Calendar} label="Total Events" value="142" change="+12%" gradient="bg-gradient-to-br from-indigo-500 to-indigo-600" />
        <KpiCard icon={Users} label="Active Clients" value="58" change="+8%" gradient="bg-gradient-to-br from-purple-500 to-purple-600" />
        <KpiCard icon={DollarSign} label="Revenue YTD" value="$442K" change="+23%" gradient="bg-gradient-to-br from-orange-500 to-orange-600" />
        <KpiCard icon={TrendingUp} label="Upcoming Events" value="24" change="+5%" gradient="bg-gradient-to-br from-emerald-500 to-emerald-600" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-slate-900">Monthly Revenue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Actual vs target — 2025</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 inline-block rounded bg-indigo-500" />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 inline-block rounded bg-purple-400" />Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.indigo} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={C.indigo} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gTgt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.purple} stopOpacity={0.1} />
                  <stop offset="100%" stopColor={C.purple} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} width={42} />
              <Tooltip
                formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
                contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
              />
              <Area type="monotone" dataKey="revenue" stroke={C.indigo} strokeWidth={2.5} fill="url(#gRev)" dot={false} />
              <Area type="monotone" dataKey="target" stroke={C.purple} strokeWidth={1.5} strokeDasharray="5 4" fill="url(#gTgt)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">Event Categories</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-3">Distribution by type</p>
          <ResponsiveContainer width="100%" height={155}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={48} outerRadius={66} paddingAngle={4} dataKey="value">
                {categoryData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${v}%`, ""]} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-1">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs text-slate-600">{cat.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-700">{cat.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
          <div className="space-y-3.5">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  a.type === "event" ? "bg-indigo-400" :
                  a.type === "payment" ? "bg-emerald-400" :
                  a.type === "client" ? "bg-purple-400" : "bg-orange-400"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800">{a.action}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{a.detail}</p>
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0 mt-0.5">{a.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Upcoming Events</h3>
            <button onClick={() => setView("pipeline")} className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-0.5">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {upcomingEvents.map((ev, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">{ev.title}</p>
                  <p className="text-xs text-slate-500 truncate">{ev.venue}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-indigo-600">{ev.date}</p>
                  <p className="text-xs text-slate-400">{ev.guests} guests</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Urgent Tasks</h3>
            <button onClick={() => setView("tasks")} className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-0.5">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {tasks.filter((t) => t.priority === "Urgent" || t.status === "In Progress").slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${t.priority === "Urgent" ? "bg-red-400" : "bg-orange-400"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-800 leading-snug">{t.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs text-slate-400">{t.assignee}</span>
                    <span className="text-slate-200">·</span>
                    <span className="text-xs text-orange-500 font-semibold">Due {t.due}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── CLIENTS ────────────────────────────────────────────────

function ClientsView() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = clients.filter(
    (c) =>
      (filter === "All" || c.status === filter) &&
      (c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Client Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage relationships, events, and budgets</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Clients", value: clients.length, accent: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "VIP Clients", value: clients.filter((c) => c.status === "VIP").length, accent: "text-purple-600", bg: "bg-purple-50" },
          { label: "Active", value: clients.filter((c) => c.status === "Active").length, accent: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Total Budget", value: `$${(clients.reduce((a, c) => a + c.budget, 0) / 1000).toFixed(0)}K`, accent: "text-orange-600", bg: "bg-orange-50" },
        ].map((s) => (
          <Card key={s.label} className="p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center flex-shrink-0`}>
              <Users className={`w-4 h-4 ${s.accent}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className={`text-xl font-bold mt-0.5 ${s.accent}`}>{s.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-4 flex items-center gap-3 border-b border-slate-100">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or company..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50"
            />
          </div>
          <div className="flex gap-1.5">
            {["All", "Active", "VIP", "Inactive"].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filter === s ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/80">
                {["Client", "Company", "Event Type", "Budget", "Events", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <Av initials={c.initials} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{c.name}</p>
                        <p className="text-xs text-slate-400">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-slate-600">{c.company}</td>
                  <td className="px-4 py-3.5 text-sm text-slate-600">{c.eventType}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-slate-800">${c.budget.toLocaleString()}</td>
                  <td className="px-4 py-3.5 text-sm text-slate-500">{c.events} events</td>
                  <td className="px-4 py-3.5"><Badge label={c.status} /></td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 hover:bg-indigo-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><MoreHorizontal className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── PIPELINE ───────────────────────────────────────────────

const STAGE_STYLES: Record<string, string> = {
  Inquiry: "bg-slate-100 text-slate-600",
  Planning: "bg-blue-100 text-blue-700",
  Confirmed: "bg-indigo-100 text-indigo-700",
  Ongoing: "bg-orange-100 text-orange-700",
  Completed: "bg-emerald-100 text-emerald-700",
};
const PRIORITY_DOT: Record<string, string> = {
  VIP: "bg-purple-400",
  High: "bg-red-400",
  Medium: "bg-orange-400",
  Low: "bg-slate-300",
};

function PipelineView({ setView }: { setView: (v: string) => void }) {
  const [columns, setColumns] = useState<Record<string, KanbanCard[]>>(initialKanban);
  const [dragging, setDragging] = useState<{ id: string; from: string } | null>(null);

  const onDragStart = (id: string, from: string) => setDragging({ id, from });
  const onDrop = (to: string) => {
    if (!dragging || dragging.from === to) return setDragging(null);
    const src = [...columns[dragging.from]];
    const dst = [...columns[to]];
    const idx = src.findIndex((c) => c.id === dragging.id);
    const [card] = src.splice(idx, 1);
    dst.push(card);
    setColumns({ ...columns, [dragging.from]: src, [to]: dst });
    setDragging(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Event Pipeline</h1>
          <p className="text-sm text-slate-500 mt-0.5">Drag cards to move events between stages</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4" style={{ minHeight: 520 }}>
        {Object.entries(columns).map(([stage, cards]) => (
          <div
            key={stage}
            className="flex-shrink-0 w-56 bg-slate-50 rounded-2xl p-3 flex flex-col"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(stage)}
          >
            <div className="flex items-center justify-between mb-3 px-0.5">
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${STAGE_STYLES[stage]}`}>{stage}</span>
              <span className="w-5 h-5 rounded-full bg-white shadow-sm text-xs font-bold text-slate-500 flex items-center justify-center">
                {cards.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5 min-h-12">
              {cards.map((card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => onDragStart(card.id, stage)}
                  onClick={() => setView("event-detail")}
                  className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md hover:border-indigo-200 transition-all select-none"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`w-2 h-2 rounded-full ${PRIORITY_DOT[card.priority] ?? "bg-slate-300"}`} />
                    <span className="text-xs text-slate-400">{card.priority}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 mb-0.5 leading-snug">{card.title}</p>
                  <p className="text-xs text-slate-500 mb-3">{card.client}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2.5">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{card.date}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{card.guests}</span>
                  </div>
                  <div className="pt-2.5 border-t border-slate-100">
                    <span className="text-xs font-bold text-indigo-600">${card.budget.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-2.5 w-full p-2 rounded-xl border-2 border-dashed border-slate-200 text-xs text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-colors flex items-center justify-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Add card
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── EVENT DETAIL ───────────────────────────────────────────

function EventDetailView() {
  const budgetItems = [
    { category: "Catering", allocated: 20000, spent: 18000 },
    { category: "Decoration", allocated: 15000, spent: 12000 },
    { category: "Photography", allocated: 10000, spent: 8500 },
    { category: "Music", allocated: 8000, spent: 6500 },
    { category: "Venue Hire", allocated: 12000, spent: 7000 },
    { category: "Miscellaneous", allocated: 10000, spent: 0 },
  ];

  const eventVendors = [
    { name: "Le Petit Bistro Catering", category: "Catering", amount: 18000, status: "Confirmed" },
    { name: "Luminary Photography", category: "Photography", amount: 8500, status: "Confirmed" },
    { name: "Enchanted Spaces", category: "Decoration", amount: 12000, status: "Pending" },
    { name: "The String Quartet", category: "Music", amount: 6500, status: "Confirmed" },
  ];

  const timeline = [
    "14:00 · Venue setup begins",
    "15:30 · Florist & decoration team arrives",
    "17:00 · Catering crew setup",
    "17:30 · Photography briefing",
    "18:30 · Guest arrival & welcome drinks",
    "19:00 · Ceremony begins",
    "20:30 · Reception dinner",
    "22:30 · Dancing & entertainment",
    "00:00 · Event wrap-up",
  ];

  const catIcon = (cat: string) => ({ Catering: Utensils, Photography: Camera, Music: Music, Decoration: Palette }[cat] ?? Palette);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Moreau Wedding</h1>
            <Badge label="Confirmed" />
          </div>
          <p className="text-sm text-slate-500">Isabella Moreau · June 28, 2025 · Grand Ballroom, The Ritz Carlton</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors">
            <Edit2 className="w-3.5 h-3.5" /> Edit
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
            <CheckCircle className="w-3.5 h-3.5" /> Mark Ongoing
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Event Information</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Venue", value: "Grand Ballroom, The Ritz Carlton", icon: MapPin },
                { label: "Guest Count", value: "250 confirmed guests", icon: Users },
                { label: "Total Budget", value: "$75,000", icon: DollarSign },
                { label: "Amount Spent", value: "$52,000 (69%)", icon: TrendingUp },
              ].map((info) => (
                <div key={info.label} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <info.icon className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">{info.label}</p>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Vendor Assignments</h3>
            <div className="space-y-2.5">
              {eventVendors.map((v, i) => {
                const Icon = catIcon(v.category);
                return (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-3.5 h-3.5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{v.name}</p>
                        <p className="text-xs text-slate-500">{v.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold text-slate-700">${v.amount.toLocaleString()}</span>
                      <Badge label={v.status} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Budget Breakdown</h3>
            <div className="space-y-3">
              {budgetItems.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-slate-700">{item.category}</span>
                    <span className="text-xs text-slate-500">
                      ${item.spent.toLocaleString()} <span className="text-slate-300">/</span> ${item.allocated.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full bg-indigo-500 transition-all"
                      style={{ width: item.allocated > 0 ? `${(item.spent / item.allocated) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Day Timeline</h3>
            <div className="space-y-3 relative">
              <div className="absolute left-[3.25rem] top-2 bottom-2 w-px bg-slate-100" />
              {timeline.map((item, i) => {
                const [time, ...rest] = item.split(" · ");
                return (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xs font-mono text-indigo-500 font-semibold w-10 flex-shrink-0 text-right mt-0.5">{time}</span>
                    <div className="w-2 h-2 rounded-full bg-indigo-200 mt-1.5 flex-shrink-0 relative z-10" />
                    <p className="text-xs text-slate-600 mt-0.5">{rest.join(" · ")}</p>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Assigned Team</h3>
            <div className="space-y-2.5">
              {["Sarah K.", "Mike T.", "Anna P."].map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Av initials={m.split(" ").map((n) => n[0]).join("")} />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{m}</p>
                    <p className="text-xs text-slate-400">Event Manager</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Notes</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Client requests French-themed décor — white roses and gold accents throughout. Live string quartet
              for the ceremony. Dietary restrictions: 12 vegetarian, 3 vegan, 2 gluten-free. Bridal party
              arrives at 16:30 for photos.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── VENDORS ────────────────────────────────────────────────

const CAT_ICON = { Catering: Utensils, Photography: Camera, Music: Music, Decoration: Palette } as Record<string, any>;
const CAT_COLOR: Record<string, string> = {
  Catering: "bg-orange-100 text-orange-600",
  Photography: "bg-purple-100 text-purple-600",
  Music: "bg-indigo-100 text-indigo-600",
  Decoration: "bg-emerald-100 text-emerald-600",
};

function VendorsView() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = vendors.filter(
    (v) => (cat === "All" || v.category === cat) && v.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Vendor Directory</h1>
          <p className="text-sm text-slate-500 mt-0.5">Your trusted network of event vendors</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <Plus className="w-4 h-4" /> Add Vendor
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vendors..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
          />
        </div>
        {["All", "Catering", "Photography", "Decoration", "Music"].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex-shrink-0 ${
              cat === c ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100 bg-white border border-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map((v) => {
          const Icon = CAT_ICON[v.category] ?? Palette;
          return (
            <Card key={v.id} className="p-5 hover:shadow-md hover:border-indigo-100 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${CAT_COLOR[v.category]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{v.name}</p>
                    <p className="text-xs text-slate-500">{v.category}</p>
                  </div>
                </div>
                <Badge label={v.availability} />
              </div>

              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(v.rating) ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
                ))}
                <span className="text-xs font-bold text-slate-800 ml-1">{v.rating}</span>
                <span className="text-xs text-slate-400">({v.reviews} reviews)</span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: "Events", value: v.events },
                  { label: "Price", value: v.price },
                  { label: "Location", value: v.location },
                ].map((s) => (
                  <div key={s.label} className="bg-slate-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-slate-400 mb-0.5">{s.label}</p>
                    <p className="text-xs font-bold text-slate-700 truncate">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {v.contact}
                </span>
                <button className="text-xs text-indigo-600 hover:text-indigo-800 font-bold">Contact →</button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── TASKS ──────────────────────────────────────────────────

function TasksView() {
  const [filter, setFilter] = useState("All");

  const counts = {
    All: tasks.length,
    Pending: tasks.filter((t) => t.status === "Pending").length,
    "In Progress": tasks.filter((t) => t.status === "In Progress").length,
    Completed: tasks.filter((t) => t.status === "Completed").length,
  };

  const filtered = tasks.filter((t) => filter === "All" || t.status === filter);
  const pct = Math.round((counts.Completed / tasks.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Tasks & Schedule</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track team assignments and deadlines</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <Plus className="w-4 h-4" /> New Task
        </button>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium opacity-75">Sprint Progress</p>
            <p className="text-4xl font-bold tracking-tight mt-0.5">{pct}%</p>
          </div>
          <div className="flex gap-6 text-center">
            {[
              { label: "Done", val: counts.Completed },
              { label: "Active", val: counts["In Progress"] },
              { label: "Pending", val: counts.Pending },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold">{s.val}</p>
                <p className="text-xs opacity-60 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="h-2 rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <Card>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
              {Object.entries(counts).map(([f, n]) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    filter === f ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {f} ({n})
                </button>
              ))}
            </div>
            <div className="divide-y divide-slate-50">
              {filtered.map((t) => (
                <div key={t.id} className="flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50/60 transition-colors">
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                    t.status === "Completed" ? "border-emerald-400 bg-emerald-400" : "border-slate-300"
                  }`}>
                    {t.status === "Completed" && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium leading-snug ${t.status === "Completed" ? "text-slate-400 line-through" : "text-slate-800"}`}>
                      {t.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400">{t.event}</span>
                      <span className="text-slate-200">·</span>
                      <span className="text-xs text-slate-400">{t.assignee}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
                    <Badge label={t.priority} />
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      t.status === "In Progress" ? "bg-indigo-50 text-indigo-700" :
                      t.status === "Completed" ? "bg-emerald-50 text-emerald-700" :
                      "bg-amber-50 text-amber-700"
                    }`}>{t.status}</span>
                    <span className="text-xs text-red-500 font-semibold">Due {t.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Upcoming Schedule</h3>
            <div className="space-y-3.5">
              {upcomingEvents.map((ev, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-indigo-600 leading-none">{ev.date.split(" ")[1]}</span>
                    <span className="text-xs text-indigo-400 leading-none mt-0.5">{ev.date.split(" ")[0]}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{ev.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{ev.venue}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{ev.guests} guests</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Team Workload</h3>
            <div className="space-y-3.5">
              {teamPerf.map((m) => (
                <div key={m.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-700">{m.name}</span>
                    <span className="text-slate-500">{m.events} tasks</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-indigo-400" style={{ width: `${(m.events / 20) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── ANALYTICS ──────────────────────────────────────────────

function AnalyticsView() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[1.6rem] font-bold text-slate-900 tracking-tight">Analytics</h1>
          <p className="text-sm text-slate-500 mt-0.5">Business insights and performance overview</p>
        </div>
        <select className="text-sm text-slate-600 border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option>Last 8 months</option>
          <option>Last 12 months</option>
        </select>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: "$442K", sub: "+23% YoY", from: "from-indigo-500", to: "to-indigo-700" },
          { label: "Total Events", value: "142", sub: "+18 this month", from: "from-purple-500", to: "to-purple-700" },
          { label: "Avg Event Value", value: "$3.1K", sub: "+$280 vs last year", from: "from-orange-500", to: "to-orange-600" },
          { label: "Client Retention", value: "91%", sub: "+4pts YoY", from: "from-emerald-500", to: "to-emerald-600" },
        ].map((s) => (
          <div key={s.label} className={`bg-gradient-to-br ${s.from} ${s.to} rounded-2xl p-5 text-white shadow-sm`}>
            <p className="text-sm font-medium opacity-80">{s.label}</p>
            <p className="text-3xl font-bold tracking-tight mt-1">{s.value}</p>
            <p className="text-xs opacity-60 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">Revenue Trend</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">Monthly revenue vs target</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} width={42} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="revenue" fill={C.indigo} radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="target" fill={C.purple} radius={[4, 4, 0, 0]} name="Target" opacity={0.35} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">Client Growth</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">Cumulative client acquisition</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={clientGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Line type="monotone" dataKey="clients" stroke={C.orange} strokeWidth={2.5} dot={{ fill: C.orange, r: 3.5 }} name="Clients" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">Booking Categories</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-3">Event type distribution</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={60} dataKey="value" paddingAngle={4}>
                {categoryData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${v}%`, ""]} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-xs text-slate-600">{c.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-700">{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="col-span-2 p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Team Performance</h3>
          <div className="space-y-3.5">
            {teamPerf.map((m, i) => (
              <div key={m.name} className="flex items-center gap-4">
                <span className="text-xs text-slate-400 font-mono w-5 text-right flex-shrink-0">#{i + 1}</span>
                <Av initials={m.initials} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-slate-800">{m.name}</span>
                    <span className="text-xs text-slate-500">{m.events} events</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-indigo-500" style={{ width: `${(m.events / 20) * 100}%` }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0 w-20">
                  <p className="text-sm font-bold text-slate-800">${(m.revenue / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-emerald-600 font-semibold">{m.satisfaction}% sat.</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── SIDEBAR ────────────────────────────────────────────────

const NAV = [
  { id: "overview", icon: LayoutDashboard, label: "Dashboard" },
  { id: "clients", icon: Users, label: "Clients" },
  { id: "pipeline", icon: Layers, label: "Event Pipeline" },
  { id: "event-detail", icon: FileText, label: "Event Details" },
  { id: "vendors", icon: Truck, label: "Vendors" },
  { id: "tasks", icon: CheckSquare, label: "Tasks & Schedule" },
  { id: "analytics", icon: BarChart3, label: "Analytics" },
];

function Sidebar({ active, setActive }: { active: string; setActive: (v: string) => void }) {
  return (
    <aside className="w-56 flex-shrink-0 h-full flex flex-col" style={{ backgroundColor: C.sidebar }}>
      <div className="px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-indigo-900/40">
            <CalendarDays className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-[0.9rem] tracking-tight leading-none">EventSphere</p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>Pro Plan</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-xs font-bold px-2 mb-2.5" style={{ color: "rgba(255,255,255,0.22)", letterSpacing: "0.08em" }}>MAIN MENU</p>
        {NAV.map(({ id, icon: Icon, label }) => {
          const on = active === id;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-sm font-semibold ${
                on ? "text-white shadow-lg" : "text-gray-500 hover:text-gray-300"
              }`}
              style={on ? { backgroundColor: C.indigo, boxShadow: "0 4px 12px rgba(79,70,229,0.35)" } : { backgroundColor: "transparent" }}
              onMouseEnter={(e) => { if (!on) (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={(e) => { if (!on) (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors mb-2 text-gray-500 hover:text-gray-300"
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.05)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
        >
          <Settings className="w-4 h-4" /> Settings
        </button>
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">AJ</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Alex Jordan</p>
            <p className="text-xs truncate mt-0.5" style={{ color: "rgba(255,255,255,0.32)" }}>alex@eventsphere.co</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-6 flex-shrink-0">
      <div className="relative w-64">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          placeholder="Search events, clients, vendors..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50"
        />
      </div>
      <div className="flex items-center gap-2">
        <button className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-colors">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-orange-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white">AJ</div>
      </div>
    </header>
  );
}

// ─── APP ────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("overview");

  const renderView = () => {
    switch (view) {
      case "overview": return <OverviewView setView={setView} />;
      case "clients": return <ClientsView />;
      case "pipeline": return <PipelineView setView={setView} />;
      case "event-detail": return <EventDetailView />;
      case "vendors": return <VendorsView />;
      case "tasks": return <TasksView />;
      case "analytics": return <AnalyticsView />;
      default: return <OverviewView setView={setView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
      <Sidebar active={view} setActive={setView} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
