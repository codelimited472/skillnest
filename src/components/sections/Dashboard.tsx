"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const topics = [
  { name: "Quantitative Aptitude", before: 38, after: 71, delta: "+33%" },
  { name: "Logical Reasoning", before: 42, after: 74, delta: "+32%" },
  { name: "Verbal Ability", before: 51, after: 72, delta: "+21%" },
  { name: "Technical (Programming & DSA)", before: 33, after: 66, delta: "+33%" },
  { name: "Soft Skills & Mock GD", before: 44, after: 78, delta: "+34%" },
];

const recruiterReadiness = [
  { company: "Cognitive Screening (Mass Drives)", benchmark: "60% aggregate", readyBefore: 28, readyAfter: 82 },
  { company: "Technical Coding Round (IT Services)", benchmark: "65% in DSA/SQL", readyBefore: 18, readyAfter: 64 },
  { company: "Advanced Problem Solving (Product/Core)", benchmark: "75% in Algo/Logic", readyBefore: 8, readyAfter: 36 },
  { company: "Communication & GD Clearance", benchmark: "Clearance grade B+", readyBefore: 35, readyAfter: 88 },
];

const students = [
  { id: "STU-2026-001", name: "Candidate 01", branch: "CSE", baseline: 41, final: 78, change: "+37 pts", status: "Drive Ready" },
  { id: "STU-2026-002", name: "Candidate 02", branch: "ECE", baseline: 36, final: 69, change: "+33 pts", status: "Drive Ready" },
  { id: "STU-2026-003", name: "Candidate 03", branch: "IT", baseline: 52, final: 81, change: "+29 pts", status: "Advanced Ready" },
  { id: "STU-2026-004", name: "Candidate 04", branch: "EEE", baseline: 30, final: 58, change: "+28 pts", status: "Targeted Practice" },
  { id: "STU-2026-005", name: "Candidate 05", branch: "Mech", baseline: 28, final: 52, change: "+24 pts", status: "Targeted Practice" },
  { id: "STU-2026-006", name: "Candidate 06", branch: "CSE", baseline: 48, final: 84, change: "+36 pts", status: "Advanced Ready" },
];

