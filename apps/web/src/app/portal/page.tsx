"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, FileText, Layers, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { authedFetch, clearAuth, fetchCurrentUser } from "@/lib/auth";

export default function PortalPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [customProjects, setCustomProjects] = useState<any[]>([]);
  const [_portalData, setPortalData] = useState<any>(null);
  const [_loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser().then((user) => {
      setCurrentUser(user);
      const emailStr = typeof user?.email === "string" ? user.email : "";

      // Fetch custom project builder submissions
      fetch(`/api/builder/my-projects?email=${encodeURIComponent(emailStr)}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.data) setCustomProjects(json.data);
        })
        .catch(() => {});

      if (user) {
        authedFetch("/portal/dashboard")
          .then(setPortalData)
          .catch(() => {})
          .finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });
  }, []);

  return (
    <section className="py-24 md:py-28">
      <div className="mx-auto max-w-container space-y-8 px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Customer Project Portal</h1>
            <p className="mt-1 text-sm text-muted">
              Track project development status, review milestones, download deliverables & invoices.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="accent">
              <Link href="/builder"><PlusCircle className="h-4 w-4" /> Build New Project</Link>
            </Button>
            {currentUser ? (
              <Button
                variant="outline"
                onClick={async () => {
                  await clearAuth();
                  router.push("/portal/login");
                }}
              >
                Logout
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link href="/portal/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Custom Builder Projects Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Layers className="h-5 w-5 text-accent" /> Custom Builder Projects ({customProjects.length})
          </h2>

          {customProjects.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center space-y-4">
                <p className="text-muted text-sm">No custom software projects submitted yet.</p>
                <Button asChild variant="accent">
                  <Link href="/builder">Configure Custom Project Now</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {customProjects.map((prj) => (
                <Card key={prj.id} className="overflow-hidden">
                  <CardContent className="p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-accent">{prj.projectCode}</span>
                          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                            {prj.status}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-xl font-bold text-foreground">{prj.title}</h3>
                        <p className="text-xs text-muted">Type: {prj.projectType} · Submitted by: {prj.clientName}</p>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-muted block">Quotation / Estimate</span>
                        <strong className="text-xl text-accent font-bold">
                          ₹{Number(prj.quotedPrice || prj.estimatedPrice).toLocaleString()}
                        </strong>
                      </div>
                    </div>

                    {/* Milestones Progress */}
                    {Array.isArray(prj.milestones) && prj.milestones.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Development Milestones</h4>
                        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                          {prj.milestones.map((m: any) => (
                            <div
                              key={m.id}
                              className={`rounded-xl border p-3 text-xs ${
                                m.status === "COMPLETED"
                                  ? "border-success/30 bg-success/5 text-success"
                                  : m.status === "IN_PROGRESS"
                                  ? "border-accent/40 bg-accent/5 text-accent font-semibold"
                                  : "border-border/60 text-muted"
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                {m.status === "COMPLETED" ? (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                                ) : (
                                  <Clock className="h-4 w-4 shrink-0" />
                                )}
                                <span className="font-medium truncate">{m.title}</span>
                              </div>
                              <p className="mt-1 text-[11px] opacity-80">{m.status}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Deliverables Download */}
                    {Array.isArray(prj.deliverables) && prj.deliverables.length > 0 && (
                      <div className="space-y-2 border-t border-border pt-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Project Deliverables & Files</h4>
                        <div className="flex flex-wrap gap-2">
                          {prj.deliverables.map((d: any) => (
                            <a
                              key={d.id}
                              href={d.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent"
                            >
                              <FileText className="h-3.5 w-3.5 text-accent" /> {d.title}
                            </a>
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
      </div>
    </section>
  );
}
