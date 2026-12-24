"use client";

import { useEffect, useState } from "react";
import { Edit2, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminCustomProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchProjects = () => {
    setLoading(true);
    fetch("/api/admin/custom-projects")
      .then((res) => res.json())
      .then((json) => {
        if (json.data) setProjects(json.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/custom-projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) fetchProjects();
    } catch {}
    setUpdatingId(null);
  };

  const handleUpdatePrice = async (id: string, newPrice: number) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/custom-projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, quotedPrice: newPrice }),
      });
      if (res.ok) fetchProjects();
    } catch {}
    setUpdatingId(null);
  };

  const handleUpdateMilestone = async (projectId: string, milestoneId: string, milestoneStatus: string) => {
    try {
      await fetch("/api/admin/custom-projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: projectId, milestoneId, milestoneStatus }),
      });
      fetchProjects();
    } catch {}
  };

  const filteredProjects = projects.filter((prj) => {
    const matchesSearch =
      prj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prj.projectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prj.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prj.clientEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === "ALL" || prj.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Custom Project Builder Submissions</h1>
        <p className="mt-1 text-sm text-muted">
          Review customer custom requirements, modify quotations, update milestones, and manage development lifecycle.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 min-w-[260px] items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
          <Search className="h-4 w-4 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search code, title, client name, or email..."
            className="w-full bg-transparent text-sm text-foreground focus:outline-none"
          />
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="rounded-xl border border-border bg-surface px-4 py-2 text-sm text-foreground focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="SUBMITTED">SUBMITTED</option>
          <option value="UNDER_REVIEW">UNDER_REVIEW</option>
          <option value="QUOTATION_SENT">QUOTATION_SENT</option>
          <option value="DEVELOPMENT_STARTED">DEVELOPMENT_STARTED</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="TESTING">TESTING</option>
          <option value="CLIENT_REVIEW">CLIENT_REVIEW</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>
      </div>

      {loading ? (
        <p className="text-muted text-sm">Loading custom project requests...</p>
      ) : filteredProjects.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted text-sm">
            No custom project requests match the selected criteria.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {filteredProjects.map((prj) => (
            <Card key={prj.id}>
              <CardContent className="p-6 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-accent">{prj.projectCode}</span>
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-bold text-accent">
                        {prj.status}
                      </span>
                    </div>
                    <h2 className="mt-1 text-xl font-bold text-foreground">{prj.title}</h2>
                    <p className="text-xs text-muted">
                      Type: <strong>{prj.projectType}</strong> · Client: <strong>{prj.clientName}</strong> ({prj.clientEmail} · {prj.clientPhone})
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted">Status:</span>
                      <select
                        value={prj.status}
                        disabled={updatingId === prj.id}
                        onChange={(e) => handleUpdateStatus(prj.id, e.target.value)}
                        className="rounded-lg border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground focus:outline-none"
                      >
                        <option value="SUBMITTED">SUBMITTED</option>
                        <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                        <option value="QUOTATION_SENT">QUOTATION_SENT</option>
                        <option value="AWAITING_PAYMENT">AWAITING_PAYMENT</option>
                        <option value="PAYMENT_RECEIVED">PAYMENT_RECEIVED</option>
                        <option value="DEVELOPMENT_STARTED">DEVELOPMENT_STARTED</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="TESTING">TESTING</option>
                        <option value="CLIENT_REVIEW">CLIENT_REVIEW</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="DELIVERED">DELIVERED</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-xs text-muted">Quoted Price:</span>
                      <strong className="text-accent">₹{Number(prj.quotedPrice || prj.estimatedPrice).toLocaleString()}</strong>
                      <button
                        type="button"
                        onClick={() => {
                          const val = prompt("Enter new quoted amount in ₹:", String(prj.quotedPrice || prj.estimatedPrice));
                          if (val && !isNaN(Number(val))) handleUpdatePrice(prj.id, Number(val));
                        }}
                        className="text-xs text-muted hover:text-foreground"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Requirements & Modules */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-background p-4 text-xs space-y-2">
                    <h4 className="font-bold text-foreground">Selected Modules</h4>
                    {Array.isArray(prj.selectedModules) && prj.selectedModules.length > 0 ? (
                      <ul className="space-y-1 text-muted">
                        {prj.selectedModules.map((m: any, idx: number) => (
                          <li key={idx}>• {m.name} ({m.category}) — ₹{Number(m.price).toLocaleString()}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">No specific modules selected.</p>
                    )}
                  </div>

                  <div className="rounded-xl border border-border bg-background p-4 text-xs space-y-2">
                    <h4 className="font-bold text-foreground">Custom Notes & References</h4>
                    <p className="text-muted leading-relaxed">{prj.customRequirements || "No custom notes provided."}</p>
                    {prj.referenceUrls && (
                      <p className="text-accent font-mono truncate">Ref: {prj.referenceUrls}</p>
                    )}
                  </div>
                </div>

                {/* Milestones Admin Toggle */}
                {Array.isArray(prj.milestones) && prj.milestones.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Milestone Progression</h4>
                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {prj.milestones.map((m: any) => (
                        <div key={m.id} className="flex items-center justify-between rounded-xl border border-border bg-background p-3 text-xs">
                          <span className="font-medium text-foreground truncate">{m.title}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextStatus = m.status === "COMPLETED" ? "PENDING" : m.status === "IN_PROGRESS" ? "COMPLETED" : "IN_PROGRESS";
                              handleUpdateMilestone(prj.id, m.id, nextStatus);
                            }}
                            className={`rounded-lg px-2 py-0.5 font-bold ${
                              m.status === "COMPLETED"
                                ? "bg-success/20 text-success"
                                : m.status === "IN_PROGRESS"
                                ? "bg-accent/20 text-accent"
                                : "bg-panel text-muted"
                            }`}
                          >
                            {m.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
