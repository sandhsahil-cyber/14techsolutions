import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import {
  Search,
  RefreshCw,
  ArrowLeft,
  Inbox,
  Phone,
  Calendar,
  Mail,
  Building2,
  MessageSquare,
  Loader2,
} from 'lucide-react';

type Status = 'new' | 'contacted' | 'booked';

interface Submission {
  id: string;
  name: string;
  email: string;
  company: string;
  bottleneck: string;
  status: Status;
  created_at: string;
}

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  new: {
    label: 'New',
    color: 'var(--accent-cyan)',
    bg: 'rgba(34,211,238,0.10)',
    border: 'rgba(34,211,238,0.35)',
    icon: <Inbox className="w-3.5 h-3.5" />,
  },
  contacted: {
    label: 'Contacted',
    color: 'var(--accent-secondary)',
    bg: 'rgba(129,140,248,0.10)',
    border: 'rgba(129,140,248,0.35)',
    icon: <Phone className="w-3.5 h-3.5" />,
  },
  booked: {
    label: 'Booked',
    color: 'var(--accent-emerald)',
    bg: 'rgba(52,211,153,0.10)',
    border: 'rgba(52,211,153,0.35)',
    icon: <Calendar className="w-3.5 h-3.5" />,
  },
};

const STATUS_ORDER: Status[] = ['new', 'contacted', 'booked'];
const STATUSES: Array<Status | 'all'> = ['all', 'new', 'contacted', 'booked'];

