/**
 * What a client receives at each stage, shown as the documents themselves. All four use one invented project
 * and say so. Tabs with JavaScript, one after the other without it.
 */
const cell = "border-t border-plum/20 py-2.5 pr-4 align-top";

function Scope() {
  return (
    <>
      <h3 className="doc-title">Scope and estimate</h3>
      <p className="mt-2 max-w-xl">Goal: wholesale customers place and track their own orders, so the sales desk stops retyping emails.</p>
      <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <div>
          <p className="font-bold">In scope</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5"><li>Customer accounts and price lists</li><li>Ordering, repeat orders, order status</li><li>Two-way sync with the accounting system</li></ul>
        </div>
        <div>
          <p className="font-bold">Not in this phase</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5"><li>Native mobile apps</li><li>Online card payments</li></ul>
        </div>
      </div>
      <table className="mt-7 w-full text-left">
        <thead><tr><th className="pb-2 pr-4">Milestone</th><th className="pb-2 pr-4">Weeks</th><th className="pb-2">Accepted when</th></tr></thead>
        <tbody>
          {[["Design", "1 to 3", "Five customers complete an order in the prototype"], ["Ordering", "4 to 8", "A real order reaches accounting without retyping"], ["Pilot", "9 to 10", "Ten customers use it for two weeks"], ["Launch", "11 to 12", "All accounts moved, team trained"]].map((r) => (
            <tr key={r[0]}><td className={`${cell} font-bold`}>{r[0]}</td><td className={`${cell} whitespace-nowrap`}>{r[1]}</td><td className={`${cell} pr-0`}>{r[2]}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Design() {
  return (
    <>
      <h3 className="doc-title">Prototype, tested with five customers</h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-[1.25fr_1fr]">
        <div className="border border-plum/25 bg-white" role="img" aria-label="Prototype screen: a repeat order with three products, quantities and a total">
          <div className="flex justify-between bg-plum px-4 py-2.5 text-white"><b>New order</b><span>Step 1 of 2</span></div>
          <div className="px-4 pb-4 pt-3">
            <div className="flex items-center justify-between gap-3 bg-[#F3EAF4] px-3 py-2.5"><span>Repeat last order, 14 March</span><span className="bg-plum px-3 py-1 font-bold text-white">Use it</span></div>
            {[["Olive oil, 5 l tin", "24"], ["Basmati rice, 10 kg", "40"], ["Chickpeas, 2.5 kg", "60"]].map(([n, q]) => (
              <div key={n} className="flex items-center justify-between border-b border-plum/15 py-2.5"><span>{n}</span><span className="border border-plum/40 px-3 py-0.5 font-bold tabular-nums">{q}</span></div>
            ))}
            <div className="mt-4 flex items-center justify-between"><span>Delivery Thursday</span><span className="bg-pista px-4 py-2 font-bold">Review order</span></div>
          </div>
        </div>
        <div>
          <p className="font-bold">What the test showed</p>
          <ul className="mt-2 space-y-3">
            <li>5 of 5 finished an order without help.</li>
            <li>4 of 5 went straight to “repeat last order”, so it moved to the top.</li>
            <li>3 of 5 missed the delivery day. It now sits next to the button.</li>
          </ul>
        </div>
      </div>
    </>
  );
}

function Build() {
  const done = [2, 5, 9, 12, 16, 19], plan = [3, 7, 11, 15, 19, 23, 27, 31];
  const x = (i: number) => 20 + i * 52, y = (v: number) => 150 - v * 4.3;
  return (
    <>
      <h3 className="doc-title">Sprint 3 report</h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="font-bold">Finished and on staging</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5"><li>Order history and status</li><li>Accounting sync, both ways</li><li>Price lists per customer</li></ul>
          <p className="mt-5 font-bold">Moved to sprint 4</p>
          <p className="mt-1">Bulk import. The sample file had duplicate customer numbers. Cleaning rules agreed on Tuesday.</p>
        </div>
        <figure>
          <figcaption className="font-bold">Work finished against plan</figcaption>
          <svg viewBox="0 -12 400 188" className="mt-2 w-full" role="img" aria-label="19 of 31 items are finished after six weeks; the plan was 23">
            <path d="M20 150H394" stroke="#35093A" strokeOpacity=".35" />
            <polyline points={plan.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="#35093A" strokeOpacity=".45" strokeWidth="2" strokeDasharray="5 5" />
            <polyline points={done.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="#8C1F4B" strokeWidth="3.5" />
            <circle cx={x(5)} cy={y(19)} r="5.5" fill="#8C1F4B" />
            <g fontSize="14" fill="#35093A"><text x={x(5) + 6} y={y(19) + 24} fontWeight="700">19 done</text><text x="392" y={y(31) - 15} textAnchor="end">31 planned</text><text x="20" y="170">Week 1</text><text x="392" y="170" textAnchor="end">Week 8</text></g>
          </svg>
          <p className="mt-1">Four items behind plan. Launch date holds.</p>
        </figure>
      </div>
    </>
  );
}

function Run() {
  return (
    <>
      <h3 className="doc-title">Monthly operations report</h3>
      <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {[["Availability", "99.97%, target 99.9%"], ["Typical page load", "0.9 seconds, target 1.5"], ["Releases", "11, none rolled back"], ["Incidents", "1, fixed in 24 minutes"], ["Cloud cost", "8% under budget"], ["Restore test", "Passed on the 12th"]].map(([k, v]) => (
          <div key={k} className="flex flex-wrap justify-between gap-x-4 border-t border-plum/20 py-2.5"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-6 font-bold">The incident</p>
      <p className="mt-1 max-w-xl">Orders were slow to save for 24 minutes on the 18th, because a database index was missing. It is in place, and a new alert would now catch this within two minutes.</p>
      <p className="mt-4 font-bold">Next month</p>
      <p className="mt-1 max-w-xl">Upgrade the database version, and remove two servers that are no longer needed.</p>
    </>
  );
}

const stages = [
  { id: "discover", title: "Discover", time: "1 to 2 weeks", line: "You know the scope, the cost and the date before you commit.", Doc: Scope },
  { id: "design", title: "Design", time: "2 to 4 weeks", line: "Real users have tried it before anyone writes production code.", Doc: Design },
  { id: "build", title: "Build", time: "2-week sprints", line: "You see working software, and any delay, every two weeks.", Doc: Build },
  { id: "run", title: "Run", time: "Ongoing", line: "You get the numbers every month, including the bad ones.", Doc: Run },
];

export function Deliverables() {
  return (
    <section className="on-light bg-[#EBDDEE] py-20 lg:py-32" aria-labelledby="deliverables-title">
      <div className="shell">
        <h2 id="deliverables-title" className="max-w-[17ch] text-d-2">You see the work in writing at every stage</h2>
        <div data-tabs className="mt-10 grid gap-x-14 gap-y-8 lg:mt-16 lg:grid-cols-12">
          <div data-tablist className="tablist lg:col-span-4">
            {stages.map((s) => (
              <button key={s.id} type="button" data-tab={s.id} id={`tab-${s.id}`} className="tab">
                <span className="tab-name">{s.title}</span>
                <span className="tab-time">{s.time}</span>
                <span className="tab-line">{s.line}</span>
              </button>
            ))}
          </div>
          <div className="space-y-8 lg:col-span-8">
            {stages.map(({ id, title, time, line, Doc }) => (
              <div key={id} data-panel={id} id={`panel-${id}`} className="doc">
                <p className="doc-stage"><b>{title}</b>, {time}. {line}</p>
                <Doc />
                <p className="mt-8 border-t border-plum/20 pt-3 text-ink-soft">Example document. The project and its numbers are invented.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
