/**
 * ILLUSTRATIVE dashboard preview. All names and numbers below are invented sample
 * values to show the *kind* of report colleges receive. They are not real data.
 */

const topics = [
  { name: "Quantitative Aptitude", before: 38, after: 71 },
  { name: "Logical Reasoning", before: 42, after: 74 },
  { name: "Verbal Ability", before: 51, after: 72 },
  { name: "Technical (Programming)", before: 33, after: 66 },
];

const students = [
  { id: "Student A", score: 78, change: "+31" },
  { id: "Student B", score: 69, change: "+24" },
  { id: "Student C", score: 61, change: "+19" },
  { id: "Student D", score: 48, change: "+12" },
];

const distribution = [
  { band: "<40", count: 4 },
  { band: "40–60", count: 11 },
  { band: "60–80", count: 17 },
  { band: "80+", count: 8 },
];

export default function Dashboard() {
  const max = Math.max(...distribution.map((d) => d.count));
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-navy/10">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-navy px-5 py-3 text-white">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        </div>
        <span className="rounded-full bg-amber-300 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-navy">
          Sample dashboard – illustrative data
        </span>
      </div>

      <div className="space-y-6 p-5 sm:p-7">
        <div>
          <h3 className="text-sm font-bold text-navy">Batch improvement by topic</h3>
          <p className="text-xs text-muted">Average score (%) – baseline vs final assessment</p>
          <ul className="mt-4 space-y-4">
            {topics.map((t) => (
              <li key={t.name}>
                <div className="flex justify-between text-xs font-medium text-ink">
                  <span>{t.name}</span>
                  <span className="text-teal-dark">{t.before}% → {t.after}%</span>
                </div>
                <div className="mt-1.5 space-y-1" role="img" aria-label={`${t.name}: baseline ${t.before} percent, final ${t.after} percent (sample data)`}>
                  <div className="h-2 rounded-full bg-surface">
                    <div className="bar-grow h-2 rounded-full bg-navy/35" style={{ width: `${t.before}%` }} />
                  </div>
                  <div className="h-2 rounded-full bg-surface">
                    <div className="bar-grow h-2 rounded-full bg-teal" style={{ width: `${t.after}%`, animationDelay: "0.15s" }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-5 text-[0.7rem] text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-navy/35" />Baseline</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-teal" />Final</span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-navy">Score distribution</h3>
            <p className="text-xs text-muted">Students per score band (sample batch of 40)</p>
            <div className="mt-4 flex h-28 items-end gap-3" role="img" aria-label="Sample score distribution across four bands">
              {distribution.map((d) => (
                <div key={d.band} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-xs font-semibold text-navy">{d.count}</span>
                  <div className="w-full rounded-t bg-teal/80" style={{ height: `${(d.count / max) * 70}px` }} />
                  <span className="text-[0.7rem] text-muted">{d.band}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-navy">Student progress</h3>
            <p className="text-xs text-muted">Final score and change from baseline</p>
            <table className="mt-3 w-full text-left text-xs">
              <caption className="sr-only">Sample student progress (illustrative)</caption>
              <thead className="text-muted">
                <tr><th scope="col" className="pb-2 font-medium">Student</th><th scope="col" className="pb-2 font-medium">Score</th><th scope="col" className="pb-2 text-right font-medium">Change</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {students.map((s) => (
                  <tr key={s.id}>
                    <th scope="row" className="py-2 font-medium text-ink">{s.id}</th>
                    <td className="py-2">{s.score}%</td>
                    <td className="py-2 text-right font-semibold text-teal-dark">{s.change} pts</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-line bg-surface px-5 py-3 text-xs text-muted">
        This preview shows the format of a performance report. The figures are invented for illustration and do not represent any institution or student.
      </figcaption>
    </figure>
  );
}

