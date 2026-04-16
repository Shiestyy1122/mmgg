import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { LogOut, Download, RefreshCw, Search, ChevronUp, ChevronDown, Phone, Mail, MapPin, Briefcase, MessageSquare, Calendar } from "lucide-react";

const ADMIN_PASSWORD = "Shiestyy1017_";

interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  trade_type: string;
  city: string;
  message: string;
  created_at: string;
}

type SortField = keyof Lead;
type SortDir = "asc" | "desc";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-AU", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function exportCSV(leads: Lead[]) {
  const headers = ["Date", "First Name", "Last Name", "Phone", "Email", "Trade Type", "City", "Message"];
  const rows = leads.map((l) => [
    formatDate(l.created_at),
    l.first_name,
    l.last_name,
    l.phone,
    l.email,
    l.trade_type,
    l.city,
    `"${(l.message || "").replace(/"/g, '""')}"`,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `momentum-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem("momentum_admin", "1");
        onLogin();
      } else {
        setError("Incorrect password. Please try again.");
      }
      setLoading(false);
    }, 400);
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f1e 0%, #0d1528 60%, #0a1020 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Instrument Sans', sans-serif" }}>
      <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "48px 40px", width: "100%", maxWidth: 400, boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #e8b86d, #f0c980)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0a0f1e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.5px" }}>Admin Access</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, margin: 0 }}>Momentum Marketing — Leads Dashboard</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="Enter admin password"
              style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: error ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box" }}
              autoFocus
            />
            {error && <p style={{ color: "#ef4444", fontSize: 13, margin: "6px 0 0" }}>{error}</p>}
          </div>
          <button
            type="submit"
            disabled={loading || !password}
            style={{ width: "100%", background: loading || !password ? "rgba(232,184,109,0.4)" : "linear-gradient(135deg, #e8b86d, #f0c980)", border: "none", borderRadius: 8, padding: "13px", color: "#0a0f1e", fontSize: 15, fontWeight: 700, cursor: loading || !password ? "not-allowed" : "pointer", transition: "opacity 0.2s" }}
          >
            {loading ? "Checking..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminLeadsPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("momentum_admin") === "1");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filtered, setFiltered] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setLeads(data as Lead[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authed) fetchLeads();
  }, [authed, fetchLeads]);

  useEffect(() => {
    const q = search.toLowerCase();
    const f = leads.filter((l) =>
      [l.first_name, l.last_name, l.phone, l.email, l.trade_type, l.city, l.message].some((v) =>
        (v || "").toLowerCase().includes(q)
      )
    );
    const sorted = [...f].sort((a, b) => {
      const av = a[sortField] ?? "";
      const bv = b[sortField] ?? "";
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    setFiltered(sorted);
  }, [leads, search, sortField, sortDir]);

  function handleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  }

  function logout() {
    sessionStorage.removeItem("momentum_admin");
    setAuthed(false);
  }

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={12} style={{ opacity: 0.3 }} />;
    return sortDir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", fontFamily: "'Instrument Sans', sans-serif" }}>
      <div style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1528 100%)", padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #e8b86d, #f0c980)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#0a0f1e", fontSize: 16, fontWeight: 900 }}>M</span>
            </div>
            <div>
              <span style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>Momentum</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginLeft: 8 }}>Leads Dashboard</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>{leads.length} total leads</span>
            <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "7px 14px", color: "rgba(255,255,255,0.7)", fontSize: 13, cursor: "pointer" }}>
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Leads", value: leads.length, color: "#0d1528" },
            { label: "This Month", value: leads.filter((l) => new Date(l.created_at).getMonth() === new Date().getMonth()).length, color: "#1d4ed8" },
            { label: "Plumbers", value: leads.filter((l) => (l.trade_type || "").toLowerCase().includes("plumb")).length, color: "#0369a1" },
            { label: "Electricians", value: leads.filter((l) => (l.trade_type || "").toLowerCase().includes("elec")).length, color: "#d97706" },
            { label: "Builders", value: leads.filter((l) => (l.trade_type || "").toLowerCase().includes("build")).length, color: "#059669" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: "20px 20px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
              <p style={{ margin: "0 0 4px", fontSize: 13, color: "#6b7280" }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
              <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search leads..."
                style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px 9px 36px", fontSize: 14, outline: "none", boxSizing: "border-box", color: "#111" }}
              />
            </div>
            <button onClick={fetchLeads} disabled={loading} style={{ display: "flex", alignItems: "center", gap: 6, background: "#f3f4f6", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 16px", fontSize: 14, color: "#374151", cursor: "pointer" }}>
              <RefreshCw size={14} style={{ animation: loading ? "spin 1s linear infinite" : "none" }} /> Refresh
            </button>
            <button onClick={() => exportCSV(filtered)} style={{ display: "flex", alignItems: "center", gap: 6, background: "linear-gradient(135deg, #e8b86d, #f0c980)", border: "none", borderRadius: 8, padding: "9px 16px", fontSize: 14, fontWeight: 600, color: "#0a0f1e", cursor: "pointer" }}>
              <Download size={14} /> Export CSV
            </button>
          </div>

          {loading && (
            <div style={{ padding: 40, textAlign: "center", color: "#9ca3af" }}>Loading leads...</div>
          )}

          {!loading && filtered.length === 0 && (
            <div style={{ padding: 60, textAlign: "center", color: "#9ca3af" }}>
              {search ? "No leads match your search." : "No leads yet."}
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                      {([
                        { field: "created_at", label: "Date" },
                        { field: "first_name", label: "Name" },
                        { field: "phone", label: "Phone" },
                        { field: "email", label: "Email" },
                        { field: "trade_type", label: "Trade" },
                        { field: "city", label: "City" },
                      ] as { field: SortField; label: string }[]).map((col) => (
                        <th
                          key={col.field}
                          onClick={() => handleSort(col.field)}
                          style={{ padding: "11px 16px", textAlign: "left", fontWeight: 600, color: "#374151", cursor: "pointer", whiteSpace: "nowrap", userSelect: "none" }}
                        >
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                            {col.label} <SortIcon field={col.field} />
                          </span>
                        </th>
                      ))}
                      <th style={{ padding: "11px 16px", textAlign: "left", fontWeight: 600, color: "#374151" }}>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((lead) => (
                      <>
                        <tr
                          key={lead.id}
                          onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
                          style={{ borderBottom: "1px solid #f0f0f0", cursor: "pointer", background: expanded === lead.id ? "#fffbf0" : "transparent", transition: "background 0.15s" }}
                        >
                          <td style={{ padding: "12px 16px", color: "#6b7280", whiteSpace: "nowrap" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <Calendar size={13} style={{ color: "#9ca3af" }} />
                              {formatDate(lead.created_at)}
                            </span>
                          </td>
                          <td style={{ padding: "12px 16px", fontWeight: 600, color: "#111827" }}>
                            {lead.first_name} {lead.last_name}
                          </td>
                          <td style={{ padding: "12px 16px" }}>
                            <a href={`tel:${lead.phone}`} style={{ display: "flex", alignItems: "center", gap: 6, color: "#1d4ed8", textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>
                              <Phone size={13} /> {lead.phone}
                            </a>
                          </td>
                          <td style={{ padding: "12px 16px" }}>
                            <a href={`mailto:${lead.email}`} style={{ display: "flex", alignItems: "center", gap: 6, color: "#1d4ed8", textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>
                              <Mail size={13} /> {lead.email}
                            </a>
                          </td>
                          <td style={{ padding: "12px 16px" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                              <Briefcase size={13} style={{ color: "#9ca3af" }} />
                              <span style={{ background: "#f0f9ff", color: "#0369a1", borderRadius: 5, padding: "2px 8px", fontSize: 12, fontWeight: 600 }}>{lead.trade_type}</span>
                            </span>
                          </td>
                          <td style={{ padding: "12px 16px" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#6b7280" }}>
                              <MapPin size={13} /> {lead.city}
                            </span>
                          </td>
                          <td style={{ padding: "12px 16px", color: "#6b7280", maxWidth: 200 }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                              <MessageSquare size={13} />
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 160 }}>{lead.message || "—"}</span>
                            </span>
                          </td>
                        </tr>
                        {expanded === lead.id && (
                          <tr key={`${lead.id}-exp`} style={{ background: "#fffbf0", borderBottom: "1px solid #e5e7eb" }}>
                            <td colSpan={7} style={{ padding: "16px 24px" }}>
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                                <div>
                                  <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Full Name</p>
                                  <p style={{ margin: 0, fontWeight: 600, color: "#111" }}>{lead.first_name} {lead.last_name}</p>
                                </div>
                                <div>
                                  <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Phone</p>
                                  <a href={`tel:${lead.phone}`} style={{ color: "#1d4ed8", textDecoration: "none", fontWeight: 600 }}>{lead.phone}</a>
                                </div>
                                <div>
                                  <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Email</p>
                                  <a href={`mailto:${lead.email}`} style={{ color: "#1d4ed8", textDecoration: "none", fontWeight: 600 }}>{lead.email}</a>
                                </div>
                                <div>
                                  <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Trade / City</p>
                                  <p style={{ margin: 0, fontWeight: 600, color: "#111" }}>{lead.trade_type} — {lead.city}</p>
                                </div>
                                {lead.message && (
                                  <div style={{ gridColumn: "1 / -1" }}>
                                    <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Message</p>
                                    <p style={{ margin: 0, color: "#374151", lineHeight: 1.6 }}>{lead.message}</p>
                                  </div>
                                )}
                                <div>
                                  <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1 }}>Submitted</p>
                                  <p style={{ margin: 0, color: "#374151" }}>{formatDate(lead.created_at)}</p>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ padding: "12px 20px", borderTop: "1px solid #f0f0f0", color: "#9ca3af", fontSize: 13 }}>
                Showing {filtered.length} of {leads.length} leads · Click any row to expand details
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