const Admin: React.FC = () => {
  const [rows, setRows] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchRows = async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('audit_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setError(error.message);
    } else if (data) {
      setRows(data as Submission[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter !== 'all' && r.status !== filter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.company.toLowerCase().includes(q) ||
        r.bottleneck.toLowerCase().includes(q)
      );
    });
  }, [rows, search, filter]);

  const counts = useMemo(() => {
    const c: Record<Status, number> = { new: 0, contacted: 0, booked: 0 };
    rows.forEach((r) => {
      if (c[r.status] !== undefined) c[r.status]++;
    });
    return c;
  }, [rows]);

  const cycleStatus = async (row: Submission) => {
    const idx = STATUS_ORDER.indexOf(row.status);
    const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
    setUpdatingId(row.id);
    // optimistic
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status: next } : r)));
    const { error } = await supabase
      .from('audit_submissions')
      .update({ status: next })
      .eq('id', row.id);
    if (error) {
      // revert
      setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status: row.status } : r)));
      setError(error.message);
    }
    setUpdatingId(null);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-base min-h-screen text-t-primary">
      {/* Header */}
      <header
        className="border-b border-subtle sticky top-0 z-30 backdrop-blur-xl"
        style={{ background: 'rgba(10,15,30,0.85)' }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-t-muted hover:text-t-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to site
            </Link>
            <span className="hidden md:inline-block h-6 w-px bg-white/10" />
            <div className="hidden md:flex items-center gap-2">
              <span className="font-display font-extrabold text-xl gradient-text leading-none">14</span>
              <span className="font-display font-semibold text-sm text-t-primary leading-none">
                tech · Admin
              </span>
            </div>
          </div>
          <button
            onClick={fetchRows}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-subtle hover:border-accent-x text-sm text-t-secondary hover:text-t-primary transition-colors"
            style={{ background: 'var(--bg-surface)' }}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        {/* Title */}
        <div className="mb-8">
          <div className="font-body text-[12px] font-semibold tracking-[0.18em] uppercase text-t-muted mb-3">
            Audit Submissions
          </div>
          <h1
            className="font-display font-bold text-t-primary leading-[1.05]"
            style={{ fontSize: 'clamp(32px, 4vw, 44px)', letterSpacing: '-0.02em' }}
          >
            <span className="gradient-text">Engine Pipeline.</span>
          </h1>
          <p className="mt-3 text-t-secondary font-body">
            Every free-audit request submitted through the site.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total"
            value={rows.length}
            color="var(--accent-hover)"
            icon={<Inbox className="w-4 h-4" />}
          />
          <StatCard
            label="New"
            value={counts.new}
            color={STATUS_CONFIG.new.color}
            icon={STATUS_CONFIG.new.icon}
          />
          <StatCard
            label="Contacted"
            value={counts.contacted}
            color={STATUS_CONFIG.contacted.color}
            icon={STATUS_CONFIG.contacted.icon}
          />
          <StatCard
            label="Booked"
            value={counts.booked}
            color={STATUS_CONFIG.booked.color}
            icon={STATUS_CONFIG.booked.icon}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-t-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, company, bottleneck…"
              className="input-x w-full rounded-xl pl-10 pr-4 py-3 text-[14px]"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {STATUSES.map((s) => {
              const active = filter === s;
              const label = s === 'all' ? 'All' : STATUS_CONFIG[s].label;
              return (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3.5 py-2 rounded-lg text-[12px] font-semibold border transition-all whitespace-nowrap ${
                    active
                      ? 'text-t-primary'
                      : 'text-t-secondary hover:text-t-primary'
                  }`}
                  style={{
                    background: active ? 'rgba(59,130,246,0.15)' : 'var(--bg-surface)',
                    borderColor: active ? 'rgba(59,130,246,0.5)' : 'rgba(148,163,184,0.08)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            className="rounded-xl p-4 mb-5 border text-sm"
            style={{
              background: 'rgba(239,68,68,0.08)',
              borderColor: 'rgba(239,68,68,0.35)',
              color: '#fca5a5',
            }}
          >
            {error}
          </div>
        )}

        {/* Table */}
        <div
          className="rounded-2xl border border-subtle overflow-hidden"
          style={{ background: 'var(--bg-surface)' }}
        >
          {/* Table header */}
          <div className="hidden md:grid grid-cols-[1.5fr_1.8fr_1.3fr_1fr_1fr_0.8fr] gap-4 px-5 py-3.5 border-b border-subtle font-mono-brand text-[10px] uppercase tracking-wider text-t-muted"
               style={{ background: 'var(--bg-surface-2)' }}>
            <div>Name</div>
            <div>Email</div>
            <div>Company</div>
            <div>Submitted</div>
            <div>Status</div>
            <div className="text-right">Action</div>
          </div>

          {loading ? (
            <div className="p-16 flex items-center justify-center text-t-muted gap-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              Loading submissions…
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-16 text-center">
              <Inbox className="w-10 h-10 mx-auto mb-4 text-t-muted" />
              <div className="font-display font-semibold text-t-primary mb-1">
                No submissions yet
              </div>
              <p className="text-t-muted text-sm">
                {rows.length === 0
                  ? 'New audit requests will appear here in real time.'
                  : 'No results match your search.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((row) => {
                const cfg = STATUS_CONFIG[row.status];
                const expanded = expandedId === row.id;
                return (
                  <div key={row.id} className="transition-colors hover:bg-white/[0.02]">
                    <button
                      onClick={() => setExpandedId(expanded ? null : row.id)}
                      className="w-full text-left grid grid-cols-1 md:grid-cols-[1.5fr_1.8fr_1.3fr_1fr_1fr_0.8fr] gap-2 md:gap-4 px-5 py-4 items-center"
                    >
                      <div className="font-display font-semibold text-t-primary text-[15px] truncate">
                        {row.name}
                      </div>
                      <div className="text-t-secondary text-sm truncate flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-t-muted md:hidden" />
                        {row.email}
                      </div>
                      <div className="text-t-secondary text-sm truncate flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-t-muted md:hidden" />
                        {row.company}
                      </div>
                      <div className="text-t-muted text-xs font-mono-brand">
                        {formatDate(row.created_at)}
                      </div>
                      <div>
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono-brand text-[10px] uppercase tracking-wider border"
                          style={{
                            color: cfg.color,
                            background: cfg.bg,
                            borderColor: cfg.border,
                          }}
                        >
                          {cfg.icon}
                          {cfg.label}
                        </span>
                      </div>
                      <div className="flex md:justify-end">
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            cycleStatus(row);
                          }}
                          role="button"
                          className="text-[11px] font-semibold px-3 py-1.5 rounded-md border cursor-pointer transition-colors hover:text-t-primary"
                          style={{
                            background: 'var(--bg-surface-2)',
                            borderColor: 'rgba(148,163,184,0.15)',
                            color: 'var(--text-secondary)',
                            opacity: updatingId === row.id ? 0.5 : 1,
                          }}
                        >
                          {updatingId === row.id ? '…' : 'Advance →'}
                        </span>
                      </div>
                    </button>

                    {expanded && (
                      <div className="px-5 pb-5 -mt-1 animate-fade-in">
                        <div
                          className="rounded-xl p-4 border border-subtle flex gap-3"
                          style={{ background: 'var(--bg-surface-2)' }}
                        >
                          <MessageSquare
                            className="w-4 h-4 flex-shrink-0 mt-0.5"
                            style={{ color: 'var(--accent-hover)' }}
                          />
                          <div>
                            <div className="font-mono-brand text-[10px] uppercase tracking-wider text-t-muted mb-1.5">
                              Bottleneck
                            </div>
                            <p className="text-t-primary text-[14px] leading-[1.6] whitespace-pre-wrap">
                              {row.bottleneck}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-[12px] text-t-muted">
          Click any row to view the full bottleneck description. Click{' '}
          <span className="text-t-secondary">Advance →</span> to cycle status:
          new → contacted → booked.
        </p>
      </main>
    </div>
  );
};

const StatCard: React.FC<{
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}> = ({ label, value, color, icon }) => (
  <div
    className="rounded-xl border border-subtle p-4 flex items-center gap-3"
    style={{ background: 'var(--bg-surface)' }}
  >
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: 'rgba(148,163,184,0.08)', color }}
    >
      {icon}
    </div>
    <div>
      <div className="font-mono-brand text-[10px] uppercase tracking-wider text-t-muted">
        {label}
      </div>
      <div className="font-display font-bold text-xl text-t-primary">{value}</div>
    </div>
  </div>
);

export default Admin;
