"use client";

import SavedCategoryPageShell from "../_components/SavedCategoryPageShell";
import { SAVED_JOB_APPLICATIONS, SavedJobApplicationCard } from "../../_components/profile-saved-data";

export default function SavedJobsPage() {
  return (
    <SavedCategoryPageShell
      title="Your Applications"
      description="Track all your submitted and saved job applications."
    >
      <section className="rounded-[16px] border border-[#e7e7e7] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SAVED_JOB_APPLICATIONS.map((item) => (
            <SavedJobApplicationCard key={item.job.id} item={item} />
          ))}
        </div>
      </section>
    </SavedCategoryPageShell>
  );
}