const distribution = [
  { band: "Critical (<40%)", count: 4, pct: "10%", color: "bg-red-400" },
  { band: "Developing (40–60%)", count: 11, pct: "27.5%", color: "bg-amber-400" },
  { band: "Drive Ready (60–75%)", count: 17, pct: "42.5%", color: "bg-violet" },
  { band: "High Performer (75%+)", count: 8, pct: "20%", color: "bg-violet-dark" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"mastery" | "readiness" | "roster">("mastery");

  return (
    <figure className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-navy/10">
      {/* Top OS-style header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-line bg-navy px-4 sm:px-5 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-semibold tracking-wide text-white/90">
            Institutional TPO Portal • Batch Assessment Analytics
          </span>
        </div>
        <span className="rounded-full bg-amber/20 text-amber-light px-2.5 py-0.5 text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-wider">
          Sample Report Preview
        </span>
      </div>

      {/* Metric Highlights Strip */}
      <div className="grid grid-cols-2 gap-2 p-3 sm:p-4 bg-surface/70 border-b border-line sm:grid-cols-4 sm:gap-3">
        <div className="rounded-xl border border-line/70 bg-white p-2.5 sm:p-3 text-center shadow-xs">
          <p className="text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-wider text-muted">Batch Size</p>
          <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-navy">120 Students</p>
        </div>
        <div className="rounded-xl border border-line/70 bg-white p-2.5 sm:p-3 text-center shadow-xs">
          <p className="text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-wider text-muted">Avg. Baseline</p>
          <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-navy/70">39.6%</p>
        </div>
        <div className="rounded-xl border border-line/70 bg-white p-2.5 sm:p-3 text-center shadow-xs">
          <p className="text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-wider text-muted">Avg. Final</p>
          <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-violet-dark">72.2%</p>
        </div>
        <div className="rounded-xl border border-line/70 bg-white p-2.5 sm:p-3 text-center shadow-xs">
          <p className="text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-wider text-muted">Net Improvement</p>
          <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-amber">+32.6 pts</p>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="border-b border-line bg-white px-3 sm:px-5 pt-2 sm:pt-3">
        <nav className="flex gap-2 sm:gap-4 overflow-x-auto scrollbar-none pb-px" aria-label="Dashboard views">
          <button
            type="button"
            onClick={() => setActiveTab("mastery")}
            className={`shrink-0 rounded-lg sm:rounded-none border-b-2 px-3 py-2 text-xs font-semibold transition-all ${
              activeTab === "mastery"
                ? "border-violet-dark bg-violet/5 text-violet-dark sm:bg-transparent"
                : "border-transparent text-muted hover:text-navy hover:bg-surface sm:hover:bg-transparent"
            }`}
          >
            Subject Mastery
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("readiness")}
            className={`shrink-0 rounded-lg sm:rounded-none border-b-2 px-3 py-2 text-xs font-semibold transition-all ${
              activeTab === "readiness"
                ? "border-violet-dark bg-violet/5 text-violet-dark sm:bg-transparent"
                : "border-transparent text-muted hover:text-navy hover:bg-surface sm:hover:bg-transparent"
            }`}
          >
            Recruiter Readiness
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("roster")}
            className={`shrink-0 rounded-lg sm:rounded-none border-b-2 px-3 py-2 text-xs font-semibold transition-all ${
              activeTab === "roster"
                ? "border-violet-dark bg-violet/5 text-violet-dark sm:bg-transparent"
                : "border-transparent text-muted hover:text-navy hover:bg-surface sm:hover:bg-transparent"
            }`}
          >
            Student Roster
          </button>
        </nav>
      </div>

      {/* Tab Contents */}
      <div className="p-4 sm:p-6 min-h-[340px]">
        {activeTab === "mastery" && (
          <div className="space-y-6">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-navy">Topic-Wise Assessment Comparison</h3>
                  <p className="text-[0.7rem] sm:text-xs text-muted">Baseline evaluation vs post-training score</p>
                </div>
                <div className="flex gap-3 text-[0.65rem] sm:text-[0.7rem] text-muted">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2.5 rounded-full bg-navy/35" />Baseline</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2.5 rounded-full bg-violet" />Final Assessment</span>
                </div>
              </div>

              <ul className="mt-3.5 space-y-3">
                {topics.map((t) => (
                  <li key={t.name}>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-xs font-medium text-ink gap-0.5">
                      <span>{t.name}</span>
                      <span className="font-semibold text-violet-dark">
                        {t.before}% → {t.after}% <span className="ml-1 text-[0.65rem] sm:text-[0.7rem] text-muted">({t.delta})</span>
                      </span>
                    </div>
                    <div className="mt-1.5 space-y-1" role="img" aria-label={`${t.name}: baseline ${t.before} percent, final ${t.after} percent`}>
                      <div className="h-2 rounded-full bg-surface">
                        <div className="bar-grow h-2 rounded-full bg-navy/30" style={{ width: `${t.before}%` }} />
                      </div>
                      <div className="h-2 rounded-full bg-surface">
                        <div className="bar-grow h-2 rounded-full bg-violet" style={{ width: `${t.after}%`, animationDelay: "0.15s" }} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy">Cohort Score Distribution</h4>
                <p className="text-[0.7rem] sm:text-xs text-muted mb-3">Student grouping across 4 performance tiers</p>
                <div className="space-y-2.5">
                  {distribution.map((d) => (
                    <div key={d.band}>
                      <div className="flex justify-between text-[0.7rem] sm:text-xs font-medium text-navy mb-1">
                        <span>{d.band}</span>
                        <span className="font-semibold text-muted">{d.count} ({d.pct})</span>
                      </div>
                      <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-line">
                        <div className={`h-full ${d.color} rounded-full transition-all duration-500`} style={{ width: d.pct }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface p-3.5 sm:p-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy">Actionable Placement Insight</h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    • <strong>62.5%</strong> of the cohort now clears the 60% eligibility filter required by standard IT &amp; engineering campus drives, up from <strong>14.2%</strong> at baseline.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    • 4 students in the critical bracket flagged for focused doubt-clearing sessions on Speed Math and Sentence Correction before recruitment drives begin.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "readiness" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-navy">Recruiter Cutoff Clearance Projections</h3>
              <p className="text-[0.7rem] sm:text-xs text-muted">
                Estimated % of candidates meeting standard industry recruitment screening criteria
              </p>
            </div>

            <div className="divide-y divide-line rounded-xl border border-line bg-white">
              {recruiterReadiness.map((r) => (
                <div key={r.company} className="p-3 sm:p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-md">
                    <p className="text-xs font-bold text-navy">{r.company}</p>
                    <p className="text-[0.65rem] sm:text-[0.7rem] text-muted">Threshold: {r.benchmark}</p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                    <div className="text-left sm:text-right text-xs">
                      <span className="text-muted text-[0.7rem]">Base: {r.readyBefore}%</span>
                      <span className="mx-1 text-muted">•</span>
                      <span className="text-violet-dark font-bold">Final: {r.readyAfter}%</span>
                    </div>
                    <div className="w-24 sm:w-32 h-2.5 bg-surface rounded-full overflow-hidden border border-line shrink-0">
                      <div className="h-full bg-violet rounded-full" style={{ width: `${r.readyAfter}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted bg-surface rounded-lg p-3 border border-line">
              <strong className="text-navy">Placement Cell Benefit:</strong> Provides the TPO with instant verified numbers to present to visiting corporate HR panels during pre-placement discussions.
            </p>
          </div>
        )}

        {activeTab === "roster" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-navy">Sample Student Performance Roster</h3>
                <p className="text-[0.7rem] sm:text-xs text-muted">Granular tracking available to department heads</p>
              </div>
              <span className="text-[0.7rem] sm:text-xs text-violet-dark font-semibold">6 sample records</span>
            </div>

            {/* Mobile Candidate Cards (Zero horizontal scroll needed!) */}
            <div className="space-y-2.5 sm:hidden">
              {students.map((s) => (
                <div key={s.id} className="p-3 rounded-xl border border-line bg-surface/50 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-navy">{s.name}</p>
                      <span className="text-[0.65rem] font-semibold text-muted bg-white px-1.5 py-0.5 rounded border border-line">
                        {s.branch}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      Base: <span className="font-medium text-navy">{s.baseline}%</span> → Final: <span className="font-bold text-violet-dark">{s.final}%</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-violet-dark block">{s.change}</span>
                    <span
                      className={`inline-block mt-1 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${
                        s.status === "Advanced Ready"
                          ? "bg-amber-100 text-amber-900 border border-amber-200"
                          : s.status === "Drive Ready"
                          ? "bg-violet-subtle text-violet-dark border border-violet-border"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {s.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th scope="col" className="pb-2 font-semibold">Candidate ID</th>
                    <th scope="col" className="pb-2 font-semibold">Branch</th>
                    <th scope="col" className="pb-2 font-semibold text-center">Baseline</th>
                    <th scope="col" className="pb-2 font-semibold text-center">Final</th>
                    <th scope="col" className="pb-2 font-semibold text-center">Delta</th>
                    <th scope="col" className="pb-2 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {students.map((s) => (
                    <tr key={s.id} className="hover:bg-surface/60 transition-colors">
                      <td className="py-2.5 font-medium text-navy">{s.name} <span className="text-[0.65rem] text-muted block">{s.id}</span></td>
                      <td className="py-2.5 text-muted">{s.branch}</td>
                      <td className="py-2.5 text-center text-muted">{s.baseline}%</td>
                      <td className="py-2.5 text-center font-bold text-navy">{s.final}%</td>
                      <td className="py-2.5 text-center font-semibold text-violet-dark">{s.change}</td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${
                            s.status === "Advanced Ready"
                              ? "bg-amber-100 text-amber-900 border border-amber-200"
                              : s.status === "Drive Ready"
                              ? "bg-violet-subtle text-violet-dark border border-violet-border"
                              : "bg-slate-100 text-slate-700 border border-slate-200"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Footer Disclaimer */}
      <figcaption className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-line bg-surface px-4 sm:px-5 py-3 text-[0.7rem] sm:text-xs text-muted">
        <span>Sample dashboard preview showing the depth of reporting provided to college management.</span>
        <span className="font-semibold text-violet-dark flex items-center gap-1 shrink-0">
          <Icon name="file" className="h-3.5 w-3.5" /> PDF &amp; CSV Export Ready
        </span>
      </figcaption>
    </figure>
  );
}
