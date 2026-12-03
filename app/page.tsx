const sessionSteps = [
   {
      name: "Body",
      action: "Start with movement",
      example: "Try a gentle standing or seated movement and notice the support of the floor or chair.",
      color: "border-orange-200 bg-orange-50",
   },
   {
      name: "Spirit",
      action: "Make space to reflect",
      example: "Take a short guided pause. You might notice a few natural breaths or the feel of your feet on the floor.",
      color: "border-teal-200 bg-teal-50",
   },
   {
      name: "Mind",
      action: "Put insight into practice",
      example: "With your therapist, notice what helped you feel more grounded and choose one way to use it in daily life.",
      color: "border-violet-200 bg-violet-50",
   },
];

export default function HomePage() {
   return (
      <main className="mx-auto max-w-5xl px-4 pb-14 pt-10 text-neutral-800 sm:px-6 sm:pt-16">
         <header className="max-w-3xl">
            <p className="text-sm font-semibold tracking-widest text-teal-800">BODY • SPIRIT • MIND</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
               Helping people feel safe enough to heal.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-700">
               We start with mindful movement, make space for reflection through meditation, then use psychotherapy
               to work with what comes up.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
               <a href="/approach#bsm-framework" className="rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900">
                  Explore the approach
               </a>
               <a href="/programs" className="rounded-lg border border-teal-800 px-5 py-3 font-semibold text-teal-900 hover:bg-teal-50">
                  Ask about programs
               </a>
            </div>
         </header>

         <figure className="mx-auto mt-10 max-w-md rounded-3xl border border-neutral-200 bg-white px-4 pb-4 pt-1 sm:mt-14">
            <svg className="mx-auto block w-full max-w-[340px]" viewBox="0 0 360 253" role="img" aria-labelledby="bsm-diagram-title">
               <title id="bsm-diagram-title">Three overlapping circles: Body, Spirit, and Mind</title>
               <circle cx="180" cy="83" r="67" fill="#fed7aa" fillOpacity=".9" stroke="#a85728" strokeWidth="1.4" />
               <circle cx="127" cy="152" r="67" fill="#a7e4d9" fillOpacity=".79" stroke="#22736a" strokeWidth="1.4" />
               <circle cx="233" cy="152" r="67" fill="#dfcff8" fillOpacity=".8" stroke="#7355a2" strokeWidth="1.4" />
               <text x="180" y="66" textAnchor="middle" fill="#693115" fontSize="25" fontWeight="650">Body</text>
               <text x="110" y="166" textAnchor="middle" fill="#104c45" fontSize="25" fontWeight="650">Spirit</text>
               <text x="253" y="166" textAnchor="middle" fill="#492d72" fontSize="25" fontWeight="650">Mind</text>
               <path d="M180 225v14" stroke="#9f4851" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <figcaption className="rounded-2xl border border-rose-200 bg-rose-100 px-3 py-4 text-center text-rose-950">
               <span className="block text-xs font-semibold uppercase tracking-wider">The foundation</span>
               <span className="mt-1 block text-lg font-semibold">Trusting Konnections</span>
               <span className="mt-1 block text-sm font-medium">Safety · Trust · Connection</span>
            </figcaption>
         </figure>

         <section className="mt-14 sm:mt-20" aria-labelledby="session-title">
            <p className="text-sm font-semibold text-teal-800">Example: Safety &amp; Grounding</p>
            <h2 id="session-title" className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">
               What a session looks like
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-neutral-700">
               Each step builds on the one before it. You can adapt the movement, stay seated, or observe.
            </p>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
               {sessionSteps.map((step, i) => (
                  <li key={step.name} className={"rounded-2xl border p-5 " + step.color}>
                     <p className="text-sm font-semibold text-neutral-700">{i + 1}. {step.name}</p>
                     <h3 className="mt-2 text-lg font-semibold text-neutral-950">{step.action}</h3>
                     <p className="mt-2 leading-6 text-neutral-700">{step.example}</p>
                  </li>
               ))}
            </ol>
         </section>

         <section className="mt-14 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:mt-20 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">Meet Pam Sripada</h2>
            <p className="mt-3 max-w-2xl leading-7 text-neutral-700">
               Pam founded Body • Spirit • Mind to bring yoga, meditation, and psychotherapy together in a deliberate
               sequence, with room for each person to move at their own pace.
            </p>
            <a href="/founder" className="mt-4 inline-block font-semibold text-teal-800 underline underline-offset-4">About the founder</a>
         </section>

         <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-neutral-200 pt-6">
            <a href="/professionals" className="font-semibold text-teal-800 underline underline-offset-4">For referring professionals</a>
            <a href="/contact" className="font-semibold text-teal-800 underline underline-offset-4">Contact Body • Spirit • Mind</a>
         </div>
      </main>
   );
}
