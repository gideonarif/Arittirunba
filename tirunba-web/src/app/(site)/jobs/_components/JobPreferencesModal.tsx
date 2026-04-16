"use client";

import { createPortal } from "react-dom";
import { useEffect, useId, useState } from "react";
import Button from "@/design-system/buttons";
import Checkbox from "@/design-system/checkboxes";
import Input, { Textarea } from "@/design-system/input-fields";
import type { JobPreferences, JobPreferencesValidationError } from "@/lib/job-preferences";
import { validateJobPreferencesDraft } from "@/lib/job-preferences";
import {
  clearJobPreferencesLocal,
  loadJobPreferencesFromLocal,
  saveJobPreferencesToLocal,
} from "@/lib/job-preferences-local";

type Props = {
  open: boolean;
  onClose: () => void;
  initial: JobPreferences | null;
  onSaved: (p: JobPreferences) => void;
  onCleared: () => void;
};

export function JobPreferencesModal({ open, onClose, initial, onSaved, onCleared }: Props) {
  const jobTypeOptions = ["Full-time", "Part-time", "Contract", "Government", "Remote", "Onsite", "Hybrid"];
  const workModeOptions: Array<{ id: "remote" | "onsite" | "hybrid"; label: string }> = [
    { id: "remote", label: "Remote" },
    { id: "onsite", label: "Onsite" },
    { id: "hybrid", label: "Hybrid / Both" },
  ];
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [currentJobTitle, setCurrentJobTitle] = useState("");
  const [targetJobTitlesRaw, setTargetJobTitlesRaw] = useState("");
  const [minSalaryEtbRaw, setMinSalaryEtbRaw] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [preferredJobTypes, setPreferredJobTypes] = useState<Record<string, boolean>>({});
  const [preferredWorkModes, setPreferredWorkModes] = useState<Record<"remote" | "onsite" | "hybrid", boolean>>({
    remote: false,
    onsite: false,
    hybrid: false,
  });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const src = initial ?? loadJobPreferencesFromLocal();
    setSubmitError(null);
    setCurrentJobTitle(src?.currentJobTitle ?? "");
    setTargetJobTitlesRaw(src?.targetJobTitles?.join(", ") ?? "");
    setMinSalaryEtbRaw(src != null && src.minSalaryEtb > 0 ? String(src.minSalaryEtb) : "");
    const types: Record<string, boolean> = Object.fromEntries(jobTypeOptions.map((t) => [t, false]));
    for (const t of src?.preferredJobTypes ?? []) {
      if (types[t] !== undefined) types[t] = true;
    }
    setPreferredJobTypes(types);
    setPreferredWorkModes({
      remote: Boolean(src?.preferredWorkModes?.includes("remote")),
      onsite: Boolean(src?.preferredWorkModes?.includes("onsite")),
      hybrid: Boolean(src?.preferredWorkModes?.includes("hybrid")),
    });
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  async function handleSave() {
    setSubmitError(null);
    const validated = validateJobPreferencesDraft({
      currentJobTitle,
      targetJobTitlesRaw,
      minSalaryEtbRaw,
      preferredJobTypes: Object.keys(preferredJobTypes).filter((k) => preferredJobTypes[k]),
      preferredWorkModes: Object.entries(preferredWorkModes)
        .filter(([, v]) => v)
        .map(([k]) => k as "remote" | "onsite" | "hybrid"),
    });
    if (!validated.ok) {
      setSubmitError(validated.errors.map((e: JobPreferencesValidationError) => e.message).join(" "));
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/jobs/preferences", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentJobTitle: validated.preferences.currentJobTitle,
          targetJobTitlesRaw,
          minSalaryEtbRaw: minSalaryEtbRaw.trim() === "" ? "" : String(validated.preferences.minSalaryEtb),
          preferredJobTypes: validated.preferences.preferredJobTypes ?? [],
          preferredWorkModes: validated.preferences.preferredWorkModes ?? [],
        }),
      });
      const data = (await res.json()) as { ok?: boolean; preferences?: JobPreferences; error?: string };
      if (!res.ok) {
        setSubmitError(data.error ?? "Could not save preferences.");
        return;
      }
      if (data.preferences) {
        saveJobPreferencesToLocal(data.preferences);
        onSaved(data.preferences);
        onClose();
      }
    } catch {
      setSubmitError("Network error — try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleClear() {
    setSubmitError(null);
    setSaving(true);
    try {
      await fetch("/api/jobs/preferences", { method: "DELETE", credentials: "include" });
      clearJobPreferencesLocal();
      onCleared();
      onClose();
    } catch {
      setSubmitError("Could not clear preferences.");
    } finally {
      setSaving(false);
    }
  }

  const modal = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative z-[1] flex max-h-[min(90vh,720px)] w-full max-w-[480px] flex-col overflow-hidden rounded-[20px] border border-[var(--color-stroke)] bg-[var(--background)] shadow-[var(--shadow-e3)]">
        <div className="border-b border-[var(--color-stroke)] px-5 py-4">
          <h2 id={titleId} className="text-[18px] font-semibold leading-6 text-[var(--color-text-bold)]">
            Job recommendations
          </h2>
          <p className="mt-1 text-[14px] leading-5 text-[var(--color-text-sub)]">
            We only show roles in <strong className="font-semibold text-[var(--color-text-bold)]">Recommended for you</strong> when the job title matches one of your targets{" "}
            <strong className="font-semibold text-[var(--color-text-bold)]">and</strong> the salary range starts at or above your minimum (ETB/mo).
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
          {submitError ? (
            <p className="rounded-lg bg-[var(--color-error-light)] px-3 py-2 text-[13px] font-medium text-[var(--color-error)]" role="alert">
              {submitError}
            </p>
          ) : null}

          <Input
            label="Current job title"
            placeholder="e.g. UX Designer"
            value={currentJobTitle}
            onChange={(e) => setCurrentJobTitle(e.target.value)}
            autoComplete="organization-title"
          />

          <Textarea
            label="Target job titles"
            placeholder="e.g. UX Manager, Design Lead (comma or new line)"
            value={targetJobTitlesRaw}
            onChange={(e) => setTargetJobTitlesRaw(e.target.value)}
            rows={4}
            className="!min-h-[72px] sm:!min-h-[80px]"
          />

          <Input
            label="Minimum salary (ETB / month)"
            placeholder="e.g. 100000 — leave blank for no minimum"
            value={minSalaryEtbRaw}
            onChange={(e) => setMinSalaryEtbRaw(e.target.value.replace(/[^\d]/g, ""))}
            inputMode="numeric"
          />

          <div>
            <p className="mb-2 text-[13px] font-semibold text-[var(--color-text-bold)]">Job Type</p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {jobTypeOptions.map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox
                    id={`pref-type-${type}`}
                    checked={Boolean(preferredJobTypes[type])}
                    onChange={(v) => setPreferredJobTypes((prev) => ({ ...prev, [type]: v }))}
                  />
                  <button type="button" className="text-[13px] text-[#5b7575]" onClick={() => setPreferredJobTypes((prev) => ({ ...prev, [type]: !prev[type] }))}>
                    {type}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-semibold text-[var(--color-text-bold)]">Location Preference</p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {workModeOptions.map((mode) => (
                <div key={mode.id} className="flex items-center gap-2">
                  <Checkbox
                    id={`pref-mode-${mode.id}`}
                    checked={preferredWorkModes[mode.id]}
                    onChange={(v) => setPreferredWorkModes((prev) => ({ ...prev, [mode.id]: v }))}
                  />
                  <button type="button" className="text-[13px] text-[#5b7575]" onClick={() => setPreferredWorkModes((prev) => ({ ...prev, [mode.id]: !prev[mode.id] }))}>
                    {mode.label}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--color-stroke)] px-5 py-4 sm:flex-row sm:flex-wrap sm:justify-end">
          <Button type="button" variant="secondary" className="w-full sm:w-auto" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="button" variant="secondary" className="w-full sm:w-auto" onClick={handleClear} disabled={saving}>
            Clear saved preferences
          </Button>
          <Button type="button" variant="primary" className="w-full sm:w-auto" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save preferences"}
          </Button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
