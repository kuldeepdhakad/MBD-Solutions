"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/ui/section";
import { CTABand } from "@/components/shared/cta";

type ProjectTypeOption = {
  id: string;
  slug: string;
  name: string;
  description: string;
  basePrice: number;
  baseDays: number;
  icon?: string | null;
};

type ModuleOption = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  estDays: number;
  isPopular?: boolean;
};

export default function CustomProjectBuilderPage() {
  const [step, setStep] = useState<number>(1);
  const [loadingOptions, setLoadingOptions] = useState<boolean>(true);
  const [projectTypes, setProjectTypes] = useState<ProjectTypeOption[]>([]);
  const [categories, setCategories] = useState<Record<string, ModuleOption[]>>({});
  const [allModules, setAllModules] = useState<ModuleOption[]>([]);

  // Selected State
  const [selectedType, setSelectedType] = useState<ProjectTypeOption | null>(null);
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([]);
  const [customTitle, setCustomTitle] = useState<string>("");
  const [customRequirements, setCustomRequirements] = useState<string>("");
  const [referenceUrls, setReferenceUrls] = useState<string>("");

  // Contact State
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");

  // Submission State
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedProject, setSubmittedProject] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    fetch("/api/builder/options")
      .then((res) => res.json())
      .then((json) => {
        if (json.data) {
          setProjectTypes(json.data.projectTypes || []);
          setCategories(json.data.categories || {});
          setAllModules(json.data.modules || []);
          if (json.data.projectTypes && json.data.projectTypes.length > 0) {
            setSelectedType(json.data.projectTypes[0]);
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoadingOptions(false));
  }, []);

  const toggleModule = (id: string) => {
    setSelectedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((mId) => mId !== id) : [...prev, id]
    );
  };

  // Calculations
  const selectedModulesList = allModules.filter((m) => selectedModuleIds.includes(m.id));
  const baseCost = selectedType ? selectedType.basePrice : 4999;
  const modulesCost = selectedModulesList.reduce((sum, m) => sum + m.price, 0);
  const totalEstimatedPrice = baseCost + modulesCost;

  const baseDays = selectedType ? selectedType.baseDays : 5;
  const modulesDays = selectedModulesList.reduce((sum, m) => sum + m.estDays, 0);
  const totalEstimatedDays = Math.max(baseDays, Math.ceil(baseDays + modulesDays * 0.5));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!customTitle.trim()) {
      setErrorMessage("Please enter a title for your project.");
      return;
    }
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      setErrorMessage("Please fill in your name, email, and mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/builder/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: selectedType ? selectedType.name : "Custom Software",
          title: customTitle,
          clientName,
          clientEmail,
          clientPhone,
          companyName,
          selectedModules: selectedModulesList.map((m) => ({ id: m.id, name: m.name, category: m.category, price: m.price })),
          customRequirements,
          referenceUrls,
          estimatedPrice: totalEstimatedPrice,
          estimatedDays: totalEstimatedDays,
        }),
      });

      const json = await res.json();
      if (res.ok && json.data) {
        setSubmittedProject(json.data);
        setStep(6);
      } else {
        setErrorMessage(json.error || "Failed to submit project request.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Custom Project Builder"
        title="Build Your Own Software"
        description="Select your project type, pick required modules, customize features, and receive an instant estimated quotation and delivery timeline."
      />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-container px-5 md:px-8">
          {/* Stepper Header */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
              {[
                { s: 1, label: "1. Project Type" },
                { s: 2, label: "2. Modules" },
                { s: 3, label: "3. Requirements" },
                { s: 4, label: "4. Pricing & Review" },
                { s: 5, label: "5. Submit Request" },
              ].map((item) => (
                <button
                  key={item.s}
                  type="button"
                  onClick={() => step < 6 && setStep(item.s)}
                  className={`rounded-xl px-3.5 py-2 text-xs transition md:text-sm ${
                    step === item.s
                      ? "bg-accent text-white font-semibold shadow-soft"
                      : step > item.s
                      ? "bg-surface text-foreground hover:bg-panel"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {step < 6 && (
              <div className="flex items-center gap-4 text-xs font-semibold sm:text-sm">
                <span className="text-muted">Est. Total:</span>
                <span className="text-lg font-bold text-accent">₹{totalEstimatedPrice.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* STEP 1: SELECT PROJECT TYPE */}
          {step === 1 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Step 1: Select Project Type</h2>
                <p className="mt-1 text-sm text-muted">Choose the core architecture or platform for your project.</p>
              </div>

              {loadingOptions ? (
                <p className="text-muted">Loading project options...</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {projectTypes.map((type) => {
                    const isSelected = selectedType?.id === type.id;
                    return (
                      <div
                        key={type.id}
                        onClick={() => setSelectedType(type)}
                        className={`group cursor-pointer rounded-2xl border p-6 transition-all ${
                          isSelected
                            ? "border-accent bg-accent/5 ring-2 ring-accent/30 shadow-soft"
                            : "border-border bg-surface hover:border-accent/30 hover:shadow-soft"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded-xl bg-accent/10 p-2.5 text-accent">
                            <Globe className="h-5 w-5" />
                          </span>
                          {isSelected && <CheckCircle2 className="h-5 w-5 text-accent" />}
                        </div>
                        <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent">
                          {type.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted leading-relaxed line-clamp-2">
                          {type.description}
                        </p>
                        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs font-medium">
                          <span className="text-muted">Starting from</span>
                          <span className="text-accent font-bold">₹{type.basePrice.toLocaleString()}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex justify-end pt-4">
                <Button size="lg" variant="accent" onClick={() => setStep(2)}>
                  Continue to Modules <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: SELECT REQUIRED MODULES */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Step 2: Select Required Modules</h2>
                  <p className="mt-1 text-sm text-muted">Add business, authentication, payment, and communication features.</p>
                </div>
                <div className="rounded-xl bg-surface px-4 py-2 text-xs font-medium text-muted border border-border">
                  Selected Modules: <strong className="text-accent">{selectedModuleIds.length}</strong>
                </div>
              </div>

              {Object.entries(categories).map(([catName, modules]) => (
                <div key={catName} className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Layers className="h-4 w-4 text-accent" /> {catName} Modules
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {modules.map((mod) => {
                      const isChecked = selectedModuleIds.includes(mod.id);
                      return (
                        <div
                          key={mod.id}
                          onClick={() => toggleModule(mod.id)}
                          className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                            isChecked
                              ? "border-accent bg-accent/5 ring-1 ring-accent/30 shadow-soft"
                              : "border-border bg-surface hover:border-border/80"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => {}}
                                className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
                              />
                              <h4 className="font-semibold text-sm text-foreground">{mod.name}</h4>
                            </div>
                            {mod.isPopular && (
                              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-xs text-muted leading-relaxed">{mod.description}</p>
                          <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-2 text-xs">
                            <span className="text-muted">Est. +{mod.estDays} days</span>
                            <span className="font-bold text-accent">+₹{mod.price.toLocaleString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex justify-between pt-6 border-t border-border">
                <Button variant="outline" onClick={() => setStep(1)}>
                  ← Back to Project Type
                </Button>
                <Button variant="accent" size="lg" onClick={() => setStep(3)}>
                  Next: Requirements <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: CUSTOM REQUIREMENTS */}
          {step === 3 && (
            <div className="max-w-3xl space-y-6 animate-fade-in mx-auto">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Step 3: Custom Project Requirements</h2>
                <p className="mt-1 text-sm text-muted">Describe your exact business goals, custom workflows, or reference websites.</p>
              </div>

              <Card>
                <CardContent className="p-6 space-y-5">
                  <div>
                    <label htmlFor="custom-title" className="block text-sm font-medium text-foreground mb-2">
                      Project Title / Name *
                    </label>
                    <input
                      id="custom-title"
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g. FitZone Member Portal & Booking App"
                      className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="custom-requirements" className="block text-sm font-medium text-foreground mb-2">
                      Detailed Requirement Description
                    </label>
                    <textarea
                      id="custom-requirements"
                      rows={5}
                      value={customRequirements}
                      onChange={(e) => setCustomRequirements(e.target.value)}
                      placeholder="Describe specific features, target users, custom business rules, or administrative workflows..."
                      className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="reference-urls" className="block text-sm font-medium text-foreground mb-2">
                      Reference Website / App URLs
                    </label>
                    <input
                      id="reference-urls"
                      type="text"
                      value={referenceUrls}
                      onChange={(e) => setReferenceUrls(e.target.value)}
                      placeholder="e.g. https://example.com, https://competitor.com"
                      className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setStep(2)}>
                  ← Back to Modules
                </Button>
                <Button variant="accent" size="lg" onClick={() => setStep(4)}>
                  Review Pricing & Summary <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: DYNAMIC PRICING & SUMMARY */}
          {step === 4 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Step 4: Dynamic Project Quotation & Review</h2>
                <p className="mt-1 text-sm text-muted">Review itemized pricing based on your selected project type and modules.</p>
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-semibold text-foreground border-b border-border pb-3">
                        Project Overview
                      </h3>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted">Selected Type:</span>
                        <strong className="text-foreground">{selectedType?.name || "Custom Project"}</strong>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted">Base Architecture Price:</span>
                        <span>₹{baseCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted">Estimated Base Timeline:</span>
                        <span>{baseDays} Days</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-semibold text-foreground border-b border-border pb-3">
                        Selected Modules ({selectedModulesList.length})
                      </h3>
                      {selectedModulesList.length === 0 ? (
                        <p className="text-sm text-muted">No additional modules selected.</p>
                      ) : (
                        <div className="space-y-2">
                          {selectedModulesList.map((mod) => (
                            <div key={mod.id} className="flex items-center justify-between text-sm py-1 border-b border-border/40">
                              <span className="text-foreground">{mod.name} <span className="text-xs text-muted">({mod.category})</span></span>
                              <span className="font-medium text-accent">+₹{mod.price.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-3xl border border-border bg-surface p-6 shadow-elevated sticky top-24 space-y-6">
                    <h3 className="text-xl font-bold text-foreground">Estimated Quotation</h3>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted">Base Project Cost:</span>
                        <span>₹{baseCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted">Selected Modules Cost:</span>
                        <span>₹{modulesCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t border-border pt-3 font-bold text-base text-foreground">
                        <span>Total Estimated Amount:</span>
                        <span className="text-accent text-xl">₹{totalEstimatedPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs text-muted pt-1">
                        <span>Estimated Delivery:</span>
                        <span>~{totalEstimatedDays} Business Days</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-accent/10 p-4 text-xs text-accent space-y-1">
                      <p className="font-bold">✓ Transparent Pricing Guarantee</p>
                      <p>Final confirmed quotation will be reviewed by Kuldeep Dhakad within 24 hours.</p>
                    </div>

                    <Button variant="accent" size="lg" className="w-full" onClick={() => setStep(5)}>
                      Proceed to Submission <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SUBMIT REQUEST */}
          {step === 5 && (
            <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Step 5: Submit Project Requirement</h2>
                <p className="mt-1 text-sm text-muted">Enter your contact info to receive official proposal and access your project portal.</p>
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <label htmlFor="client-name" className="block text-sm font-medium text-foreground mb-1">
                        Full Name *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="client-email" className="block text-sm font-medium text-foreground mb-1">
                          Email Address *
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="client-phone" className="block text-sm font-medium text-foreground mb-1">
                          Mobile Number *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company-name" className="block text-sm font-medium text-foreground mb-1">
                        Company / Business Name (Optional)
                      </label>
                      <input
                        id="company-name"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Dhakad Enterprises"
                        className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" onClick={() => setStep(4)}>
                    ← Back to Review
                  </Button>
                  <Button type="submit" variant="accent" size="lg" disabled={submitting}>
                    {submitting ? "Submitting Request..." : "Submit Requirement & Get Proposal"}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 6: SUCCESS CONFIRMATION & PORTAL ACCESS */}
          {step === 6 && submittedProject && (
            <div className="max-w-xl mx-auto text-center space-y-6 animate-fade-in py-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/20 text-success">
                <Check className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Requirement Submitted!</h2>
              <p className="text-muted leading-relaxed">
                Thank you, <strong>{submittedProject.clientName}</strong>! Your custom project request has been logged in our PostgreSQL database.
              </p>

              <Card>
                <CardContent className="p-6 space-y-3 text-left text-sm">
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted">Project Code:</span>
                    <strong className="text-accent">{submittedProject.projectCode}</strong>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted">Project Title:</span>
                    <span>{submittedProject.title}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted">Estimated Quote:</span>
                    <strong className="text-foreground">₹{Number(submittedProject.estimatedPrice).toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Current Status:</span>
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-bold text-accent">
                      {submittedProject.status}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild variant="accent" size="lg">
                  <Link href="/portal">Track in Customer Portal</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/">Return to Homepage</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABand />
    </>
  );
}
